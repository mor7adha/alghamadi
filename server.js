/**
 * Zero-dependency Node.js server for Al-Ghamdi Store & Admin Panel
 * Run: node server.js  (or double-click start-server.bat)
 * URL: http://localhost:3000        (Landing Page & Store)
 *      http://localhost:3000/admin  (Admin Dashboard)
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const UPLOADS_DIR = path.join(ROOT, 'assets', 'uploads');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

function hashPassword(password, salt) {
  return crypto.pbkdf2Sync(String(password), salt, 100000, 64, 'sha512').toString('hex');
}

function ensureAdminConfig() {
  if (!fs.existsSync(ADMIN_FILE)) {
    const salt = crypto.randomBytes(16).toString('hex');
    const cfg = {
      username: 'admin',
      salt,
      passwordHash: hashPassword('123456', salt),
    };
    fs.writeFileSync(ADMIN_FILE, JSON.stringify(cfg, null, 2), 'utf8');
  }
  return JSON.parse(fs.readFileSync(ADMIN_FILE, 'utf8'));
}

function readProducts() {
  if (!fs.existsSync(PRODUCTS_FILE)) {
    fs.writeFileSync(PRODUCTS_FILE, '[]', 'utf8');
  }
  return JSON.parse(fs.readFileSync(PRODUCTS_FILE, 'utf8'));
}

function writeProducts(list) {
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(list, null, 2), 'utf8');
}

ensureAdminConfig();

// In-memory active admin sessions (token -> expiry timestamp)
const sessions = new Map();
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function createSession(username) {
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, { username, expiresAt: Date.now() + SESSION_TTL_MS });
  return token;
}

function getSessionFromReq(req) {
  const auth = req.headers['authorization'] || '';
  let token = '';
  if (auth.startsWith('Bearer ')) {
    token = auth.slice(7).trim();
  }
  if (!token) return null;
  const s = sessions.get(token);
  if (!s) return null;
  if (Date.now() > s.expiresAt) {
    sessions.delete(token);
    return null;
  }
  return { token, ...s };
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 12 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('حجم البيانات كبير جداً (الحد الأقصى 12 ميجابايت)'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(new Error('بيانات JSON غير صالحة'));
      }
    });
    req.on('error', reject);
  });
}

function saveBase64ImageIfNeeded(imageStr) {
  if (!imageStr || typeof imageStr !== 'string') return '';
  if (!imageStr.startsWith('data:image/')) {
    return imageStr.trim();
  }
  const match = imageStr.match(/^data:image\/([a-zA-Z0-9+.-]+);base64,(.+)$/);
  if (!match) throw new Error('صيغة الصورة غير مدعومة');
  let ext = match[1].toLowerCase();
  if (ext === 'jpeg') ext = 'jpg';
  if (ext === 'svg+xml') ext = 'svg';
  const allowed = ['jpg', 'png', 'webp', 'gif'];
  if (!allowed.includes(ext)) ext = 'jpg';
  const buf = Buffer.from(match[2], 'base64');
  const filename = `prod-${Date.now()}-${crypto.randomBytes(3).toString('hex')}.${ext}`;
  const fullPath = path.join(UPLOADS_DIR, filename);
  fs.writeFileSync(fullPath, buf);
  return `assets/uploads/${filename}`;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = decodeURIComponent(urlObj.pathname);

    // ---- API ROUTES ----
    if (pathname === '/api/health' && req.method === 'GET') {
      return sendJson(res, 200, { ok: true, mode: 'server' });
    }

    if (pathname === '/api/login' && req.method === 'POST') {
      const body = await readJsonBody(req);
      const cfg = ensureAdminConfig();
      const userOk = String(body.username || '').trim() === cfg.username;
      const passHash = hashPassword(String(body.password || ''), cfg.salt);
      const passOk = crypto.timingSafeEqual(
        Buffer.from(passHash, 'hex'),
        Buffer.from(cfg.passwordHash, 'hex')
      );
      if (!userOk || !passOk) {
        return sendJson(res, 401, { ok: false, error: 'اسم المستخدم أو كلمة المرور غير صحيحة' });
      }
      const token = createSession(cfg.username);
      return sendJson(res, 200, { ok: true, token, username: cfg.username });
    }

    if (pathname === '/api/me' && req.method === 'GET') {
      const s = getSessionFromReq(req);
      if (!s) return sendJson(res, 401, { ok: false });
      return sendJson(res, 200, { ok: true, username: s.username });
    }

    if (pathname === '/api/logout' && req.method === 'POST') {
      const s = getSessionFromReq(req);
      if (s) sessions.delete(s.token);
      return sendJson(res, 200, { ok: true });
    }

    if (pathname === '/api/change-password' && req.method === 'POST') {
      const s = getSessionFromReq(req);
      if (!s) return sendJson(res, 401, { ok: false, error: 'يرجى تسجيل الدخول أولاً' });
      const body = await readJsonBody(req);
      const cfg = ensureAdminConfig();
      const currentHash = hashPassword(String(body.currentPassword || ''), cfg.salt);
      if (currentHash !== cfg.passwordHash) {
        return sendJson(res, 400, { ok: false, error: 'كلمة المرور الحالية غير صحيحة' });
      }
      const newUsername = String(body.newUsername || cfg.username).trim() || cfg.username;
      const newPassword = String(body.newPassword || '');
      if (newPassword.length < 4) {
        return sendJson(res, 400, { ok: false, error: 'كلمة المرور الجديدة يجب أن تكون 4 خانات على الأقل' });
      }
      const newSalt = crypto.randomBytes(16).toString('hex');
      const updated = {
        username: newUsername,
        salt: newSalt,
        passwordHash: hashPassword(newPassword, newSalt),
      };
      fs.writeFileSync(ADMIN_FILE, JSON.stringify(updated, null, 2), 'utf8');
      return sendJson(res, 200, { ok: true, username: newUsername });
    }

    if (pathname === '/api/products' && req.method === 'GET') {
      return sendJson(res, 200, { ok: true, products: readProducts() });
    }

    if (pathname === '/api/products' && req.method === 'POST') {
      const s = getSessionFromReq(req);
      if (!s) return sendJson(res, 401, { ok: false, error: 'غير مصرح — سجل الدخول أولاً' });
      const body = await readJsonBody(req);
      const name = String(body.name || '').trim();
      const price = String(body.price || '').trim();
      const description = String(body.description || '').trim();
      const category = body.category === 'stainless' ? 'stainless' : 'ready';
      const tags = Array.isArray(body.tags)
        ? body.tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 4)
        : [];
      if (!name) return sendJson(res, 400, { ok: false, error: 'اسم المنتج مطلوب' });
      if (!price) return sendJson(res, 400, { ok: false, error: 'سعر المنتج مطلوب' });
      const imagePath = saveBase64ImageIfNeeded(body.image);
      if (!imagePath) return sendJson(res, 400, { ok: false, error: 'صورة المنتج مطلوبة' });

      const products = readProducts();
      const nextId = products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;
      const item = {
        id: nextId,
        name,
        nameEn: String(body.nameEn || '').trim(),
        category,
        price,
        description,
        descriptionEn: String(body.descriptionEn || '').trim(),
        image: imagePath,
        pos: 'center',
        tags,
      };
      products.push(item);
      writeProducts(products);
      return sendJson(res, 201, { ok: true, product: item });
    }

    const prodMatch = pathname.match(/^\/api\/products\/(\d+)$/);
    if (prodMatch && req.method === 'PUT') {
      const s = getSessionFromReq(req);
      if (!s) return sendJson(res, 401, { ok: false, error: 'غير مصرح — سجل الدخول أولاً' });
      const id = Number(prodMatch[1]);
      const body = await readJsonBody(req);
      const products = readProducts();
      const idx = products.findIndex((p) => Number(p.id) === id);
      if (idx === -1) return sendJson(res, 404, { ok: false, error: 'المنتج غير موجود' });

      const existing = products[idx];
      const name = String(body.name ?? existing.name).trim();
      const price = String(body.price ?? existing.price).trim();
      const description = String(body.description ?? existing.description ?? '').trim();
      const category = body.category === 'stainless' ? 'stainless' : body.category === 'ready' ? 'ready' : existing.category;
      const tags = Array.isArray(body.tags)
        ? body.tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 4)
        : existing.tags || [];
      const imagePath = body.image ? saveBase64ImageIfNeeded(body.image) : existing.image;

      products[idx] = {
        ...existing,
        name: name || existing.name,
        nameEn: String(body.nameEn ?? existing.nameEn ?? '').trim(),
        price: price || existing.price,
        description,
        descriptionEn: String(body.descriptionEn ?? existing.descriptionEn ?? '').trim(),
        category,
        image: imagePath || existing.image,
        tags,
      };
      writeProducts(products);
      return sendJson(res, 200, { ok: true, product: products[idx] });
    }

    if (prodMatch && req.method === 'DELETE') {
      const s = getSessionFromReq(req);
      if (!s) return sendJson(res, 401, { ok: false, error: 'غير مصرح — سجل الدخول أولاً' });
      const id = Number(prodMatch[1]);
      const products = readProducts();
      const idx = products.findIndex((p) => Number(p.id) === id);
      if (idx === -1) return sendJson(res, 404, { ok: false, error: 'المنتج غير موجود' });
      const [removed] = products.splice(idx, 1);
      // Remove uploaded file if it lives inside assets/uploads/
      if (removed.image && removed.image.startsWith('assets/uploads/')) {
        const uploadedFile = path.join(ROOT, removed.image);
        if (fs.existsSync(uploadedFile)) {
          try { fs.unlinkSync(uploadedFile); } catch (_) {}
        }
      }
      writeProducts(products);
      return sendJson(res, 200, { ok: true });
    }

    // ---- STATIC FILES ----
    let relPath = pathname === '/' ? '/index.html' : pathname === '/admin' ? '/admin.html' : pathname;
    const safePath = path.normalize(path.join(ROOT, relPath));
    // Prevent directory traversal or reading data/admin.json
    if (!safePath.startsWith(ROOT) || safePath === ADMIN_FILE) {
      res.writeHead(403);
      return res.end('Forbidden');
    }
    if (!fs.existsSync(safePath) || fs.statSync(safePath).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('404 - الملف غير موجود');
    }
    const ext = path.extname(safePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(safePath).pipe(res);
  } catch (err) {
    sendJson(res, 500, { ok: false, error: err.message || 'خطأ داخلي في الخادم' });
  }
});

server.listen(PORT, () => {
  console.log('====================================================');
  console.log(`  المتجر يعمل الآن على:    http://localhost:${PORT}`);
  console.log(`  لوحة تحكم الأدمن:        http://localhost:${PORT}/admin`);
  console.log('====================================================');
});
