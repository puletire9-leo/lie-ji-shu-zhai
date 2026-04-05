# 列迹书斋 - 项目归纳整理报告

**生成时间**: 2026-04-06  
**项目版本**: 1.1.20  
**技术栈**: Next.js 16.1.6 + React 19.2.3 + TypeScript

---

## 一、项目概述

### 1.1 项目定位
**列迹书斋**是一款专为小说创作者设计的智能化写作工具，集成了 AI 辅助创作、设定集管理、可视化关系画布等功能。

### 1.2 核心价值
- **AI 辅助创作**: 续写、润色、扩写、精简、问答五种 AI 模式
- **设定集管理**: 树形结构管理人物、世界观、大纲等创作设定
- **可视化关系画布**: 类似工作流的节点编辑器，可视化展示设定间关系
- **多格式导出**: 支持 TXT、Markdown、DOCX、EPUB、PDF 格式导出
- **多作品管理**: 支持同时创作多部小说

---

## 二、项目架构

### 2.1 技术架构

```
┌─────────────────────────────────────────────────┐
│                  前端 (Next.js)                  │
├─────────────────────────────────────────────────┤
│  React 19.2.3  │  Tiptap 编辑器  │  React Flow  │
├─────────────────────────────────────────────────┤
│             状态管理 (Zustand)                   │
│             本地存储 (localStorage)              │
│             服务端持久化 (异步同步)               │
├─────────────────────────────────────────────────┤
│              API Routes (Next.js)                │
│    AI 接口  │  存储接口  │  嵌入接口  │  工具接口   │
└─────────────────────────────────────────────────┘
```

### 2.2 核心依赖

```json
{
  "核心框架": "next@16.1.6, react@19.2.3",
  "编辑器": "@tiptap/react@^3.19.0 (富文本编辑器)",
  "节点编辑器": "reactflow@^11.11.4 (关系画布)",
  "状态管理": "zustand@^5.0.11",
  "本地存储": "idb-keyval@^6.2.2",
  "图标": "lucide-react@^0.577.0",
  "Markdown": "react-markdown@^10.1.0, tiptap-markdown@^0.9.0",
  "数学公式": "katex@^0.16.28",
  "图表": "mermaid@^11.14.0",
  "文档处理": "docx@^9.6.0, mammoth@^1.11.0, pdf-parse@^1.1.1",
  "桌面应用": "electron@^35.7.5, electron-builder@^26.8.1"
}
```

### 2.3 目录结构

```
列迹书斋/
├── app/                          # Next.js 应用主目录
│   ├── api/                      # API 路由
│   │   ├── ai/                   # AI 相关接口
│   │   │   ├── route.js          # 通用 AI 接口
│   │   │   ├── claude/           # Claude 接口
│   │   │   ├── gemini/           # Gemini 接口
│   │   │   └── responses/        # OpenAI Responses 接口
│   │   ├── embed/                # Embedding 接口
│   │   ├── storage/              # 存储接口
│   │   └── parse-file/           # 文件解析接口
│   ├── components/               # React 组件
│   │   ├── nodes/                # React Flow 自定义节点
│   │   │   ├── CharacterNode.js  # 人物节点
│   │   │   └── FactionNode.js    # 势力/通用节点
│   │   ├── ui/                   # UI 基础组件
│   │   │   ├── IconButton.js     # 图标按钮
│   │   │   └── Tooltip.js        # 提示框
│   │   ├── Editor.js             # 主编辑器 (Tiptap)
│   │   ├── Sidebar.js            # 侧边栏 (章节管理)
│   │   ├── SettingsPanel.js      # 设定集面板
│   │   ├── RelationCanvas.js     # 关系画布 (React Flow)
│   │   ├── RelationPanel.js      # 关系编辑面板
│   │   ├── AiSidebar.js          # AI 对话侧栏
│   │   └── ...                   # 其他组件
│   ├── lib/                      # 核心业务逻辑
│   │   ├── settings.js           # 设定集管理
│   │   ├── settings-io.js        # 设定集导入导出
│   │   ├── storage.js            # 章节存储
│   │   ├── persistence.js        # 数据持久化
│   │   ├── context-engine.js     # 上下文引擎
│   │   ├── embeddings.js         # 向量化
│   │   └── ...                   # 其他工具库
│   ├── hooks/                    # React Hooks
│   ├── store/                    # Zustand 状态
│   │   └── useAppStore.js        # 全局状态
│   ├── locales/                  # 国际化
│   │   ├── zh.json               # 中文
│   │   ├── en.json               # 英文
│   │   └── ru.json               # 俄文
│   ├── page.js                   # 主页面
│   ├── layout.js                 # 布局
│   └── globals.css               # 全局样式
├── electron/                     # Electron 主进程
│   ├── main.js                   # 主进程入口
│   └── preload.js                # 预加载脚本
├── public/                       # 静态资源
├── tool/                         # 工具脚本
└── package.json                  # 项目配置
```

---

## 三、核心功能模块

### 3.1 编辑器模块 (Editor.js)

**文件**: `app/components/Editor.js` (1702 行)

**核心功能**:
- 基于 Tiptap 的富文本编辑器
- 虚拟分页系统 (A4 纸样式)
- Inline AI 辅助 (续写/润色/扩写/精简/问答)
- Ghost Text 待确认机制
- 文档大纲提取与 Scrollspy
- 搜索与替换
- 数学公式支持 (LaTeX)
- 格式工具栏 (字体/颜色/对齐/列表等)

**关键技术**:
```javascript
// 虚拟分页常量
const PAGE_HEIGHT = 1056; // A4 纸 @ 96dpi
const PAGE_GAP = 24;      // 页间灰色间隙

// AI 模式定义
const AI_MODES = [
    { key: 'continue', label: '✦ 续写', desc: '从光标处自然续写', needsSelection: false },
    { key: 'rewrite', label: '✎ 润色', desc: '提升选中文字质量', needsSelection: true },
    { key: 'expand', label: '⊕ 扩写', desc: '丰富细节与描写', needsSelection: true },
    { key: 'condense', label: '⊖ 精简', desc: '浓缩核心内容', needsSelection: true },
    { key: 'chat', label: '💬 问答', desc: '向 AI 提问，不改变原文', needsSelection: false },
];
```

### 3.2 设定集管理模块 (settings.js)

**文件**: `app/lib/settings.js` (1025 行)

**核心功能**:
- 树形设定集节点系统
- 多作品管理 (每个作品独立设定集)
- 6 种设定类别：人物、地点、世界观、物品、大纲、规则
- 向量化支持 (Embedding)
- 数据迁移与版本兼容

**数据结构**:
```javascript
// 节点结构
{
    id: string,              // 节点 ID
    name: string,            // 节点名称
    type: 'work'|'folder'|'item'|'special',  // 节点类型
    category: string,        // 类别 (character/location/world/object/plot/rules)
    parentId: string|null,   // 父节点 ID
    order: number,           // 排序
    icon: string,            // 图标
    content: object,         // 内容
    collapsed: boolean,      // 折叠状态
    embedding?: number[],    // 向量嵌入 (可选)
}

// 作品子分类模板
const WORK_SUB_CATEGORIES = [
    { suffix: 'bookinfo', name: '作品信息', icon: '📖', category: 'bookInfo', type: 'special' },
    { suffix: 'characters', name: '人物设定', icon: '👤', category: 'character', type: 'folder' },
    { suffix: 'locations', name: '空间/地点', icon: '🗺️', category: 'location', type: 'folder' },
    { suffix: 'world', name: '世界观/设定', icon: '🌍', category: 'world', type: 'folder' },
    { suffix: 'objects', name: '物品/道具', icon: '🔮', category: 'object', type: 'folder' },
    { suffix: 'plot', name: '大纲', icon: '📋', category: 'plot', type: 'folder' },
    { suffix: 'rules', name: '写作规则', icon: '📐', category: 'rules', type: 'folder' },
];
```

### 3.3 关系画布模块 (RelationCanvas.js)

**文件**: `app/components/RelationCanvas.js`

**核心功能**:
- 基于 React Flow 的可视化节点编辑器
- 与设定集数据严格同步
- 支持 6 种设定类型展示
- 关系连线管理
- 节点拖拽与位置保存
- 关系导入导出

**当前状态**: ⚠️ **存在显示问题，正在调试中**

**核心代码**:
```javascript
const SUPPORTED_CATEGORIES = ['character', 'location', 'world', 'object', 'plot', 'rules'];

const CATEGORY_CONFIG = {
    character: { label: '人物', icon: '👤', nodeType: 'character' },
    location: { label: '地点', icon: '🗺️', nodeType: 'faction' },
    world: { label: '世界观', icon: '🌍', nodeType: 'faction' },
    object: { label: '物品', icon: '🔮', nodeType: 'faction' },
    plot: { label: '大纲', icon: '📋', nodeType: 'faction' },
    rules: { label: '规则', icon: '📐', nodeType: 'faction' },
};

// 从设定集加载数据
const loadFromSettings = async () => {
    const workNodes = await getSettingsNodes(workId);
    const itemNodes = workNodes.filter(n => n.type === 'item');
    const supportedNodes = itemNodes.filter(n => SUPPORTED_CATEGORIES.includes(n.category));
    
    const flowNodes = supportedNodes.map((node, index) => ({
        id: node.id,
        type: CATEGORY_CONFIG[node.category].nodeType,
        position: { x: (index % 6) * 220 + 50, y: Math.floor(index / 6) * 180 + 50 },
        data: { name: node.name, category: node.category, content: node.content },
    }));
    
    setNodes(flowNodes);
};
```

### 3.4 侧边栏模块 (Sidebar.js)

**文件**: `app/components/Sidebar.js` (1159 行)

**核心功能**:
- 章节列表管理 (支持分卷)
- 文档大纲提取与导航
- 拖拽排序
- 章节编号自动识别 (阿拉伯数字/中文数字)
- 多格式导出 (TXT/Markdown/DOCX/EPUB/PDF)
- 作品导入导出
- 写作模式切换

**关键特性**:
```javascript
// 中文数字 ↔ 阿拉伯数字互转
const parseCnNum = (s) => { /* ... */ };
const toCnNum = (n) => { /* ... */ };

// 智能下一章标题推算
const tryNextTitle = (title) => {
    // 支持："第 33 章"、"第三十三章"、"33"、"Chapter 33" 等格式
};
```

### 3.5 AI 接口模块

**文件**: `app/api/ai/route.js`

**支持供应商**:
- 智谱 AI (默认)
- Claude
- Gemini
- OpenAI Responses API
- 自定义 API

**流式响应**:
```javascript
// SSE 流式传输
const stream = new ReadableStream({
    async start(controller) {
        for await (const chunk of response) {
            const data = `data: ${JSON.stringify(chunk)}\n\n`;
            controller.enqueue(new TextEncoder().encode(data));
        }
        controller.close();
    }
});
```

---

## 四、数据流架构

### 4.1 数据存储策略

```
┌─────────────────────┐
│   localStorage      │  ← 主要存储 (同步读写)
│  - 设定集           │
│  - 章节             │
│  - 会话历史         │
│  - 用户偏好         │
└─────────────────────┘
         ↓ 异步同步
┌─────────────────────┐
│  服务端持久化       │  ← 备份 (不阻塞 UI)
└─────────────────────┘
```

### 4.2 设定集数据流

```
用户操作 → settings.js → localStorage
              ↓
        异步持久化 (persistence.js)
              ↓
        向量化 (embeddings.js) [可选]
```

### 4.3 关系画布数据流

```
设定集 (settings.js)
       ↓
loadFromSettings()
       ↓
React Flow 节点渲染
       ↓
用户编辑 (拖拽/连线)
       ↓
保存关系与位置 (localStorage)
```

---

## 五、写作模式系统

### 5.1 三种写作模式

**文件**: `app/lib/settings.js` (WRITING_MODES)

#### 网络小说模式 (webnovel)
- **特点**: 适合日更连载、修仙玄幻、系统流
- **额外字段**:
  - 人物：等级/境界、属性面板、技能列表、装备/法宝
  - 地点：危险等级、资源产出
  - 物品：品阶/等级、数值属性

#### 传统文学模式 (traditional)
- **特点**: 适合严肃小说、纯文学、短篇
- **额外字段**:
  - 人物：核心创伤、内心独白、人物声音、反复意象
  - 地点：视觉/听觉/嗅觉描写、氛围基调
  - 物品：象征意义

#### 剧本/脚本模式 (screenplay)
- **特点**: 适合影视剧本、舞台剧、广播剧
- **额外字段**:
  - 人物：角色类型、出场场次、对白风格
  - 地点：场景标题、拍摄备注、使用场次
  - 物品：道具分类、所需场次

---

## 六、上下文引擎

**文件**: `app/lib/context-engine.js`

### 6.1 核心功能

1. **上下文构建**: 收集用户勾选的设定集条目
2. **系统提示词生成**: 结合作品信息、写作规则
3. **Token 估算**: 预估上下文长度
4. **Graph RAG**: 基于向量的智能推荐

### 6.2 提示词结构

```
[系统角色定义]
[作品基本信息]
[写作模式特点]
[用户自定义系统提示]
[设定集条目]
[写作规则]
[当前章节上下文]
[用户指令]
```

---

## 七、导出系统

**文件**: `app/lib/project-io.js`

### 7.1 支持格式

| 格式 | 函数 | 特点 |
|------|------|------|
| TXT | `exportWorkAsTxt` | 纯文本，标题 + 内容 |
| Markdown | `exportWorkAsMarkdown` | # 标题 + 内容 + 分隔线 |
| DOCX | `exportWorkAsDocx` | 宋体 + 标题样式 |
| EPUB | `exportWorkAsEpub` | 电子书格式 + 装饰元素 |
| PDF | `exportWorkAsPdf` | 打印优化格式 |

### 7.2 导出流程

```
用户选择章节 → 格式选择 → 预览 (可选) → 生成文件 → 下载
```

---

## 八、国际化 (i18n)

**文件**: `app/locales/*.json`

### 8.1 支持语言

- 中文 (zh.json) - 默认
- 英文 (en.json)
- 俄文 (ru.json)

### 8.2 使用方式

```javascript
import { useI18n } from './lib/useI18n';

const { t } = useI18n();
const text = t('sidebar.newChapter');  // 翻译键
```

---

## 九、Electron 桌面应用

### 9.1 构建配置

**文件**: `package.json` (build 字段)

```json
{
  "appId": "com.yuanshijilong.author",
  "productName": "Author",
  "publish": [{
    "provider": "github",
    "owner": "YuanShiJiLoong",
    "repo": "author"
  }],
  "win": {
    "target": "nsis"
  }
}
```

### 9.2 打包流程

```bash
npm run electron:build
# 1. 清理旧构建
# 2. Next.js build
# 3. electron-builder 打包
```

---

## 十、当前问题与待办事项

### 10.1 紧急问题

#### ❌ 关系画布不显示 (最高优先级)

**现象**: 
- 打开关系画布 Tab 后显示空白区域
- 没有画布网格、没有节点、没有工具栏
- 只是一个纯色背景

**可能原因**:
1. React Flow 组件初始化失败
2. CSS 样式冲突导致高度为 0
3. 自定义节点组件 (CharacterNode/FactionNode) 渲染错误
4. 数据加载异步时序问题

**调试进展**:
- ✅ 已确认数据正确导入 (24 个节点)
- ✅ 已设置容器 minHeight: '500px'
- ✅ 添加了详细 Console 日志
- ❌ 尚未查看浏览器 Console 输出

**下一步**:
1. 打开浏览器开发者工具查看 Console 错误
2. 检查 React Flow 是否正确初始化
3. 验证自定义节点组件是否有渲染错误
4. 检查 CSS 样式计算

### 10.2 待优化项

1. **代码清理**:
   - 删除调试文件 (`debug/page.js`, `debug-diagnosis/page.js`, `import-test/page.js`)
   - 清理临时文档 (多个 `RELATION_CANVAS_*.md`)

2. **性能优化**:
   - 设定集 Embedding 防抖已实现 (3 秒)
   - 考虑添加虚拟滚动 (大量节点时)

3. **用户体验**:
   - 关系画布加载状态提示
   - 空状态引导 (首次使用无数据时)

### 10.3 技术债务

1. **数据迁移代码**: `settings.js` 中存在大量旧数据迁移逻辑
2. **全局状态复杂度**: `useAppStore.js` 状态过多，考虑拆分
3. **API 路由冗余**: 多个 AI 供应商接口代码重复度高

---

## 十一、文件清单

### 11.1 核心文件 (按重要性排序)

| 文件 | 行数 | 重要性 | 说明 |
|------|------|--------|------|
| `app/lib/settings.js` | 1025 | ⭐⭐⭐⭐⭐ | 设定集管理核心 |
| `app/components/Editor.js` | 1702 | ⭐⭐⭐⭐⭐ | 主编辑器 |
| `app/components/Sidebar.js` | 1159 | ⭐⭐⭐⭐⭐ | 侧边栏与章节管理 |
| `app/page.js` | 514 | ⭐⭐⭐⭐⭐ | 主页面入口 |
| `app/store/useAppStore.js` | - | ⭐⭐⭐⭐⭐ | 全局状态管理 |
| `app/components/SettingsPanel.js` | - | ⭐⭐⭐⭐ | 设定集 UI 面板 |
| `app/components/RelationCanvas.js` | - | ⭐⭐⭐⭐ | 关系画布 (有问题) |
| `app/lib/context-engine.js` | - | ⭐⭐⭐⭐ | 上下文引擎 |
| `app/lib/storage.js` | - | ⭐⭐⭐⭐ | 章节存储 |
| `app/lib/persistence.js` | - | ⭐⭐⭐⭐ | 数据持久化 |

### 11.2 组件文件

```
app/components/
├── Editor.js              (1702 行) - 主编辑器
├── Sidebar.js             (1159 行) - 侧边栏
├── SettingsPanel.js       - 设定集面板
├── SettingsTree.js        - 设定集树形视图
├── SettingsItemEditor.js  - 设定项编辑器
├── RelationCanvas.js      - 关系画布
├── RelationPanel.js       - 关系编辑面板
├── AiSidebar.js           - AI 对话侧栏
├── ChatMarkdown.js        - Chat Markdown 渲染
├── HelpPanel.js           - 帮助面板
├── SnapshotManager.js     - 时间机器 (快照管理)
├── TourOverlay.js         - 新手引导
├── WelcomeModal.js        - 欢迎弹窗
├── UpdateBanner.js        - 更新提示
├── ModelPicker.js         - 模型选择器
├── MiniMarkdownEditor.js  - 迷你 Markdown 编辑器
├── GhostMark.js           - Ghost Text 标记
├── MathExtension.js       - 数学公式扩展
├── PageBreakExtension.js  - 分页符扩展
├── MermaidMap.js          - Mermaid 思维导图
├── WorldGraph.js          - 世界观图谱
└── ui/
    ├── IconButton.js      - 图标按钮
    └── Tooltip.js         - 提示框
```

### 11.3 库文件

```
app/lib/
├── settings.js            (1025 行) - 设定集管理
├── settings-io.js         - 设定集导入导出
├── storage.js             - 章节存储
├── persistence.js         - 数据持久化
├── context-engine.js      - 上下文引擎
├── embeddings.js          - 向量化
├── chat-sessions.js       - 对话会话
├── token-stats.js         - Token 统计
├── content-safety.js      - 内容安全
├── project-io.js          - 项目导入导出
├── snapshots.js           - 快照管理
├── chapter-number.js      - 章节编号
├── proxy-fetch.js         - 代理请求
├── useI18n.js             - 国际化 Hook
└── index.js               - 导出所有
```

### 11.4 API 路由

```
app/api/
├── ai/
│   ├── route.js           - 通用 AI 接口
│   ├── claude/            - Claude 接口
│   ├── gemini/            - Gemini 接口
│   ├── responses/         - OpenAI Responses
│   └── test/              - 测试接口
├── embed/                 - Embedding 接口
├── storage/               - 存储接口
├── parse-file/            - 文件解析
├── balance/               - 余额查询
├── check-update/          - 检查更新
└── tools/search/          - 搜索工具
```

---

## 十二、开发指南

### 12.1 开发环境搭建

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. (可选) 启动 Electron
npm run electron:dev
```

### 12.2 虚拟环境使用

**规则**: 始终使用虚拟环境的 pip

```powershell
# PowerShell 激活虚拟环境
.\venv\Scripts\Activate.ps1

# 直接使用命令 (激活后)
pip install package-name
python script.py
```

### 12.3 代码风格

- **注释**: 除非必要，不添加注释 (代码自解释)
- **路径**: Windows 使用反斜杠 `\`
- **PowerShell**: 使用分号 `;` 替代 `&&`
- **文件组织**: 根目录只保留启动脚本

### 12.4 调试技巧

1. **查看 Console**: F12 → Console 标签
2. **React DevTools**: 检查组件树与状态
3. **Network**: 查看 API 请求
4. **LocalStorage**: Application → Local Storage

### 12.5 测试流程

```bash
# 1. 类型检查 (如果有 TypeScript)
npm run typecheck

# 2. 代码检查
npm run lint

# 3. 构建测试
npm run build

# 4. 直接测试 API
打开浏览器 → 开发者工具 → Network → 发起 AI 请求
```

---

## 十三、错误管理与记忆

### 13.1 错误记录机制

**规则**: 每次工作后总结错误，分类存放

**错误分类**:
1. **数据错误**: 数据加载失败、格式错误
2. **渲染错误**: 组件渲染失败、CSS 问题
3. **API 错误**: 网络请求失败、响应解析错误
4. **逻辑错误**: 业务逻辑 bug

### 13.2 当前已知错误

| 错误 | 分类 | 状态 | 解决方案 |
|------|------|------|----------|
| 关系画布不显示 | 渲染错误 | 🔴 未解决 | 待查看 Console 错误 |
| 诊断工具 404 | 路由错误 | 🟢 已解决 | 改为使用 page.js |
| 数据隔离问题 | 逻辑错误 | 🟢 已解决 | 重构为依赖设定集 |

### 13.3 错误文件结构 (建议)

```
errors/
├── 2026-04/
│   ├── 2026-04-06-relation-canvas-not-showing.md
│   └── ...
└── summary.md  # 错误总结索引
```

---

## 十四、总结与建议

### 14.1 项目优势

1. **架构清晰**: 前后端分离，模块化设计
2. **技术先进**: React 19, Next.js 16, Tiptap 3
3. **功能完整**: 创作、设定、AI、导出全覆盖
4. **可扩展性**: 插件化设计，易于添加新功能

### 14.2 改进建议

1. **紧急**: 修复关系画布显示问题
2. **重要**: 
   - 添加错误边界 (Error Boundary)
   - 完善日志系统
   - 添加单元测试
3. **优化**:
   - 代码拆分 (减少 bundle 大小)
   - 性能监控 (React Profiler)
   - 类型安全 (迁移到 TypeScript)

### 14.3 下一步行动计划

```
优先级 1 (立即):
  - 打开浏览器 Console 查看关系画布错误
  - 根据错误信息修复 React Flow 渲染问题

优先级 2 (本周):
  - 清理调试文件和临时文档
  - 添加错误边界组件
  - 编写关系画布使用文档

优先级 3 (本月):
  - 性能优化 (代码分割、虚拟滚动)
  - 添加单元测试
  - 完善错误日志系统
```

---

## 附录

### A. 快捷键参考

| 快捷键 | 功能 |
|--------|------|
| Ctrl+J | 打开/关闭 AI 助手 |
| Ctrl+B | 加粗 |
| Ctrl+I | 斜体 |
| Ctrl+U | 下划线 |
| Ctrl+F | 搜索 |
| Esc | 关闭 AI 助手/拒绝 Ghost |
| Tab | 接受 Ghost 文本 |

### B. 存储键值参考

```javascript
// localStorage keys
'author-project-settings'     // 项目设定
'author-settings-nodes-{id}'  // 作品设定节点
'author-works-index'          // 作品索引
'author-active-work'          // 活跃作品 ID
'author-chapters-{id}'        // 章节数据
'author-theme'                // 主题
'author-session-store'        // 会话存储
```

### C. 相关文档

- `README.md` - 项目说明
- `DOCKER.md` - Docker 部署指南
- `RELATION_CANVAS_GUIDE.md` - 关系画布使用指南
- `OPTIMIZATION.md` - 优化建议

---

**报告结束**

> 提示：本报告涵盖了项目的核心架构、功能模块、数据流、文件清单等内容。如需了解特定模块的详细信息，请参阅对应源文件。
