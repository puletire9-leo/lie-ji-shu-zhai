'use client';

import { useEffect, useState } from 'react';

export default function DebugDiagnosis() {
    const [results, setResults] = useState([]);

    useEffect(() => {
        runDiagnosis();
    }, []);

    const addResult = (message, type = 'info') => {
        setResults(prev => [...prev, { message, type, time: new Date().toLocaleTimeString() }]);
    };

    const runDiagnosis = () => {
        setResults([]);
        addResult('开始诊断...', 'info');

        try {
            // 1. 检查作品 ID
            const workId = localStorage.getItem('author-active-work-id') || 'work-default';
            addResult(`✅ 作品 ID: ${workId}`, workId ? 'success' : 'error');

            // 2. 检查设定集数据
            const nodesKey = `author-settings-nodes-${workId}`;
            const nodesData = localStorage.getItem(nodesKey);

            if (!nodesData) {
                addResult('❌ 设定集数据为空', 'error');
                addResult('请先在设定集管理中创建作品和设定项', 'warning');
                return;
            }

            const nodes = JSON.parse(nodesData);
            addResult(`✅ 设定集节点总数：${nodes.length}`, 'success');

            // 3. 统计类型
            const typeStats = {};
            nodes.forEach(n => {
                typeStats[n.type] = (typeStats[n.type] || 0) + 1;
            });
            addResult(`📊 类型统计：${JSON.stringify(typeStats)}`, 'info');

            // 4. 检查设定项
            const itemNodes = nodes.filter(n => n.type === 'item');
            addResult(`📝 设定项数量：${itemNodes.length}`, itemNodes.length > 0 ? 'success' : 'error');

            if (itemNodes.length === 0) {
                addResult('⚠️ 没有找到任何设定项 (type=item)', 'warning');
                addResult('请在文件夹下创建具体的设定项', 'warning');
                return;
            }

            // 5. 检查支持的类别
            const SUPPORTED_CATEGORIES = ['character', 'location', 'world', 'object', 'plot', 'rules'];
            const supportedNodes = itemNodes.filter(n => SUPPORTED_CATEGORIES.includes(n.category));

            addResult(`✅ 支持的类别节点数：${supportedNodes.length}`, supportedNodes.length > 0 ? 'success' : 'error');

            if (supportedNodes.length === 0) {
                addResult('⚠️ 没有在支持类别中的节点!', 'error');
                addResult(`支持的类别：${SUPPORTED_CATEGORIES.join(', ')}`, 'warning');
                return;
            }

            // 6. 按类别统计
            const categoryStats = {};
            SUPPORTED_CATEGORIES.forEach(cat => {
                categoryStats[cat] = supportedNodes.filter(n => n.category === cat).length;
            });

            const catText = Object.entries(categoryStats)
                .filter(([_, count]) => count > 0)
                .map(([cat, count]) => `${cat}: ${count}`)
                .join(', ');
            addResult(`📊 类别统计：${catText}`, 'info');

            // 7. 显示前 5 个节点
            addResult(`📋 前 5 个节点:`, 'info');
            supportedNodes.slice(0, 5).forEach(n => {
                addResult(`   - ${n.name} (${n.category})`, 'info');
            });

            // 8. 检查关系数据
            const relationsKey = `author-relations-${workId}`;
            const relationsData = localStorage.getItem(relationsKey);

            if (relationsData) {
                const relations = JSON.parse(relationsData);
                const positionCount = Object.keys(relations.nodePositions || {}).length;
                const edgeCount = (relations.edges || []).length;
                addResult(`💾 关系数据：${positionCount} 个位置，${edgeCount} 条关系`, 'success');
            } else {
                addResult('ℹ️ 暂无关系数据 (正常，首次使用)', 'info');
            }

            // 9. 总结
            addResult('\n=== ✅ 诊断完成 ===', 'success');
            addResult('所有检查通过！关系画布应该可以正常显示', 'success');
            addResult('请刷新关系画布页面查看效果', 'info');

        } catch (error) {
            addResult(`❌ 诊断出错：${error.message}`, 'error');
            addResult(`错误详情：${error.stack}`, 'error');
        }
    };

    const fixCommonIssues = () => {
        try {
            const workId = localStorage.getItem('author-active-work-id') || 'work-default';
            const nodesKey = `author-settings-nodes-${workId}`;
            let nodes = JSON.parse(localStorage.getItem(nodesKey) || '[]');

            // 如果没有文件夹，创建默认文件夹
            if (!nodes.some(n => n.type === 'folder')) {
                const defaultFolders = [
                    { category: 'character', name: '人物设定', icon: '👤' },
                    { category: 'location', name: '空间/地点', icon: '🗺️' },
                    { category: 'world', name: '世界观/设定', icon: '🌍' },
                    { category: 'object', name: '物品/道具', icon: '🔮' },
                    { category: 'plot', name: '大纲', icon: '📋' },
                    { category: 'rules', name: '写作规则', icon: '📐' }
                ];

                defaultFolders.forEach((folder, index) => {
                    nodes.push({
                        id: `folder-${Date.now()}-${index}`,
                        name: folder.name,
                        type: 'folder',
                        category: folder.category,
                        icon: folder.icon,
                        parentId: workId,
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    });
                });

                localStorage.setItem(nodesKey, JSON.stringify(nodes));
                addResult('✅ 已创建默认文件夹', 'success');
            }

            // 导入测试数据
            const charFolder = nodes.find(n => n.category === 'character' && n.type === 'folder');
            const worldFolder = nodes.find(n => n.category === 'world' && n.type === 'folder');

            if (charFolder && worldFolder) {
                const testData = [
                    { name: '萧炎', category: 'character', parentId: charFolder.id },
                    { name: '药老', category: 'character', parentId: charFolder.id },
                    { name: '纳兰嫣然', category: 'character', parentId: charFolder.id },
                    { name: '萧家', category: 'world', parentId: worldFolder.id },
                    { name: '云岚宗', category: 'world', parentId: worldFolder.id },
                    { name: '魂殿', category: 'world', parentId: worldFolder.id },
                ];

                let idCounter = Date.now();
                testData.forEach(item => {
                    nodes.push({
                        id: `node-${idCounter++}`,
                        name: item.name,
                        type: 'item',
                        category: item.category,
                        parentId: item.parentId,
                        content: { description: `测试用的${item.name}` },
                        icon: item.category === 'character' ? '👤' : '🌍',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    });
                });

                localStorage.setItem(nodesKey, JSON.stringify(nodes));
                addResult(`✅ 已导入 ${testData.length} 个测试数据`, 'success');
                addResult('请刷新关系画布查看', 'info');
            }

        } catch (error) {
            addResult(`❌ 修复失败：${error.message}`, 'error');
        }
    };

    const clearAllData = () => {
        if (!confirm('⚠️ 确定要清空所有数据吗？此操作不可恢复！')) return;

        const workId = localStorage.getItem('author-active-work-id') || 'work-default';
        const nodesKey = `author-settings-nodes-${workId}`;
        const relationsKey = `author-relations-${workId}`;

        localStorage.removeItem(nodesKey);
        localStorage.removeItem(relationsKey);

        addResult('✅ 已清空所有数据', 'success');
        addResult('请刷新页面重新开始', 'info');
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: '#1a1a2e',
            color: '#eee',
            padding: '20px',
            fontFamily: 'Arial, sans-serif'
        }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <h1 style={{ color: '#3b82f6', marginBottom: '10px' }}>🔍 关系画布诊断工具</h1>
                <p style={{ color: '#888', marginBottom: '20px' }}>
                    自动检测关系画布的数据链路问题
                </p>

                <div style={{ marginBottom: '20px' }}>
                    <button
                        onClick={runDiagnosis}
                        style={{
                            background: '#3b82f6',
                            color: 'white',
                            border: 'none',
                            padding: '12px 24px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            marginRight: '10px'
                        }}
                    >
                        🚀 重新诊断
                    </button>
                    <button
                        onClick={fixCommonIssues}
                        style={{
                            background: '#22c55e',
                            color: 'white',
                            border: 'none',
                            padding: '12px 24px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            marginRight: '10px'
                        }}
                    >
                        🔧 修复常见问题
                    </button>
                    <button
                        onClick={clearAllData}
                        style={{
                            background: '#ef4444',
                            color: 'white',
                            border: 'none',
                            padding: '12px 24px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px'
                        }}
                    >
                        ⚠️ 清空所有数据
                    </button>
                </div>

                <div style={{
                    background: '#16213e',
                    borderRadius: '8px',
                    padding: '20px',
                    borderLeft: '4px solid #3b82f6'
                }}>
                    <h2 style={{ marginTop: 0, color: '#8b5cf6' }}>诊断结果:</h2>
                    <div style={{
                        maxHeight: '600px',
                        overflowY: 'auto',
                        fontFamily: 'monospace',
                        fontSize: '12px'
                    }}>
                        {results.map((result, index) => (
                            <div
                                key={index}
                                style={{
                                    padding: '8px',
                                    margin: '4px 0',
                                    borderRadius: '4px',
                                    background: result.type === 'error' ? '#ef444420' :
                                        result.type === 'success' ? '#22c55e20' :
                                            result.type === 'warning' ? '#eab30820' : '#3b82f620',
                                    borderLeft: `3px solid ${result.type === 'error' ? '#ef4444' :
                                        result.type === 'success' ? '#22c55e' :
                                            result.type === 'warning' ? '#eab308' : '#3b82f6'
                                        }`
                                }}
                            >
                                <span style={{ color: '#888', marginRight: '10px' }}>[{result.time}]</span>
                                {result.message}
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{
                    marginTop: '20px',
                    padding: '15px',
                    background: '#16213e',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#888'
                }}>
                    <h3 style={{ marginTop: 0, color: '#8b5cf6' }}>💡 使用说明:</h3>
                    <ol style={{ lineHeight: '1.8' }}>
                        <li>点击"重新诊断"检查数据链路</li>
                        <li>如果有问题，点击"修复常见问题"</li>
                        <li>需要测试数据可以点击"修复常见问题"自动导入</li>
                        <li>完成后刷新关系画布页面查看效果</li>
                    </ol>
                </div>
            </div>
        </div>
    );
}
