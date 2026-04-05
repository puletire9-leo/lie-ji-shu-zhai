# 项目文件整理规划报告

**生成时间**: 2026-04-06  
**整理目标**: 清理混乱的项目目录结构，建立清晰的文件组织规范  
**整理原则**: 最小改动、保持功能、清理冗余、规范组织

---

## 一、当前问题分析

### 1.1 目录混乱表现

```
❌ 问题 1: 根目录文件过多过杂
   - 调试脚本散落根目录 (check-canvas.js, debug-relation-canvas.js, simple-check.js)
   - 临时文档过多 (13 个 MD 文件挤在根目录)
   - 配置文件散落 (.npmrc, .env.example, Caddyfile 等)

❌ 问题 2: 调试代码未清理
   - app/debug/page.js - 临时诊断页面
   - app/debug-diagnosis/page.js - 临时诊断页面
   - app/import-test/page.js - 临时导入测试页面
   - app/debug-diagnosis.html - 废弃的 HTML 诊断文件

❌ 问题 3: 文档缺乏组织
   - 13 个 MD 文件全部在根目录
   - 缺少分类索引
   - 重复内容较多

❌ 问题 4: 工具脚本混乱
   - tool/ 目录混杂 Node.js 安装包和自定义脚本
   - 根目录有 4 个 JS 调试脚本
```

### 1.2 需要清理的文件清单

#### 立即删除 (无保留价值)

| 文件 | 原因 | 风险 |
|------|------|------|
| `app/debug/page.js` | 临时诊断页面 | 无 |
| `app/debug-diagnosis/page.js` | 临时诊断页面 | 无 |
| `app/import-test/page.js` | 临时测试页面 | 无 |
| `app/debug-diagnosis.html` | 废弃 HTML 文件 | 无 |
| `check-canvas.js` | 一次性调试脚本 | 无 |
| `debug-relation-canvas.js` | 一次性调试脚本 | 无 |
| `simple-check.js` | 一次性调试脚本 | 无 |
| `import-test-data.html` | 废弃的测试页面 | 无 |

#### 移动归档 (有保留价值)

| 文件 | 移动目标 | 原因 |
|------|----------|------|
| `PROJECT_SUMMARY_REPORT.md` | `docs/reports/` | 项目总结报告 |
| `FINAL_CHECK_REPORT.md` | `docs/reports/` | 检查报告 |
| `RELATION_CANVAS_*.md` (3 个) | `docs/relation-canvas/` | 关系画布专题文档 |
| `IMPORT_TEST_DATA_GUIDE.md` | `docs/guides/` | 测试数据指南 |
| `test-settings.md` | `docs/temp/` | 临时测试数据 (可删除) |
| `OPTIMIZATION.md` | `docs/planning/` | 优化建议 |
| `启动.md` | `docs/guides/zh/` | 中文启动指南 |

#### 保留根目录 (必要文件)

| 文件 | 原因 |
|------|------|
| `README.md` | 项目主说明文档 |
| `README.zh.md` | 中文 README |
| `package.json` | 项目配置 |
| `next.config.mjs` | Next.js 配置 |
| `jsconfig.json` | JS 配置 |
| `.gitignore` | Git 忽略规则 |
| `.env.example` | 环境变量示例 |
| `.npmrc` | NPM 配置 |

---

## 二、目标目录结构

### 2.1 整理后的目录架构

```
列迹书斋/
│
├── 📁 .github/                    # GitHub 配置
│   └── workflows/
│       ├── ci.yml
│       └── docker-publish.yml
│
├── 📁 app/                        # Next.js 应用主目录 (保持不动)
│   ├── api/                       # API 路由
│   ├── components/                # React 组件
│   ├── hooks/                     # React Hooks
│   ├── lib/                       # 核心业务逻辑
│   ├── locales/                   # 国际化
│   ├── store/                     # 状态管理
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── 📁 docs/                       # 【新增】文档目录
│   ├── guides/                    # 使用指南
│   │   ├── zh/                    # 中文指南
│   │   │   └── 启动.md
│   │   └── import-test-data.md   # 导入测试数据指南
│   ├── reports/                   # 项目报告
│   │   ├── PROJECT_SUMMARY_REPORT.md
│   │   └── FINAL_CHECK_REPORT.md
│   ├── relation-canvas/           # 关系画布专题
│   │   ├── RELATION_CANVAS_GUIDE.md
│   │   ├── RELATION_CANVAS_DEBUG_GUIDE.md
│   │   └── RELATION_CANVAS_REFACTOR_SUMMARY.md
│   ├── planning/                  # 规划文档
│   │   └── OPTIMIZATION.md
│   ├── temp/                      # 临时文档 (可定期清理)
│   │   └── test-settings.md
│   └── README.md                  # 文档索引
│
├── 📁 electron/                   # Electron 主进程
│   ├── main.js
│   ├── main-optimized.js
│   └── preload.js
│
├── 📁 public/                     # 静态资源
│   ├── file.svg
│   ├── globe.svg
│   ├── icon.ico
│   ├── icon.png
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
│
├── 📁 scripts/                    # 【新增】脚本工具目录
│   ├── afterPack.js              # 打包后脚本
│   └── cleanup.js                # 【新增】清理脚本
│
├── 📁 tool/                       # 工具目录 (保留)
│   ├── node/                      # Node.js 安装包 (建议删除或移至外部)
│   └── split_novel.js            # 小说分割工具
│   └── start.py                  # Python 启动脚本
│
├── 📁 assets/                     # 项目资源 (保留)
│   ├── image.png
│   ├── image-1.png
│   ├── image-2.png
│   └── image-3.png
│
├── 📁 dist/                       # 【新增】构建输出目录
│
├── 📁 logs/                       # 【新增】日志目录
│   └── .gitkeep
│
├── 📁 errors/                     # 【新增】错误记录目录
│   ├── 2026-04/
│   │   └── .gitkeep
│   └── summary.md
│
├── .dockerignore                  # Docker 忽略
├── .env.example                   # 环境变量示例
├── .gitignore                     # Git 忽略
├── .npmrc                         # NPM 配置
├── Caddyfile                      # Caddy 配置
├── Dockerfile                     # Docker 构建
├── docker-compose.yml             # Docker Compose
├── docker-compose.caddy.yml       # Docker Compose (Caddy)
├── eslint.config.mjs              # ESLint 配置
├── jsconfig.json                  # JS 配置
├── next.config.mjs                # Next.js 配置
├── package.json                   # 项目配置
├── package-lock.json              # 依赖锁定
├── postcss.config.mjs             # PostCSS 配置
├── LICENSE                        # 许可证
├── README.md                      # 英文说明
└── README.zh.md                   # 中文说明
```

### 2.2 关键变化说明

#### 新增目录

| 目录 | 用途 | 必要性 |
|------|------|--------|
| `docs/` | 统一文档管理 | ⭐⭐⭐⭐⭐ |
| `docs/guides/` | 使用指南 | ⭐⭐⭐⭐ |
| `docs/reports/` | 项目报告 | ⭐⭐⭐⭐ |
| `docs/relation-canvas/` | 专题文档 | ⭐⭐⭐ |
| `docs/planning/` | 规划文档 | ⭐⭐⭐ |
| `docs/temp/` | 临时文档 | ⭐⭐ |
| `scripts/` | 脚本工具 | ⭐⭐⭐⭐ |
| `dist/` | 构建输出 | ⭐⭐⭐⭐ |
| `logs/` | 日志文件 | ⭐⭐⭐ |
| `errors/` | 错误记录 | ⭐⭐⭐⭐⭐ |

#### 删除目录

| 目录 | 原因 |
|------|------|
| `app/debug/` | 临时诊断代码 |
| `app/debug-diagnosis/` | 临时诊断代码 |
| `app/import-test/` | 临时测试代码 |

---

## 三、执行步骤

### 阶段一：备份与准备 (5 分钟)

**Step 1.1: 创建备份分支**
```bash
git checkout -b backup-before-cleanup
git add .
git commit -m "backup: 整理前备份"
```

**Step 1.2: 创建目标目录**
```bash
# 创建新目录
mkdir -p docs/guides/zh
mkdir -p docs/reports
mkdir -p docs/relation-canvas
mkdir -p docs/planning
mkdir -p docs/temp
mkdir -p scripts
mkdir -p dist
mkdir -p logs
mkdir -p errors/2026-04
```

**Step 1.3: 创建 .gitkeep 文件**
```bash
# 确保空目录被 Git 跟踪
echo "# 日志目录" > logs/.gitkeep
echo "# 错误记录" > errors/summary.md
echo "# 构建输出" > dist/.gitkeep
```

### 阶段二：清理调试代码 (10 分钟)

**Step 2.1: 删除调试页面**
```bash
# 删除调试目录
rm -rf app/debug
rm -rf app/debug-diagnosis
rm -rf app/import-test
rm -f app/debug-diagnosis.html
```

**Step 2.2: 删除调试脚本**
```bash
# 删除根目录调试脚本
rm check-canvas.js
rm debug-relation-canvas.js
rm simple-check.js
rm import-test-data.html
```

**Step 2.3: 更新 .gitignore**
```bash
# 添加到 .gitignore，防止再次出现
echo "# 调试文件" >> .gitignore
echo "app/debug/" >> .gitignore
echo "app/debug-diagnosis/" >> .gitignore
echo "app/import-test/" >> .gitignore
echo "*.log" >> .gitignore
echo "dist/" >> .gitignore
```

### 阶段三：整理文档 (15 分钟)

**Step 3.1: 移动文档到 docs 目录**
```bash
# 项目报告
move PROJECT_SUMMARY_REPORT.md docs/reports/
move FINAL_CHECK_REPORT.md docs/reports/

# 关系画布专题
move RELATION_CANVAS_GUIDE.md docs/relation-canvas/
move RELATION_CANVAS_DEBUG_GUIDE.md docs/relation-canvas/
move RELATION_CANVAS_REFACTOR_SUMMARY.md docs/relation-canvas/

# 使用指南
move 启动.md docs/guides/zh/启动指南.md
move IMPORT_TEST_DATA_GUIDE.md docs/guides/import-test-data.md

# 规划文档
move OPTIMIZATION.md docs/planning/

# 临时文档
move test-settings.md docs/temp/
```

**Step 3.2: 创建文档索引**
```bash
# 创建 docs/README.md
```

**Step 3.3: 删除冗余文档**
```bash
# 评估后删除
rm docs/temp/test-settings.md  # 临时测试数据，无保留价值
```

### 阶段四：整理脚本 (10 分钟)

**Step 4.1: 移动脚本到 scripts 目录**
```bash
move afterPack.js scripts/
```

**Step 4.2: 创建清理脚本**
```bash
# 创建 scripts/cleanup.js
```

**Step 4.3: 评估 tool/node 目录**
```bash
# 建议：删除或移至外部
# 这是 Node.js 安装包，不应在项目仓库中
```

### 阶段五：配置文件整理 (5 分钟)

**Step 5.1: 创建配置目录**
```bash
# 可选：创建 config 目录
mkdir config
move .npmrc config/
move .env.example config/
move Caddyfile config/
```

**Step 5.2: 更新引用路径**
```bash
# 检查代码中对配置文件的引用
# 更新路径 (如果需要)
```

### 阶段六：验证与测试 (10 分钟)

**Step 6.1: 检查项目运行**
```bash
# 确保开发服务器正常启动
npm run dev

# 访问应用，检查功能是否正常
```

**Step 6.2: 检查构建**
```bash
# 确保构建成功
npm run build

# 检查输出是否在 dist 目录
```

**Step 6.3: Git 状态检查**
```bash
git status
git diff --stat
```

### 阶段七：提交与清理 (5 分钟)

**Step 7.1: 提交整理变更**
```bash
git checkout -b cleanup-project-structure
git add -A
git commit -m "refactor: 整理项目目录结构

- 新增 docs 目录统一管理文档
- 新增 scripts 目录存放脚本工具
- 新增 errors 目录记录错误
- 删除调试代码和临时文件
- 移动冗余文档到归档目录
- 更新.gitignore 规则"
```

**Step 7.2: 推送分支**
```bash
git push origin cleanup-project-structure
```

**Step 7.3: 创建 Pull Request**
```bash
# 在 GitHub 创建 PR
# 邀请审查
```

---

## 四、文档索引模板

### 4.1 docs/README.md 模板

```markdown
# 列迹书斋 - 文档索引

## 📚 文档分类

### 使用指南 (Guides)
- [启动指南](guides/zh/启动指南.md) - 快速开始
- [导入测试数据](guides/import-test-data.md) - 测试数据导入教程

### 项目报告 (Reports)
- [项目总结报告](reports/PROJECT_SUMMARY_REPORT.md) - 完整项目架构
- [最终检查报告](reports/FINAL_CHECK_REPORT.md) - 功能检查清单

### 专题文档 (Special Topics)
- [关系画布使用指南](relation-canvas/RELATION_CANVAS_GUIDE.md)
- [关系画布调试指南](relation-canvas/RELATION_CANVAS_DEBUG_GUIDE.md)
- [关系画布重构总结](relation-canvas/RELATION_CANVAS_REFACTOR_SUMMARY.md)

### 规划文档 (Planning)
- [优化建议](planning/OPTIMIZATION.md) - 性能与架构优化

## 🔗 外部链接
- [GitHub 仓库](https://github.com/YuanShiJiLoong/author)
- [问题追踪](https://github.com/YuanShiJiLoong/author/issues)

## 📝 临时文档
临时文档存放在 `temp/` 目录，定期清理。
```

### 4.2 errors/summary.md 模板

```markdown
# 错误记录索引

## 错误分类

1. **数据错误**: 数据加载失败、格式错误
2. **渲染错误**: 组件渲染失败、CSS 问题
3. **API 错误**: 网络请求失败、响应解析错误
4. **逻辑错误**: 业务逻辑 bug

## 最近错误

### 2026-04

| 日期 | 错误 | 分类 | 状态 | 解决方案 |
|------|------|------|------|----------|
| 2026-04-06 | 关系画布不显示 | 渲染错误 | 🔴 | 待修复 |

## 错误文件

- [2026-04/2026-04-06-relation-canvas.md](2026-04/2026-04-06-relation-canvas.md)

## 统计

- 总错误数：1
- 已解决：0
- 待解决：1
```

---

## 五、清理脚本

### 5.1 scripts/cleanup.js

```javascript
/**
 * 项目清理脚本
 * 用途：清理临时文件、调试代码、冗余文档
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

// 需要删除的目录
const DIRS_TO_DELETE = [
    'app/debug',
    'app/debug-diagnosis',
    'app/import-test',
];

// 需要删除的文件
const FILES_TO_DELETE = [
    'app/debug-diagnosis.html',
    'check-canvas.js',
    'debug-relation-canvas.js',
    'simple-check.js',
    'import-test-data.html',
];

// 需要移动的文档
const DOCS_TO_MOVE = [
    { from: 'PROJECT_SUMMARY_REPORT.md', to: 'docs/reports/' },
    { from: 'FINAL_CHECK_REPORT.md', to: 'docs/reports/' },
    { from: 'RELATION_CANVAS_GUIDE.md', to: 'docs/relation-canvas/' },
    { from: 'RELATION_CANVAS_DEBUG_GUIDE.md', to: 'docs/relation-canvas/' },
    { from: 'RELATION_CANVAS_REFACTOR_SUMMARY.md', to: 'docs/relation-canvas/' },
    { from: 'OPTIMIZATION.md', to: 'docs/planning/' },
];

function deleteFile(filePath) {
    try {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            console.log(`✓ 已删除：${filePath}`);
        }
    } catch (err) {
        console.error(`✗ 删除失败：${filePath}`, err.message);
    }
}

function deleteDir(dirPath) {
    try {
        if (fs.existsSync(dirPath)) {
            fs.rmSync(dirPath, { recursive: true, force: true });
            console.log(`✓ 已删除目录：${dirPath}`);
        }
    } catch (err) {
        console.error(`✗ 删除目录失败：${dirPath}`, err.message);
    }
}

function moveFile(from, to) {
    try {
        const fromPath = path.join(ROOT, from);
        const toPath = path.join(ROOT, to);
        
        if (fs.existsSync(fromPath)) {
            // 确保目标目录存在
            const dir = path.dirname(toPath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            
            fs.renameSync(fromPath, toPath);
            console.log(`✓ 已移动：${from} -> ${to}`);
        }
    } catch (err) {
        console.error(`✗ 移动失败：${from}`, err.message);
    }
}

function main() {
    console.log('🧹 开始清理项目...\n');
    
    // 删除目录
    console.log('📁 删除调试目录:');
    DIRS_TO_DELETE.forEach(dir => deleteDir(path.join(ROOT, dir)));
    
    // 删除文件
    console.log('\n📄 删除调试文件:');
    FILES_TO_DELETE.forEach(file => deleteFile(path.join(ROOT, file)));
    
    // 移动文档
    console.log('\n📚 移动文档:');
    DOCS_TO_MOVE.forEach(doc => moveFile(doc.from, doc.to));
    
    console.log('\n✅ 清理完成!\n');
}

main();
```

### 5.2 使用方法

```bash
# 运行清理脚本
node scripts/cleanup.js

# 查看清理效果
git status
```

---

## 六、前后对比

### 6.1 根目录文件数量对比

| 项目 | 整理前 | 整理后 | 减少 |
|------|--------|--------|------|
| MD 文档 | 13 个 | 2 个 | -11 |
| JS 脚本 | 4 个 | 0 个 | -4 |
| 配置文件 | 8 个 | 8 个 | 0 |
| **总计** | **25+** | **10** | **-15** |

### 6.2 目录结构对比

**整理前**:
```
根目录 (25+ 文件混杂)
├── 13 个 MD 文档
├── 4 个 JS 调试脚本
├── 8 个配置文件
└── app/ (包含调试目录)
```

**整理后**:
```
根目录 (10 个核心文件)
├── README.md
├── README.zh.md
├── package.json
├── 配置文件 (8 个)
├── docs/ (所有文档)
├── scripts/ (所有脚本)
└── app/ (已清理)
```

---

## 七、风险与应对

### 7.1 潜在风险

| 风险 | 可能性 | 影响 | 应对措施 |
|------|--------|------|----------|
| 误删重要文件 | 低 | 高 | 提前备份分支 |
| 路径引用失效 | 中 | 中 | 全局搜索替换 |
| 构建失败 | 低 | 高 | 测试后提交 |
| 文档链接断裂 | 中 | 低 | 更新文档索引 |

### 7.2 回滚方案

```bash
# 如果出现问题，快速回滚
git checkout backup-before-cleanup
git checkout -b recovery-branch
```

---

## 八、后续维护规范

### 8.1 文件放置规范

| 文件类型 | 放置位置 | 示例 |
|------|----------|------|
| 项目说明 | 根目录 | README.md |
| 使用指南 | docs/guides/ | 启动指南.md |
| 技术文档 | docs/ | 架构设计.md |
| 项目报告 | docs/reports/ | 月度报告.md |
| 脚本工具 | scripts/ | cleanup.js |
| 配置文件 | 根目录 | package.json |
| 调试代码 | 不提交 | - |
| 临时文件 | docs/temp/ | 测试数据.md |

### 8.2 Git 提交规范

```bash
# 文档更新
git commit -m "docs: 添加启动指南"

# 脚本添加
git commit -m "scripts: 新增清理脚本"

# 代码清理
git commit -m "refactor: 删除调试代码"

# 配置修改
git commit -m "config: 更新 ESLint 规则"
```

### 8.3 定期清理

```bash
# 每月清理临时文档
node scripts/cleanup.js

# 检查 docs/temp/目录
# 删除过期的临时文件
```

---

## 九、执行检查清单

### 准备阶段
- [ ] 创建备份分支
- [ ] 创建目标目录
- [ ] 创建.gitkeep 文件

### 清理阶段
- [ ] 删除调试目录
- [ ] 删除调试脚本
- [ ] 更新.gitignore

### 整理阶段
- [ ] 移动文档到 docs/
- [ ] 创建文档索引
- [ ] 移动脚本到 scripts/
- [ ] 创建清理脚本

### 验证阶段
- [ ] 运行开发服务器
- [ ] 运行构建
- [ ] 检查 Git 状态
- [ ] 提交变更
- [ ] 推送分支

### 收尾阶段
- [ ] 创建 Pull Request
- [ ] 邀请审查
- [ ] 合并分支
- [ ] 删除备份分支

---

## 十、总结

### 10.1 整理收益

1. **根目录更清爽**: 从 25+ 文件减少到 10 个核心文件
2. **文档更有组织**: 分类清晰，易于查找
3. **调试代码清理**: 消除技术债务
4. **维护更简单**: 明确的文件放置规范

### 10.2 时间估算

| 阶段 | 预计时间 | 实际时间 |
|------|----------|----------|
| 准备 | 5 分钟 | - |
| 清理 | 10 分钟 | - |
| 整理 | 15 分钟 | - |
| 脚本 | 10 分钟 | - |
| 验证 | 10 分钟 | - |
| 提交 | 5 分钟 | - |
| **总计** | **55 分钟** | - |

### 10.3 建议

1. **立即执行**: 越早清理越不混乱
2. **团队协作**: 确保所有成员知晓新规范
3. **自动化**: 使用清理脚本定期维护
4. **文档化**: 在 README 中说明目录结构

---

**报告完成**

> 下一步：执行整理计划，或询问用户是否需要调整方案。
