// functions/api/[[path]].js
// Cloudflare Pages Functions - only handles /api/*
// Static files (index.html, styles.css, app.js) are served normally by Pages CDN

function json(data, status = 200) {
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

async function readJson(request) {
    try {
        const text = await request.text();
        return text ? JSON.parse(text) : {};
    } catch {
        return null;
    }
}

export async function onRequest(context) {
    const { request, env } = context;
    const url = new URL(request.url);
    const path = url.pathname;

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

    if (!env.DB) {
        return json({ ok: false, error: 'D1 binding DB is missing' }, 500);
    }

    try {
        // GET /api/bootstrap
        if (path === '/api/bootstrap' && request.method === 'GET') {
            const visitorId = (url.searchParams.get('visitor_id') || '').trim();

            const stylesRes = await env.DB.prepare(
                `SELECT id, slug, name_zh, name_en, subtitle, cover_image, sort_order
                 FROM style_edits WHERE is_active = 1 ORDER BY sort_order ASC, id ASC`
            ).all();

            const mapRes = await env.DB.prepare(
                `SELECT product_key, item_id, style_slug, sub_tag, sort_weight
                 FROM product_style_map ORDER BY sort_weight DESC, id ASC`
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

            const stats = {};
            (statsRes.results || []).forEach(row => { stats[row.product_key] = row; });

            const trending = Object.values(stats)
                .filter(s => (s.trend_score || 0) > 0 || (s.like_count || 0) > 0)
                .sort((a, b) => (b.trend_score || 0) - (a.trend_score || 0))
                .slice(0, 24);

            return json({
                ok: true,
                styles: stylesRes.results || [],
                styleMap: mapRes.results || [],
                stats,
                likedKeys,
                trending
            });
        }

        // GET /api/trending
        if (path === '/api/trending' && request.method === 'GET') {
            const res = await env.DB.prepare(
                `SELECT product_key, item_id, like_count, view_count, buy_click_count, trend_score, updated_at
                 FROM product_stats
                 WHERE trend_score > 0 OR like_count > 0
                 ORDER BY trend_score DESC, like_count DESC LIMIT 30`
            ).all();
            return json({ ok: true, trending: res.results || [] });
        }

        // POST /api/like
        if (path === '/api/like' && request.method === 'POST') {
            const body = await readJson(request);
            if (!body) return json({ ok: false, error: 'Invalid JSON' }, 400);

            const productKey = String(body.product_key || '').trim();
            const itemId = String(body.item_id || '').trim();
            const visitorId = String(body.visitor_id || '').trim();

            if (!productKey || !visitorId) {
                return json({ ok: false, error: 'product_key and visitor_id required' }, 400);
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
                `SELECT like_count, trend_score FROM product_stats WHERE product_key = ?`
            ).bind(productKey).first();

            return json({
                ok: true,
                liked,
                product_key: productKey,
                like_count: stat ? stat.like_count : 0,
                trend_score: stat ? stat.trend_score : 0
            });
        }

        // POST /api/event
        if (path === '/api/event' && request.method === 'POST') {
            const body = await readJson(request);
            if (!body) return json({ ok: false, error: 'Invalid JSON' }, 400);

            const productKey = String(body.product_key || '').trim();
            const itemId = String(body.item_id || '').trim();
            const eventType = String(body.event_type || '').trim();
            const visitorId = String(body.visitor_id || '').trim();

            const allowed = {
                view: { weight: 0.5, score: 0.5 },
                qc_view: { weight: 1.5, score: 1.5 },
                buy_click: { weight: 3.0, score: 3.0 }
            };
            if (!productKey || !allowed[eventType]) {
                return json({ ok: false, error: 'Invalid event' }, 400);
            }

            const cfg = allowed[eventType];
            await env.DB.prepare(
                `INSERT INTO product_trend_events (product_key, event_type, weight, visitor_id)
                 VALUES (?, ?, ?, ?)`
            ).bind(productKey, eventType, cfg.weight, visitorId).run();

            await env.DB.prepare(
                `INSERT INTO product_stats (product_key, item_id, trend_score, updated_at)
                 VALUES (?, ?, ?, datetime('now'))
                 ON CONFLICT(product_key) DO UPDATE SET
                   item_id = CASE WHEN excluded.item_id != '' THEN excluded.item_id ELSE product_stats.item_id END,
                   trend_score = product_stats.trend_score + ?,
                   updated_at = datetime('now')`
            ).bind(productKey, itemId, cfg.score, cfg.score).run();

            return json({ ok: true });
        }

        // POST /api/sourcing
        if (path === '/api/sourcing' && request.method === 'POST') {
            const body = await readJson(request);
            if (!body) return json({ ok: false, error: 'Invalid JSON' }, 400);

            const productName = String(body.product_name || '').trim();
            const contactInfo = String(body.contact_info || '').trim();
            if (!productName || !contactInfo) {
                return json({ ok: false, error: 'product_name and contact_info required' }, 400);
            }

            const result = await env.DB.prepare(
                `INSERT INTO sourcing_requests
                 (product_name, reference_url, image_url, category, style_slug, target_price, size_color, contact_info, note)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
            ).bind(
                productName,
                String(body.reference_url || '').trim(),
                String(body.image_url || '').trim(),
                String(body.category || '').trim(),
                String(body.style_slug || '').trim(),
                Number(body.target_price) || 0,
                String(body.size_color || '').trim(),
                contactInfo,
                String(body.note || '').trim().slice(0, 1000)
            ).run();

            return json({ ok: true, id: result.meta ? result.meta.last_row_id : null });
        }

        return json({ ok: false, error: 'API route not found' }, 404);
    } catch (err) {
        return json({ ok: false, error: err.message || 'Internal error' }, 500);
    }
}
