# CINEPRO AI Streaming & Ad Manager 🎬

一个基于 AI 驱动的现代化视频流媒体与广告管理系统，集成了 Supabase 云端数据库、Express 后端以及高度交互的 React 前端界面。

## 🌟 核心特性

- **🚀 现代化前端**: 基于 React 19 + Vite + Tailwind CSS 4.0 构建，拥有极速的加载响应和丝滑的动画效果（Framer Motion）。
- **☁️ 云端集成**: 深度对接 **Supabase**，实现视频元数据的实时存储、查询与管理。
- **🛡️ 逻辑严密**: 
  - 前后端双重数据校验（Zod）。
  - 完善的错误边界（Error Boundary）保护。
  - 基于 TypeScript 的全链路类型安全。
- **📊 广告管理系统**: 模拟 AI 场景内广告植入与生成逻辑，支持云端数据实时同步。
- **🌐 生产就绪**: 完美适配 Vercel 前后端一体化部署。

## 🛠️ 技术栈

- **Frontend**: React 19, Vite, Tailwind CSS 4.0, Framer Motion, Lucide React
- **Backend**: Node.js, Express, Zod (Validation)
- **Database**: Supabase (PostgreSQL + RLS)
- **DevOps**: Git, Vercel

## 🚀 快速开始

### 1. 环境准备

确保您的电脑已安装 [Node.js](https://nodejs.org/)。

### 2. 克隆并安装依赖

```bash
git clone <your-repo-url>
cd cinepro-ai-streaming
npm install
```

### 3. 配置环境变量

复制 `.env.example` 为 `.env` 并填写您的凭据：

```bash
cp .env.example .env
```

需要配置以下变量：
- `VITE_SUPABASE_URL`: 您的 Supabase 项目地址
- `VITE_SUPABASE_ANON_KEY`: Supabase 匿名 Key
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase 服务角色 Key（用于后端）
- `GEMINI_API_KEY`: Google Gemini API 密钥

### 4. 初始化数据库

在 Supabase SQL Editor 中运行项目根目录下的 `supabase_setup.sql` 脚本，以创建必要的数据库表和安全策略。

### 5. 本地运行

同时启动前端和后端：

```bash
# 启动前端 (Port: 3000)
npm run dev

# 启动后端 (Port: 3001)
npm run server
```

## 📦 部署

本项目支持在 Vercel 上一键部署。

1. 将代码推送至 GitHub。
2. 在 Vercel 中导入该仓库。
3. 在 Vercel 项目设置中添加对应的环境变量。
4. 点击 Deploy 即可。

## 📄 开源协议

MIT License
