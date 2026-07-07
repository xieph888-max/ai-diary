/* ============================================================
   加密日记 · 本地开发服务器
   静态文件 + API 代理（API Key 仅存服务端）
   与 Vercel serverless 函数共享 lib/deepseek.js
   ============================================================ */

const http = require('http');
const fs   = require('fs');
const path = require('path');

// ── 加载 .env（本地开发） ──────────────────────────
try {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx > 0) {
        const key = trimmed.slice(0, idx).trim();
        const val = trimmed.slice(idx + 1).trim();
        if (!process.env[key]) process.env[key] = val;
      }
    }
    console.log('  📄 已加载 .env 文件');
  }
} catch {}

const { analyzeDiary, chatCompletion, generateMonthlyReport } = require('./lib/deepseek');
const diaryHandler = require('./api/diary');

const PORT = 3000;
const ROOT = __dirname;

// ============================================================
// MIME 类型
// ============================================================
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.gif':  'image/gif',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
};

// ============================================================
// 工具
// ============================================================
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try { resolve(JSON.parse(body)); }
      catch (e) { reject(new Error('请求体 JSON 格式错误')); }
    });
    req.on('error', reject);
  });
}

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function safePath(url) {
  let p = url.split('?')[0].split('#')[0];
  if (p === '/' || p === '') p = '/index.html';
  const n = path.normalize(p).replace(/^(\.\.[\/\\])+/, '');
  const full = path.join(ROOT, n);
  return full.startsWith(ROOT) ? full : null;
}

// ============================================================
// 路由
// ============================================================
async function requestHandler(req, res) {

  // ── POST /api/analyze ─────────────────────────
  if (req.method === 'POST' && req.url === '/api/analyze') {
    try {
      const { content, mode } = await parseBody(req);
      if (!content || !content.trim()) {
        return json(res, 400, { error: '请提供日记内容' });
      }
      console.log(`  🤖 情绪分析 [${mode || 'quick'}]...`);
      const result = await analyzeDiary(content.trim(), mode || 'quick');
      console.log(`  ✅ 分析完成: ${result.emotion} (${result.score}/10)`);
      return json(res, 200, result);
    } catch (err) {
      console.error('  ❌', err.message);
      return json(res, 500, { error: err.message });
    }
  }

  // ── POST /api/chat ────────────────────────────
  if (req.method === 'POST' && req.url === '/api/chat') {
    try {
      const { messages } = await parseBody(req);
      if (!messages || !Array.isArray(messages)) {
        return json(res, 400, { error: '请提供消息列表' });
      }
      console.log('  💬 AI 陪伴对话...');
      const reply = await chatCompletion(messages);
      console.log('  ✅ 对话完成');
      return json(res, 200, { choices: [{ message: { content: reply } }] });
    } catch (err) {
      console.error('  ❌', err.message);
      return json(res, 500, { error: err.message });
    }
  }

  // ── POST /api/config ──────────────────────────
  if (req.method === 'POST' && req.url === '/api/config') {
    try {
      const body = await parseBody(req);
      if (!body.apiKey || !body.apiKey.trim()) {
        return json(res, 400, { error: '请输入 API Key' });
      }
      // 运行时可覆盖 env var
      process.env.DEEPSEEK_API_KEY = body.apiKey.trim();
      // 持久化到 .env 文件
      const envPath = path.join(ROOT, '.env');
      const prefix = fs.existsSync(envPath)
        ? fs.readFileSync(envPath, 'utf-8')
            .split('\n')
            .filter(l => !l.trim().startsWith('DEEPSEEK_API_KEY='))
            .join('\n').trimEnd()
        : '';
      fs.writeFileSync(envPath,
        (prefix ? prefix + '\n' : '') + `DEEPSEEK_API_KEY=${body.apiKey.trim()}\n`,
        'utf-8');
      console.log('  ✅ API Key 已保存到 .env');
      return json(res, 200, { ok: true });
    } catch (err) {
      return json(res, 400, { error: err.message });
    }
  }

  // ── GET /api/config/status ────────────────────
  if (req.method === 'GET' && req.url === '/api/config/status') {
    const hasKey = !!process.env.DEEPSEEK_API_KEY;
    return json(res, 200, {
      configured: hasKey,
      provider: 'deepseek',
      model: 'deepseek-chat'
    });
  }

  // ── POST /api/report ──────────────────────────
  if (req.method === 'POST' && req.url === '/api/report') {
    try {
      const { entries } = await parseBody(req);
      if (!entries || !Array.isArray(entries)) {
        return json(res, 400, { error: '请提供情绪条目数组' });
      }
      console.log(`  📊 生成月度报告 (${entries.length} 条)...`);
      const report = await generateMonthlyReport(entries);
      console.log('  ✅ 报告完成');
      return json(res, 200, report);
    } catch (err) {
      console.error('  ❌', err.message);
      return json(res, 500, { error: err.message });
    }
  }

  // ── /api/diary/* ──────────────────────────────
  if (req.url.startsWith('/api/diary')) {
    return diaryHandler(req, res);
  }

  // ── GET 静态文件 ─────────────────────────────
  if (req.method === 'GET') {
    const fp = safePath(req.url);
    if (!fp) { res.writeHead(403); res.end('403 Forbidden'); return; }

    const ext = path.extname(fp);
    const ct = MIME[ext] || 'application/octet-stream';

    fs.readFile(fp, (err, data) => {
      if (err) {
        if (err.code === 'ENOENT') { res.writeHead(404); res.end('404 Not Found'); }
        else { res.writeHead(500); res.end('500 Internal Server Error'); }
        return;
      }
      res.writeHead(200, { 'Content-Type': ct });
      res.end(data);
    });
    return;
  }

  res.writeHead(405); res.end('405 Method Not Allowed');
}

// Vercel: 导出请求处理器
module.exports = requestHandler;

// 本地开发: 启动 HTTP 服务器
const isVercel = !!process.env.VERCEL;
if (!isVercel) {
  const httpServer = http.createServer(requestHandler);
  httpServer.listen(PORT, () => {
    console.log('');
    console.log('  📔 加密日记 · 本地服务器已启动');
    console.log(`  🌐 http://localhost:${PORT}`);
    console.log(`  🔑 API Key: ${process.env.DEEPSEEK_API_KEY ? '✅ 已配置' : '⚠️  未配置（创建 .env 文件）'}`);
    console.log('');
    console.log('  按 Ctrl+C 停止服务器');
    console.log('');
  });
}
