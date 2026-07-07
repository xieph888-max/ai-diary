/* ============================================================
   /api/diary — 日记 CRUD
   兼容：Vercel serverless + 本地 Node.js server.js
   鉴权：user_id 从密码派生，内容已客户端 AES-256-GCM 加密
   ============================================================ */

const { listDiaries, getDiary, upsertDiary, deleteDiary } = require('../lib/supabase');
const { parseBody } = require('../lib/parse-body');

// ============================================================
// URL 参数解析（兼容 Node.js req.url / Vercel req.query）
// ============================================================
function parseQuery(req) {
  // Vercel: req.query 已解析
  if (req.query && Object.keys(req.query).length > 0) return req.query;
  // Node.js: 手动解析 req.url
  const idx = (req.url || '').indexOf('?');
  if (idx === -1) return {};
  const params = {};
  for (const part of req.url.slice(idx + 1).split('&')) {
    const eq = part.indexOf('=');
    if (eq > 0) params[decodeURIComponent(part.slice(0, eq))] = decodeURIComponent(part.slice(eq + 1));
  }
  return params;
}

// ============================================================
// 响应（兼容 Vercel res.status().json() / Node.js res.writeHead + res.end）
// ============================================================
function json(res, status, data) {
  if (typeof res.status === 'function') {
    return res.status(status).json(data);
  }
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

// ============================================================
// 路由
// ============================================================
async function diaryHandler(req, res) {
  // CORS 预检
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }

  const query = parseQuery(req);

  try {

    // ── GET /api/diary?userId=xxx[&date=xxx] ──────────
    if (req.method === 'GET') {
      const { userId, date } = query;
      if (!userId) return json(res, 400, { error: '缺少 userId 参数' });

      if (date) {
        const row = await getDiary(userId, date);
        return json(res, 200, row ? [row] : []);
      }
      const rows = await listDiaries(userId);
      return json(res, 200, rows);
    }

    // ── POST /api/diary ────────────────────────────────
    if (req.method === 'POST') {
      const { userId, date, encryptedContent } = await parseBody(req);

      if (!userId || !date || !encryptedContent) {
        return json(res, 400, { error: '缺少 userId / date / encryptedContent' });
      }

      await upsertDiary(userId, date, encryptedContent);
      return json(res, 200, { ok: true });
    }

    // ── DELETE /api/diary?userId=xxx&date=xxx ──────────
    if (req.method === 'DELETE') {
      const { userId, date } = query;
      if (!userId || !date) return json(res, 400, { error: '缺少 userId / date 参数' });

      await deleteDiary(userId, date);
      return json(res, 200, { ok: true });
    }

    return json(res, 405, { error: '仅支持 GET / POST / DELETE' });

  } catch (err) {
    console.error('[diary]', err.message);
    return json(res, 500, { error: err.message });
  }
}

module.exports = diaryHandler;
