# Compound Engine 8 (CE8)

> The Eighth Wonder of the World is Compounding. We just built the engine.

伯克希尔风格的复利 SaaS，为个人投资者打造。

## 技术栈

- Vue 3 + Vite + TypeScript
- Ant Design Vue + Tailwind CSS
- Pinia + Vue Router + Axios
- ECharts + dayjs + Vue I18n

## 快速开始

```bash
# 安装依赖
npm install

# 开发（本地访问 http://localhost:3000/CompoundEngine8/）
npm run dev

# 本地预览生产构建
npm run preview

# 构建
npm run build

# 测试
npm run test
```

## 在线预览（GitHub Pages）

合并到 `main` 后自动部署：

**https://mouse-lincoin.github.io/CompoundEngine8/**

首次启用需在仓库 **Settings → Pages → Build and deployment** 中选择 **GitHub Actions**。

自定义域名可在 Pages 设置中后续添加，无需改代码。

## 环境变量

复制 `.env.example` 为 `.env` 并填写：

- `VITE_SUPABASE_URL` - Supabase 项目 URL
- `VITE_SUPABASE_ANON_KEY` - Supabase 匿名 Key

## 项目结构

```
src/
├── api/          # API 调用
├── views/        # 页面
├── components/   # 组件
├── composables/  # 组合式函数
├── lib/          # 工具与计算逻辑
├── stores/       # Pinia stores
├── types/        # 类型定义
└── router/       # 路由
```

## 投资理念

长期主义 · 经济护城河 · 安全边际 · 不间断复利
