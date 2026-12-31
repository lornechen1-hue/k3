// KakoBuy Finds Frontend App
// 依赖 index.html 中的 DOM 节点，并且与 worker.js (/api/*) 通信

const API_URL = 'https://api.sheetbest.com/sheets/c82bb7a0-7a41-4e0f-887a-b263eed4660c';
const API_BASE = ''; // 同域部署留空；跨域可填 Worker 域名

const PAGE_SIZE = 24;

// 多语言（保留原有 10 语，并补充新增 UI 词条）
const translations = {
    en: {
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
        alertGuide: "📖 Buying Guide link pending configuration.",
        alertTiktok: "📱 TikTok link pending configuration.",
        topSearches: "Top Searches:", prevPage: "Prev", nextPage: "Next",
        pageInfo: "Page {page} of {total} · {count} items",
        signupNav: "Sign Up",
        signupModalTitle: "🎁 Register & Get $450 Coupons",
        signupModalSub: "New user exclusive bonus on KakoBuy. Register via our partner link to unlock coupons and shipping discounts.",
        signupModalBtn: "Sign Up on KakoBuy",
        signupModalDecline: "No thanks, continue browsing",
        signupFixed: "🎁 Sign Up Bonus",
        qcBadge: "QC",
        detailModalTitle: "Product Details & QC Photos",
        detailQcTitle: "QC Photos",
        detailQcSubtitle: "Real inspection photos · Click image to zoom",
        detailTip: "Verified QC photos available. Click Buy Now to select your preferred purchasing agent.",
        detailFooterPriceLabel: "Product Price",
        sortDefault: "Default",
        sortLikes: "Most Liked",
        sortTrending: "Trending",
        sourcingBtn: "Sourcing Request",
        sourcingTitle: "Submit Sourcing Request",
        sourcingSubtitle: "Can't find an item? Tell us the link, size, or reference.",
        sourcingName: "Product Name *",
        sourcingUrl: "Reference URL / Weidian Link",
        sourcingStyle: "Style Edit",
        sourcingPrice: "Target Price ($)",
        sourcingSize: "Size / Color",
        sourcingContact: "Contact (Discord / Email / WhatsApp) *",
        sourcingNote: "Notes",
        sourcingSubmit: "Submit Request",
        sourcingSuccess: "Submitted! We will review your request soon.",
        styleAll: "ALL EDITS",
        styleTitle: "STYLE EDIT"
    },
    zh: {
        online: "在线", buyingGuide: "购买指南",
        bannerTitle1: "注册立享", bannerTitle2: "优惠券",
        bannerSub: "新用户专享 · 限时福利 · 全站通用",
        searchPlaceholder: "🔍 搜索商品名称...",
        priceRange: "价格范围 ($)", btnFilter: "筛选", btnReset: "重置",
        catAll: "全部", catShoes: "鞋子", catBoots: "靴子", catShorts: "短裤", catPants: "长裤",
        catShirts: "衬衫", catTshirt: "T恤", catLongSleeve: "长袖T恤", catSweater: "毛衣",
        catHoodies: "卫衣", catJackets: "夹克", catDownJacket: "羽绒服",
        catAccessories: "配饰", catBackpack: "背包", catHat: "帽子", catOther: "其他",
        loading: "⏳ 加载商品中...", noResult: "😕 没有找到匹配的商品",
        errorLoad: "❌ 加载失败，请检查网络", buyBtn: "立即购买",
        chooseAgent: "选择购买平台", agentSubtitle: "请选择您偏好的代购平台进行购买",
        alertGuide: "📖 购买指南链接待配置。", alertTiktok: "📱 TikTok 链接待配置。",
        topSearches: "大家都在搜：", prevPage: "上一页", nextPage: "下一页",
        pageInfo: "第 {page} / {total} 页 · 共 {count} 件商品",
        signupNav: "注册领券",
        signupModalTitle: "🎁 注册立领 $450 优惠券",
        signupModalSub: "KakoBuy 新用户专属福利，通过联盟链接注册即可解锁优惠券与运费折扣。",
        signupModalBtn: "立即前往 KakoBuy 注册",
        signupModalDecline: "暂不注册，继续浏览",
        signupFixed: "🎁 注册领 $450",
        qcBadge: "实拍QC",
        detailModalTitle: "商品详情与 QC 实拍图",
        detailQcTitle: "QC 质检实拍图",
        detailQcSubtitle: "仓库实拍图 · 点击图片可放大查看",
        detailTip: "该商品已上传 QC 实拍图，点击右下角立即购买可选择代购平台下单。",
        detailFooterPriceLabel: "商品价格",
        sortDefault: "默认排序",
        sortLikes: "点赞最多",
        sortTrending: "热门趋势",
        sourcingBtn: "求购登记",
        sourcingTitle: "提交求购需求",
        sourcingSubtitle: "找不到想要的款式？填写链接、尺码或参考信息，我们帮你找。",
        sourcingName: "商品名称 *",
        sourcingUrl: "参考链接 / 微店链接",
        sourcingStyle: "所属风格分区",
        sourcingPrice: "目标价格 ($)",
        sourcingSize: "尺码 / 颜色",
        sourcingContact: "联系方式 (Discord / 邮箱 / WhatsApp) *",
        sourcingNote: "备注说明",
        sourcingSubmit: "提交求购",
        sourcingSuccess: "提交成功！我们会尽快审核并联系你。",
        styleAll: "全部风格",
        styleTitle: "风格分区"
    }
    // 其余语种可继续沿用原有逻辑，这里保留 en/zh 为主，其余 fallback 到 en
};

let currentLang = 'en';
let allProducts = [];
const productRegistry = {};
let productIdCounter = 0;

let currentCategory = 'all';
let currentStyle = 'all';
let currentSort = 'default'; // default | likes | trending
let currentKeyword = '';
let isLoading = true;
let priceMin = null;
let priceMax = null;
let currentPage = 1;

let d1Styles = [];
let d1StyleMap = [];
let d1Stats = {};
let d1LikedKeys = new Set();
let d1Trending = [];

let activeDetailProduct = null;
let activeQcImages = [];
let activeQcIndex = 0;

let searchHistory = JSON.parse(localStorage.getItem('kako_search_history') || '{}');

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getVisitorId() {
    let vid = localStorage.getItem('kako_visitor_id');
    if (!vid) {
        vid = 'v_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
        localStorage.setItem('kako_visitor_id', vid);
    }
    return vid;
}

function extractItemId(link) {
    try {
        const u = new URL(link);
        return u.searchParams.get('itemID') || u.searchParams.get('id') || '';
    } catch {
        const m = String(link || '').match(/itemID(?:=|%3D)(\d+)/i);
        return m ? m[1] : '';
    }
}

function makeProductKey(raw, itemId) {
    if (itemId) return `wd_${itemId}`;
    const link = String(raw.link || '').trim();
    if (link) {
        let hash = 0;
        for (let i = 0; i < link.length; i++) {
            hash = ((hash << 5) - hash + link.charCodeAt(i)) | 0;
        }
        return `lk_${Math.abs(hash)}`;
    }
    return `nm_${String(raw.display_name || raw.name || '').trim().slice(0, 32)}`;
}

async function apiGet(path) {
    try {
        const res = await fetch(`${API_BASE}${path}`, { headers: { 'Accept': 'application/json' } });
        if (!res.ok) return null;
        return await res.json();
    } catch {
        return null;
    }
}

async function apiPost(path, payload) {
    try {
        const res = await fetch(`${API_BASE}${path}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!res.ok) return null;
        return await res.json();
    } catch {
        return null;
    }
}

function renderTopSearches() {
    const container = document.getElementById('topSearchesContainer');
    if (!container) return;
    const sorted = Object.entries(searchHistory).sort((a, b) => b[1] - a[1]).slice(0, 5);
    if (sorted.length === 0) {
        container.style.display = 'none';
        return;
    }
    const tagsHTML = sorted.map(item =>
        `<span class="search-tag" onclick="triggerSearch('${escapeHtml(item[0])}')">${escapeHtml(item[0])}</span>`
    ).join('');
    const label = (translations[currentLang] || translations.en).topSearches || 'Top Searches:';
    container.style.display = 'flex';
    container.innerHTML = `<span>${label}</span> ${tagsHTML}`;
}

window.triggerSearch = function(keyword) {
    const input = document.getElementById('searchInput');
    if (input) input.value = keyword;
    currentKeyword = keyword;
    currentPage = 1;
    if (!isLoading) renderProducts();
};

function extractQcImages(raw) {
    const keys = ['qc1', 'qc2', 'qc3', 'qc4', 'QC1', 'QC2', 'QC3', 'QC4'];
    const seen = new Set();
    const urls = [];
    keys.forEach(k => {
        const val = String(raw[k] || '').trim();
        if (val && /^https?:\/\//i.test(val) && !seen.has(val)) {
            seen.add(val);
            urls.push(val);
        }
    });
    return urls;
}

function mapCategory(raw) {
    const compact = String(raw || '').trim().toLowerCase().replace(/[-_/]+/g, ' ').replace(/\s+/g, ' ');
    if (!compact) return { primary: 'other', groups: ['other'] };
    if (['t shirt', 'tshirt', 't-shirts', 'tshirts', 'tee', 'tees'].includes(compact)) return { primary: 't-shirt', groups: ['t-shirt', 'shirts'] };
    if (compact.includes('long sleeve') || compact.includes('longsleeve')) return { primary: 'long-sleeve-tee', groups: ['long-sleeve-tee', 't-shirt', 'shirts'] };
    if (compact.includes('sweater') || compact.includes('knit')) return { primary: 'sweater', groups: ['sweater', 'shirts'] };
    if (['shirt', 'shirts', 'top', 'tops'].includes(compact)) return { primary: 'shirts', groups: ['shirts'] };
    if (compact.includes('down jacket') || compact.includes('puffer')) return { primary: 'down-jacket', groups: ['down-jacket', 'jackets'] };
    if (['jacket', 'jackets', 'coat', 'coats'].includes(compact)) return { primary: 'jackets', groups: ['jackets'] };
    if (['hoodie', 'hoodies', 'sweatshirt'].includes(compact)) return { primary: 'hoodies', groups: ['hoodies'] };
    if (['boot', 'boots'].includes(compact)) return { primary: 'boots', groups: ['boots', 'shoes'] };
    if (['shoe', 'shoes', 'sneaker', 'sneakers', 'footwear'].includes(compact)) return { primary: 'shoes', groups: ['shoes'] };
    if (['short', 'shorts'].includes(compact)) return { primary: 'shorts', groups: ['shorts'] };
    if (['pant', 'pants', 'trouser', 'jeans'].includes(compact)) return { primary: 'pants', groups: ['pants'] };
    if (compact.includes('backpack')) return { primary: 'backpack', groups: ['backpack', 'accessories'] };
    if (compact.includes('bag') || compact.includes('tote') || compact.includes('accessories')) return { primary: 'accessories', groups: ['accessories'] };
    if (['hat', 'hats', 'cap', 'caps'].includes(compact)) return { primary: 'hat', groups: ['hat', 'accessories'] };
    return { primary: compact, groups: [compact, 'other'] };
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
    const image = String(raw.image || '').trim();
    const qcImages = extractQcImages(raw);
    const itemId = extractItemId(link);
    const productKey = makeProductKey(raw, itemId);
    const id = ++productIdCounter;

    const productObj = {
        id,
        productKey,
        itemId,
        displayName,
        rawName,
        displayPrice,
        category: catInfo.primary,
        categoryGroups: catInfo.groups,
        rawCategory: String(raw.category || '').trim(),
        link,
        image,
        qcImages,
        searchText: `${displayName} ${rawName}`.toLowerCase()
    };
    productRegistry[id] = productObj;
    return productObj;
}

function attachStyleAndStats() {
    const styleSlugsByProduct = {};
    d1StyleMap.forEach(row => {
        if (!styleSlugsByProduct[row.product_key]) styleSlugsByProduct[row.product_key] = [];
        styleSlugsByProduct[row.product_key].push(row.style_slug);
    });

    allProducts.forEach(p => {
        const st = d1Stats[p.productKey] || {};
        p.likeCount = st.like_count || 0;
        p.viewCount = st.view_count || 0;
        p.buyClickCount = st.buy_click_count || 0;
        p.trendScore = st.trend_score || 0;
        p.liked = d1LikedKeys.has(p.productKey);
        p.styles = styleSlugsByProduct[p.productKey] || inferStyles(p);
    });
}

function inferStyles(p) {
    const text = `${p.displayName} ${p.rawName} ${p.rawCategory}`.toLowerCase();
    const res = [];
    if (/(trench|plaid|tartan|burberry|oxford|loafer|brogue|mod|harrington)/.test(text)) res.push('british');
    if (/(hoodie|varsity|jersey|campus|street|cap|baggy|oversized|stussy|supreme|nike|adidas)/.test(text)) res.push('street');
    if (/(grunge|punk|archive|distressed|graphic|skull|cross|goth|opium)/.test(text)) res.push('subculture');
    if (/(sweater|knit|cashmere|polo|wool|coat|ami|quiet|old money)/.test(text)) res.push('oldmoney');
    if (/(gore|shell|fleece|jacket|puffer|down|cargo|technical|salomon|asics|outdoor)/.test(text)) res.push('gorpcore');
    return res;
}

function getFilteredProducts() {
    const kw = currentKeyword.trim().toLowerCase();
    let list = allProducts.filter(product => {
        const categoryMatch = currentCategory === 'all' || product.categoryGroups.includes(currentCategory);
        const styleMatch = currentStyle === 'all' || (product.styles && product.styles.includes(currentStyle));
        const keywordMatch = !kw || product.searchText.includes(kw);
        let priceMatch = true;
        if (priceMin !== null && product.displayPrice < priceMin) priceMatch = false;
        if (priceMax !== null && product.displayPrice > priceMax) priceMatch = false;
        return categoryMatch && styleMatch && keywordMatch && priceMatch;
    });

    if (currentSort === 'likes') {
        list.sort((a, b) => (b.likeCount - a.likeCount) || (b.trendScore - a.trendScore));
    } else if (currentSort === 'trending') {
        list.sort((a, b) => (b.trendScore - a.trendScore) || (b.likeCount - a.likeCount));
    }

    return list;
}

function renderStyleTabs() {
    const container = document.getElementById('styleEditTabs');
    if (!container) return;
    const dict = translations[currentLang] || translations.en;
    const allTab = `<button class="style-tab ${currentStyle === 'all' ? 'active' : ''}" onclick="setStyleFilter('all')">
        <span class="st-en">ALL</span><span class="st-zh">${escapeHtml(dict.styleAll)}</span>
    </button>`;
    const tabs = d1Styles.map(st => `
        <button class="style-tab ${currentStyle === st.slug ? 'active' : ''}" onclick="setStyleFilter('${escapeHtml(st.slug)}')">
            <span class="st-en">${escapeHtml(st.name_en)}</span>
            <span class="st-zh">${escapeHtml(st.name_zh)}</span>
        </button>
    `).join('');
    container.innerHTML = allTab + tabs;
}

window.setStyleFilter = function(slug) {
    currentStyle = slug;
    currentPage = 1;
    renderStyleTabs();
    renderProducts();
};

window.setSortMode = function(mode) {
    currentSort = mode;
    currentPage = 1;
    document.querySelectorAll('.sort-pill').forEach(el => {
        el.classList.toggle('active', el.dataset.sort === mode);
    });
    renderProducts();
};

window.toggleLike = async function(event, productId) {
    event.stopPropagation();
    const product = productRegistry[productId];
    if (!product) return;
    const visitorId = getVisitorId();

    // 乐观更新
    product.liked = !product.liked;
    product.likeCount = Math.max(0, product.likeCount + (product.liked ? 1 : -1));
    renderProducts();

    const res = await apiPost('/api/like', {
        product_key: product.productKey,
        item_id: product.itemId,
        visitor_id: visitorId
    });
    if (res && res.ok) {
        product.liked = !!res.liked;
        product.likeCount = res.like_count || 0;
        product.trendScore = res.trend_score || product.trendScore;
        if (product.liked) d1LikedKeys.add(product.productKey);
        else d1LikedKeys.delete(product.productKey);
        renderProducts();
    }
};

function renderProducts() {
    const grid = document.getElementById('productGrid');
    const paginationEl = document.getElementById('pagination');
    const filtered = getFilteredProducts();
    const dict = translations[currentLang] || translations.en;

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="no-result">${dict.noResult}</div>`;
        paginationEl.classList.remove('show');
        return;
    }

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;
    const start = (currentPage - 1) * PAGE_SIZE;
    const pageProducts = filtered.slice(start, start + PAGE_SIZE);

    grid.innerHTML = pageProducts.map(p => {
        const hasQc = p.qcImages && p.qcImages.length > 0;
        return `
            <div class="product-card" onclick="handleProductClick(${p.id})">
                <div class="product-image-wrapper">
                    ${hasQc ? `<span class="card-qc-badge"><i class="fas fa-camera"></i> ${escapeHtml(dict.qcBadge || 'QC')}</span>` : ''}
                    <button type="button" class="card-like-btn ${p.liked ? 'liked' : ''}" onclick="toggleLike(event, ${p.id})" title="Like">
                        <i class="${p.liked ? 'fas' : 'far'} fa-heart"></i> <span>${p.likeCount || 0}</span>
                    </button>
                    ${p.image ? `<img class="product-image" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.displayName)}" loading="lazy" />` : ''}
                </div>
                <div class="product-body">
                    <div class="product-name">${escapeHtml(p.displayName)}</div>
                    <div class="product-meta">
                        <span class="product-price">$${p.displayPrice.toFixed(2)}</span>
                        ${p.trendScore > 0 ? `<span class="product-trend-tag">🔥 ${Math.round(p.trendScore)}</span>` : ''}
                    </div>
                    <div class="product-link-btn">${escapeHtml(dict.buyBtn || 'Buy Now')}</div>
                </div>
            </div>
        `;
    }).join('');

    // Pagination
    if (totalPages <= 1) {
        paginationEl.classList.remove('show');
        paginationEl.innerHTML = '';
        return;
    }
    const buttons = [];
    for (let i = 1; i <= totalPages; i++) {
        if (totalPages > 7 && i > 3 && i < totalPages - 2 && Math.abs(i - currentPage) > 1) {
            if (buttons[buttons.length - 1] !== '...') buttons.push('...');
            continue;
        }
        buttons.push(i);
    }
    paginationEl.innerHTML = buttons.map(item => {
        if (item === '...') return `<span class="page-ellipsis">...</span>`;
        return `<button class="page-btn ${item === currentPage ? 'active' : ''}" onclick="goToPage(${item})">${item}</button>`;
    }).join('') + `<div class="page-info">${dict.pageInfo.replace('{page}', currentPage).replace('{total}', totalPages).replace('{count}', filtered.length)}</div>`;
    paginationEl.classList.add('show');
}

window.goToPage = function(page) {
    const filtered = getFilteredProducts();
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (page < 1 || page > totalPages || page === currentPage) return;
    currentPage = page;
    renderProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

function generateAgentLinks(originalUrl) {
    const itemId = extractItemId(originalUrl);
    const encodedUrl = encodeURIComponent(originalUrl);
    if (!itemId) {
        return [
            { name: 'KakoBuy', url: `https://item2.kakobuy.com/item/details?url=${encodedUrl}&affcode=${window.__affcode || '4y5ft'}` },
            { name: 'Litbuy', url: `https://litbuy.com/?inviteCode=JINWOO` },
            { name: 'Usfans', url: `https://usfans.com/?ref=9SGVFY` },
            { name: 'Oopbuy', url: `https://oopbuy.com/` }
        ];
    }
    return [
        { name: 'KakoBuy', url: `https://item2.kakobuy.com/item/details?url=${encodedUrl}&affcode=${window.__affcode || '4y5ft'}` },
        { name: 'Litbuy', url: `https://litbuy.com/product/weidian/${itemId}?inviteCode=JINWOO` },
        { name: 'Usfans', url: `https://usfans.com/product/3/${itemId}?ref=9SGVFY` },
        { name: 'Oopbuy', url: `https://oopbuy.com/product/weidian/${itemId}?originKeywordUrl=${encodedUrl}` }
    ];
}

window.openAgentModal = function(originalUrl, product) {
    const agents = generateAgentLinks(originalUrl);
    const agentList = document.getElementById('agentList');
    agentList.innerHTML = agents.map(agent => `
        <a href="${escapeHtml(agent.url)}" target="_blank" class="agent-btn" onclick="recordBuyClick('${escapeHtml(product ? product.productKey : '')}', '${escapeHtml(product ? product.itemId : '')}')">
            <span>${escapeHtml(agent.name)}</span>
            <i class="fas fa-arrow-right arrow"></i>
        </a>
    `).join('');
    document.getElementById('agentModal').classList.add('active');
};

window.recordBuyClick = function(productKey, itemId) {
    if (!productKey) return;
    apiPost('/api/event', {
        product_key: productKey,
        item_id: itemId,
        event_type: 'buy_click',
        visitor_id: getVisitorId()
    });
};

window.handleProductClick = function(productId) {
    const product = productRegistry[productId];
    if (!product) return;
    apiPost('/api/event', {
        product_key: product.productKey,
        item_id: product.itemId,
        event_type: 'view',
        visitor_id: getVisitorId()
    });
    if (!product.qcImages || product.qcImages.length === 0) {
        openAgentModal(product.link, product);
        return;
    }
    openProductDetailModal(product);
};

function openProductDetailModal(product) {
    activeDetailProduct = product;
    activeQcImages = product.qcImages || [];
    activeQcIndex = 0;

    apiPost('/api/event', {
        product_key: product.productKey,
        item_id: product.itemId,
        event_type: 'qc_view',
        visitor_id: getVisitorId()
    });

    const dict = translations[currentLang] || translations.en;
    const detailBody = document.getElementById('detailBody');
    const detailFooterPrice = document.getElementById('detailFooterPrice');

    const qcGridHtml = activeQcImages.map((url, idx) => `
        <div class="qc-img-item" onclick="openImageLightbox(${idx})">
            <img src="${escapeHtml(url)}" alt="QC ${idx + 1}" loading="lazy" />
        </div>
    `).join('');

    detailBody.innerHTML = `
        <div class="detail-split">
            <div class="detail-left-panel">
                <div class="detail-main-img-box">
                    ${product.image ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.displayName)}" />` : ''}
                </div>
                <div class="detail-product-name">${escapeHtml(product.displayName)}</div>
                <div class="detail-meta-row">
                    <span class="detail-price">$${product.displayPrice.toFixed(2)}</span>
                    <span class="detail-cat-tag">${escapeHtml(product.rawCategory || product.category)}</span>
                </div>
                <div class="detail-tip">${escapeHtml(dict.detailTip)}</div>
            </div>
            <div class="detail-right-panel">
                <div class="qc-section-header">
                    <div class="qc-section-title">${escapeHtml(dict.detailQcTitle)} <span class="qc-count-pill">${activeQcImages.length}</span></div>
                    <span class="qc-hint">${escapeHtml(dict.detailQcSubtitle)}</span>
                </div>
                <div class="qc-grid">${qcGridHtml}</div>
            </div>
        </div>
    `;
    detailFooterPrice.textContent = `$${product.displayPrice.toFixed(2)}`;
    document.getElementById('productDetailModal').classList.add('active');
}

window.openImageLightbox = function(idx) {
    activeQcIndex = idx;
    const lb = document.getElementById('imageLightbox');
    const img = document.getElementById('lightboxImg');
    const counter = document.getElementById('lightboxCounter');
    img.src = activeQcImages[activeQcIndex];
    counter.textContent = `${activeQcIndex + 1} / ${activeQcImages.length}`;
    lb.classList.add('active');
};

async function loadProducts() {
    const grid = document.getElementById('productGrid');
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        allProducts = data.map(normalizeProduct).filter(p => p.displayName && p.link).reverse();
        attachStyleAndStats();
        isLoading = false;
        renderStyleTabs();
        renderProducts();
    } catch (e) {
        grid.innerHTML = `<div class="error-message">Load failed</div>`;
        isLoading = false;
    }
}

async function loadBootstrap() {
    const visitorId = getVisitorId();
    const data = await apiGet(`/api/bootstrap?visitor_id=${encodeURIComponent(visitorId)}`);
    if (data && data.ok) {
        d1Styles = data.styles || [];
        d1StyleMap = data.styleMap || [];
        d1Stats = data.stats || {};
        d1LikedKeys = new Set(data.likedKeys || []);
        d1Trending = data.trending || [];
        if (allProducts.length) {
            attachStyleAndStats();
            renderStyleTabs();
            renderProducts();
        }
    }
}

// 求购登记提交
window.submitSourcingForm = async function(e) {
    e.preventDefault();
    const form = e.target;
    const payload = {
        product_name: form.product_name.value.trim(),
        reference_url: form.reference_url.value.trim(),
        style_slug: form.style_slug.value,
        target_price: parseFloat(form.target_price.value) || 0,
        size_color: form.size_color.value.trim(),
        contact_info: form.contact_info.value.trim(),
        note: form.note.value.trim()
    };
    const res = await apiPost('/api/sourcing', payload);
    const dict = translations[currentLang] || translations.en;
    if (res && res.ok) {
        alert(dict.sourcingSuccess || 'Submitted!');
        form.reset();
        document.getElementById('sourcingModal').classList.remove('active');
    } else {
        alert('提交失败，请稍后重试');
    }
};

// 初始化绑定
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            currentKeyword = this.value.trim();
            currentPage = 1;
            if (!isLoading) renderProducts();
        });
    }

    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.dataset.category;
            currentPage = 1;
            if (!isLoading) renderProducts();
        });
    });

    const applyBtn = document.getElementById('applyPriceFilter');
    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            priceMin = parseFloat(document.getElementById('minPrice').value) || null;
            priceMax = parseFloat(document.getElementById('maxPrice').value) || null;
            currentPage = 1;
            renderProducts();
        });
    }

    const resetBtn = document.getElementById('resetPriceFilter');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            document.getElementById('minPrice').value = '';
            document.getElementById('maxPrice').value = '';
            priceMin = null;
            priceMax = null;
            currentPage = 1;
            renderProducts();
        });
    }

    document.getElementById('closeDetailModalBtn')?.addEventListener('click', () => {
        document.getElementById('productDetailModal').classList.remove('active');
    });

    document.getElementById('detailBuyBtn')?.addEventListener('click', () => {
        if (activeDetailProduct) openAgentModal(activeDetailProduct.link, activeDetailProduct);
    });

    document.getElementById('closeAgentModalBtn')?.addEventListener('click', () => {
        document.getElementById('agentModal').classList.remove('active');
    });

    document.getElementById('lightboxCloseBtn')?.addEventListener('click', () => {
        document.getElementById('imageLightbox').classList.remove('active');
    });

    document.getElementById('openSourcingBtn')?.addEventListener('click', () => {
        document.getElementById('sourcingModal').classList.add('active');
    });
    document.getElementById('closeSourcingModalBtn')?.addEventListener('click', () => {
        document.getElementById('sourcingModal').classList.remove('active');
    });

    loadBootstrap();
    loadProducts();
});
