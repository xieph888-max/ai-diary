/* ============================================================
   POST /api/analyze — 情绪分析
   接收日记内容 → 返回结构化情绪数据
   Vercel serverless 部署
   ============================================================ */

const { analyzeDiary } = require('../lib/deepseek');
const { parseBody } = require('../lib/parse-body');

module.exports = async function handler(req, res) {
  // CORS 预检
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: '仅支持 POST 方法' });
  }

  try {
    const body = await parseBody(req);
    const { content, mode } = body;

    if (!content || !content.trim()) {
      return res.status(400).json({ error: '请提供日记内容 (content)' });
    }

    console.log(`[analyze] 开始分析 [${mode || 'quick'}]...`);
    const result = await analyzeDiary(content.trim(), mode || 'quick');
    console.log(`[analyze] 完成: ${result.emotion} (${result.score}/10)`);

    return res.status(200).json(result);
  } catch (err) {
    console.error('[analyze] 失败:', err.message);
    return res.status(500).json({ error: err.message });
  }
};
