# 关系画布调试指南

## 🔍 详细检查步骤

### 步骤 1: 检查存储数据

1. **打开浏览器开发者工具** (F12)
2. **切换到 Console 标签**
3. **复制粘贴并运行** `debug-relation-canvas.js` 文件内容

或者手动运行以下代码:

```javascript
// 检查当前作品
const activeWorkId = localStorage.getItem('author-active-work-id') || 'work-default';
console.log('当前作品 ID:', activeWorkId);

// 检查设定集节点
const nodesKey = `author-settings-nodes-${activeWorkId}`;
const nodes = JSON.parse(localStorage.getItem(nodesKey) || '[]');
console.log('节点总数:', nodes.length);

// 显示所有 item 类型节点
const itemNodes = nodes.filter(n => n.type === 'item');
console.log('设定项数量:', itemNodes.length);
console.log('前 10 个设定项:', itemNodes.slice(0, 10).map(n => ({
    id: n.id,
    name: n.name,
    category: n.category,
    type: n.type
})));
```

### 步骤 2: 检查数据格式

设定集节点应该具有以下格式:

```javascript
{
    id: "node-1234567890",           // 唯一 ID
    name: "萧炎",                     // 节点名称
    type: "item",                    // 类型：item (设定项) 或 folder (文件夹)
    category: "character",           // 类别：character/location/world/object/plot/rules
    parentId: "folder-xxx",          // 父节点 ID
    content: {                       // 内容对象
        gender: "男",
        age: "16 岁",
        // ... 其他字段
    },
    icon: "👤",                      // 图标 (可选)
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2024-01-01T00:00:00.000Z"
}
```

### 步骤 3: 检查常见问题

#### ❌ 问题 1: 节点总数为 0
**原因**: 设定集中没有数据
**解决**: 
1. 在设定集管理中创建作品
2. 导入或手动创建设定项

#### ❌ 问题 2: 节点数量很多，但设定项为 0
**原因**: 只有 folder 节点，没有 item 节点
**解决**: 在文件夹下创建具体的设定项

#### ❌ 问题 3: 设定项有数据，但关系画布还是空的
**原因**: category 不在支持的列表中
**解决**: 检查节点的 category 字段是否是以下之一:
- `character` (人物)
- `location` (地点)
- `world` (世界观/势力)
- `object` (物品)
- `plot` (大纲)
- `rules` (规则)

### 步骤 4: 查看关系画布日志

1. **打开关系画布页面**
2. **打开开发者工具 Console**
3. **点击"从设定集刷新"按钮**
4. **查看输出日志**

应该看到类似:

```
[RelationCanvas] workId 变化：work-default
[RelationCanvas] 开始从设定集加载数据...
[RelationCanvas] 设定集节点总数：36
[RelationCanvas] 设定项数量：26
[RelationCanvas] 各类别数量：{ character: 10, location: 0, world: 10, object: 6, plot: 0, rules: 0 }
[RelationCanvas] 转换后的节点数：26
[RelationCanvas] 有效的关系数：0
```

### 步骤 5: 验证数据转换

关系画布会将设定集节点转换为 ReactFlow 节点:

**输入 (设定集)**:
```javascript
{
    id: "node-123",
    name: "萧炎",
    type: "item",
    category: "character",
    content: { gender: "男", age: "16 岁" },
    parentId: "folder-xxx"
}
```

**输出 (ReactFlow)**:
```javascript
{
    id: "node-123",
    type: "character",  // 根据 category 映射
    position: { x: 50, y: 50 },
    data: {
        name: "萧炎",
        category: "character",
        content: { gender: "男", age: "16 岁" },
        icon: "👤",
        nodeId: "node-123"
    }
}
```

##  常见错误排查

### 错误 1: workId 为 null
**症状**: 显示 "Error: workId 为空"
**原因**: 没有激活的作品
**解决**: 
```javascript
// 在 Console 中运行
localStorage.setItem('author-active-work-id', 'work-default');
location.reload();
```

### 错误 2: 节点数据格式错误
**症状**: 控制台报错 "Cannot read property 'category' of undefined"
**原因**: 节点数据格式不正确
**解决**: 检查并修复数据格式

### 错误 3: 类别映射失败
**症状**: 节点显示但图标错误
**原因**: category 不在 CATEGORY_CONFIG 中
**解决**: 添加对应的类别配置

## 📊 数据流检查清单

- [ ] 1. localStorage 中有 `author-active-work-id`
- [ ] 2. localStorage 中有 `author-settings-nodes-{workId}`
- [ ] 3. 节点数组中有 type='item' 的节点
- [ ] 4. 节点的 category 在支持列表中
- [ ] 5. RelationCanvas 接收到正确的 workId
- [ ] 6. getSettingsNodes 返回了节点数组
- [ ] 7. 过滤后得到正确的节点列表
- [ ] 8. 转换为 ReactFlow 节点格式正确
- [ ] 9. setNodes 更新了节点状态
- [ ] 10. ReactFlow 渲染出节点

## 🔧 手动修复数据

如果数据有问题，可以在 Console 中手动修复:

```javascript
// 示例：添加测试节点
const workId = localStorage.getItem('author-active-work-id') || 'work-default';
const nodesKey = `author-settings-nodes-${workId}`;
let nodes = JSON.parse(localStorage.getItem(nodesKey) || '[]');

// 找到人物文件夹
const charFolder = nodes.find(n => n.category === 'character' && n.type === 'folder');

if (charFolder) {
    // 添加测试人物
    nodes.push({
        id: `node-${Date.now()}`,
        name: '测试人物',
        type: 'item',
        category: 'character',
        parentId: charFolder.id,
        content: { description: '测试用的人物' },
        icon: '👤',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    });
    
    localStorage.setItem(nodesKey, JSON.stringify(nodes));
    console.log('✅ 已添加测试人物');
    console.log('请刷新关系画布查看');
}
```

## 📝 完整测试流程

1. **清空测试数据** (可选)
```javascript
const workId = localStorage.getItem('author-active-work-id') || 'work-default';
const nodesKey = `author-settings-nodes-${workId}`;
localStorage.removeItem(nodesKey);
console.log('✅ 已清空数据');
```

2. **导入测试数据**
- 使用 `import-test-data.html` 工具
- 或在 Console 中运行导入脚本

3. **验证数据导入**
- 运行 debug 脚本检查数据

4. **打开关系画布**
- 设定集管理 → 关系画布标签
- 点击"从设定集刷新"

5. **创建关系**
- 拖拽节点
- 创建连线
- 选择关系类型
- 保存

6. **验证保存**
- 刷新页面
- 节点位置应该保留
- 关系连线应该保留

## 🎯 预期结果

完成所有步骤后，应该看到:

- ✅ 关系画布显示所有设定项
- ✅ 顶部显示类别统计
- ✅ 可以拖拽节点
- ✅ 可以创建连线
- ✅ 保存后数据不丢失
- ✅ 刷新页面后数据保留

如果任何一步失败，请查看 Console 日志并对照本指南排查。
