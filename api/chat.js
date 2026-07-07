/* ============================================================
   POST /api/chat — AI 陪伴聊天
   接收对话消息 → 返回 AI 回复（OpenAI 兼容格式）
   Vercel serverless 部署
   ============================================================ */

const { chatCompletion } = require('../lib/deepseek');
const { parseBody } = require('../lib/parse-body');

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: '仅支持 POST 方法' });
  }

  try {
    const body = await parseBody(req);
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: '请提供消息列表 (messages)' });
    }

    console.log('[chat] 开始对话...');
    const reply = await chatCompletion(messages);
    console.log('[chat] 完成');

    return res.status(200).json({
      choices: [{ message: { content: reply } }]
    });
  } catch (err) {
    console.error('[chat] 失败:', err.message);
    return res.status(500).json({ error: err.message });
  }
};
