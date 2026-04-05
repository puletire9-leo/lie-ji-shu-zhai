'use client';

import { useState } from 'react';

export default function ImportTestData() {
    const [status, setStatus] = useState('');

    const importData = () => {
        try {
            const workId = localStorage.getItem('author-active-work-id') || 'work-default';
            const nodesKey = `author-settings-nodes-${workId}`;
            
            // 创建默认文件夹
            const folders = [
                { id: 'folder-character', name: '人物设定', category: 'character', icon: '👤', type: 'folder' },
                { id: 'folder-location', name: '空间/地点', category: 'location', icon: '🗺️', type: 'folder' },
                { id: 'folder-world', name: '世界观/设定', category: 'world', icon: '🌍', type: 'folder' },
                { id: 'folder-object', name: '物品/道具', category: 'object', icon: '🔮', type: 'folder' },
                { id: 'folder-plot', name: '大纲', category: 'plot', icon: '📋', type: 'folder' },
                { id: 'folder-rules', name: '写作规则', category: 'rules', icon: '📐', type: 'folder' }
            ];

            // 创建测试人物
            const characters = [
                { name: '萧炎', category: 'character', content: { gender: '男', level: '斗之气三段' } },
                { name: '药老', category: 'character', content: { gender: '男', level: '斗尊' } },
                { name: '纳兰嫣然', category: 'character', content: { gender: '女', level: '斗师' } },
                { name: '云韵', category: 'character', content: { gender: '女', level: '斗王' } },
                { name: '小医仙', category: 'character', content: { gender: '女', level: '大斗师' } },
                { name: '海波东', category: 'character', content: { gender: '男', level: '斗皇' } },
                { name: '美杜莎女王', category: 'character', content: { gender: '女', level: '斗皇巅峰' } },
                { name: '萧战', category: 'character', content: { gender: '男', level: '大斗师' } },
                { name: '萧薰儿', category: 'character', content: { gender: '女', level: '斗师' } },
                { name: '魂天帝', category: 'character', content: { gender: '男', level: '斗圣巅峰' } }
            ];

            // 创建测试势力
            const factions = [
                { name: '萧家', category: 'world', content: { type: '家族', location: '乌坦城' } },
                { name: '云岚宗', category: 'world', content: { type: '宗门', location: '加玛帝国' } },
                { name: '魂殿', category: 'world', content: { type: '邪恶组织' } },
                { name: '米特尔拍卖行', category: 'world', content: { type: '商业组织' } },
                { name: '蛇人族', category: 'world', content: { type: '种族', location: '塔戈尔大沙漠' } },
                { name: '古族', category: 'world', content: { type: '远古种族' } },
                { name: '炼药师公会', category: 'world', content: { type: '组织' } },
                { name: '丹塔', category: 'world', content: { type: '炼药师组织' } }
            ];

            let nodes = [];
            let idCounter = Date.now();

            // 添加文件夹
            folders.forEach(folder => {
                nodes.push({
                    ...folder,
                    parentId: workId,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                });
            });

            // 添加人物
            characters.forEach(char => {
                nodes.push({
                    id: `node-${idCounter++}`,
                    name: char.name,
                    type: 'item',
                    category: char.category,
                    parentId: 'folder-character',
                    content: char.content,
                    icon: '👤',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                });
            });

            // 添加势力
            factions.forEach(faction => {
                nodes.push({
                    id: `node-${idCounter++}`,
                    name: faction.name,
                    type: 'item',
                    category: faction.category,
                    parentId: 'folder-world',
                    content: faction.content,
                    icon: '🌍',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                });
            });

            // 保存到 localStorage
            localStorage.setItem(nodesKey, JSON.stringify(nodes));

            setStatus(`✅ 成功导入 ${nodes.length} 个节点!\n\n人物：${characters.length} 个\n势力：${factions.length} 个\n文件夹：${folders.length} 个\n\n请刷新关系画布查看!`);

        } catch (error) {
            setStatus(`❌ 导入失败：${error.message}`);
        }
    };

    const clearData = () => {
        if (!confirm('确定要清空所有数据吗？')) return;
        
        const workId = localStorage.getItem('author-active-work-id') || 'work-default';
        const nodesKey = `author-settings-nodes-${workId}`;
        const relationsKey = `author-relations-${workId}`;
        
        localStorage.removeItem(nodesKey);
        localStorage.removeItem(relationsKey);
        
        setStatus('✅ 已清空所有数据，请刷新页面');
    };

    return (
        <div style={{
            padding: 40,
            background: '#1a1a2e',
            color: '#fff',
            minHeight: '100vh',
            fontFamily: 'Arial, sans-serif'
        }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ color: '#3b82f6', marginBottom: 10 }}>📥 导入测试数据</h1>
                <p style={{ color: '#888', marginBottom: 30 }}>
                    一键导入《斗破苍穹》角色和势力数据用于测试关系画布
                </p>

                <div style={{ marginBottom: 20 }}>
                    <button
                        onClick={importData}
                        style={{
                            background: '#22c55e',
                            color: 'white',
                            border: 'none',
                            padding: '15px 30px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            marginRight: '10px',
                            fontWeight: 'bold'
                        }}
                    >
                        🚀 立即导入测试数据
                    </button>
                    <button
                        onClick={clearData}
                        style={{
                            background: '#ef4444',
                            color: 'white',
                            border: 'none',
                            padding: '15px 30px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            fontWeight: 'bold'
                        }}
                    >
                        🗑️ 清空所有数据
                    </button>
                </div>

                {status && (
                    <div style={{
                        padding: 20,
                        background: status.includes('成功') ? '#22c55e20' : '#ef444420',
                        border: `2px solid ${status.includes('成功') ? '#22c55e' : '#ef4444'}`,
                        borderRadius: '8px',
                        whiteSpace: 'pre-line',
                        lineHeight: '1.8'
                    }}>
                        {status}
                    </div>
                )}

                <div style={{
                    marginTop: 30,
                    padding: 20,
                    background: '#16213e',
                    borderRadius: '8px'
                }}>
                    <h3 style={{ marginTop: 0, color: '#8b5cf6' }}>📦 导入内容:</h3>
                    <ul style={{ lineHeight: '2', color: '#ccc' }}>
                        <li>👤 <strong>10 个人物</strong>: 萧炎、药老、纳兰嫣然、云韵、小医仙、海波东、美杜莎女王、萧战、萧薰儿、魂天帝</li>
                        <li>🌍 <strong>8 个势力</strong>: 萧家、云岚宗、魂殿、米特尔拍卖行、蛇人族、古族、炼药师公会、丹塔</li>
                        <li>📁 <strong>6 个文件夹</strong>: 人物设定、空间/地点、世界观/设定、物品/道具、大纲、写作规则</li>
                    </ul>
                </div>

                <div style={{
                    marginTop: 20,
                    padding: 15,
                    background: '#3b82f620',
                    border: '1px solid #3b82f6',
                    borderRadius: '8px'
                }}>
                    <h3 style={{ marginTop: 0, color: '#3b82f6' }}>💡 下一步:</h3>
                    <ol style={{ lineHeight: '2', color: '#ccc' }}>
                        <li>点击"立即导入测试数据"按钮</li>
                        <li>看到成功提示后，<a href="/?tab=settings" style={{ color: '#3b82f6' }}>打开设定集管理</a></li>
                        <li>切换到<strong>关系画布</strong>标签</li>
                        <li>点击<strong>"从设定集刷新"</strong>按钮</li>
                        <li>查看所有节点并创建关系!</li>
                    </ol>
                </div>
            </div>
        </div>
    );
}
