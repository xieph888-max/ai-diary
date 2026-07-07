/* ============================================================
   POST /api/report — AI 月度情绪报告
   接收一组情绪条目，返回结构化月度报告
   ============================================================ */

const { generateMonthlyReport } = require('../lib/deepseek');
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
    const { entries } = body;

    if (!entries || !Array.isArray(entries) || entries.length === 0) {
      return res.status(400).json({ error: '请提供情绪条目数组 (entries)，至少1条' });
    }

    console.log(`[report] 生成月度报告 (${entries.length} 条数据)...`);
    const report = await generateMonthlyReport(entries);
    console.log('[report] 完成');

    return res.status(200).json(report);
  } catch (err) {
    console.error('[report] 失败:', err.message);
    return res.status(500).json({ error: err.message });
  }
};
