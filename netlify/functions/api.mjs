import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "طاولة عمل ستانلس ستيل",
    category: "stainless",
    price: "حسب المقاس",
    description:
      "طاولة تحضير وتجهيز للمطاعم والمطابخ التجارية من ستانلس ستيل مقاوم للصدأ مع رف سفلي وحاجز خلفي تُفصّل حسب مقاس مساحتك.",
    image: "assets/mosaic-tables.jpg",
    pos: "70% center",
    tags: ["تفصيل خاص", "ستانلس 304", "رف سفلي"],
  },
  {
    id: 2,
    name: "مغسلة حوضين تجارية",
    category: "stainless",
    price: "حسب المقاس",
    description:
      "مغسلة ستانلس ستيل ثقيلة بحوضين عميقين وحاجز خلفي وقوائم متينة قابلة للضبط، تفصيل بأي مقاس وعدد أحواض.",
    image: "assets/cat-sinks.jpg",
    pos: "center",
    tags: ["تفصيل خاص", "مقاوم للصدأ", "حاجز خلفي"],
  },
  {
    id: 3,
    name: "وحدة أرفف تخزين 4 أدوار",
    category: "stainless",
    price: "حسب المقاس",
    description:
      "وحدة أرفف وتخزين ستانلس ستيل عالية التحمل للمطابخ المركزية والمستودعات، تفصيل حسب الطول والارتفاع المطلوب.",
    image: "assets/cat-shelves.jpg",
    pos: "center",
    tags: ["تفصيل خاص", "تحمل عالٍ", "أرجل قابلة للضبط"],
  },
];

function jsonResponse(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function hashPassword(password, salt) {
  return crypto
    .pbkdf2Sync(String(password), salt, 100000, 64, "sha512")
    .toString("hex");
}

async function getAdminConfig(store) {
  let cfg = await store.get("admin-config", { type: "json" });
  if (!cfg || !cfg.passwordHash || !cfg.secret) {
    const salt = crypto.randomBytes(16).toString("hex");
    const secret = crypto.randomBytes(32).toString("hex");
    cfg = {
      username: "admin",
      salt,
      passwordHash: hashPassword("123456", salt),
      secret,
      tokenVersion: 1,
    };
    await store.setJSON("admin-config", cfg);
  }
  return cfg;
}

function signToken(username, tokenVersion, secret) {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  const payload = Buffer.from(
    JSON.stringify({ u: username, v: tokenVersion || 1, exp })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function verifyToken(token, cfg) {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = crypto
    .createHmac("sha256", cfg.secret)
    .update(payload)
    .digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data || Date.now() > data.exp) return null;
    if ((data.v || 1) !== (cfg.tokenVersion || 1)) return null;
    return { username: data.u };
  } catch {
    return null;
  }
}

async function requireAuth(req, store) {
  const auth = req.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return null;
  const token = auth.slice(7).trim();
  const cfg = await getAdminConfig(store);
  return verifyToken(token, cfg);
}

async function getProducts(store) {
  const list = await store.get("products", { type: "json" });
  if (Array.isArray(list)) return list;
  await store.setJSON("products", DEFAULT_PRODUCTS);
  return DEFAULT_PRODUCTS;
}

async function saveImageIfBase64(imageStr, imgStore) {
  if (!imageStr || typeof imageStr !== "string") return "";
  if (!imageStr.startsWith("data:image/")) return imageStr.trim();

  const match = imageStr.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
  if (!match) throw new Error("صيغة الصورة غير مدعومة");
  const contentType = match[1];
  const buf = Buffer.from(match[2], "base64");
  const key = `img-${Date.now()}-${crypto.randomBytes(4).toString("hex")}`;
  await imgStore.set(key, buf, { metadata: { contentType } });
  return `/api/images/${key}`;
}

export default async (req) => {
  try {
    const url = new URL(req.url);
    const pathname = decodeURIComponent(url.pathname);
    const method = req.method.toUpperCase();

    const store = getStore("alghamadi-data");
    const imgStore = getStore("alghamadi-images");

    if (pathname === "/api/health" && method === "GET") {
      return jsonResponse(200, { ok: true, mode: "server", platform: "netlify" });
    }

    // Serve uploaded product images from Netlify Blobs
    const imgMatch = pathname.match(/^\/api\/images\/([a-zA-Z0-9._-]+)$/);
    if (imgMatch && method === "GET") {
      const result = await imgStore.getWithMetadata(imgMatch[1], {
        type: "arrayBuffer",
      });
      if (!result || !result.data) {
        return new Response("Not found", { status: 404 });
      }
      const contentType =
        (result.metadata && result.metadata.contentType) || "image/jpeg";
      return new Response(result.data, {
        status: 200,
        headers: {
          "Content-Type": contentType,
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }

    if (pathname === "/api/login" && method === "POST") {
      const body = await req.json();
      const cfg = await getAdminConfig(store);
      const userOk = String(body.username || "").trim() === cfg.username;
      const passHash = hashPassword(String(body.password || ""), cfg.salt);
      const passOk = crypto.timingSafeEqual(
        Buffer.from(passHash, "hex"),
        Buffer.from(cfg.passwordHash, "hex")
      );
      if (!userOk || !passOk) {
        return jsonResponse(401, {
          ok: false,
          error: "اسم المستخدم أو كلمة المرور غير صحيحة",
        });
      }
      const token = signToken(cfg.username, cfg.tokenVersion || 1, cfg.secret);
      return jsonResponse(200, { ok: true, token, username: cfg.username });
    }

    if (pathname === "/api/me" && method === "GET") {
      const session = await requireAuth(req, store);
      if (!session) return jsonResponse(401, { ok: false });
      return jsonResponse(200, { ok: true, username: session.username });
    }

    if (pathname === "/api/logout" && method === "POST") {
      return jsonResponse(200, { ok: true });
    }

    if (pathname === "/api/change-password" && method === "POST") {
      const session = await requireAuth(req, store);
      if (!session) {
        return jsonResponse(401, { ok: false, error: "يرجى تسجيل الدخول أولاً" });
      }
      const body = await req.json();
      const cfg = await getAdminConfig(store);
      const currHash = hashPassword(String(body.currentPassword || ""), cfg.salt);
      if (currHash !== cfg.passwordHash) {
        return jsonResponse(400, {
          ok: false,
          error: "كلمة المرور الحالية غير صحيحة",
        });
      }
      const newUsername =
        String(body.newUsername || cfg.username).trim() || cfg.username;
      const newPassword = String(body.newPassword || "");
      if (newPassword.length < 4) {
        return jsonResponse(400, {
          ok: false,
          error: "كلمة المرور الجديدة يجب أن تكون 4 خانات على الأقل",
        });
      }
      const newSalt = crypto.randomBytes(16).toString("hex");
      const nextVersion = (cfg.tokenVersion || 1) + 1;
      const updated = {
        ...cfg,
        username: newUsername,
        salt: newSalt,
        passwordHash: hashPassword(newPassword, newSalt),
        tokenVersion: nextVersion,
      };
      await store.setJSON("admin-config", updated);
      const newToken = signToken(newUsername, nextVersion, cfg.secret);
      return jsonResponse(200, {
        ok: true,
        username: newUsername,
        token: newToken,
      });
    }

    if (pathname === "/api/products" && method === "GET") {
      const products = await getProducts(store);
      return jsonResponse(200, { ok: true, products });
    }

    if (pathname === "/api/products" && method === "POST") {
      const session = await requireAuth(req, store);
      if (!session) {
        return jsonResponse(401, { ok: false, error: "غير مصرح — سجل الدخول أولاً" });
      }
      const body = await req.json();
      const name = String(body.name || "").trim();
      const price = String(body.price || "").trim();
      const description = String(body.description || "").trim();
      const category = body.category === "stainless" ? "stainless" : "ready";
      const tags = Array.isArray(body.tags)
        ? body.tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 4)
        : [];
      if (!name) return jsonResponse(400, { ok: false, error: "اسم المنتج مطلوب" });
      if (!price) return jsonResponse(400, { ok: false, error: "سعر المنتج مطلوب" });

      const imagePath = await saveImageIfBase64(body.image, imgStore);
      if (!imagePath) {
        return jsonResponse(400, { ok: false, error: "صورة المنتج مطلوبة" });
      }

      const products = await getProducts(store);
      const nextId =
        products.reduce((m, p) => Math.max(m, Number(p.id) || 0), 0) + 1;
      const item = {
        id: nextId,
        name,
        nameEn: String(body.nameEn || "").trim(),
        category,
        price,
        description,
        descriptionEn: String(body.descriptionEn || "").trim(),
        image: imagePath,
        pos: "center",
        tags,
      };
      products.push(item);
      await store.setJSON("products", products);
      return jsonResponse(201, { ok: true, product: item });
    }

    const prodMatch = pathname.match(/^\/api\/products\/(\d+)$/);
    if (prodMatch && method === "PUT") {
      const session = await requireAuth(req, store);
      if (!session) {
        return jsonResponse(401, { ok: false, error: "غير مصرح — سجل الدخول أولاً" });
      }
      const id = Number(prodMatch[1]);
      const body = await req.json();
      const products = await getProducts(store);
      const idx = products.findIndex((p) => Number(p.id) === id);
      if (idx === -1) {
        return jsonResponse(404, { ok: false, error: "المنتج غير موجود" });
      }
      const existing = products[idx];
      const newImage = body.image
        ? await saveImageIfBase64(body.image, imgStore)
        : existing.image;

      products[idx] = {
        ...existing,
        name: String(body.name ?? existing.name).trim() || existing.name,
        nameEn: String(body.nameEn ?? existing.nameEn ?? "").trim(),
        price: String(body.price ?? existing.price).trim() || existing.price,
        description: String(
          body.description ?? existing.description ?? ""
        ).trim(),
        descriptionEn: String(
          body.descriptionEn ?? existing.descriptionEn ?? ""
        ).trim(),
        category:
          body.category === "stainless"
            ? "stainless"
            : body.category === "ready"
            ? "ready"
            : existing.category,
        image: newImage || existing.image,
        tags: Array.isArray(body.tags)
          ? body.tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 4)
          : existing.tags || [],
      };
      await store.setJSON("products", products);
      return jsonResponse(200, { ok: true, product: products[idx] });
    }

    if (prodMatch && method === "DELETE") {
      const session = await requireAuth(req, store);
      if (!session) {
        return jsonResponse(401, { ok: false, error: "غير مصرح — سجل الدخول أولاً" });
      }
      const id = Number(prodMatch[1]);
      const products = await getProducts(store);
      const idx = products.findIndex((p) => Number(p.id) === id);
      if (idx === -1) {
        return jsonResponse(404, { ok: false, error: "المنتج غير موجود" });
      }
      const [removed] = products.splice(idx, 1);
      if (removed.image && removed.image.startsWith("/api/images/")) {
        const key = removed.image.replace("/api/images/", "");
        try {
          await imgStore.delete(key);
        } catch {}
      }
      await store.setJSON("products", products);
      return jsonResponse(200, { ok: true });
    }

    return jsonResponse(404, { ok: false, error: "المسار غير موجود" });
  } catch (err) {
    return jsonResponse(500, {
      ok: false,
      error: err.message || "خطأ داخلي في الخادم",
    });
  }
};

export const config = {
  path: ["/api/*", "/api/products/:id", "/api/images/:key"],
};
