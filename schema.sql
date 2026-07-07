-- ============================================================
-- 加密日记 · Supabase 数据库 Schema
-- 在 Supabase SQL Editor 中执行
-- ============================================================

-- 日记表（每行一条日记，内容已客户端 AES-256-GCM 加密）
CREATE TABLE IF NOT EXISTS diaries (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     TEXT NOT NULL,                          -- 从密码派生的用户标识
  entry_date  DATE NOT NULL,                          -- 日记日期
  encrypted_content TEXT NOT NULL,                    -- AES-GCM 加密的 JSON
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, entry_date)                        -- 同一用户每天仅一篇
);

-- 加速按用户+日期查询
CREATE INDEX IF NOT EXISTS idx_diaries_user_date
  ON diaries(user_id, entry_date DESC);

-- 自动更新 updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON diaries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- RLS：允许所有操作（鉴权在服务端通过 user_id 过滤 + 客户端加密保证安全）
ALTER TABLE diaries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all" ON diaries FOR ALL USING (true);
