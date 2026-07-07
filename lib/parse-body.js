/* ============================================================
   共享工具 — 请求体 JSON 解析
   兼容 Vercel serverless 和 Node.js http 两种 req 对象
   ============================================================ */

function parseBody(req) {
  return new Promise((resolve, reject) => {
    // Vercel 可能已解析
    if (req.body && typeof req.body === 'object' && Object.keys(req.body).length > 0) {
      return resolve(req.body);
    }
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch (e) { reject(new Error('JSON 格式错误')); }
    });
    req.on('error', reject);
  });
}

module.exports = { parseBody };
