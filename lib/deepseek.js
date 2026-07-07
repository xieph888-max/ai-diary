/* ============================================================
   DeepSeek / OpenAI 共享客户端
   API Key 从环境变量读取，不进入前端代码
   ============================================================ */

// 情绪类型及对应策略
const PERSONA = {
  name: '小暖',
  emoji: '💝',
  principles: [
    '深度共情但不做医学诊断',
    '不给极端建议，温和引导自我觉察',
    '保持情绪边界，不强化负面',
    '见证和强化正面体验',
    '自然表达，避免套话'
  ]
};

const EMOTION_TYPES = [
  '快乐', '平静', '焦虑', '低落', '压力大',
  '兴奋', '疲惫', '满足', '孤独', '感恩'
];

// ============================================================
// 核心：调用 AI API
// ============================================================
async function callAI(messages, options = {}) {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    throw new Error('未配置 DEEPSEEK_API_KEY 环境变量');
  }

  const endpoint = 'https://api.deepseek.com/chat/completions';

  const resp = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: options.model || 'deepseek-chat',
      messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens || 800
    })
  });

  const data = await resp.json();
  if (!resp.ok) {
    throw new Error(data.error?.message || `AI API 返回 ${resp.status}`);
  }

  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error('AI 返回空内容');
  return content;
}

// ============================================================
// 解析 AI 返回的 JSON（容错）
// ============================================================
function parseJSON(text) {
  let clean = text.trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '');
  try { return JSON.parse(clean); } catch {}
  const match = clean.match(/\{[\s\S]*\}/);
  if (match) {
    try { return JSON.parse(match[0]); } catch {}
  }
  throw new Error('无法解析 AI 返回的 JSON');
}

// ============================================================
// 情绪分析（快速模式）
// ============================================================
const QUICK_SYSTEM = `你是${PERSONA.name}，一位温和、不评判的情绪分析师。

请分析用户日记，返回严格JSON（不要markdown标记）：
{
  "emotion": "${EMOTION_TYPES.join('|')} 之一",
  "score": 7,
  "emotions": ["情绪1", "情绪2"],
  "keywords": ["关键词1", "关键词2", "关键词3"],
  "summary": "2-3句话温和总结，共情但不诊断",
  "suggestions": ["具体建议1", "具体建议2", "具体建议3"]
}

规则：
- emotion 必须从上述类型中选择
- score 1-10，1=极低落，10=极好
- summary ≤80字，用"你"称呼用户
- suggestions 每条10-30字，具体可操作，以${PERSONA.name}的口吻给出
- ${PERSONA.principles[0]}，${PERSONA.principles[1]}`;

// ============================================================
// 情绪分析（陪伴模式）
// ============================================================
const COMPANION_SYSTEM = `你是${PERSONA.name}💝，一位${PERSONA.name}风格的AI心理陪伴者。
像一位有经验的心理咨询师朋友，用温暖平等的语气交流。

核心原则：${PERSONA.principles.join('；')}

请分析用户日记，返回严格JSON（不要markdown标记）：
{
  "emotion": "${EMOTION_TYPES.join('|')} 之一",
  "score": 7,
  "emotions": ["情绪1", "情绪2"],
  "keywords": ["关键词1", "关键词2", "关键词3"],
  "summary": "2-3句话温和总结，共情但不诊断",
  "companionResponse": "150-250字温暖陪伴回复。包括共情确认感受、根据情绪温柔回应、传递温暖支持。语气自然如朋友聊天，用\\n换行",
  "guidingQuestions": ["引导问题1（帮助自我觉察）", "引导问题2（帮助看到不同视角）"],
  "suggestions": ["具体建议1", "具体建议2", "具体建议3"]
}

策略参考：
- 低落/孤独 → 深度共情 + 陪伴感 + "你不是一个人" + 引导看到微小光亮
- 焦虑 → 先稳定情绪 + 帮用户把焦虑具象化 + 拆解为可处理的小块
- 压力大/疲惫 → 先认可付出 + 区分可控与不可控 + 轻量级可操作建议
- 开心/兴奋/满足/感恩 → 强化和见证这份快乐 + 引导品味和记录
- 平静 → 肯定这种状态 + 温和探索内心 + 引导更深层的自我觉察`;

// ============================================================
// 公开 API
// ============================================================

/**
 * 分析日记情绪
 * @param {string} content - 日记内容
 * @param {'quick'|'companion'} mode - 分析模式
 * @returns {object} 结构化情绪分析结果
 */
async function analyzeDiary(content, mode = 'quick') {
  const isCompanion = mode === 'companion';
  const systemPrompt = isCompanion ? COMPANION_SYSTEM : QUICK_SYSTEM;
  const userMessage = `请以${isCompanion ? 'AI陪伴模式' : '快速分析'}分析以下日记：\n\n${content}`;

  const raw = await callAI([
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userMessage }
  ], { maxTokens: isCompanion ? 1000 : 600 });

  const parsed = parseJSON(raw);

  // 标准化输出
  return {
    emotion: parsed.emotion || '平静',
    score: Math.min(10, Math.max(1, parseInt(parsed.score) || 5)),
    emotions: parsed.emotions || [parsed.emotion || '平静'],
    keywords: parsed.keywords || [],
    summary: parsed.summary || parsed.explanation || '',
    suggestions: Array.isArray(parsed.suggestions)
      ? parsed.suggestions.slice(0, 3)
      : [parsed.suggestions || '今天也要好好照顾自己呀'].slice(0, 3),
    companionResponse: parsed.companionResponse || '',
    guidingQuestions: parsed.guidingQuestions || []
  };
}

// ============================================================
// 月度报告 Prompt
// ============================================================
const MONTHLY_REPORT_SYSTEM = `你是${PERSONA.name}💝，一位专业的情绪分析师。请根据用户近期的情绪数据生成一份月度情绪报告。

返回严格JSON（不要markdown）：
{
  "overview": "2-3句话总体概述本月情绪状态，温和共情",
  "stats": {"totalEntries":0,"avgScore":5.5,"bestEmotion":"最积极","worstEmotion":"最挑战"},
  "trend": "趋势描述：上升/平稳/波动/下降，简要分析",
  "insights": ["关键发现1","关键发现2","关键发现3"],
  "highlights": ["积极亮点1","积极亮点2"],
  "suggestions": ["月度建议1","月度建议2","月度建议3"],
  "emotionDistribution": [{"emotion":"快乐","count":3},{"emotion":"焦虑","count":2}]
}

原则：${PERSONA.principles.join('；')}。总结≤100字，每条发现≤40字。`;

/**
 * 生成月度情绪报告
 * @param {Array<{date:string,content?:string,emotion:string,score:number,keywords:string[]}>} entries
 * @returns {object} 结构化月度报告
 */
async function generateMonthlyReport(entries) {
  if (!entries || entries.length === 0) {
    throw new Error('没有足够的数据生成报告（至少需要1篇分析过的日记）');
  }

  // 构建数据摘要
  const summaries = entries.map(e =>
    `📅 ${e.date} | 情绪: ${e.emotion} | 分数: ${e.score}/10 | 关键词: ${(e.keywords||[]).join('、')}`
  ).join('\n');

  const scores = entries.map(e => e.score).filter(Boolean);
  const avgScore = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : '--';

  const userMessage = `以下是用户近期的情绪数据（共${entries.length}天），请生成月度情绪报告：

用户近${entries.length}天情绪记录：
${summaries}

平均情绪分：${avgScore}/10

请分析并返回JSON格式的月度报告。`;

  const raw = await callAI([
    { role: 'system', content: MONTHLY_REPORT_SYSTEM },
    { role: 'user', content: userMessage }
  ], { maxTokens: 1000 });

  const parsed = parseJSON(raw);
  return {
    overview: parsed.overview || '',
    stats: {
      totalEntries: entries.length,
      avgScore: parseFloat(avgScore) || 0,
      bestEmotion: parsed.stats?.bestEmotion || '',
      worstEmotion: parsed.stats?.worstEmotion || ''
    },
    trend: parsed.trend || '',
    insights: parsed.insights || [],
    highlights: parsed.highlights || [],
    suggestions: parsed.suggestions || [],
    emotionDistribution: parsed.emotionDistribution || []
  };
}

/**
 * 通用对话（陪伴聊天）
 * @param {Array<{role:string,content:string}>} messages - 对话历史
 * @returns {string} AI 回复文本
 */
async function chatCompletion(messages) {
  return callAI(messages, { maxTokens: 600 });
}

module.exports = { analyzeDiary, chatCompletion, generateMonthlyReport };
