/* ============================================================
   Supabase 客户端（服务端专用，不暴露给前端）
   使用 service_role key，RLS 由服务端控制
   ============================================================ */

let _client = null;

function getClient() {
  if (_client) return _client;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error('未配置 SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY');
  }

  // 动态加载 @supabase/supabase-js（兼容 Vercel 无 node_modules 场景）
  const { createClient } = require('@supabase/supabase-js');
  _client = createClient(url, key, {
    auth: { persistSession: false }
  });
  return _client;
}

// ============================================================
// 日记 CRUD
// ============================================================

/**
 * 获取用户所有日记
 */
async function listDiaries(userId) {
  const sb = getClient();
  const { data, error } = await sb
    .from('diaries')
    .select('entry_date, encrypted_content, updated_at')
    .eq('user_id', userId)
    .order('entry_date', { ascending: false });

  if (error) throw new Error(`Supabase 查询失败: ${error.message}`);
  return data || [];
}

/**
 * 获取单篇日记
 */
async function getDiary(userId, date) {
  const sb = getClient();
  const { data, error } = await sb
    .from('diaries')
    .select('entry_date, encrypted_content, updated_at')
    .eq('user_id', userId)
    .eq('entry_date', date)
    .maybeSingle();

  if (error) throw new Error(`Supabase 查询失败: ${error.message}`);
  return data;
}

/**
 * 创建或更新日记（UPSERT）
 */
async function upsertDiary(userId, date, encryptedContent) {
  const sb = getClient();
  const { error } = await sb
    .from('diaries')
    .upsert({
      user_id: userId,
      entry_date: date,
      encrypted_content: encryptedContent
    }, {
      onConflict: 'user_id,entry_date'
    });

  if (error) throw new Error(`Supabase 写入失败: ${error.message}`);
}

/**
 * 删除日记
 */
async function deleteDiary(userId, date) {
  const sb = getClient();
  const { error } = await sb
    .from('diaries')
    .delete()
    .eq('user_id', userId)
    .eq('entry_date', date);

  if (error) throw new Error(`Supabase 删除失败: ${error.message}`);
}

module.exports = { listDiaries, getDiary, upsertDiary, deleteDiary };
