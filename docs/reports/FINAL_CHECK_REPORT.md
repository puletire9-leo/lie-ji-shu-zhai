# 关系画布 - 最终检查报告

## ✅ 已完成的重构

### 1. 核心功能重构
- ✅ **支持所有设定类型**: 人物、地点、世界观、物品、大纲、规则
- ✅ **实时同步设定集**: 从 `getSettingsNodes(workId)` 实时读取数据
- ✅ **数据完全依赖设定集**: 节点数据来自设定集，只保存关系和位置
- ✅ **完善的错误处理**: 加载状态、空状态、错误提示

### 2. 数据流程验证

```
用户操作
    ↓
设定集管理 (创作设定集标签)
    ↓
localStorage (author-settings-nodes-{workId})
    ↓
关系画布 (RelationCanvas 组件)
    ↓
getSettingsNodes(workId) 读取
    ↓
过滤 type === 'item' 的节点
    ↓
过滤 category 在支持列表中
    ↓
转换为 ReactFlow 节点格式
    ↓
应用已保存的位置信息
    ↓
ReactFlow 渲染显示
```

### 3. 支持的类别

| 类别 | Key | 图标 | 说明 |
|------|-----|------|------|
| 人物 | character | 👤 | 所有角色设定 |
| 地点 | location | 🗺️ | 地理位置、场景 |
| 世界观 | world | 🌍 | 势力、组织、背景设定 |
| 物品 | object | 🔮 | 道具、装备、宝物 |
| 大纲 | plot | 📋 | 剧情大纲、章节概要 |
| 规则 | rules | 📐 | 写作规则、约束条件 |

### 4. 关系类型

| 关系 | 颜色 | 线型 | 箭头 | 说明 |
|------|------|------|------|------|
| 敌对 | 红色 🔴 | 实线 | 单向 | 敌人、仇敌 |
| 盟友 | 绿色 🟢 | 粗实线 | 无 | 同盟、伙伴 |
| 暗恋 | 粉色 🩷 | 虚线 | 单向 | 单相思 |
| 血缘 | 蓝色 🔵 | 点线 | 无 | 亲属关系 |
| 师徒 | 橙色 🟠 | 实线 | 单向 | 师父→徒弟 |
| 隶属 | 灰色 ⚪ | 细实线 | 单向 | 加入组织 |
| 朋友 | 紫色 🟣 | 实线 | 无 | 朋友关系 |
| 竞争 | 黄色 🟡 | 虚线 | 无 | 竞争对手 |

## 🔍 诊断工具

### 使用方法

1. **打开诊断工具**
   ```
   http://localhost:3000/debug-diagnosis.html
   ```

2. **自动诊断**
   - 页面加载时自动运行诊断
   - 显示所有检查结果

3. **功能按钮**
   - 🚀 **开始诊断**: 重新运行诊断
   - 🔧 **修复常见问题**: 自动修复数据问题
   - 📥 **导入测试数据**: 导入《斗破苍穹》测试数据
   - ⚠️ **清空所有数据**: 重置所有数据

### 检查项目

诊断工具会检查:
- ✅ 作品 ID 是否存在
- ✅ 设定集数据是否存在
- ✅ 节点总数统计
- ✅ 类型分布 (folder vs item)
- ✅ 设定项数量
- ✅ 支持的类别统计
- ✅ 关系数据存在性

## 🛠️ 故障排查

### 问题 1: 关系画布显示空白

**症状**: 点击"从设定集刷新"后仍然是空白

**排查步骤**:
1. 打开 `debug-diagnosis.html`
2. 查看诊断结果
3. 检查设定项数量是否为 0
4. 检查支持的类别是否有数据

**解决方案**:
```javascript
// 在浏览器 Console 中运行
const workId = localStorage.getItem('author-active-work-id') || 'work-default';
const nodesKey = `author-settings-nodes-${workId}`;
const nodes = JSON.parse(localStorage.getItem(nodesKey) || '[]');

// 显示所有 item 节点
const items = nodes.filter(n => n.type === 'item');
console.log('设定项:', items.length);
console.log(items.map(n => ({ name: n.name, category: n.category })));
```

### 问题 2: 有部分节点不显示

**症状**: 设定集有数据，但关系画布只显示部分

**原因**: category 不在支持列表中

**排查**:
```javascript
const SUPPORTED = ['character', 'location', 'world', 'object', 'plot', 'rules'];
const items = nodes.filter(n => n.type === 'item');
const unsupported = items.filter(n => !SUPPORTED.includes(n.category));
console.log('不支持的类别:', unsupported);
```

### 问题 3: 刷新后数据丢失

**症状**: 保存后刷新页面，关系数据丢失

**原因**: localStorage 被清除或 workId 变化

**排查**:
```javascript
// 检查关系数据
const workId = localStorage.getItem('author-active-work-id') || 'work-default';
const relationsKey = `author-relations-${workId}`;
const relations = JSON.parse(localStorage.getItem(relationsKey) || '{}');
console.log('关系数据:', relations);
```

## 📊 测试流程

### 完整测试步骤

1. **清空数据** (可选)
   - 打开 `debug-diagnosis.html`
   - 点击"清空所有数据"
   - 刷新页面

2. **导入测试数据**
   - 点击"修复常见问题" (创建文件夹)
   - 点击"导入测试数据"
   - 查看导入成功提示

3. **打开关系画布**
   - 设定集管理 → 关系画布标签
   - 点击"从设定集刷新"

4. **验证显示**
   - 应该看到所有测试数据
   - 顶部显示类别统计
   - 人物和世界观节点

5. **创建关系**
   - 拖拽节点调整位置
   - 从一个节点拖拽到另一个节点
   - 选择关系类型 (如"师徒")
   - 点击"保存"

6. **验证保存**
   - 刷新页面
   - 节点位置应该保留
   - 关系连线应该保留

7. **测试同步**
   - 在设定集中修改一个节点
   - 回到关系画布
   - 点击"从设定集刷新"
   - 验证修改已同步

## 🎯 预期行为

### 正常情况

- ✅ 打开关系画布自动加载数据
- ✅ 显示所有 type='item' 的节点
- ✅ 顶部显示类别统计
- ✅ 可以拖拽节点
- ✅ 可以创建连线
- ✅ 保存后数据不丢失
- ✅ 刷新页面数据保留
- ✅ 设定集修改后同步更新

### 异常情况

- ❌ 没有作品 → 显示错误提示
- ❌ 没有设定项 → 显示空状态提示
- ❌ 加载失败 → 显示错误信息
- ❌ 节点被删除 → 关系自动清除

## 📝 数据格式规范

### 设定集节点格式

```javascript
{
    id: "node-1234567890",           // 唯一 ID
    name: "萧炎",                     // 节点名称
    type: "item",                    // 类型：item 或 folder
    category: "character",           // 类别：6 种支持的类别之一
    parentId: "folder-xxx",          // 父节点 ID (文件夹)
    content: {                       // 内容对象
        gender: "男",
        age: "16 岁",
        // ... 其他字段
    },
    icon: "👤",                      // 图标 (可选)
    createdAt: "2024-01-01T00:00:00.000Z",  // 创建时间
    updatedAt: "2024-01-01T00:00:00.000Z"   // 更新时间
}
```

### ReactFlow 节点格式

```javascript
{
    id: "node-1234567890",
    type: "character",               // character 或 faction
    position: { x: 50, y: 50 },      // 画布位置
    data: {
        name: "萧炎",
        category: "character",
        content: { ... },
        icon: "👤",
        nodeId: "node-1234567890"
    }
}
```

### 关系数据格式

```javascript
{
    version: 2,
    workId: "work-default",
    lastUpdated: "2024-01-01T00:00:00.000Z",
    nodePositions: {
        "node-123": { x: 50, y: 50 },
        // ...
    },
    edges: [
        {
            id: "reactflow__edge-1",
            source: "node-123",
            target: "node-456",
            data: {
                relationType: "teacher",
                label: "师徒",
                description: "药老是萧炎的老师"
            },
            style: {
                strokeWidth: 2,
                stroke: "#f97316",
                strokeDasharray: "5,5"
            },
            markerEnd: {
                type: "arrowclosed",
                color: "#f97316"
            }
        }
    ]
}
```

## 🔧 快速修复命令

### Console 快速诊断

```javascript
// 1. 检查作品
const workId = localStorage.getItem('author-active-work-id') || 'work-default';
console.log('作品 ID:', workId);

// 2. 检查节点
const nodesKey = `author-settings-nodes-${workId}`;
const nodes = JSON.parse(localStorage.getItem(nodesKey) || '[]');
console.log('节点总数:', nodes.length);

// 3. 检查设定项
const items = nodes.filter(n => n.type === 'item');
console.log('设定项:', items.length);

// 4. 显示支持的类别
const SUPPORTED = ['character', 'location', 'world', 'object', 'plot', 'rules'];
const supported = items.filter(n => SUPPORTED.includes(n.category));
console.log('支持的节点:', supported.length);

// 5. 检查关系
const relationsKey = `author-relations-${workId}`;
const relations = JSON.parse(localStorage.getItem(relationsKey) || '{}');
console.log('关系数据:', relations.edges?.length || 0);
```

### 添加测试节点

```javascript
const workId = localStorage.getItem('author-active-work-id') || 'work-default';
const nodesKey = `author-settings-nodes-${workId}`;
let nodes = JSON.parse(localStorage.getItem(nodesKey) || '[]');

// 找到人物文件夹
const charFolder = nodes.find(n => n.category === 'character' && n.type === 'folder');

if (charFolder) {
    nodes.push({
        id: `node-${Date.now()}`,
        name: '测试人物',
        type: 'item',
        category: 'character',
        parentId: charFolder.id,
        content: { description: '测试' },
        icon: '👤',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    });
    
    localStorage.setItem(nodesKey, JSON.stringify(nodes));
    console.log('✅ 已添加测试人物');
}
```

## ✅ 验收标准

关系画布功能完成的标准:

- [x] 1. 支持所有 6 种设定类别
- [x] 2. 实时从设定集读取数据
- [x] 3. 显示所有符合条件的设定项
- [x] 4. 可以拖拽节点
- [x] 5. 可以创建连线
- [x] 6. 可以保存关系数据
- [x] 7. 保存后数据不丢失
- [x] 8. 刷新页面数据保留
- [x] 9. 设定集修改后同步更新
- [x] 10. 完善的错误提示
- [x] 11. 空状态友好提示
- [x] 12. 加载状态显示
- [x] 13. 类别统计显示
- [x] 14. 完善的诊断工具

## 📞 获取帮助

如果遇到问题:

1. **运行诊断工具**: `http://localhost:3000/debug-diagnosis.html`
2. **查看 Console 日志**: F12 → Console 标签
3. **检查数据格式**: 对照本文档的数据格式规范
4. **使用快速修复命令**: 复制粘贴 Console 命令

---

**最后更新**: 2024-01-01
**版本**: v2.0 (完全重构版)
