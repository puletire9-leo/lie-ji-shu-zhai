// 在浏览器 Console 中直接运行此代码检查关系画布数据

(function() {
    console.log('\n=== 🔍 关系画布数据检查 ===\n');
    
    // 1. 检查作品 ID
    const workId = localStorage.getItem('author-active-work-id') || 'work-default';
    console.log('📁 作品 ID:', workId);
    
    // 2. 检查设定集节点
    const nodesKey = `author-settings-nodes-${workId}`;
    const nodesData = localStorage.getItem(nodesKey);
    
    if (!nodesData) {
        console.error('❌ 设定集数据为空!');
        console.warn('请先在设定集管理中创建作品和设定项');
        return;
    }
    
    const nodes = JSON.parse(nodesData);
    console.log('📊 节点总数:', nodes.length);
    
    // 3. 统计类型
    const typeStats = {};
    nodes.forEach(n => {
        typeStats[n.type] = (typeStats[n.type] || 0) + 1;
    });
    console.log('📈 类型统计:', typeStats);
    
    // 4. 检查设定项
    const itemNodes = nodes.filter(n => n.type === 'item');
    console.log('\n📝 设定项数量:', itemNodes.length);
    
    if (itemNodes.length === 0) {
        console.warn('⚠️ 没有找到任何设定项 (type=item)');
        console.warn('请在文件夹下创建具体的设定项');
        return;
    }
    
    // 5. 检查支持的类别
    const SUPPORTED_CATEGORIES = ['character', 'location', 'world', 'object', 'plot', 'rules'];
    const supportedNodes = itemNodes.filter(n => SUPPORTED_CATEGORIES.includes(n.category));
    
    console.log('✅ 支持的类别节点数:', supportedNodes.length);
    
    if (supportedNodes.length === 0) {
        console.warn('⚠️ 没有在支持类别中的节点!');
        console.warn('支持的类别:', SUPPORTED_CATEGORIES);
        return;
    }
    
    // 6. 按类别统计
    const categoryStats = {};
    SUPPORTED_CATEGORIES.forEach(cat => {
        categoryStats[cat] = supportedNodes.filter(n => n.category === cat).length;
    });
    console.log('\n📊 类别统计:');
    Object.entries(categoryStats).forEach(([cat, count]) => {
        if (count > 0) {
            console.log(`   ${cat}: ${count}`);
        }
    });
    
    // 7. 显示前 10 个节点
    console.log('\n📋 前 10 个节点:');
    supportedNodes.slice(0, 10).forEach(n => {
        console.log(`   - ${n.name} (${n.category})`);
        console.log(`     ID: ${n.id}`);
        console.log(`     父节点：${n.parentId || '无'}`);
    });
    
    // 8. 检查关系数据
    const relationsKey = `author-relations-${workId}`;
    const relationsData = localStorage.getItem(relationsKey);
    
    if (relationsData) {
        const relations = JSON.parse(relationsData);
        const positionCount = Object.keys(relations.nodePositions || {}).length;
        const edgeCount = (relations.edges || []).length;
        console.log('\n💾 关系数据:');
        console.log(`   节点位置：${positionCount} 个`);
        console.log(`   关系连线：${edgeCount} 条`);
    } else {
        console.log('\nℹ️  暂无关系数据 (正常，首次使用)');
    }
    
    // 9. 总结
    console.log('\n=== ✅ 检查完成 ===\n');
    console.log('如果关系画布仍然空白，请检查:');
    console.log('1. RelationCanvas 组件是否正确接收 workId');
    console.log('2. getSettingsNodes 函数是否正确返回数据');
    console.log('3. 浏览器 Console 是否有错误信息');
    console.log('\n可以在关系画布页面点击"从设定集刷新"按钮查看日志');
})();
