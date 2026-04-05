# 关系画布测试数据导入指南

## 🎯 快速导入测试数据

### 方法一：使用 HTML 工具 (推荐)

1. **打开导入工具**
   - 在浏览器中打开：`http://localhost:3000/import-test-data.html`
   - 或者双击 `import-test-data.html` 文件

2. **点击导入按钮**
   - 点击 "🚀 开始导入测试数据"
   - 等待导入完成

3. **刷新应用**
   - 回到 http://localhost:3000
   - 打开设定集管理
   - 切换到关系画布
   - 点击"从设定集刷新"

### 方法二：浏览器控制台导入

1. **打开浏览器开发者工具**
   - 按 F12 或 Ctrl+Shift+I
   - 切换到 Console 标签

2. **复制粘贴以下代码并回车**

```javascript
(async function() {
    const testData = [
        { name: '萧炎', category: 'character', content: { gender: '男', level: '斗之气三段' } },
        { name: '药老', category: 'character', content: { gender: '男', level: '斗尊' } },
        { name: '纳兰嫣然', category: 'character', content: { gender: '女', level: '斗师' } },
        { name: '云韵', category: 'character', content: { gender: '女', level: '斗王' } },
        { name: '小医仙', category: 'character', content: { gender: '女', level: '大斗师' } },
        { name: '海波东', category: 'character', content: { gender: '男', level: '斗皇' } },
        { name: '美杜莎女王', category: 'character', content: { gender: '女', level: '斗皇巅峰' } },
        { name: '萧战', category: 'character', content: { gender: '男', level: '大斗师' } },
        { name: '萧薰儿', category: 'character', content: { gender: '女', level: '斗师' } },
        { name: '魂天帝', category: 'character', content: { gender: '男', level: '斗圣巅峰' } },
        { name: '萧家', category: 'world', content: { type: '家族' } },
        { name: '云岚宗', category: 'world', content: { type: '宗门' } },
        { name: '魂殿', category: 'world', content: { type: '邪恶组织' } },
        { name: '米特尔拍卖行', category: 'world', content: { type: '商业组织' } },
        { name: '蛇人族', category: 'world', content: { type: '种族' } },
        { name: '古族', category: 'world', content: { type: '远古种族' } },
        { name: '炼药师公会', category: 'world', content: { type: '组织' } },
        { name: '丹塔', category: 'world', content: { type: '炼药师组织' } }
    ];

    const workId = localStorage.getItem('author-active-work-id') || 'work-default';
    console.log('当前作品 ID:', workId);

    const nodesKey = `author-settings-nodes-${workId}`;
    let existingNodes = JSON.parse(localStorage.getItem(nodesKey) || '[]');
    console.log('现有节点数:', existingNodes.length);

    const characterParent = existingNodes.find(n => n.category === 'character' && n.type === 'folder');
    const worldParent = existingNodes.find(n => n.category === 'world' && n.type === 'folder');

    if (!characterParent || !worldParent) {
        console.error('❌ 找不到父节点！请先在设定集管理中创建作品');
        return;
    }

    const newNodes = [];
    let idCounter = Date.now();

    testData.forEach(item => {
        const parentId = item.category === 'character' ? characterParent.id : worldParent.id;
        newNodes.push({
            id: `node-${idCounter++}`,
            name: item.name,
            type: 'item',
            category: item.category,
            parentId: parentId,
            content: item.content,
            icon: item.category === 'character' ? '👤' : '🌍',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
    });

    const allNodes = [...existingNodes, ...newNodes];
    localStorage.setItem(nodesKey, JSON.stringify(allNodes));

    console.log('✅ 导入成功！共导入', newNodes.length, '个节点');
    console.log('总节点数:', allNodes.length);
    console.log('请刷新设定集管理或关系画布查看新数据');
})();
```

3. **刷新页面**
   - 刷新浏览器
   - 打开设定集管理
   - 切换到关系画布标签
   - 点击"从设定集刷新"

## 📊 导入的数据

### 人物 (10 个)
- 萧炎、药老、纳兰嫣然、云韵、小医仙
- 海波东、美杜莎女王、萧战、萧薰儿、魂天帝

### 势力/组织 (8 个)
- 萧家、云岚宗、魂殿、米特尔拍卖行
- 蛇人族、古族、炼药师公会、丹塔

## 🔍 验证导入

1. **检查设定集**
   - 打开设定集管理
   - 左侧树形导航应该显示:
     - 👤 人物设定 (10)
     - 🌍 世界观/设定 (8)

2. **检查关系画布**
   - 切换到关系画布标签
   - 点击"从设定集刷新"
   - 应该显示所有人物和势力节点

3. **创建关系**
   - 拖拽节点调整位置
   - 从节点连接点拖拽到另一个节点创建关系
   - 点击连线选择关系类型 (师徒、敌对、隶属等)
   - 点击"保存"按钮保存关系数据

## ⚠️ 常见问题

### Q: 导入后画布还是空的？
A: 
1. 检查控制台是否有错误
2. 确认作品已正确创建
3. 点击"从设定集刷新"按钮
4. 查看控制台的调试日志

### Q: 找不到父节点？
A: 
1. 确保已经创建了作品
2. 在设定集管理中查看是否有"人物设定"和"世界观/设定"分类
3. 如果没有，先刷新一下设定集管理

### Q: 如何清空测试数据？
A: 
1. 打开浏览器开发者工具 (F12)
2. 在 Console 中运行:
```javascript
const workId = localStorage.getItem('author-active-work-id') || 'work-default';
const nodesKey = `author-settings-nodes-${workId}`;
localStorage.removeItem(nodesKey);
console.log('✅ 已清空测试数据，请刷新页面');
```

## 🎨 建议的关系

导入后可以创建以下关系进行测试:

- 萧炎 → 药老 (师徒)
- 萧炎 → 纳兰嫣然 (敌对)
- 萧炎 → 云韵 (朋友)
- 萧炎 → 小医仙 (朋友)
- 萧炎 → 美杜莎 (盟友)
- 萧炎 → 萧战 (血缘 - 父子)
- 萧炎 → 萧薰儿 (朋友)
- 萧炎 → 魂天帝 (敌对)
- 纳兰嫣然 → 云岚宗 (隶属)
- 云韵 → 云岚宗 (隶属)
- 魂天帝 → 魂殿 (隶属)
- 萧薰儿 → 古族 (隶属)
