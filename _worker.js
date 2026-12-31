// Cloudflare Pages Advanced Mode Worker / API Backend for KakoBuy Finds
// Routes:
// GET  /api/bootstrap?visitor_id=xxx
// GET  /api/styles
// GET  /api/style-map
// GET  /api/trending
// POST /api/like          { product_key, item_id, visitor_id, action? }
// POST /api/event         { product_key, event_type, visitor_id }
// POST /api/sourcing      { product_name, reference_url, ... }
// GET  /api/sourcing      (recent public summary)

function jsonResponse(data, status = 200) {
    return new Response(JSON.stringify(data), {
        status,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Cache-Control': 'no-store'
        }
    });
}

async function readJsonBody(request) {
    try {
        const text = await request.text();
        if (!text) return {};
        return JSON.parse(text);
    } catch {
        return null;
    }
}

async function handleBootstrap(url, env) {
    const visitorId = (url.searchParams.get('visitor_id') || '').trim();

    const stylesRes = await env.DB.prepare(
        `SELECT id, slug, name_zh, name_en, subtitle, cover_image, sort_order
         FROM style_edits
         WHERE is_active = 1
         ORDER BY sort_order ASC, id ASC`
    ).all();

    const mapRes = await env.DB.prepare(
        `SELECT product_key, item_id, style_slug, sub_tag, sort_weight
         FROM product_style_map
         ORDER BY sort_weight DESC, id ASC`
    ).all();

    const statsRes = await env.DB.prepare(
        `SELECT product_key, item_id, like_count, view_count, buy_click_count, trend_score, last_liked_at
         FROM product_stats`
    ).all();

    let likedKeys = [];
    if (visitorId) {
        const likedRes = await env.DB.prepare(
            `SELECT product_key FROM product_likes WHERE visitor_id = ?`
        ).bind(visitorId).all();
        likedKeys = (likedRes.results || []).map(r => r.product_key);
    }

    const styles = stylesRes.results || [];
    const styleMap = mapRes.results || [];
    const stats = {};
    (statsRes.results || []).forEach(row => {
        stats[row.product_key] = row;
    });

    const trending = Object.values(stats)
        .filter(s => (s.trend_score || 0) > 0 || (s.like_count || 0) > 0)
        .sort((a, b) => (b.trend_score || 0) - (a.trend_score || 0))
        .slice(0, 24);

    return jsonResponse({
        ok: true,
        styles,
        styleMap,
        stats,
        likedKeys,
        trending
    });
}

async function handleLike(request, env) {
    const body = await readJsonBody(request);
    if (!body) return jsonResponse({ ok: false, error: 'Invalid JSON' }, 400);

    const productKey = String(body.product_key || '').trim();
    const itemId = String(body.item_id || '').trim();
    const visitorId = String(body.visitor_id || '').trim();

    if (!productKey || !visitorId) {
        return jsonResponse({ ok: false, error: 'product_key and visitor_id are required' }, 400);
    }

    const existing = await env.DB.prepare(
        `SELECT id FROM product_likes WHERE product_key = ? AND visitor_id = ?`
    ).bind(productKey, visitorId).first();

    let liked = false;

    if (existing) {
        await env.DB.prepare(
            `DELETE FROM product_likes WHERE product_key = ? AND visitor_id = ?`
        ).bind(productKey, visitorId).run();

        await env.DB.prepare(
            `UPDATE product_stats
             SET like_count = CASE WHEN like_count > 0 THEN like_count - 1 ELSE 0 END,
                 trend_score = CASE WHEN trend_score > 5 THEN trend_score - 5 ELSE 0 END,
                 updated_at = datetime('now')
             WHERE product_key = ?`
        ).bind(productKey).run();

        liked = false;
    } else {
        await env.DB.prepare(
            `INSERT OR IGNORE INTO product_likes (product_key, visitor_id) VALUES (?, ?)`
        ).bind(productKey, visitorId).run();

        await env.DB.prepare(
            `INSERT INTO product_stats (product_key, item_id, like_count, trend_score, last_liked_at, updated_at)
             VALUES (?, ?, 1, 5.0, datetime('now'), datetime('now'))
             ON CONFLICT(product_key) DO UPDATE SET
               item_id = CASE WHEN excluded.item_id != '' THEN excluded.item_id ELSE product_stats.item_id END,
               like_count = product_stats.like_count + 1,
               trend_score = product_stats.trend_score + 5.0,
               last_liked_at = datetime('now'),
               updated_at = datetime('now')`
        ).bind(productKey, itemId).run();

        await env.DB.prepare(
            `INSERT INTO product_trend_events (product_key, event_type, weight, visitor_id)
             VALUES (?, 'like', 3.0, ?)`
        ).bind(productKey, visitorId).run();

        liked = true;
    }

    const stat = await env.DB.prepare(
        `SELECT like_count, view_count, buy_click_count, trend_score FROM product_stats WHERE product_key = ?`
    ).bind(productKey).first();

    return jsonResponse({
        ok: true,
        liked,
        product_key: productKey,
        like_count: stat ? stat.like_count : 0,
        trend_score: stat ? stat.trend_score : 0
    });
}

async function handleEvent(request, env) {
    const body = await readJsonBody(request);
    if (!body) return jsonResponse({ ok: false, error: 'Invalid JSON' }, 400);

    const productKey = String(body.product_key || '').trim();
    const itemId = String(body.item_id || '').trim();
    const eventType = String(body.event_type || '').trim();
    const visitorId = String(body.visitor_id || '').trim();

    const allowed = {
        view: { weight: 0.5, score: 0.5, field: 'view_count' },
        qc_view: { weight: 1.5, score: 1.5, field: null },
        buy_click: { weight: 3.0, score: 3.0, field: 'buy_click_count' }
    };

    if (!productKey || !allowed[eventType]) {
        return jsonResponse({ ok: false, error: 'Invalid product_key or event_type' }, 400);
    }

    const cfg = allowed[eventType];

    await env.DB.prepare(
        `INSERT INTO product_trend_events (product_key, event_type, weight, visitor_id)
         VALUES (?, ?, ?, ?)`
    ).bind(productKey, eventType, cfg.weight, visitorId).run();

    if (eventType === 'view') {
        await env.DB.prepare(
            `INSERT INTO product_stats (product_key, item_id, view_count, trend_score, updated_at)
             VALUES (?, ?, 1, 0.5, datetime('now'))
             ON CONFLICT(product_key) DO UPDATE SET
               item_id = CASE WHEN excluded.item_id != '' THEN excluded.item_id ELSE product_stats.item_id END,
               view_count = product_stats.view_count + 1,
               trend_score = product_stats.trend_score + 0.5,
               updated_at = datetime('now')`
        ).bind(productKey, itemId).run();
    } else if (eventType === 'buy_click') {
        await env.DB.prepare(
            `INSERT INTO product_stats (product_key, item_id, buy_click_count, trend_score, updated_at)
             VALUES (?, ?, 1, 3.0, datetime('now'))
             ON CONFLICT(product_key) DO UPDATE SET
               item_id = CASE WHEN excluded.item_id != '' THEN excluded.item_id ELSE product_stats.item_id END,
               buy_click_count = product_stats.buy_click_count + 1,
               trend_score = product_stats.trend_score + 3.0,
               updated_at = datetime('now')`
        ).bind(productKey, itemId).run();
    } else if (eventType === 'qc_view') {
        await env.DB.prepare(
            `INSERT INTO product_stats (product_key, item_id, trend_score, updated_at)
             VALUES (?, ?, 1.5, datetime('now'))
             ON CONFLICT(product_key) DO UPDATE SET
               item_id = CASE WHEN excluded.item_id != '' THEN excluded.item_id ELSE product_stats.item_id END,
               trend_score = product_stats.trend_score + 1.5,
               updated_at = datetime('now')`
        ).bind(productKey, itemId).run();
    }

    return jsonResponse({ ok: true });
}

async function handleTrending(env) {
    const res = await env.DB.prepare(
        `SELECT product_key, item_id, like_count, view_count, buy_click_count, trend_score, updated_at
         FROM product_stats
         WHERE trend_score > 0 OR like_count > 0
         ORDER BY trend_score DESC, like_count DESC
         LIMIT 30`
    ).all();

    const recentRes = await env.DB.prepare(
        `SELECT product_key, event_type, COUNT(*) as cnt
         FROM product_trend_events
         WHERE created_at >= datetime('now', '-7 days')
         GROUP BY product_key, event_type`
    ).all();

    return jsonResponse({
        ok: true,
        trending: res.results || [],
        recentEvents: recentRes.results || []
    });
}

async function handleCreateSourcing(request, env) {
    const body = await readJsonBody(request);
    if (!body) return jsonResponse({ ok: false, error: 'Invalid JSON' }, 400);

    const productName = String(body.product_name || '').trim();
    const contactInfo = String(body.contact_info || '').trim();

    if (!productName || !contactInfo) {
        return jsonResponse({ ok: false, error: 'product_name and contact_info are required' }, 400);
    }

    const referenceUrl = String(body.reference_url || '').trim();
    const imageUrl = String(body.image_url || '').trim();
    const category = String(body.category || '').trim();
    const styleSlug = String(body.style_slug || '').trim();
    const targetPrice = Number(body.target_price) || 0;
    const sizeColor = String(body.size_color || '').trim();
    const note = String(body.note || '').trim().slice(0, 1000);

    const result = await env.DB.prepare(
        `INSERT INTO sourcing_requests
         (product_name, reference_url, image_url, category, style_slug, target_price, size_color, contact_info, note)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
        productName,
        referenceUrl,
        imageUrl,
        category,
        styleSlug,
        targetPrice,
        sizeColor,
        contactInfo,
        note
    ).run();

    return jsonResponse({
        ok: true,
        id: result.meta ? result.meta.last_row_id : null
    });
}

export default {
    async fetch(request, env) {
        if (request.method === 'OPTIONS') {
            return new Response(null, {
                status: 204,
                headers: {
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
                    'Access-Control-Allow-Headers': 'Content-Type'
                }
            });
        }

        const url = new URL(request.url);
        const path = url.pathname;

        if (path.startsWith('/api/')) {
            if (!env.DB) {
                return jsonResponse({ ok: false, error: 'D1 binding DB is not configured' }, 500);
            }

            try {
                if (path === '/api/bootstrap' && request.method === 'GET') {
                    return await handleBootstrap(url, env);
                }
                if (path === '/api/trending' && request.method === 'GET') {
                    return await handleTrending(env);
                }
                if (path === '/api/like' && request.method === 'POST') {
                    return await handleLike(request, env);
                }
                if (path === '/api/event' && request.method === 'POST') {
                    return await handleEvent(request, env);
                }
                if (path === '/api/sourcing' && request.method === 'POST') {
                    return await handleCreateSourcing(request, env);
                }
                return jsonResponse({ ok: false, error: 'API route not found' }, 404);
            } catch (err) {
                return jsonResponse({ ok: false, error: err.message || 'Internal error' }, 500);
            }
        }

        if (env.ASSETS) {
            return env.ASSETS.fetch(request);
        }

        return new Response('Not found', { status: 404 });
    }
};
