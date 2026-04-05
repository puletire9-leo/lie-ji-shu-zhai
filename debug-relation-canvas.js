// 在浏览器控制台中运行此脚本来检查关系画布的数据链路

console.log('=== 关系画布数据链路检查 ===\n');

// 1. 检查当前作品 ID
const activeWorkId = localStorage.getItem('author-active-work-id') || 'work-default';
console.log('1️⃣ 当前作品 ID:', activeWorkId);

// 2. 检查设定集节点
const nodesKey = `author-settings-nodes-${activeWorkId}`;
const nodesData = localStorage.getItem(nodesKey);
console.log('\n2️⃣ 设定集节点数据:');
if (nodesData) {
    const nodes = JSON.parse(nodesData);
    console.log('   - 节点总数:', nodes.length);
    
    // 统计各类别
    const stats = {};
    nodes.forEach(n => {
        stats[n.category] = (stats[n.category] || 0) + 1;
    });
    console.log('   - 类别统计:', stats);
    
    // 显示所有 item 类型的节点
    const itemNodes = nodes.filter(n => n.type === 'item');
    console.log('\n3️⃣ 设定项节点 (type=item):');
    console.log('   - 数量:', itemNodes.length);
    
    if (itemNodes.length > 0) {
        console.log('\n4️⃣ 前 5 个设定项详情:');
        itemNodes.slice(0, 5).forEach(n => {
            console.log(`   - ID: ${n.id}`);
            console.log(`     名称：${n.name}`);
            console.log(`     类别：${n.category}`);
            console.log(`     类型：${n.type}`);
            console.log(`     父节点：${n.parentId}`);
            console.log('');
        });
    } else {
        console.log('   ⚠️ 没有找到任何设定项节点!');
    }
    
    // 检查支持的类别
    const SUPPORTED_CATEGORIES = ['character', 'location', 'world', 'object', 'plot', 'rules'];
    const supportedNodes = itemNodes.filter(n => SUPPORTED_CATEGORIES.includes(n.category));
    console.log('\n5️⃣ 支持的类别节点:');
    console.log('   - 数量:', supportedNodes.length);
    
    if (supportedNodes.length === 0) {
        console.log('   ⚠️ 没有在支持类别中的节点!');
        console.log('   支持的类别:', SUPPORTED_CATEGORIES);
    }
} else {
    console.log('   ❌ 没有找到设定集数据!');
}

// 3. 检查关系数据
const relationsKey = `author-relations-${activeWorkId}`;
const relationsData = localStorage.getItem(relationsKey);
console.log('\n6️⃣ 关系画布数据:');
if (relationsData) {
    const relations = JSON.parse(relationsData);
    console.log('   - 节点位置数:', Object.keys(relations.nodePositions || {}).length);
    console.log('   - 关系边数:', (relations.edges || []).length);
} else {
    console.log('   - 暂无关系数据 (正常，首次使用)');
}

console.log('\n=== 检查完成 ===\n');
console.log('如果看到 ⚠️ 警告，请检查:');
console.log('1. 是否在设定集中创建了内容');
console.log('2. 节点的 type 字段是否为 "item"');
console.log('3. 节点的 category 是否在支持列表中');
