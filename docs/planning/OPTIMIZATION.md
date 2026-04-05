# 列迹书斋 - 前端构建优化说明

## 项目结构

```
列迹书斋/
├── app/                    # Next.js App Router
│   ├── components/         # React 组件
│   ├── api/               # API 路由
│   ├── lib/               # 工具函数
│   ├── store/             # Zustand 状态管理
│   ├── hooks/             # 自定义 Hooks
│   ├── styles/            # CSS 模块化文件
│   └── globals.css        # 主样式文件 (通过 @import 聚合)
├── tool/                   # 工具脚本
│   ├── start.py           # 快速启动脚本
│   └── split_novel.js     # 小说拆分工具
└── public/                # 静态资源
```

## 已完成的优化

### 1. CSS 模块化拆分
将 7000+ 行的 `globals.css` 拆分为多个模块：
- `styles/variables.css` - CSS 变量（主题色、间距等）
- `styles/base.css` - 基础样式
- `styles/animations.css` - 动画关键帧
- `styles/layout.css` - 布局
- `styles/sidebar.css` - 侧边栏
- `styles/editor.css` - 编辑器工具栏
- `styles/tiptap.css` - Tiptap 编辑器样式
- `styles/components.css` - UI 组件
- `styles/ai-sidebar.css` - AI 侧边栏

### 2. Store 拆分
将单一的 `useAppStore.js` 按领域拆分为：
- `useChapterStore.js` - 章节管理
- `useUiStore.js` - UI 状态
- `useContextStore.js` - RAG 上下文
- `useAiStore.js` - AI 会话

### 3. Hooks 提取
从 `page.js` 提取通用逻辑：
- `hooks/index.js` - 侧边栏宽度、自动存档
- `hooks/useChapterManager.js` - 章节加载

### 4. 开发体验优化
- 添加 `tool/start.py` 快速启动脚本
- 禁用本地开发模式的 GitHub 更新检查

## 快速启动

```powershell
# 方式 1: 使用启动脚本
python tool\start.py dev

# 方式 2: 直接使用 npm
npm run dev
```

## 常见问题

### 热更新不生效
```powershell
# 清除缓存并重启
Remove-Item -Recurse -Force .next
npm run dev
```

### 端口被占用
```powershell
# 查找占用进程
netstat -ano | findstr :3000

# 终止进程
taskkill /F /PID <PID>
```

## 技术栈

- **前端**: Next.js 16 + React 19 + Tiptap
- **状态管理**: Zustand
- **样式**: Tailwind CSS v4 + 自定义 CSS
- **AI**: OpenAI 兼容 API
- **桌面**: Electron
