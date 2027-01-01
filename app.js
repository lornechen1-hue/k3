const API_URL = 'https://api.sheetbest.com/sheets/c82bb7a0-7a41-4e0f-887a-b263eed4660c';
const PAGE_SIZE = 24;

const DEFAULT_STYLES = [
    { slug: 'british', name_zh: '英伦', name_en: 'BRITISH EDIT' },
    { slug: 'street', name_zh: '美式街头', name_en: 'STREET EDIT' },
    { slug: 'subculture', name_zh: '亚文化', name_en: 'SUBCULTURE EDIT' },
    { slug: 'oldmoney', name_zh: '老钱', name_en: 'OLD MONEY EDIT' },
    { slug: 'gorpcore', name_zh: '户外机能', name_en: 'GORPCORE EDIT' }
];

const EN = {
    online: "Online", buyingGuide: "Buying Guide",
    bannerTitle1: "Register to get", bannerTitle2: "Coupons",
    bannerSub: "New user exclusive · Limited time · Sitewide",
    searchPlaceholder: "🔍 Search product names...",
    priceRange: "Price Range ($)", btnFilter: "Filter", btnReset: "Reset",
    catAll: "ALL", catShoes: "SHOES", catBoots: "BOOTS", catShorts: "SHORTS", catPants: "PANTS",
    catShirts: "SHIRTS", catTshirt: "T-SHIRTS", catLongSleeve: "LONG SLEEVE", catSweater: "SWEATERS",
    catHoodies: "HOODIES", catJackets: "JACKETS", catDownJacket: "DOWN JACKETS",
    catAccessories: "ACCESSORIES", catBackpack: "BACKPACKS", catHat: "HATS", catOther: "OTHER",
    loading: "⏳ Loading products...", noResult: "😕 No matching products found",
    errorLoad: "❌ Load failed, please check network", buyBtn: "Buy Now",
    chooseAgent: "Select Agent to Buy", agentSubtitle: "Choose your preferred purchasing platform",
    alertGuide: "📖 Buying Guide link pending configuration.", alertTiktok: "📱 TikTok link pending configuration.",
    topSearches: "Top Searches:", prevPage: "Prev", nextPage: "Next",
    pageInfo: "Page {page} of {total} · {count} items",
    signupNav: "Sign Up", signupModalTitle: "🎁 Register & Get $450 Coupons",
    signupModalSub: "New user exclusive bonus on KakoBuy. Register via our partner link to unlock coupons and shipping discounts.",
    signupModalBtn: "Sign Up on KakoBuy", signupModalDecline: "No thanks, continue browsing",
    signupFixed: "🎁 Sign Up Bonus", qcBadge: "QC",
    detailModalTitle: "Product Details & QC Photos", detailQcTitle: "QC Photos",
    detailQcSubtitle: "Real inspection photos · Click image to zoom",
    detailTip: "Verified QC photos available. Click Buy Now to select your preferred purchasing agent.",
    detailFooterPriceLabel: "Product Price",
    sortDefault: "Default", sortLikes: "Most Liked", sortTrending: "Trending",
    sourcingBtn: "Sourcing Request", sourcingTitle: "Submit Sourcing Request",
    sourcingSubtitle: "Can't find an item? Tell us the link, size, or reference.",
    sourcingName: "Product Name *", sourcingUrl: "Reference URL / Weidian Link",
    sourcingStyle: "Style Edit", sourcingPrice: "Target Price ($)",
    sourcingSize: "Size / Color", sourcingContact: "Contact (Discord / Email / WhatsApp) *",
    sourcingNote: "Notes", sourcingSubmit: "Submit Request",
    sourcingSuccess: "Submitted! We will review your request soon.", styleAll: "ALL EDITS"
};

const ZH = {
    ...EN,
    online: "在线", buyingGuide: "购买指南", bannerTitle1: "注册立享", bannerTitle2: "优惠券",
    bannerSub: "新用户专享 · 限时福利 · 全站通用", searchPlaceholder: "🔍 搜索商品名称...",
    priceRange: "价格范围 ($)", btnFilter: "筛选", btnReset: "重置",
    catAll: "全部", catShoes: "鞋子", catBoots: "靴子", catShorts: "短裤", catPants: "长裤",
    catShirts: "衬衫", catTshirt: "T恤", catLongSleeve: "长袖T恤", catSweater: "毛衣",
    catHoodies: "卫衣", catJackets: "夹克", catDownJacket: "羽绒服", catAccessories: "配饰",
    catBackpack: "背包", catHat: "帽子", catOther: "其他",
    loading: "⏳ 加载商品中...", noResult: "😕 没有找到匹配的商品", errorLoad: "❌ 加载失败，请检查网络",
    buyBtn: "立即购买", chooseAgent: "选择购买平台", agentSubtitle: "请选择您偏好的代购平台进行购买",
    alertGuide: "📖 购买指南链接待配置。", alertTiktok: "📱 TikTok 链接待配置。",
    topSearches: "大家都在搜：", prevPage: "上一页", nextPage: "下一页",
    pageInfo: "第 {page} / {total} 页 · 共 {count} 件商品",
    signupNav: "注册领券", signupModalTitle: "🎁 注册立领 $450 优惠券",
    signupModalSub: "KakoBuy 新用户专属福利，通过联盟链接注册即可解锁优惠券与运费折扣。",
    signupModalBtn: "立即前往 KakoBuy 注册", signupModalDecline: "暂不注册，继续浏览",
    signupFixed: "🎁 注册领 $450", qcBadge: "实拍QC",
    detailModalTitle: "商品详情与 QC 实拍图", detailQcTitle: "QC 质检实拍图",
    detailQcSubtitle: "仓库实拍图 · 点击图片可放大查看",
    detailTip: "该商品已上传 QC 实拍图，点击右下角立即购买可选择代购平台下单。",
    detailFooterPriceLabel: "商品价格",
    sortDefault: "默认排序", sortLikes: "点赞最多", sortTrending: "热门趋势",
    sourcingBtn: "求购登记", sourcingTitle: "提交求购需求",
    sourcingSubtitle: "找不到想要的款式？填写链接、尺码或参考信息，我们帮你找。",
    sourcingName: "商品名称 *", sourcingUrl: "参考链接 / 微店链接",
    sourcingStyle: "所属风格分区", sourcingPrice: "目标价格 ($)",
    sourcingSize: "尺码 / 颜色", sourcingContact: "联系方式 (Discord / 邮箱 / WhatsApp) *",
    sourcingNote: "备注说明", sourcingSubmit: "提交求购",
    sourcingSuccess: "提交成功！我们会尽快审核并联系你。", styleAll: "全部风格"
};

const ES = { ...EN, online: "En línea", buyingGuide: "Guía de compra", bannerTitle1: "Regístrate y obtén", bannerTitle2: "Cupones", searchPlaceholder: "🔍 Buscar productos...", priceRange: "Rango de precio ($)", btnFilter: "Filtrar", btnReset: "Reiniciar", catAll: "TODO", catShoes: "ZAPATOS", catBoots: "BOTAS", catPants: "PANTALONES", catShirts: "CAMISAS", catTshirt: "CAMISETAS", catSweater: "SUÉTERES", catHoodies: "SUDADERAS", catJackets: "CHAQUETAS", catAccessories: "ACCESORIOS", loading: "⏳ Cargando...", noResult: "😕 Sin productos", buyBtn: "Comprar ahora", chooseAgent: "Elegir agente", prevPage: "Anterior", nextPage: "Siguiente", signupNav: "Registrarse", sortDefault: "Defecto", sortLikes: "Más gustados", sortTrending: "Tendencia", sourcingBtn: "Solicitud", styleAll: "TODOS" };
const FR = { ...EN, online: "En ligne", buyingGuide: "Guide d'achat", bannerTitle1: "Inscrivez-vous pour", bannerTitle2: "Coupons", searchPlaceholder: "🔍 Rechercher...", priceRange: "Fourchette de prix ($)", btnFilter: "Filtrer", btnReset: "Réinitialiser", catAll: "TOUT", catShoes: "CHAUSSURES", catBoots: "BOTTES", catPants: "PANTALONS", catShirts: "CHEMISES", catTshirt: "T-SHIRTS", catSweater: "PULLS", catHoodies: "HOODIES", catJackets: "VESTES", catAccessories: "ACCESSOIRES", loading: "⏳ Chargement...", noResult: "😕 Aucun produit", buyBtn: "Acheter", chooseAgent: "Choisir un agent", prevPage: "Précédent", nextPage: "Suivant", signupNav: "S'inscrire", sortDefault: "Défaut", sortLikes: "Plus aimés", sortTrending: "Tendance", sourcingBtn: "Demande", styleAll: "TOUT" };
const DE = { ...EN, online: "Online", buyingGuide: "Kaufratgeber", bannerTitle1: "Registrieren &", bannerTitle2: "Gutscheine", searchPlaceholder: "🔍 Produkte suchen...", priceRange: "Preisbereich ($)", btnFilter: "Filtern", btnReset: "Zurücksetzen", catAll: "ALLE", catShoes: "SCHUHE", catBoots: "STIEFEL", catPants: "HOSEN", catShirts: "HEMDEN", catTshirt: "T-SHIRTS", catSweater: "PULLOVER", catHoodies: "HOODIES", catJackets: "JACKEN", catAccessories: "ACCESSOIRES", loading: "⏳ Laden...", noResult: "😕 Keine Produkte", buyBtn: "Jetzt kaufen", chooseAgent: "Agent wählen", prevPage: "Zurück", nextPage: "Weiter", signupNav: "Anmelden", sortDefault: "Standard", sortLikes: "Beliebteste", sortTrending: "Trending", sourcingBtn: "Sourcing", styleAll: "ALLE" };
const AR = { ...EN, online: "متصل", buyingGuide: "دليل الشراء", bannerTitle1: "سجل واحصل على", bannerTitle2: "قسائم", searchPlaceholder: "🔍 ابحث...", priceRange: "نطاق السعر ($)", btnFilter: "تصفية", btnReset: "إعادة تعيين", catAll: "الكل", catShoes: "أحذية", catBoots: "أحذية طويلة", catPants: "بناطيل", catShirts: "قمصان", catTshirt: "تيشيرتات", catSweater: "كنزات", catHoodies: "هوديز", catJackets: "سترات", catAccessories: "إكسسوارات", loading: "⏳ جاري التحميل...", noResult: "😕 لا توجد منتجات", buyBtn: "اشترِ الآن", chooseAgent: "اختر وكيل الشراء", prevPage: "السابق", nextPage: "التالي", signupNav: "التسجيل", sortDefault: "افتراضي", sortLikes: "الأكثر إعجاباً", sortTrending: "الرائج", sourcingBtn: "طلب", styleAll: "الكل" };
const RU = { ...EN, online: "Онлайн", buyingGuide: "Руководство", bannerTitle1: "Зарегистрируйтесь и получите", bannerTitle2: "Купоны", searchPlaceholder: "🔍 Поиск...", priceRange: "Диапазон цен ($)", btnFilter: "Фильтр", btnReset: "Сброс", catAll: "ВСЕ", catShoes: "ОБУВЬ", catBoots: "БОТИНКИ", catPants: "БРЮКИ", catShirts: "РУБАШКИ", catTshirt: "ФУТБОЛКИ", catSweater: "СВИТЕРЫ", catHoodies: "ХУДИ", catJackets: "КУРТКИ", catAccessories: "АКСЕССУАРЫ", loading: "⏳ Загрузка...", noResult: "😕 Ничего не найдено", buyBtn: "Купить", chooseAgent: "Выбрать агента", prevPage: "Назад", nextPage: "Вперед", signupNav: "Регистрация", sortDefault: "По умолчанию", sortLikes: "Популярные", sortTrending: "В тренде", sourcingBtn: "Запрос", styleAll: "ВСЕ" };
const PT = { ...EN, online: "Online", buyingGuide: "Guia de compra", bannerTitle1: "Cadastre-se e ganhe", bannerTitle2: "Cupons", searchPlaceholder: "🔍 Pesquisar...", priceRange: "Faixa de preço ($)", btnFilter: "Filtrar", btnReset: "Redefinir", catAll: "TODOS", catShoes: "SAPATOS", catBoots: "BOTAS", catPants: "CALÇAS", catShirts: "CAMISAS", catTshirt: "CAMISETAS", catSweater: "SUÉTERES", catHoodies: "MOELTONS", catJackets: "JAQUETAS", catAccessories: "ACESSÓRIOS", loading: "⏳ Carregando...", noResult: "😕 Nenhum produto", buyBtn: "Comprar agora", chooseAgent: "Escolher agente", prevPage: "Anterior", nextPage: "Próximo", signupNav: "Cadastrar", sortDefault: "Padrão", sortLikes: "Mais curtidos", sortTrending: "Em alta", sourcingBtn: "Pedido", styleAll: "TODOS" };
const JA = { ...EN, online: "オンライン", buyingGuide: "購入ガイド", bannerTitle1: "登録して", bannerTitle2: "クーポン獲得", searchPlaceholder: "🔍 商品名を検索...", priceRange: "価格帯 ($)", btnFilter: "絞り込み", btnReset: "リセット", catAll: "すべて", catShoes: "シューズ", catBoots: "ブーツ", catPants: "パンツ", catShirts: "シャツ", catTshirt: "Tシャツ", catSweater: "セーター", catHoodies: "パーカー", catJackets: "ジャケット", catAccessories: "アクセサリー", loading: "⏳ 読み込み中...", noResult: "😕 商品が見つかりません", buyBtn: "今すぐ購入", chooseAgent: "購入代行を選択", prevPage: "前へ", nextPage: "次へ", signupNav: "新規登録", sortDefault: "標準", sortLikes: "いいね順", sortTrending: "トレンド", sourcingBtn: "求購登録", styleAll: "すべて" };
const HI = { ...EN, online: "ऑनलाइन", buyingGuide: "खरीद गाइड", bannerTitle1: "रजिस्टर करें और पाएं", bannerTitle2: "कूपन", searchPlaceholder: "🔍 उत्पाद खोजें...", priceRange: "मूल्य सीमा ($)", btnFilter: "फ़िल्टर", btnReset: "रीसेट", catAll: "सभी", catShoes: "जूते", catBoots: "बूट्स", catPants: "पैंट्स", catShirts: "शर्ट्स", catTshirt: "टी-शर्ट्स", catSweater: "स्वेटर", catHoodies: "हुडीज", catJackets: "जैकेट्स", catAccessories: "एक्सेसरीज", loading: "⏳ लोड हो रहा है...", noResult: "😕 कोई उत्पाद नहीं मिला", buyBtn: "अभी खरीदें", chooseAgent: "एजेंट चुनें", prevPage: "पिछला", nextPage: "अगला", signupNav: "साइन अप", sortDefault: "डिफ़ॉल्ट", sortLikes: "सबसे पसंदीदा", sortTrending: "ट्रेंडिंग", sourcingBtn: "सोर्सिंग", styleAll: "सभी" };

const translations = { en: EN, zh: ZH, es: ES, fr: FR, de: DE, ar: AR, ru: RU, pt: PT, ja: JA, hi: HI };

let currentLang = 'en';
let allProducts = [];
const productRegistry = {};
let productIdCounter = 0;

let currentCategory = 'all';
let currentStyle = 'all';
let currentSort = 'default';
let currentKeyword = '';
let isLoading = true;
let priceMin = null;
let priceMax = null;
let currentPage = 1;

let d1Styles = [...DEFAULT_STYLES];
let d1StyleMap = [];
let d1Stats = {};
let d1LikedKeys = new Set();

let activeDetailProduct = null;
let activeQcImages = [];
let activeQcIndex = 0;

let searchHistory = JSON.parse(localStorage.getItem('kako_search_history') || '{}');

const DEFAULT_BLOGGER_CONFIG = {
    affcode: '4y5ft', coupon1: 'PICKLE', coupon2: 'PICKLE20',
    discount1: '$15 off', discount2: '20% off', litbuyCode: 'JINWOO', usfansCode: '9SGVFY'
};
const BLOGGER_CONFIG = {
    'default': { ...DEFAULT_BLOGGER_CONFIG },
    'blogger1': { ...DEFAULT_BLOGGER_CONFIG },
    'blogger2': { ...DEFAULT_BLOGGER_CONFIG, affcode: 'Jimmyr3ps', coupon1: '215', coupon2: '220' },
    'blogger5': { ...DEFAULT_BLOGGER_CONFIG, affcode: 'qvr8r', coupon1: '515', coupon2: '520', litbuyCode: '55', usfansCode: '55' }
};
function getSubdomainPrefix(h) {
    const p = String(h || '').toLowerCase().split('.');
    return p.length >= 3 && p[0] !== 'www' ? p[0] : '';
}
function resolveBloggerConfig() {
    const params = new URLSearchParams(window.location.search);
    const ref = (params.get('ref') || '').trim().toLowerCase();
    const host = window.location.hostname.toLowerCase();
    const sub = getSubdomainPrefix(host);
    const key = (ref && BLOGGER_CONFIG[ref]) ? ref : (BLOGGER_CONFIG[host] ? host : (sub && BLOGGER_CONFIG[sub] ? sub : 'default'));
    return { ...DEFAULT_BLOGGER_CONFIG, ...(BLOGGER_CONFIG[key] || {}) };
}
const config = resolveBloggerConfig();

function updateCouponDisplay() {
    const c1 = document.getElementById('bannerCoupon1');
    const c2 = document.getElementById('bannerCoupon2');
    const d1 = document.getElementById('bannerDiscount1');
    const d2 = document.getElementById('bannerDiscount2');
    if (c1) c1.textContent = config.coupon1;
    if (c2) c2.textContent = config.coupon2;
    if (d1) d1.textContent = config.discount1;
    if (d2) d2.textContent = config.discount2;
    const copyBtns = document.querySelectorAll('.copy-btn');
    if (copyBtns[0]) copyBtns[0].dataset.copy = config.coupon1;
    if (copyBtns[1]) copyBtns[1].dataset.copy = config.coupon2;
    const signupUrl = `https://ikako.vip/r/${config.affcode}`;
    document.querySelectorAll('.js-signup-link').forEach(a => { a.href = signupUrl; });
}

function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function getVisitorId() {
    let v = localStorage.getItem('kako_visitor_id');
    if (!v) { v = 'v_' + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('kako_visitor_id', v); }
    return v;
}
function extractItemId(link) {
    try { const u = new URL(link); return u.searchParams.get('itemID') || u.searchParams.get('id') || ''; }
    catch { const m = String(link || '').match(/itemID(?:=|%3D)(\d+)/i); return m ? m[1] : ''; }
}
function makeProductKey(raw, itemId) {
    if (itemId) return `wd_${itemId}`;
    const link = String(raw.link || '').trim();
    let h = 0; for (let i = 0; i < link.length; i++) h = ((h << 5) - h + link.charCodeAt(i)) | 0;
    return `lk_${Math.abs(h)}`;
}
async function apiGet(p) { try { const r = await fetch(p); return r.ok ? await r.json() : null; } catch { return null; } }
async function apiPost(p, b) {
    try {
        const r = await fetch(p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
        return r.ok ? await r.json() : null;
    } catch { return null; }
}

window.changeLanguage = function(lang) {
    currentLang = translations[lang] ? lang : 'en';
    const dict = { ...EN, ...(translations[currentLang] || {}) };
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const k = el.getAttribute('data-i18n');
        if (dict[k]) el.innerHTML = dict[k];
    });
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.placeholder = dict.searchPlaceholder;
    const minEl = document.getElementById('minPrice');
    const maxEl = document.getElementById('maxPrice');
    if (minEl) minEl.placeholder = currentLang === 'zh' ? '最低' : 'Min';
    if (maxEl) maxEl.placeholder = currentLang === 'zh' ? '最高' : 'Max';
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    renderTopSearches();
    renderStyleTabs();
    if (!isLoading) renderProducts();
};

function mapCategory(raw) {
    const c = String(raw || '').trim().toLowerCase().replace(/[-_/]+/g, ' ').replace(/\s+/g, ' ');
    if (!c) return { primary: 'other', groups: ['other'] };
    if (['t shirt', 'tshirt', 't-shirts', 'tshirts', 'tee', 'tees'].includes(c)) return { primary: 't-shirt', groups: ['t-shirt', 'shirts'] };
    if (c.includes('long sleeve') || c.includes('longsleeve')) return { primary: 'long-sleeve-tee', groups: ['long-sleeve-tee', 't-shirt', 'shirts'] };
    if (c.includes('sweater') || c.includes('knit') || c.includes('pullover')) return { primary: 'sweater', groups: ['sweater', 'shirts'] };
    if (['shirt', 'shirts', 'top', 'tops', 'blouse'].includes(c)) return { primary: 'shirts', groups: ['shirts'] };
    if (c.includes('down jacket') || c.includes('puffer')) return { primary: 'down-jacket', groups: ['down-jacket', 'jackets'] };
    if (['jacket', 'jackets', 'coat', 'coats', 'outerwear'].includes(c)) return { primary: 'jackets', groups: ['jackets'] };
    if (['hoodie', 'hoodies', 'sweatshirt', 'sweatshirts'].includes(c)) return { primary: 'hoodies', groups: ['hoodies'] };
    if (['boot', 'boots'].includes(c) || c.includes('ankle boot') || c.includes('martin boot')) return { primary: 'boots', groups: ['boots', 'shoes'] };
    if (['shoe', 'shoes', 'sneaker', 'sneakers', 'footwear'].includes(c)) return { primary: 'shoes', groups: ['shoes'] };
    if (['short', 'shorts'].includes(c)) return { primary: 'shorts', groups: ['shorts'] };
    if (['pant', 'pants', 'trouser', 'trousers', 'jeans'].includes(c)) return { primary: 'pants', groups: ['pants'] };
    if (c.includes('backpack')) return { primary: 'backpack', groups: ['backpack', 'accessories'] };
    if (['hat', 'hats', 'cap', 'caps'].includes(c)) return { primary: 'hat', groups: ['hat', 'accessories'] };
    if (['accessory', 'accessories', 'belt', 'watch', 'jewelry', 'bag', 'tote'].includes(c) || c.includes('bag')) return { primary: 'accessories', groups: ['accessories'] };
    return { primary: c, groups: [c, 'other'] };
}

function extractQcImages(raw) {
    const keys = ['qc1', 'qc2', 'qc3', 'qc4', 'QC1', 'QC2', 'QC3', 'QC4'];
    const seen = new Set(), urls = [];
    keys.forEach(k => {
        const v = String(raw[k] || '').trim();
        if (v && /^https?:\/\//i.test(v) && !seen.has(v)) { seen.add(v); urls.push(v); }
    });
    return urls;
}

function inferStyles(p) {
    const t = `${p.displayName} ${p.rawName} ${p.rawCategory}`.toLowerCase();
    const res = [];
    if (/(trench|plaid|tartan|burberry|oxford|loafer|brogue|mod|harrington)/.test(t)) res.push('british');
    if (/(hoodie|varsity|jersey|campus|street|cap|baggy|oversized|stussy|supreme|nike|adidas)/.test(t)) res.push('street');
    if (/(grunge|punk|archive|distressed|graphic|skull|cross|goth|opium)/.test(t)) res.push('subculture');
    if (/(sweater|knit|cashmere|polo|wool|coat|ami|quiet|old money)/.test(t)) res.push('oldmoney');
    if (/(gore|shell|fleece|jacket|puffer|down|cargo|technical|salomon|asics|outdoor|boot)/.test(t)) res.push('gorpcore');
    if (!res.length) res.push('street');
    return res;
}

function normalizeProduct(raw) {
    const displayName = String(raw.display_name || raw.name || '').trim();
    const rawName = String(raw.name || '').trim();
    let displayPrice = parseFloat(raw.display_price);
    if (isNaN(displayPrice) || displayPrice <= 0) {
        const cny = parseFloat(raw.price);
        displayPrice = !isNaN(cny) ? cny / 6.16 : 0;
    }
    const catInfo = mapCategory(raw.category);
    const link = String(raw.link || '').trim();
    const itemId = extractItemId(link);
    const productKey = makeProductKey(raw, itemId);
    const id = ++productIdCounter;
    const p = {
        id, productKey, itemId, displayName, rawName, displayPrice,
        category: catInfo.primary, categoryGroups: catInfo.groups,
        rawCategory: String(raw.category || '').trim(),
        link, image: String(raw.image || '').trim(), qcImages: extractQcImages(raw),
        likeCount: 0, viewCount: 0, buyClickCount: 0, trendScore: 0, liked: false,
        styles: [], searchText: `${displayName} ${rawName}`.toLowerCase()
    };
    productRegistry[id] = p;
    return p;
}

function loadLocalLikeFallback() {
    try {
        const likedMap = JSON.parse(localStorage.getItem('kako_local_liked') || '{}');
        const countsMap = JSON.parse(localStorage.getItem('kako_local_counts') || '{}');
        allProducts.forEach(p => {
            if (likedMap[p.productKey]) p.liked = true;
            if (countsMap[p.productKey]) p.likeCount = countsMap[p.productKey];
        });
    } catch {}
}
function saveLocalLikeFallback(product) {
    try {
        const likedMap = JSON.parse(localStorage.getItem('kako_local_liked') || '{}');
        const countsMap = JSON.parse(localStorage.getItem('kako_local_counts') || '{}');
        if (product.liked) likedMap[product.productKey] = true; else delete likedMap[product.productKey];
        countsMap[product.productKey] = product.likeCount;
        localStorage.setItem('kako_local_liked', JSON.stringify(likedMap));
        localStorage.setItem('kako_local_counts', JSON.stringify(countsMap));
    } catch {}
}

function attachStyleAndStats() {
    const map = {};
    d1StyleMap.forEach(r => { (map[r.product_key] = map[r.product_key] || []).push(r.style_slug); });
    allProducts.forEach(p => {
        const st = d1Stats[p.productKey] || {};
        if (st.like_count) p.likeCount = st.like_count;
        if (st.trend_score) p.trendScore = st.trend_score;
        if (d1LikedKeys.has(p.productKey)) p.liked = true;
        p.styles = map[p.productKey] || inferStyles(p);
    });
}

function renderTopSearches() {
    const el = document.getElementById('topSearchesContainer');
    if (!el) return;
    const sorted = Object.entries(searchHistory).sort((a, b) => b[1] - a[1]).slice(0, 5);
    if (!sorted.length) { el.style.display = 'none'; return; }
    el.style.display = 'flex';
    el.innerHTML = `<span>${(translations[currentLang] || EN).topSearches}</span>` +
        sorted.map(([k]) => `<span class="search-tag" onclick="triggerSearch('${escapeHtml(k)}')">${escapeHtml(k)}</span>`).join('');
}
window.triggerSearch = function(kw) {
    const input = document.getElementById('searchInput');
    if (input) input.value = kw;
    currentKeyword = kw; currentPage = 1;
    if (!isLoading) renderProducts();
};

function renderStyleTabs() {
    const el = document.getElementById('styleEditTabs');
    if (!el) return;
    const dict = translations[currentLang] || EN;
    el.innerHTML =
        `<button type="button" class="style-tab ${currentStyle === 'all' ? 'active' : ''}" onclick="setStyleFilter('all')"><span class="st-en">ALL</span><span class="st-zh">${escapeHtml(dict.styleAll || 'ALL EDITS')}</span></button>` +
        d1Styles.map(s => `<button type="button" class="style-tab ${currentStyle === s.slug ? 'active' : ''}" onclick="setStyleFilter('${s.slug}')"><span class="st-en">${escapeHtml(s.name_en)}</span><span class="st-zh">${escapeHtml(s.name_zh)}</span></button>`).join('');
}
window.setStyleFilter = function(slug) { currentStyle = slug; currentPage = 1; renderStyleTabs(); renderProducts(); };
window.setSortMode = function(mode) {
    currentSort = mode; currentPage = 1;
    document.querySelectorAll('.sort-pill').forEach(b => b.classList.toggle('active', b.dataset.sort === mode));
    renderProducts();
};

function renderTrendingStrip() {
    const el = document.getElementById('trendingStrip');
    if (!el) return;
    const top = [...allProducts].filter(p => p.trendScore > 0 || p.likeCount > 0)
        .sort((a, b) => (b.trendScore - a.trendScore) || (b.likeCount - a.likeCount)).slice(0, 4);
    if (!top.length) { el.innerHTML = ''; return; }
    el.innerHTML = `<span>🔥 ${escapeHtml((translations[currentLang] || EN).sortTrending)}:</span>` +
        top.map(p => `<span class="trending-chip" onclick="handleProductClick(${p.id})">${escapeHtml(p.displayName.slice(0, 16))} (${p.likeCount}♥)</span>`).join('');
}

window.toggleLike = async function(e, id) {
    e.stopPropagation();
    const p = productRegistry[id];
    if (!p) return;
    p.liked = !p.liked;
    p.likeCount = Math.max(0, p.likeCount + (p.liked ? 1 : -1));
    p.trendScore = Math.max(0, (p.trendScore || 0) + (p.liked ? 5 : -5));
    saveLocalLikeFallback(p);
    renderProducts(); renderTrendingStrip();

    const res = await apiPost('/api/like', { product_key: p.productKey, item_id: p.itemId, visitor_id: getVisitorId() });
    if (res && res.ok) {
        p.liked = !!res.liked; p.likeCount = res.like_count || 0; p.trendScore = res.trend_score || p.trendScore;
        if (p.liked) d1LikedKeys.add(p.productKey); else d1LikedKeys.delete(p.productKey);
        saveLocalLikeFallback(p);
        renderProducts(); renderTrendingStrip();
    }
};

window.recordBuyClick = function(productKey, itemId) {
    if (!productKey) return;
    apiPost('/api/event', { product_key: productKey, item_id: itemId, event_type: 'buy_click', visitor_id: getVisitorId() });
};

function getFilteredProducts() {
    const kw = currentKeyword.trim().toLowerCase();
    const list = allProducts.filter(p => {
        if (currentCategory !== 'all' && !p.categoryGroups.includes(currentCategory)) return false;
        if (currentStyle !== 'all' && !(p.styles && p.styles.includes(currentStyle))) return false;
        if (kw && !p.searchText.includes(kw)) return false;
        if (priceMin !== null && p.displayPrice < priceMin) return false;
        if (priceMax !== null && p.displayPrice > priceMax) return false;
        return true;
    });

    // 修改点：default 和 likes 都按点赞数从高到低优先排列
    if (currentSort === 'trending') {
        list.sort((a, b) => ((b.trendScore || 0) - (a.trendScore || 0)) || ((b.likeCount || 0) - (a.likeCount || 0)));
    } else {
        list.sort((a, b) => ((b.likeCount || 0) - (a.likeCount || 0)) || ((b.trendScore || 0) - (a.trendScore || 0)));
    }
    return list;
}

function buildPageItems(totalPages, page) {
    const items = [], delta = 2;
    if (totalPages <= 7) { for (let i = 1; i <= totalPages; i++) items.push(i); return items; }
    items.push(1);
    const left = Math.max(2, page - delta), right = Math.min(totalPages - 1, page + delta);
    if (left > 2) items.push('...');
    for (let i = left; i <= right; i++) items.push(i);
    if (right < totalPages - 1) items.push('...');
    items.push(totalPages);
    return items;
}

function renderPagination(totalPages, totalCount) {
    const el = document.getElementById('pagination');
    if (!el) return;
    if (totalPages <= 1) { el.classList.remove('show'); el.innerHTML = ''; return; }
    const t = { ...EN, ...(translations[currentLang] || {}) };
    const items = buildPageItems(totalPages, currentPage);
    const info = (t.pageInfo || 'Page {page} of {total} · {count} items')
        .replace('{page}', currentPage).replace('{total}', totalPages).replace('{count}', totalCount);
    el.innerHTML = `
        <button type="button" class="page-btn" onclick="goToPage(${currentPage - 1})" ${currentPage <= 1 ? 'disabled' : ''}>${t.prevPage}</button>
        ${items.map(it => it === '...' ? `<span class="page-ellipsis">...</span>` : `<button type="button" class="page-btn ${it === currentPage ? 'active' : ''}" onclick="goToPage(${it})">${it}</button>`).join('')}
        <button type="button" class="page-btn" onclick="goToPage(${currentPage + 1})" ${currentPage >= totalPages ? 'disabled' : ''}>${t.nextPage}</button>
        <div class="page-info">${escapeHtml(info)}</div>`;
    el.classList.add('show');
}

window.goToPage = function(page) {
    const list = getFilteredProducts();
    const total = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (page < 1 || page > total || page === currentPage) return;
    currentPage = page; renderProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    const list = getFilteredProducts();
    const t = { ...EN, ...(translations[currentLang] || {}) };
    if (!list.length) {
        grid.innerHTML = `<div class="no-result">${t.noResult}</div>`;
        const pag = document.getElementById('pagination');
        if (pag) { pag.classList.remove('show'); pag.innerHTML = ''; }
        if (currentKeyword.trim()) {
            const kw = currentKeyword.trim().toLowerCase();
            searchHistory[kw] = (searchHistory[kw] || 0) + 1;
            localStorage.setItem('kako_search_history', JSON.stringify(searchHistory));
            renderTopSearches();
        }
        return;
    }
    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;
    const pageProducts = list.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
    grid.innerHTML = pageProducts.map(p => {
        const hasQc = p.qcImages && p.qcImages.length > 0;
        return `
            <div class="product-card" onclick="handleProductClick(${p.id})">
                <div class="product-image-wrapper">
                    ${hasQc ? `<span class="card-qc-badge"><i class="fas fa-camera"></i> ${escapeHtml(t.qcBadge)}</span>` : ''}
                    <button type="button" class="card-like-btn ${p.liked ? 'liked' : ''}" onclick="toggleLike(event, ${p.id})" title="Like">
                        <i class="${p.liked ? 'fas' : 'far'} fa-heart"></i> <span>${p.likeCount || 0}</span>
                    </button>
                    ${p.image ? `<img class="product-image" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.displayName)}" loading="lazy" decoding="async" onerror="this.style.display='none'" />` : ''}
                </div>
                <div class="product-body">
                    <div class="product-name">${escapeHtml(p.displayName)}</div>
                    <div class="product-meta">
                        <span class="product-price">$${p.displayPrice.toFixed(2)}</span>
                        ${p.trendScore > 0 ? `<span class="product-trend-tag">🔥 ${Math.round(p.trendScore)}</span>` : ''}
                    </div>
                    <div class="product-link-btn">${escapeHtml(t.buyBtn)}</div>
                </div>
            </div>`;
    }).join('');
    renderPagination(totalPages, list.length);
}

function generateAgentLinks(url) {
    const id = extractItemId(url);
    const enc = encodeURIComponent(url);
    return [
        { name: 'KakoBuy', url: `https://item2.kakobuy.com/item/details?url=${enc}&affcode=${config.affcode}` },
        { name: 'Litbuy', url: id ? `https://litbuy.com/product/weidian/${id}?inviteCode=${config.litbuyCode}` : `https://litbuy.com/?inviteCode=${config.litbuyCode}` },
        { name: 'Usfans', url: id ? `https://usfans.com/product/3/${id}?ref=${config.usfansCode}` : `https://usfans.com/?ref=${config.usfansCode}` },
        { name: 'Oopbuy', url: id ? `https://oopbuy.com/product/weidian/${id}?originKeywordUrl=${enc}` : `https://oopbuy.com/` }
    ];
}
window.openAgentModal = function(url, product) {
    const el = document.getElementById('agentList');
    if (!el) return;
    el.innerHTML = generateAgentLinks(url).map(a =>
        `<a href="${escapeHtml(a.url)}" target="_blank" class="agent-btn" onclick="recordBuyClick('${escapeHtml(product ? product.productKey : '')}','${escapeHtml(product ? product.itemId : '')}')"><span>${escapeHtml(a.name)}</span><i class="fas fa-arrow-right arrow"></i></a>`
    ).join('');
    document.getElementById('agentModal')?.classList.add('active');
};

window.handleProductClick = function(id) {
    const p = productRegistry[id];
    if (!p) return;
    apiPost('/api/event', { product_key: p.productKey, item_id: p.itemId, event_type: 'view', visitor_id: getVisitorId() });
    if (!p.qcImages || !p.qcImages.length) { openAgentModal(p.link, p); return; }
    openProductDetailModal(p);
};

function openProductDetailModal(p) {
    activeDetailProduct = p; activeQcImages = p.qcImages || []; activeQcIndex = 0;
    apiPost('/api/event', { product_key: p.productKey, item_id: p.itemId, event_type: 'qc_view', visitor_id: getVisitorId() });
    const t = { ...EN, ...(translations[currentLang] || {}) };
    const body = document.getElementById('detailBody');
    if (!body) return;
    const mainImg = p.image ? `<img src="${escapeHtml(p.image)}" alt="" onerror="this.style.display='none'"/>` : '';
    const qcHtml = activeQcImages.map((u, i) => `<div class="qc-img-item" onclick="openImageLightbox(${i})"><img src="${escapeHtml(u)}" loading="lazy" onerror="this.parentElement.style.display='none'"/><span class="qc-zoom-icon"><i class="fas fa-search-plus"></i></span></div>`).join('');
    body.innerHTML = `
        <div class="detail-split">
            <div class="detail-left-panel">
                <div class="detail-main-img-box">${mainImg}</div>
                <div class="detail-product-name">${escapeHtml(p.displayName)}</div>
                <div class="detail-meta-row"><span class="detail-price">$${p.displayPrice.toFixed(2)}</span><span class="detail-cat-tag">${escapeHtml(p.rawCategory || p.category)}</span></div>
                <div class="detail-tip">${escapeHtml(t.detailTip)}</div>
            </div>
            <div class="detail-right-panel">
                <div class="qc-section-header">
                    <div class="qc-section-title">${escapeHtml(t.detailQcTitle)} <span class="qc-count-pill">${activeQcImages.length}</span></div>
                    <span class="qc-hint">${escapeHtml(t.detailQcSubtitle)}</span>
                </div>
                <div class="qc-grid">${qcHtml}</div>
            </div>
        </div>`;
    const fp = document.getElementById('detailFooterPrice');
    if (fp) fp.textContent = `$${p.displayPrice.toFixed(2)}`;
    document.getElementById('productDetailModal')?.classList.add('active');
}

function updateLightboxView() {
    const img = document.getElementById('lightboxImg'), cnt = document.getElementById('lightboxCounter');
    const prev = document.getElementById('lightboxPrevBtn'), next = document.getElementById('lightboxNextBtn');
    if (!img || !activeQcImages.length) return;
    img.src = activeQcImages[activeQcIndex];
    if (cnt) cnt.textContent = `${activeQcIndex + 1} / ${activeQcImages.length}`;
    if (prev) prev.style.display = activeQcImages.length > 1 ? 'flex' : 'none';
    if (next) next.style.display = activeQcImages.length > 1 ? 'flex' : 'none';
}
window.openImageLightbox = function(i) {
    activeQcIndex = i; updateLightboxView();
    document.getElementById('imageLightbox')?.classList.add('active');
};
function closeImageLightbox() { document.getElementById('imageLightbox')?.classList.remove('active'); }
function showPrevQc() { if (!activeQcImages.length) return; activeQcIndex = (activeQcIndex - 1 + activeQcImages.length) % activeQcImages.length; updateLightboxView(); }
function showNextQc() { if (!activeQcImages.length) return; activeQcIndex = (activeQcIndex + 1) % activeQcImages.length; updateLightboxView(); }

window.submitSourcingForm = async function(e) {
    if (e && e.preventDefault) e.preventDefault();
    const form = e.target || document.getElementById('sourcingForm');
    if (!form) return;
    const payload = {
        product_name: form.product_name.value.trim(),
        reference_url: form.reference_url.value.trim(),
        style_slug: form.style_slug.value,
        target_price: parseFloat(form.target_price.value) || 0,
        size_color: form.size_color.value.trim(),
        contact_info: form.contact_info.value.trim(),
        note: form.note.value.trim()
    };
    if (!payload.product_name || !payload.contact_info) return;
    const t = { ...EN, ...(translations[currentLang] || {}) };
    const res = await apiPost('/api/sourcing', payload);
    if (!res || !res.ok) {
        try {
            const q = JSON.parse(localStorage.getItem('kako_local_sourcing') || '[]');
            q.push({ ...payload, created_at: new Date().toISOString() });
            localStorage.setItem('kako_local_sourcing', JSON.stringify(q));
        } catch {}
    }
    alert(t.sourcingSuccess || 'Submitted!');
    form.reset();
    document.getElementById('sourcingModal')?.classList.remove('active');
};

async function loadProducts() {
    const grid = document.getElementById('productGrid');
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        if (!Array.isArray(data) || !data.length) {
            if (grid) grid.innerHTML = `<div class="no-result">${EN.noResult}</div>`;
            isLoading = false; return;
        }
        allProducts = data.map(normalizeProduct).filter(p => p.displayName && p.link).reverse();
        loadLocalLikeFallback();
        attachStyleAndStats();
        isLoading = false; currentPage = 1;
        renderStyleTabs(); renderTrendingStrip(); renderProducts();
    } catch (e) {
        if (grid) grid.innerHTML = `<div class="error-message">${EN.errorLoad}</div>`;
        isLoading = false;
    }
}

async function loadBootstrap() {
    const data = await apiGet(`/api/bootstrap?visitor_id=${encodeURIComponent(getVisitorId())}`);
    if (data && data.ok) {
        if (Array.isArray(data.styles) && data.styles.length) d1Styles = data.styles;
        d1StyleMap = data.styleMap || [];
        d1Stats = data.stats || {};
        d1LikedKeys = new Set(data.likedKeys || []);
        if (allProducts.length) {
            attachStyleAndStats();
            renderStyleTabs(); renderTrendingStrip(); renderProducts();
        }
    }
}

function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    document.body.removeChild(ta);
}

function bindEvents() {
    updateCouponDisplay();
    window.changeLanguage('en');

    const langSel = document.getElementById('langSelect');
    if (langSel) langSel.addEventListener('change', function() { window.changeLanguage(this.value); });

    const updOnline = () => { const el = document.getElementById('onlineCount'); if (el) el.textContent = Math.floor(80 + Math.random() * 100); };
    updOnline(); setInterval(updOnline, 30000);

    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.type = 'button';
        btn.addEventListener('click', function() {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.dataset.category || 'all';
            currentPage = 1;
            if (!isLoading) renderProducts();
        });
    });

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        let timer = null;
        searchInput.addEventListener('input', function() {
            clearTimeout(timer);
            timer = setTimeout(() => {
                currentKeyword = this.value.trim();
                currentPage = 1;
                if (!isLoading) renderProducts();
            }, 120);
        });
    }

    document.getElementById('applyPriceFilter')?.addEventListener('click', () => {
        const minVal = parseFloat(document.getElementById('minPrice')?.value);
        const maxVal = parseFloat(document.getElementById('maxPrice')?.value);
        priceMin = (!isNaN(minVal) && minVal >= 0) ? minVal : null;
        priceMax = (!isNaN(maxVal) && maxVal >= 0) ? maxVal : null;
        currentPage = 1;
        if (!isLoading) renderProducts();
    });
    document.getElementById('resetPriceFilter')?.addEventListener('click', () => {
        const a = document.getElementById('minPrice'), b = document.getElementById('maxPrice');
        if (a) a.value = ''; if (b) b.value = '';
        priceMin = null; priceMax = null; currentPage = 1;
        if (!isLoading) renderProducts();
    });

    document.addEventListener('click', function(e) {
        const btn = e.target.closest('.copy-btn');
        if (!btn) return;
        e.stopPropagation();
        const code = btn.dataset.copy;
        if (!code) return;
        const done = () => {
            const icon = btn.querySelector('i');
            if (icon) {
                const orig = icon.className;
                icon.className = 'fas fa-check';
                setTimeout(() => { icon.className = orig; }, 1500);
            }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).then(done).catch(() => { fallbackCopy(code); done(); });
        } else {
            fallbackCopy(code); done();
        }
    });

    const signupModal = document.getElementById('signupPromptModal');
    const closeSignup = () => signupModal?.classList.remove('active');
    document.getElementById('closeSignupModalBtn')?.addEventListener('click', closeSignup);
    document.getElementById('signupDeclineBtn')?.addEventListener('click', closeSignup);
    document.getElementById('signupPromptBtn')?.addEventListener('click', () => setTimeout(closeSignup, 150));
    signupModal?.addEventListener('click', function(e) { if (e.target === this) closeSignup(); });

    document.getElementById('closeDetailModalBtn')?.addEventListener('click', () => document.getElementById('productDetailModal')?.classList.remove('active'));
    document.getElementById('productDetailModal')?.addEventListener('click', function(e) { if (e.target === this) this.classList.remove('active'); });
    document.getElementById('detailBuyBtn')?.addEventListener('click', () => { if (activeDetailProduct) openAgentModal(activeDetailProduct.link, activeDetailProduct); });
    document.getElementById('closeAgentModalBtn')?.addEventListener('click', () => document.getElementById('agentModal')?.classList.remove('active'));
    document.getElementById('agentModal')?.addEventListener('click', function(e) { if (e.target === this) this.classList.remove('active'); });

    document.getElementById('openSourcingBtn')?.addEventListener('click', () => document.getElementById('sourcingModal')?.classList.add('active'));
    document.getElementById('closeSourcingModalBtn')?.addEventListener('click', () => document.getElementById('sourcingModal')?.classList.remove('active'));
    document.getElementById('sourcingModal')?.addEventListener('click', function(e) { if (e.target === this) this.classList.remove('active'); });
    document.getElementById('sourcingForm')?.addEventListener('submit', window.submitSourcingForm);

    document.getElementById('lightboxCloseBtn')?.addEventListener('click', closeImageLightbox);
    document.getElementById('lightboxPrevBtn')?.addEventListener('click', (e) => { e.stopPropagation(); showPrevQc(); });
    document.getElementById('lightboxNextBtn')?.addEventListener('click', (e) => { e.stopPropagation(); showNextQc(); });
    document.getElementById('imageLightbox')?.addEventListener('click', function(e) { if (e.target === this || e.target.id === 'lightboxImg') closeImageLightbox(); });
    document.addEventListener('keydown', (e) => {
        if (!document.getElementById('imageLightbox')?.classList.contains('active')) return;
        if (e.key === 'Escape') closeImageLightbox();
        if (e.key === 'ArrowLeft') showPrevQc();
        if (e.key === 'ArrowRight') showNextQc();
    });

    document.getElementById('guideBtn')?.addEventListener('click', (e) => { e.preventDefault(); alert((translations[currentLang] || EN).alertGuide); });
    document.getElementById('tiktokLink')?.addEventListener('click', (e) => { e.preventDefault(); alert((translations[currentLang] || EN).alertTiktok); });
    const backBtn = document.getElementById('backToTopBtn');
    window.addEventListener('scroll', () => {
        if (!backBtn) return;
        backBtn.classList.toggle('show', window.scrollY > 300);
    }, { passive: true });
    backBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    loadBootstrap();
    loadProducts();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindEvents);
} else {
    bindEvents();
}
