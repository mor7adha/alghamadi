/**
 * Bilingual AR (RTL) / EN (LTR) localization for alghamdi.store
 */
(function () {
  const STORAGE_KEY = 'alghamadi_lang';

  const DICT = {
    ar: {
      pageTitle: 'مؤسسة علي يوسف الغامدي للتجارة | تفصيل ستانلس ستيل (استيل) وتجهيز المطاعم في حراج الصواريخ بجدة',
      pageDesc: 'أفضل محل تفصيل ستانلس ستيل (استيل 304) وتجهيز مطاعم في حراج الصواريخ بجدة — مؤسسة علي يوسف الغامدي للتجارة، سوق التوفير، حي المحجر، باب (9)، محل (29-31-159). طاولات عمل، مغاسل، أرفف، وأدوات مطبخ جملة وتجزئة. واتساب 0569164589.',
      langSwitch: 'EN',
      langSwitchLabel: 'Switch to English',

      brandName: 'علي يوسف الغامدي',
      brandSub: 'للتجارة والستانلس ستيل',
      navCategories: 'الأقسام',
      navProducts: 'المنتجات',
      navCustom: 'التفصيل',
      navSteps: 'خطوات العمل',
      navContact: 'تواصل معنا',
      whatsappBtn: 'واتساب',
      callLabel: 'اتصال',
      cartLabel: 'سلة الطلبات',
      menuLabel: 'القائمة',

      heroEyebrow: 'جملة · تجزئة · تفصيل',
      heroTitle: 'شريكك المتكامل لتجهيز المطاعم والمطابخ وتفصيل الستانلس ستيل',
      heroDesc: 'أدوات ومعدات جاهزة، وتصنيع دقيق لجميع أعمال الفولاذ حسب المقاس — حراج الصواريخ، سوق التوفير، جدة.',
      heroCtaQuote: 'اطلب تفصيل أو عرض سعر',
      heroCtaBrowse: 'تصفح المنتجات',

      glass1Title: 'تفصيل بمقاسات دقيقة',
      glass1Sub: 'حسب مساحة مطبخك',
      glass2Title: 'جودة فولاذ عالية',
      glass2Sub: 'مقاوم للصدأ والحرارة',
      glass3Title: 'جملة وتجزئة',
      glass3Sub: 'للمطاعم والفنادق والأفراد',

      catEyebrow: 'الأقسام',
      catTitleHtml: 'اختر ما يناسب<br class="hidden sm:block" /> مطبخك أو مطعمك',
      catAllBtn: 'كل المنتجات',
      cat1Title: 'طاولات عمل',
      cat2Title: 'مغاسل وأحواض',
      cat3Title: 'أرفف ووحدات تخزين',
      cat4Title: 'قدور وصاجات',
      cat5Title: 'ضيافة وبوفيهات',
      catSubCustom: 'تفصيل حسب المقاس',
      catSubReady: 'جملة وتجزئة',

      storeEyebrow: 'المتجر',
      storeTitle: 'المنتجات والمعدات',
      tabAll: 'الكل',
      tabStainless: 'تفصيل ستانلس',
      tabReady: 'معدات جاهزة',
      emptyCatTitle: 'لا توجد منتجات مضافة في هذا القسم حالياً',
      emptyCatDesc: 'تواصل معنا مباشرة عبر الواتساب للاستفسار عن المنتجات المتوفرة في المعرض وأسعار الجملة والتجزئة.',
      emptyCatShowAll: 'عرض كل المتاح',
      emptyCatWa: 'تواصل عبر واتساب',
      addToCart: 'أضف للسلة',
      quickAskTitle: 'استفسار واتساب',

      trust1Title: 'جودة مضمونة',
      trust1Desc: 'خامات ستانلس ستيل متينة وتشطيب نظيف.',
      trust2Title: 'مقاسات حسب الطلب',
      trust2Desc: 'نصنع القطعة على أبعاد مساحتك بالضبط.',
      trust3Title: 'رد سريع على الواتساب',
      trust3DescHtml: 'عرض سعر واستفسارات على <span dir="ltr">0569164589</span>.',
      trust4Title: 'تسليم وتركيب',
      trust4Desc: 'نسلّم ونركّب القطع جاهزة للاستخدام.',

      bpReal: 'التصنيع الفعلي',
      bpDraw: 'المخطط والمقاسات',
      customEyebrow: 'تفصيل حسب الطلب',
      customTitle: 'من المخطط إلى التسليم',
      customDesc: 'أرسل المقاسات وسيصلك عرض السعر على الواتساب.',
      opt1: 'طاولة عمل ستانلس ستيل',
      opt2: 'مغسلة / حوض ستانلس ستيل',
      opt3: 'أرفف ووحدات تخزين',
      opt4: 'تجهيز مطبخ مطعم كامل',
      opt5: 'تفصيل خاص آخر',
      customDetailsPh: 'المقاسات والتفاصيل — مثال: 200 × 70 × 85 سم مع رف سفلي',
      customNamePh: 'الاسم أو اسم المطعم (اختياري)',
      customSubmit: 'إرسال الطلب عبر واتساب',

      stepsEyebrow: 'خطوات العمل',
      stepsTitle: 'أربع خطوات بسيطة',
      step1Title: 'تواصل',
      step1Desc: 'واتساب أو اتصال أو زيارة المحل.',
      step2Title: 'رفع المقاسات',
      step2Desc: 'نحدد الأبعاد والخامة ونرسل السعر.',
      step3Title: 'التصنيع والتجهيز',
      step3Desc: 'تنفيذ دقيق وتشطيب ستانلس نظيف.',
      step4Title: 'التسليم والتركيب',
      step4Desc: 'جاهز للاستخدام مباشرة.',

      faqEyebrow: 'الأسئلة الشائعة',
      faqTitle: 'كل ما تحتاج معرفته عن التفصيل والتجهيز',
      faq1Q: 'فين أحصل محل يسوي تفصيل استيل (ستانلس ستيل) في حراج الصواريخ بجدة؟',
      faq1A: 'مؤسسة علي يوسف الغامدي للتجارة تقع في حراج الصواريخ بجدة داخل سوق التوفير (حي المحجر، باب رقم 9، محل رقم 29-31-159)، ونفصّل جميع أعمال الستانلس ستيل 304 (الاستيل) حسب المقاس مثل طاولات العمل والتحضير، مغاسل وأحواض المطاعم، وأرفف التخزين مع تجهيز المطابخ التجارية الكاملة. للتواصل واتساب: 0569164589.',
      faq2Q: 'هل البيع لديكم بالجملة أم بالتجزئة؟',
      faq2A: 'نوفر البيع بالجملة والتجزئة معاً؛ نخدم أصحاب المطاعم والكافيهات والفنادق والمطابخ المركزية والسحابية بأسعار الجملة وتجهيز المشاريع، كما نخدم الأفراد بالتجزئة في معرضنا بسوق التوفير في حراج الصواريخ بجدة.',
      faq3Q: 'ما نوع الستانلس ستيل المستخدم في طاولات ومغاسل المطاعم؟',
      faq3A: 'نستخدم خامات ستانلس ستيل 304 الغذائي المقاوم للصدأ والرطوبة والحرارة العالية، مع لحام نظيف وزوايا دقيقة وتشطيب مصقول يسهل تنظيفه ويتحمل ضغط العمل اليومي في المطابخ التجارية.',
      faq4Q: 'أين يقع موقع مؤسسة علي يوسف الغامدي للتجارة في حراج الصواريخ بجدة؟',
      faq4AHtml: 'يقع معرضنا في جدة، حراج الصواريخ، سوق التوفير (حي المحجر 22425)، باب رقم (9)، محل رقم (29-31-159)، ويمكن الوصول إلينا مباشرة عبر خرائط جوجل أو التواصل على الجوال والواتساب <span dir="ltr" class="font-medium text-charcoal">0569164589</span>.',
      faq5Q: 'كيف أطلب تفصيل ستانلس ستيل أو عرض سعر لتجهيز مطعم؟',
      faq5AHtml: 'يمكنك التواصل معنا مباشرة عبر الواتساب على الرقم <span dir="ltr" class="font-medium text-charcoal">0569164589</span> أو عبر نموذج طلب التفصيل في الموقع؛ أرسل لنا نوع القطعة والمقاسات التقريبية وسنحدد المواصفات والسعر ثم نبدأ التصنيع حتى التسليم والتركيب.',
      faq6Q: 'هل توفرون أدوات المطبخ ومعدات البوفيهات والضيافة الجاهزة؟',
      faq6A: 'نعم، بالإضافة إلى قسم التفصيل، نوفر تشكيلة واسعة من أدوات المطبخ ومعدات المطاعم الجاهزة مثل القدور الثقيلة، صاجات الطبخ والشواء، صواني التقديم، وسخانات ومعدات البوفيهات والضيافة.',

      contactEyebrow: 'تواصل معنا',
      contactTitle: 'جاهزين نجهّز مطبخك',
      phoneLabel: 'الجوال / واتساب',
      addressLabel: 'العنوان',
      addressText: 'جدة، حراج الصواريخ، سوق التوفير، باب رقم (9)، محل رقم (29-31-159)',
      btnWaChat: 'محادثة واتساب',
      btnCall: 'اتصال مباشر',
      btnMap: 'فتح الخريطة',

      footerBrand: 'مؤسسة علي يوسف الغامدي للتجارة',
      footerAddress: 'جدة، حراج الصواريخ، سوق التوفير، باب رقم (9)، محل رقم (29-31-159)',
      footerLocalGuide: 'تفصيل استيل حراج الصواريخ جدة',

      cartTitlePrefix: 'سلة الطلب',
      cartSubtitle: 'تُرسل مباشرة عبر الواتساب',
      cartEmpty: 'السلة فارغة — أضف منتجات من المتجر.',
      cartCheckout: 'إرسال الطلب عبر واتساب',
      cartClear: 'إفراغ السلة',
      closeLabel: 'إغلاق',

      waGreeting: 'السلام عليكم مؤسسة علي يوسف الغامدي للتجارة',
      waAskPrefix: 'السلام عليكم مؤسسة علي يوسف الغامدي للتجارة، أرغب بالاستفسار عن:',
      waOrderHeader: 'السلام عليكم مؤسسة علي يوسف الغامدي للتجارة، أرغب بطلب:\n\n',
      waQty: 'الكمية',
      waOrderFooter: '\nيرجى إفادتي بالسعر والتوفر.',
      waCustomHeader: 'السلام عليكم مؤسسة علي يوسف الغامدي للتجارة، أرغب بطلب تفصيل / عرض سعر:\n\n',
      waNameLabel: 'الاسم',
      waTypeLabel: 'نوع العمل',
      waDetailsLabel: 'المقاسات والتفاصيل',
    },

    en: {
      pageTitle: 'Ali Yousef Alghamdi Trading Est. | Custom Stainless Steel & Restaurant Equipment — Haraj Al-Sawarikh, Jeddah',
      pageDesc: 'Ali Yousef Alghamdi Trading Est. in Haraj Al-Sawarikh, Jeddah (Al-Tawfeer Market, Al-Mahjar, Gate 9, Shop 29-31-159): Custom 304 stainless steel fabrication — work tables, sinks, shelving — and wholesale/retail restaurant & kitchen equipment. WhatsApp +966569164589.',
      langSwitch: 'عربي',
      langSwitchLabel: 'التبديل إلى العربية',

      brandName: 'Ali Yousef Alghamdi',
      brandSub: 'Trading & Stainless Steel',
      navCategories: 'Categories',
      navProducts: 'Products',
      navCustom: 'Custom Work',
      navSteps: 'How It Works',
      navContact: 'Contact',
      whatsappBtn: 'WhatsApp',
      callLabel: 'Call Us',
      cartLabel: 'Order Cart',
      menuLabel: 'Menu',

      heroEyebrow: 'WHOLESALE · RETAIL · CUSTOM',
      heroTitle: 'Your Complete Partner for Restaurant Kitchens & Custom Stainless Steel',
      heroDesc: 'Ready-to-ship kitchenware and precision custom stainless steel fabrication — Haraj Al-Sawarikh, Al-Tawfeer Market, Jeddah.',
      heroCtaQuote: 'Request Custom Quote',
      heroCtaBrowse: 'Browse Products',

      glass1Title: 'Precision Custom Sizing',
      glass1Sub: 'Tailored to your kitchen layout',
      glass2Title: 'Grade 304 Stainless Steel',
      glass2Sub: 'Rust & heat resistant finish',
      glass3Title: 'Wholesale & Retail',
      glass3Sub: 'For restaurants, hotels & homes',

      catEyebrow: 'CATEGORIES',
      catTitleHtml: 'Find the right setup<br class="hidden sm:block" /> for your kitchen',
      catAllBtn: 'All Products',
      cat1Title: 'Work Tables',
      cat2Title: 'Sinks & Basins',
      cat3Title: 'Shelving & Storage',
      cat4Title: 'Pots & Griddles',
      cat5Title: 'Buffet & Hospitality',
      catSubCustom: 'Custom sizing',
      catSubReady: 'Wholesale & retail',

      storeEyebrow: 'STORE',
      storeTitle: 'Products & Equipment',
      tabAll: 'All',
      tabStainless: 'Custom Stainless',
      tabReady: 'Ready Equipment',
      emptyCatTitle: 'No products listed in this category yet',
      emptyCatDesc: 'Message us directly on WhatsApp to inquire about available showroom stock and wholesale pricing.',
      emptyCatShowAll: 'View All Available',
      emptyCatWa: 'Chat on WhatsApp',
      addToCart: 'Add to Cart',
      quickAskTitle: 'Ask on WhatsApp',

      trust1Title: 'Guaranteed Quality',
      trust1Desc: 'Heavy-duty stainless steel with clean precision welds.',
      trust2Title: 'Made to Measure',
      trust2Desc: 'Every unit fabricated to your exact dimensions.',
      trust3Title: 'Fast WhatsApp Response',
      trust3DescHtml: 'Quotes and inquiries at <span dir="ltr">0569164589</span>.',
      trust4Title: 'Delivery & Setup',
      trust4Desc: 'Delivered and installed ready for immediate operation.',

      bpReal: 'Finished Fabrication',
      bpDraw: 'Blueprint & Specs',
      customEyebrow: 'CUSTOM FABRICATION',
      customTitle: 'From Blueprint to Delivery',
      customDesc: 'Send your dimensions and receive a quote directly on WhatsApp.',
      opt1: 'Stainless Steel Work Table',
      opt2: 'Commercial Stainless Sink / Basin',
      opt3: 'Stainless Shelving & Storage Unit',
      opt4: 'Full Restaurant Kitchen Setup',
      opt5: 'Other Custom Fabrication',
      customDetailsPh: 'Dimensions & details — e.g., 200 × 70 × 85 cm with bottom shelf',
      customNamePh: 'Your name or restaurant name (optional)',
      customSubmit: 'Send Request via WhatsApp',

      stepsEyebrow: 'HOW IT WORKS',
      stepsTitle: 'Four Simple Steps',
      step1Title: 'Contact Us',
      step1Desc: 'WhatsApp, phone call, or visit our showroom.',
      step2Title: 'Measurements',
      step2Desc: 'We confirm dimensions, grade, and pricing.',
      step3Title: 'Fabrication',
      step3Desc: 'Precision cutting, welding, and polished finish.',
      step4Title: 'Delivery & Install',
      step4Desc: 'Delivered ready for immediate kitchen use.',

      faqEyebrow: 'FAQ',
      faqTitle: 'Everything About Custom Work & Supply',
      faq1Q: 'Where can I find a custom stainless steel fabrication shop in Haraj Al-Sawarikh, Jeddah?',
      faq1A: 'Ali Yousef Alghamdi Trading Est. is located inside Haraj Al-Sawarikh in Jeddah (Al-Tawfeer Market, Al-Mahjar, Gate 9, Shop 29-31-159). We custom-fabricate 304 stainless steel prep work tables, commercial sinks, shelving units, and complete restaurant kitchens. WhatsApp: 0569164589.',
      faq2Q: 'Do you sell wholesale or retail?',
      faq2A: 'We offer both wholesale and retail. We supply restaurants, cafes, hotels, central kitchens, and cloud kitchens at project/wholesale rates, as well as retail customers at our Al-Tawfeer Market showroom in Haraj Al-Sawarikh, Jeddah.',
      faq3Q: 'What grade of stainless steel do you use for tables and sinks?',
      faq3A: 'We use food-grade 304 stainless steel that resists rust, moisture, and high heat, finished with clean welds and smooth corners built for heavy daily commercial kitchen use.',
      faq4Q: 'Where is Ali Yousef Alghamdi Trading Est. located in Haraj Al-Sawarikh, Jeddah?',
      faq4AHtml: 'Our showroom is located in Jeddah, Haraj Al-Sawarikh, Al-Tawfeer Market (Al-Mahjar 22425), Gate (9), Shop (29-31-159). You can reach us via Google Maps or call/WhatsApp <span dir="ltr" class="font-medium text-charcoal">0569164589</span>.',
      faq5Q: 'How can I request a custom stainless steel quote or restaurant setup?',
      faq5AHtml: 'Message us directly on WhatsApp at <span dir="ltr" class="font-medium text-charcoal">0569164589</span> or use the custom order form above with your item type and approximate measurements. We will confirm specifications and pricing promptly.',
      faq6Q: 'Do you supply ready cookware, buffet, and hospitality equipment?',
      faq6A: 'Yes. Alongside custom fabrication, we carry commercial cookware including heavy-duty pots, flat griddles, serving trays, and buffet chafing dishes for hospitality and catering.',

      contactEyebrow: 'CONTACT US',
      contactTitle: 'Ready to Equip Your Kitchen',
      phoneLabel: 'Phone / WhatsApp',
      addressLabel: 'Address',
      addressText: 'Jeddah, Haraj Al-Sawarikh, Al-Tawfeer Market, Gate (9), Shop (29-31-159)',
      btnWaChat: 'WhatsApp Chat',
      btnCall: 'Call Directly',
      btnMap: 'Open Map',

      footerBrand: 'Ali Yousef Alghamdi Trading Est.',
      footerAddress: 'Jeddah, Haraj Al-Sawarikh, Al-Tawfeer Market, Gate (9), Shop (29-31-159)',
      footerLocalGuide: 'Haraj Al-Sawarikh Stainless Steel Guide',

      cartTitlePrefix: 'Order Cart',
      cartSubtitle: 'Sent directly via WhatsApp',
      cartEmpty: 'Your cart is empty — add items from the store.',
      cartCheckout: 'Send Order via WhatsApp',
      cartClear: 'Clear Cart',
      closeLabel: 'Close',

      waGreeting: 'Hello Ali Yousef Alghamdi Trading Est.',
      waAskPrefix: 'Hello Ali Yousef Alghamdi Trading Est., I would like to inquire about:',
      waOrderHeader: 'Hello Ali Yousef Alghamdi Trading Est., I would like to order:\n\n',
      waQty: 'Qty',
      waOrderFooter: '\nPlease let me know pricing and availability.',
      waCustomHeader: 'Hello Ali Yousef Alghamdi Trading Est., I would like to request a custom quote:\n\n',
      waNameLabel: 'Name',
      waTypeLabel: 'Work Type',
      waDetailsLabel: 'Dimensions & Details',
    },
  };

  // Built-in English translations for default fabrication products (IDs 1-3)
  const DEFAULT_PRODUCT_EN = {
    1: {
      name: 'Stainless Steel Work Table',
      price: 'Custom Size',
      description: 'Heavy-duty commercial prep table crafted from rust-resistant 304 stainless steel with bottom shelf and rear backsplash, custom-built to fit your kitchen.',
      tags: ['Custom Made', '304 Stainless', 'Bottom Shelf'],
    },
    2: {
      name: 'Commercial Double-Bowl Sink',
      price: 'Custom Size',
      description: 'Heavy-duty double-bowl stainless steel restaurant sink with rear splashback and adjustable sturdy legs, custom-sized for any kitchen layout.',
      tags: ['Custom Made', 'Rust Resistant', 'Backsplash'],
    },
    3: {
      name: '4-Tier Stainless Shelving Unit',
      price: 'Custom Size',
      description: 'High-capacity stainless steel storage shelving unit built for central kitchens and food storage rooms, tailored to your height and length.',
      tags: ['Custom Made', 'Heavy Duty', 'Adjustable Feet'],
    },
  };

  function translatePrice(price, lang) {
    const s = String(price || '').trim();
    if (lang !== 'en') return s;
    if (s === 'حسب المقاس') return 'Custom Size';
    if (s === 'اطلب السعر' || s === 'تواصل للسعر') return 'Request Price';
    return s.replace(/ر\.س|ريال/g, 'SAR');
  }

  function translateTag(tag, lang) {
    if (lang !== 'en') return tag;
    const map = {
      'تفصيل خاص': 'Custom Made',
      'ستانلس 304': '304 Stainless',
      'رف سفلي': 'Bottom Shelf',
      'مقاوم للصدأ': 'Rust Resistant',
      'حاجز خلفي': 'Backsplash',
      'تحمل عالٍ': 'Heavy Duty',
      'أرجل قابلة للضبط': 'Adjustable Feet',
      'متوفر': 'In Stock',
      'جملة وتجزئة': 'Wholesale & Retail',
    };
    return map[tag] || tag;
  }

  function localizeProduct(p, lang) {
    if (lang !== 'en') return p;
    const fallback = DEFAULT_PRODUCT_EN[Number(p.id)];
    return {
      ...p,
      name: p.nameEn || (fallback && fallback.name) || p.name,
      description: p.descriptionEn || (fallback && fallback.description) || p.description,
      price: p.priceEn || (fallback && fallback.price) || translatePrice(p.price, 'en'),
      tags: Array.isArray(p.tagsEn) && p.tagsEn.length
        ? p.tagsEn
        : fallback && (!p.tags || p.tags.length === fallback.tags.length)
        ? fallback.tags
        : (Array.isArray(p.tags) ? p.tags.map((t) => translateTag(t, 'en')) : []),
    };
  }

  function getInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('lang');
      if (q === 'en' || q === 'ar') {
        localStorage.setItem(STORAGE_KEY, q);
        return q;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ar') return saved;
    } catch (_) {}
    return 'ar';
  }

  let currentLang = getInitialLang();

  function t(key) {
    return (DICT[currentLang] && DICT[currentLang][key]) || DICT.ar[key] || '';
  }

  function applyDirectionAndDom(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';
    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (_) {}

    const isEn = currentLang === 'en';
    document.documentElement.lang = isEn ? 'en' : 'ar';
    document.documentElement.dir = isEn ? 'ltr' : 'rtl';
    document.title = t('pageTitle');

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', t('pageDesc'));

    // Text bindings
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (DICT[currentLang][key] !== undefined) el.textContent = DICT[currentLang][key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (DICT[currentLang][key] !== undefined) el.innerHTML = DICT[currentLang][key];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const key = el.getAttribute('data-i18n-ph');
      if (DICT[currentLang][key] !== undefined) el.setAttribute('placeholder', DICT[currentLang][key]);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (DICT[currentLang][key] !== undefined) el.setAttribute('aria-label', DICT[currentLang][key]);
    });

    // Update custom select option labels & values cleanly
    const sel = document.getElementById('custom-type');
    if (sel) {
      const keys = ['opt1', 'opt2', 'opt3', 'opt4', 'opt5'];
      Array.from(sel.options).forEach((opt, i) => {
        if (keys[i]) {
          opt.textContent = t(keys[i]);
          opt.value = t(keys[i]);
        }
      });
    }

    // Flip hero image & horizontal gradient so dark calm area always sits behind text
    const heroImg = document.getElementById('hero-bg-img');
    if (heroImg) heroImg.style.transform = isEn ? 'scaleX(1)' : 'scaleX(-1)';
    const heroGrad = document.getElementById('hero-side-grad');
    if (heroGrad) {
      heroGrad.classList.toggle('bg-gradient-to-l', !isEn);
      heroGrad.classList.toggle('bg-gradient-to-r', isEn);
    }

    // Flip directional arrows in LTR
    document.querySelectorAll('.dir-arrow').forEach((svg) => {
      svg.style.transform = isEn ? 'scaleX(-1)' : '';
    });

    // Flip floating WhatsApp corner & cart badge side
    const floatWa = document.getElementById('floating-wa');
    if (floatWa) {
      floatWa.classList.toggle('left-5', !isEn);
      floatWa.classList.toggle('right-5', isEn);
    }
    const cartPanel = document.getElementById('cart-panel');
    if (cartPanel) {
      cartPanel.classList.toggle('left-0', !isEn);
      cartPanel.classList.toggle('right-0', isEn);
    }

    // Update embedded map language
    const mapFrame = document.getElementById('store-map-iframe');
    if (mapFrame) {
      const targetSrc = `https://maps.google.com/maps?q=21.4161875,39.2033125&hl=${isEn ? 'en' : 'ar'}&z=17&output=embed`;
      if (mapFrame.getAttribute('src') !== targetSrc) {
        mapFrame.setAttribute('src', targetSrc);
      }
    }

    // Notify page renderers (products & cart)
    if (typeof window.onLanguageChanged === 'function') {
      window.onLanguageChanged(currentLang);
    }
  }

  function toggleLang() {
    applyDirectionAndDom(currentLang === 'ar' ? 'en' : 'ar');
  }

  window.AlghamadiI18n = {
    t,
    getLang: () => currentLang,
    setLang: applyDirectionAndDom,
    toggleLang,
    localizeProduct,
    init: () => applyDirectionAndDom(currentLang),
  };
})();
