# 🔒 加密日记 · 小暖AI陪伴

端到端加密的个人情绪日记应用。AES-256-GCM 加密 + DeepSeek AI 情绪分析 + Supabase 云端存储。

**[一键部署到 Vercel](#-vercel-部署)**

---

## ✨ 功能

| 模块 | 说明 |
|------|------|
| 📝 **日记** | 密码保护、AES-256-GCM 加密、自动保存、心情标记 |
| 💬 **AI 陪伴** | DeepSeek 驱动的「小暖」人格，温和不评判的情绪对话 |
| 📊 **趋势** | 7 天线图 + 30 天柱状图，可视化情绪变化 |
| 📋 **历史** | 迷你日历 + 时间线，浏览和搜索过往日记 |
| 🔐 **加密** | PBKDF2 密钥派生 + AES-256-GCM 认证加密，密码永不存储 |

## 🏗️ 架构

```
┌─────────────────────────────────────────────────────┐
│  浏览器 (index.html + js/app.js + css/style.css)     │
│  ├─ Web Crypto API: PBKDF2 → AES-256-GCM 加解密      │
│  └─ fetch('/api/*') → 后端 API                       │
└──────────────┬──────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────┐
│  Vercel / Node.js 后端                               │
│  ├─ api/analyze.js  ←──→  lib/deepseek.js  → DeepSeek│
│  ├─ api/chat.js     ←──→  lib/deepseek.js  → DeepSeek│
│  └─ api/diary.js    ←──→  lib/supabase.js → Supabase │
└─────────────────────────────────────────────────────┘
```

## 🚀 Vercel 部署

### 前置准备

1. [GitHub](https://github.com) 账号
2. [Vercel](https://vercel.com) 账号（可用 GitHub 登录）
3. [DeepSeek](https://platform.deepseek.com) API Key
4. [Supabase](https://supabase.com) 项目

### 第一步：创建 Supabase 数据库

1. 打开 [Supabase Dashboard](https://supabase.com/dashboard) → 新建项目
2. 进入 **SQL Editor** → 粘贴以下 SQL → **Run**：

```sql
-- 日记表
CREATE TABLE IF NOT EXISTS diaries (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     TEXT NOT NULL,
  entry_date  DATE NOT NULL,
  encrypted_content TEXT NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, entry_date)
);

CREATE INDEX idx_diaries_user_date ON diaries(user_id, entry_date DESC);

ALTER TABLE diaries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all" ON diaries FOR ALL USING (true);
```

3. 记下 **Project URL** 和 **service_role key**：
   - Settings → API → **Project URL**
   - Settings → API → **service_role key**（⚠️ 不是 anon key）

### 第二步：一键部署

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/secure-ai-diary)

或手动部署：

```bash
# 1. 克隆项目
git clone https://github.com/YOUR_USERNAME/secure-ai-diary.git
cd secure-ai-diary

# 2. 安装依赖
npm install

# 3. 部署到 Vercel
npx vercel
```

### 第三步：配置环境变量

在 Vercel Dashboard → Settings → Environment Variables 中添加：

| 变量名 | 说明 | 示例 |
|--------|------|------|
| `DEEPSEEK_API_KEY` | DeepSeek API Key | `sk-xxxxxxxx` |
| `SUPABASE_URL` | Supabase Project URL | `https://abc123.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Service Role Key | `eyJhbGciOi...` |

配置后，在 Vercel 中 **Redeploy** 项目。

### 第四步：使用

1. 打开 Vercel 分配的域名（如 `https://your-diary.vercel.app`）
2. 首次使用 → 设置密码
3. 进入「⚙️ AI 设置」→ 保存 API Key（或通过环境变量已配置）
4. 开始写日记 → 点击 💝 触发 AI 情绪分析

---

## 💻 本地开发

```bash
# 1. 安装依赖
npm install

# 2. 配置环境变量（复制模板）
cp .env.example .env
# 编辑 .env，填入真实 API Key 和 Supabase 连接信息

# 3. 启动
npm start
# → http://localhost:3000
```

---

## 📁 项目结构

```
secure-ai-diary/
├── api/                     # Vercel Serverless Functions
│   ├── analyze.js           # POST /api/analyze  情绪分析
│   ├── chat.js              # POST /api/chat     AI 陪伴对话
│   └── diary.js             # GET/POST/DELETE /api/diary  日记 CRUD
├── lib/                     # 共享模块（服务端）
│   ├── deepseek.js          # DeepSeek API 客户端 + Prompt 工程
│   ├── supabase.js          # Supabase 客户端
│   └── parse-body.js        # 请求体 JSON 解析（Vercel + Node 兼容）
├── css/
│   └── style.css            # 样式表
├── js/
│   └── app.js               # 前端核心逻辑（加密/UI/API 调用）
├── index.html               # SPA 入口
├── server.js                # 本地开发服务器
├── schema.sql               # Supabase 建表 DDL
├── vercel.json              # Vercel 部署配置
├── package.json
├── .env.example             # 环境变量模板
└── README.md
```

## 🔐 安全模型

| 层级 | 方案 |
|------|------|
| **密钥派生** | PBKDF2 (SHA-256, 200,000 次迭代) |
| **加密算法** | AES-256-GCM（认证加密，防篡改） |
| **IV** | 每次加密随机生成 12 字节 |
| **密码** | 永不存储，仅通过解密验证令牌确认 |
| **传输** | 日记内容在浏览器加密后才发送到服务端 |
| **数据库** | Supabase 中仅存储密文，即使泄露也无法解密 |
| **API Key** | 仅存储于服务端环境变量，前端不可见 |

## 📄 License

MIT
