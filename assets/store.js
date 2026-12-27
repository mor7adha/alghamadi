/**
 * Shared Store Adapter (works seamlessly with Node server.js OR direct browser file:// opening)
 */
(function () {
  const LS_PRODUCTS_KEY = 'alghamadi_products_v2';
  const LS_ADMIN_KEY = 'alghamadi_admin_creds_v1';
  const LS_TOKEN_KEY = 'alghamadi_admin_token_v1';

  // Default products: ONLY custom stainless steel fabrication items (اشياء التفصيل فقط)
  const DEFAULT_PRODUCTS = [
    {
      id: 1,
      name: 'طاولة عمل ستانلس ستيل',
      category: 'stainless',
      price: 'حسب المقاس',
      description: 'طاولة تحضير وتجهيز للمطاعم والمطابخ التجارية من ستانلس ستيل مقاوم للصدأ مع رف سفلي وحاجز خلفي تُفصّل حسب مقاس مساحتك.',
      image: 'assets/mosaic-tables.jpg',
      pos: '70% center',
      tags: ['تفصيل خاص', 'ستانلس 304', 'رف سفلي'],
    },
    {
      id: 2,
      name: 'مغسلة حوضين تجارية',
      category: 'stainless',
      price: 'حسب المقاس',
      description: 'مغسلة ستانلس ستيل ثقيلة بحوضين عميقين وحاجز خلفي وقوائم متينة قابلة للضبط، تفصيل بأي مقاس وعدد أحواض.',
      image: 'assets/cat-sinks.jpg',
      pos: 'center',
      tags: ['تفصيل خاص', 'مقاوم للصدأ', 'حاجز خلفي'],
    },
    {
      id: 3,
      name: 'وحدة أرفف تخزين 4 أدوار',
      category: 'stainless',
      price: 'حسب المقاس',
      description: 'وحدة أرفف وتخزين ستانلس ستيل عالية التحمل للمطابخ المركزية والمستودعات، تفصيل حسب الطول والارتفاع المطلوب.',
      image: 'assets/cat-shelves.jpg',
      pos: 'center',
      tags: ['تفصيل خاص', 'تحمل عالٍ', 'أرجل قابلة للضبط'],
    },
  ];

  let modePromise = null;

  async function detectMode() {
    if (modePromise) return modePromise;
    modePromise = (async () => {
      if (window.location.protocol === 'file:') return 'local';
      try {
        const res = await fetch('/api/health', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data && data.ok && data.mode === 'server') return 'server';
        }
      } catch (_) {}
      return 'local';
    })();
    return modePromise;
  }

  function getLocalProducts() {
    try {
      const raw = localStorage.getItem(LS_PRODUCTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    localStorage.setItem(LS_PRODUCTS_KEY, JSON.stringify(DEFAULT_PRODUCTS));
    return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  }

  function saveLocalProducts(list) {
    localStorage.setItem(LS_PRODUCTS_KEY, JSON.stringify(list));
  }

  function getLocalCreds() {
    try {
      const raw = localStorage.getItem(LS_ADMIN_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { username: 'admin', password: '123456' };
  }

  function getToken() {
    return localStorage.getItem(LS_TOKEN_KEY) || '';
  }

  function setToken(token) {
    if (token) localStorage.setItem(LS_TOKEN_KEY, token);
    else localStorage.removeItem(LS_TOKEN_KEY);
  }

  async function getProducts() {
    const mode = await detectMode();
    if (mode === 'server') {
      const res = await fetch('/api/products', { cache: 'no-store' });
      const data = await res.json();
      if (data && Array.isArray(data.products)) {
        // Mirror to localStorage so even opening file:// later sees latest state on same browser
        try { saveLocalProducts(data.products); } catch (_) {}
        return data.products;
      }
    }
    return getLocalProducts();
  }

  async function login(username, password) {
    const mode = await detectMode();
    if (mode === 'server') {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'بيانات الدخول غير صحيحة');
      setToken(data.token);
      return { username: data.username, mode };
    }
    const creds = getLocalCreds();
    if (String(username).trim() !== creds.username || String(password) !== creds.password) {
      throw new Error('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
    const token = 'local_' + Date.now();
    setToken(token);
    return { username: creds.username, mode };
  }

  async function checkSession() {
    const token = getToken();
    if (!token) return null;
    const mode = await detectMode();
    if (mode === 'server') {
      if (token.startsWith('local_')) return null;
      const res = await fetch('/api/me', {
        headers: { Authorization: 'Bearer ' + token },
      });
      if (!res.ok) {
        setToken('');
        return null;
      }
      const data = await res.json();
      return { username: data.username, mode };
    }
    const creds = getLocalCreds();
    return { username: creds.username, mode };
  }

  async function logout() {
    const mode = await detectMode();
    const token = getToken();
    if (mode === 'server' && token) {
      try {
        await fetch('/api/logout', {
          method: 'POST',
          headers: { Authorization: 'Bearer ' + token },
        });
      } catch (_) {}
    }
    setToken('');
  }

  async function changePassword(currentPassword, newUsername, newPassword) {
    const mode = await detectMode();
    if (mode === 'server') {
      const res = await fetch('/api/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + getToken(),
        },
        body: JSON.stringify({ currentPassword, newUsername, newPassword }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'تعذر تحديث بيانات الدخول');
      if (data.token) setToken(data.token);
      return data;
    }
    const creds = getLocalCreds();
    if (String(currentPassword) !== creds.password) {
      throw new Error('كلمة المرور الحالية غير صحيحة');
    }
    if (!newPassword || String(newPassword).length < 4) {
      throw new Error('كلمة المرور الجديدة يجب أن تكون 4 خانات على الأقل');
    }
    const updated = {
      username: String(newUsername || creds.username).trim() || creds.username,
      password: String(newPassword),
    };
    localStorage.setItem(LS_ADMIN_KEY, JSON.stringify(updated));
    return { ok: true, username: updated.username };
  }

  async function addProduct(payload) {
    const mode = await detectMode();
    if (mode === 'server') {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + getToken(),
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'تعذر حفظ المنتج');
      return data.product;
    }
    const list = getLocalProducts();
    const nextId = list.reduce((m, p) => Math.max(m, Number(p.id) || 0), 0) + 1;
    const item = {
      id: nextId,
      name: String(payload.name || '').trim(),
      nameEn: String(payload.nameEn || '').trim(),
      category: payload.category === 'stainless' ? 'stainless' : 'ready',
      price: String(payload.price || '').trim(),
      description: String(payload.description || '').trim(),
      descriptionEn: String(payload.descriptionEn || '').trim(),
      image: payload.image,
      pos: 'center',
      tags: Array.isArray(payload.tags) ? payload.tags : [],
    };
    list.push(item);
    saveLocalProducts(list);
    return item;
  }

  async function updateProduct(id, payload) {
    const mode = await detectMode();
    if (mode === 'server') {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + getToken(),
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'تعذر تعديل المنتج');
      return data.product;
    }
    const list = getLocalProducts();
    const idx = list.findIndex((p) => Number(p.id) === Number(id));
    if (idx === -1) throw new Error('المنتج غير موجود');
    list[idx] = {
      ...list[idx],
      name: String(payload.name ?? list[idx].name).trim(),
      nameEn: String(payload.nameEn ?? list[idx].nameEn ?? '').trim(),
      price: String(payload.price ?? list[idx].price).trim(),
      description: String(payload.description ?? list[idx].description ?? '').trim(),
      descriptionEn: String(payload.descriptionEn ?? list[idx].descriptionEn ?? '').trim(),
      category: payload.category || list[idx].category,
      image: payload.image || list[idx].image,
      tags: Array.isArray(payload.tags) ? payload.tags : list[idx].tags || [],
    };
    saveLocalProducts(list);
    return list[idx];
  }

  async function deleteProduct(id) {
    const mode = await detectMode();
    if (mode === 'server') {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: 'Bearer ' + getToken() },
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'تعذر حذف المنتج');
      return true;
    }
    const list = getLocalProducts().filter((p) => Number(p.id) !== Number(id));
    saveLocalProducts(list);
    return true;
  }

  /**
   * Compress uploaded File into crisp dataURL (max 1000px, quality 0.84)
   */
  function compressImageFile(file, maxDim = 1000, quality = 0.84) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('تعذر قراءة ملف الصورة'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('الملف المختار ليس صورة صالحة'));
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  window.AlghamadiStore = {
    detectMode,
    getProducts,
    login,
    checkSession,
    logout,
    changePassword,
    addProduct,
    updateProduct,
    deleteProduct,
    compressImageFile,
  };
})();
