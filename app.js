const API_URL = 'https://api.sheetbest.com/sheets/c82bb7a0-7a41-4e0f-887a-b263eed4660c';
const PAGE_SIZE = 24;

const DEFAULT_STYLES = [
    { slug: 'british', name_zh: '英伦', name_en: 'BRITISH EDIT' },
    { slug: 'street', name_zh: '美式街头', name_en: 'STREET EDIT' },
    { slug: 'subculture', name_zh: '亚文化', name_en: 'SUBCULTURE EDIT' },
    { slug: 'oldmoney', name_zh: '老钱', name_en: 'OLD MONEY EDIT' },
    { slug: 'gorpcore', name_zh: '户外机能', name_en: 'GORPCORE EDIT' }
];

const I18N = {
    en: { buyBtn: 'Buy Now', qcBadge: 'QC', sortDefault: 'Default', sortLikes: 'Most Liked', sortTrending: 'Trending', sourcingBtn: 'Sourcing Request', sourcingSuccess: 'Submitted! We will review soon.' },
    zh: { buyBtn: '立即购买', qcBadge: '实拍QC', sortDefault: '默认排序', sortLikes: '点赞最多', sortTrending: '热门趋势', sourcingBtn: '求购登记', sourcingSuccess: '提交成功！我们会尽快审核。' }
};

let currentLang = 'en';
let allProducts = [];
const productRegistry = {};
let productIdCounter = 0;
let currentCategory = 'all';
let currentStyle = 'all';
let currentSort = 'default';
let currentKeyword = '';
let isLoading = true;
let priceMin = null, priceMax = null, currentPage = 1;
let d1Styles = [...DEFAULT_STYLES];
let d1StyleMap = [], d1Stats = {}, d1LikedKeys = new Set();
let activeDetailProduct = null, activeQcImages = [], activeQcIndex = 0;
let searchHistory = JSON.parse(localStorage.getItem('kako_search_history') || '{}');

const config = { affcode: '4y5ft', coupon1: 'PICKLE', coupon2: 'PICKLE20', discount1: '$15 off', discount2: '20% off', litbuyCode: 'JINWOO', usfansCode: '9SGVFY' };

function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function getVisitorId() {
    let vid = localStorage.getItem('kako_visitor_id');
    if (!vid) { vid = 'v_' + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('kako_visitor_id', vid); }
    return vid;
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
async function apiPost(p, b) { try { const r = await fetch(p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }); return r.ok ? await r.json() : null; } catch { return null; } }

window.changeLanguage = function(lang) {
    currentLang = I18N[lang] ? lang : 'en';
    const dict = { ...I18N.en, ...I18N[currentLang] };
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const k = el.getAttribute('data-i18n');
        const map = { buyBtn: dict.buyBtn, qcBadge: dict.qcBadge, sortDefault: dict.sortDefault, sortLikes: dict.sortLikes, sortTrending: dict.sortTrending, sourcingBtn: dict.sourcingBtn };
        if (map[k]) el.textContent = map[k];
    });
    renderStyleTabs();
    if (!isLoading) renderProducts();
};

function mapCategory(raw) {
    const c = String(raw || '').trim().toLowerCase();
    if (c.includes('shoe') || c.includes('sneaker')) return { primary: 'shoes', groups: ['shoes'] };
    if (c.includes('boot')) return { primary: 'boots', groups: ['boots', 'shoes'] };
    if (c.includes('hoodie')) return { primary: 'hoodies', groups: ['hoodies'] };
    if (c.includes('jacket') || c.includes('coat')) return { primary: 'jackets', groups: ['jackets'] };
    if (c.includes('sweater') || c.includes('knit')) return { primary: 'sweater', groups: ['sweater', 'shirts'] };
    if (c.includes('t-shirt') || c.includes('tshirt') || c.includes('tee')) return { primary: 't-shirt', groups: ['t-shirt', 'shirts'] };
    if (c.includes('shirt')) return { primary: 'shirts', groups: ['shirts'] };
    if (c.includes('pant') || c.includes('jeans')) return { primary: 'pants', groups: ['pants'] };
    if (c.includes('short')) return { primary: 'shorts', groups: ['shorts'] };
    if (c.includes('hat') || c.includes('cap')) return { primary: 'hat', groups: ['hat', 'accessories'] };
    return { primary: 'other', groups: ['other', 'accessories'] };
}

function extractQcImages(raw) {
    const keys = ['qc1', 'qc2', 'qc3', 'qc4', 'QC1', 'QC2', 'QC3', 'QC4'];
    const out = [];
    keys.forEach(k => { const v = String(raw[k] || '').trim(); if (/^https?:\/\//i.test(v) && !out.includes(v)) out.push(v); });
    return out;
}

function inferStyles(p) {
    const t = `${p.displayName} ${p.rawName} ${p.rawCategory}`.toLowerCase();
    const res = [];
    if (/(trench|plaid|burberry|oxford|loafer|mod)/.test(t)) res.push('british');
    if (/(hoodie|varsity|jersey|cap|oversized|supreme|nike|adidas)/.test(t)) res.push('street');
    if (/(grunge|punk|archive|graphic|skull|cross)/.test(t)) res.push('subculture');
    if (/(sweater|knit|cashmere|polo|wool|ami|quiet)/.test(t)) res.push('oldmoney');
    if (/(shell|fleece|jacket|puffer|down|cargo|technical|salomon|asics|outdoor|boot)/.test(t)) res.push('gorpcore');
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
    const cat = mapCategory(raw.category);
    const link = String(raw.link || '').trim();
    const itemId = extractItemId(link);
    const p = {
        id: ++productIdCounter, productKey: makeProductKey(raw, itemId), itemId,
        displayName, rawName, displayPrice,
        category: cat.primary, categoryGroups: cat.groups,
        rawCategory: String(raw.category || '').trim(),
        link, image: String(raw.image || '').trim(), qcImages: extractQcImages(raw),
        likeCount: 0, trendScore: 0, liked: false, styles: [],
        searchText: `${displayName} ${rawName}`.toLowerCase()
    };
    productRegistry[p.id] = p;
    return p;
}

function attachStats() {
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

function renderStyleTabs() {
    const el = document.getElementById('styleEditTabs');
    if (!el) return;
    const allBtn = `<button type="button" class="style-tab ${currentStyle === 'all' ? 'active' : ''}" onclick="setStyleFilter('all')"><span class="st-en">ALL</span><span class="st-zh">全部风格</span></button>`;
    el.innerHTML = allBtn + d1Styles.map(s =>
        `<button type="button" class="style-tab ${currentStyle === s.slug ? 'active' : ''}" onclick="setStyleFilter('${s.slug}')"><span class="st-en">${escapeHtml(s.name_en)}</span><span class="st-zh">${escapeHtml(s.name_zh)}</span></button>`
    ).join('');
}

window.setStyleFilter = function(slug) { currentStyle = slug; currentPage = 1; renderStyleTabs(); renderProducts(); };
window.setSortMode = function(mode) {
    currentSort = mode; currentPage = 1;
    document.querySelectorAll('.sort-pill').forEach(b => b.classList.toggle('active', b.dataset.sort === mode));
    renderProducts();
};

window.toggleLike = async function(e, id) {
    e.stopPropagation();
    const p = productRegistry[id];
    if (!p) return;
    p.liked = !p.liked;
    p.likeCount = Math.max(0, p.likeCount + (p.liked ? 1 : -1));
    renderProducts();
    const res = await apiPost('/api/like', { product_key: p.productKey, item_id: p.itemId, visitor_id: getVisitorId() });
    if (res && res.ok) {
        p.liked = !!res.liked;
        p.likeCount = res.like_count || 0;
        if (p.liked) d1LikedKeys.add(p.productKey); else d1LikedKeys.delete(p.productKey);
        renderProducts();
    }
};

function getFiltered() {
    const kw = currentKeyword.trim().toLowerCase();
    const list = allProducts.filter(p => {
        if (currentCategory !== 'all' && !p.categoryGroups.includes(currentCategory)) return false;
        if (currentStyle !== 'all' && !p.styles.includes(currentStyle)) return false;
        if (kw && !p.searchText.includes(kw)) return false;
        if (priceMin !== null && p.displayPrice < priceMin) return false;
        if (priceMax !== null && p.displayPrice > priceMax) return false;
        return true;
    });
    if (currentSort === 'likes') list.sort((a, b) => b.likeCount - a.likeCount || b.trendScore - a.trendScore);
    if (currentSort === 'trending') list.sort((a, b) => b.trendScore - a.trendScore || b.likeCount - a.likeCount);
    return list;
}

function renderProducts() {
    const grid = document.getElementById('productGrid');
    const pag = document.getElementById('pagination');
    if (!grid) return;
    const list = getFiltered();
    if (!list.length) {
        grid.innerHTML = `<div class="no-result">😕 No matching products found</div>`;
        pag.classList.remove('show');
        return;
    }
    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;
    const pageItems = list.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

    grid.innerHTML = pageItems.map(p => `
        <div class="product-card" onclick="handleProductClick(${p.id})">
            <div class="product-image-wrapper">
                ${p.qcImages.length ? `<span class="card-qc-badge"><i class="fas fa-camera"></i> QC</span>` : ''}
                <button type="button" class="card-like-btn ${p.liked ? 'liked' : ''}" onclick="toggleLike(event, ${p.id})"><i class="${p.liked ? 'fas' : 'far'} fa-heart"></i> <span>${p.likeCount || 0}</span></button>
                ${p.image ? `<img class="product-image" src="${escapeHtml(p.image)}" loading="lazy" />` : ''}
            </div>
            <div class="product-body">
                <div class="product-name">${escapeHtml(p.displayName)}</div>
                <div class="product-meta">
                    <span class="product-price">$${p.displayPrice.toFixed(2)}</span>
                    ${p.trendScore > 0 ? `<span class="product-trend-tag">🔥 ${Math.round(p.trendScore)}</span>` : ''}
                </div>
                <div class="product-link-btn">Buy Now</div>
            </div>
        </div>
    `).join('');

    if (totalPages <= 1) { pag.classList.remove('show'); pag.innerHTML = ''; return; }
    pag.innerHTML = Array.from({ length: totalPages }, (_, i) => i + 1).map(n =>
        `<button type="button" class="page-btn ${n === currentPage ? 'active' : ''}" onclick="goToPage(${n})">${n}</button>`
    ).join('');
    pag.classList.add('show');
}

window.goToPage = function(n) { currentPage = n; renderProducts(); window.scrollTo({ top: 0, behavior: 'smooth' }); };

function generateAgentLinks(url) {
    const id = extractItemId(url);
    const enc = encodeURIComponent(url);
    return [
        { name: 'KakoBuy', url: `https://item2.kakobuy.com/item/details?url=${enc}&affcode=${config.affcode}` },
        { name: 'Litbuy', url: id ? `https://litbuy.com/product/weidian/${id}?inviteCode=${config.litbuyCode}` : `https://litbuy.com/?inviteCode=${config.litbuyCode}` },
        { name: 'Usfans', url: id ? `https://usfans.com/product/3/${id}?ref=${config.usfansCode}` : `https://usfans.com/?ref=${config.usfansCode}` },
        { name: 'Oopbuy', url: id ? `https://oopbuy.com/product/weidian/${id}` : `https://oopbuy.com/` }
    ];
}

window.openAgentModal = function(url) {
    const el = document.getElementById('agentList');
    el.innerHTML = generateAgentLinks(url).map(a =>
        `<a href="${escapeHtml(a.url)}" target="_blank" class="agent-btn"><span>${a.name}</span><i class="fas fa-arrow-right"></i></a>`
    ).join('');
    document.getElementById('agentModal').classList.add('active');
};

window.handleProductClick = function(id) {
    const p = productRegistry[id];
    if (!p) return;
    if (!p.qcImages.length) { openAgentModal(p.link); return; }
    activeDetailProduct = p;
    activeQcImages = p.qcImages;
    activeQcIndex = 0;
    const body = document.getElementById('detailBody');
    body.innerHTML = `
        <div class="detail-split">
            <div class="detail-left-panel">
                <div class="detail-main-img-box">${p.image ? `<img src="${escapeHtml(p.image)}" />` : ''}</div>
                <div class="detail-product-name">${escapeHtml(p.displayName)}</div>
                <div class="detail-meta-row"><span class="detail-price">$${p.displayPrice.toFixed(2)}</span></div>
            </div>
            <div class="detail-right-panel">
                <div class="qc-section-header"><div class="qc-section-title">QC Photos <span class="qc-count-pill">${activeQcImages.length}</span></div></div>
                <div class="qc-grid">${activeQcImages.map((u, i) => `<div class="qc-img-item" onclick="openLightbox(${i})"><img src="${escapeHtml(u)}" /></div>`).join('')}</div>
            </div>
        </div>`;
    document.getElementById('detailFooterPrice').textContent = `$${p.displayPrice.toFixed(2)}`;
    document.getElementById('productDetailModal').classList.add('active');
};

window.openLightbox = function(i) {
    activeQcIndex = i;
    document.getElementById('lightboxImg').src = activeQcImages[i];
    document.getElementById('lightboxCounter').textContent = `${i + 1} / ${activeQcImages.length}`;
    document.getElementById('imageLightbox').classList.add('active');
};

window.submitSourcingForm = async function(e) {
    e.preventDefault();
    const f = e.target;
    await apiPost('/api/sourcing', {
        product_name: f.product_name.value.trim(),
        reference_url: f.reference_url.value.trim(),
        style_slug: f.style_slug.value,
        target_price: parseFloat(f.target_price.value) || 0,
        size_color: f.size_color.value.trim(),
        contact_info: f.contact_info.value.trim(),
        note: f.note.value.trim()
    });
    alert('Submitted!');
    f.reset();
    document.getElementById('sourcingModal').classList.remove('active');
};

async function loadProducts() {
    try {
        const r = await fetch(API_URL);
        const data = await r.json();
        allProducts = data.map(normalizeProduct).filter(p => p.displayName && p.link).reverse();
        const boot = await apiGet('/api/bootstrap?visitor_id=' + encodeURIComponent(getVisitorId()));
        if (boot && boot.ok) {
            if (boot.styles && boot.styles.length) d1Styles = boot.styles;
            d1StyleMap = boot.styleMap || [];
            d1Stats = boot.stats || {};
            d1LikedKeys = new Set(boot.likedKeys || []);
        }
        attachStats();
        isLoading = false;
        renderStyleTabs();
        renderProducts();
    } catch (e) {
        document.getElementById('productGrid').innerHTML = `<div class="error-message">Load failed</div>`;
        isLoading = false;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.js-signup-link').forEach(a => a.href = `https://ikako.vip/r/${config.affcode}`);
    const closeSignup = () => document.getElementById('signupPromptModal')?.classList.remove('active');
    document.getElementById('closeSignupModalBtn')?.addEventListener('click', closeSignup);
    document.getElementById('signupDeclineBtn')?.addEventListener('click', closeSignup);
    document.getElementById('signupPromptBtn')?.addEventListener('click', () => setTimeout(closeSignup, 150));

    document.getElementById('closeDetailModalBtn')?.addEventListener('click', () => document.getElementById('productDetailModal').classList.remove('active'));
    document.getElementById('detailBuyBtn')?.addEventListener('click', () => { if (activeDetailProduct) openAgentModal(activeDetailProduct.link); });
    document.getElementById('closeAgentModalBtn')?.addEventListener('click', () => document.getElementById('agentModal').classList.remove('active'));
    document.getElementById('openSourcingBtn')?.addEventListener('click', () => document.getElementById('sourcingModal').classList.add('active'));
    document.getElementById('closeSourcingModalBtn')?.addEventListener('click', () => document.getElementById('sourcingModal').classList.remove('active'));
    document.getElementById('lightboxCloseBtn')?.addEventListener('click', () => document.getElementById('imageLightbox').classList.remove('active'));

    document.getElementById('searchInput')?.addEventListener('input', function() {
        currentKeyword = this.value.trim(); currentPage = 1; if (!isLoading) renderProducts();
    });
    document.querySelectorAll('.category-btn').forEach(b => b.addEventListener('click', function() {
        document.querySelectorAll('.category-btn').forEach(x => x.classList.remove('active'));
        this.classList.add('active'); currentCategory = this.dataset.category; currentPage = 1;
        if (!isLoading) renderProducts();
    }));

    loadProducts();
});
