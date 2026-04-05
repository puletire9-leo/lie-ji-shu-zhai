'use client';

import { useEffect, useState } from 'react';

export default function DebugPage() {
    const [data, setData] = useState({
        workId: '',
        nodeCount: 0,
        itemCount: 0,
        supportedCount: 0,
        nodes: []
    });

    useEffect(() => {
        const workId = localStorage.getItem('author-active-work-id') || 'work-default';
        const nodesKey = `author-settings-nodes-${workId}`;
        const nodes = JSON.parse(localStorage.getItem(nodesKey) || '[]');
        const items = nodes.filter(n => n.type === 'item');
        const SUPPORTED = ['character', 'location', 'world', 'object', 'plot', 'rules'];
        const supported = items.filter(n => SUPPORTED.includes(n.category));

        setData({
            workId,
            nodeCount: nodes.length,
            itemCount: items.length,
            supportedCount: supported.length,
            nodes: supported.slice(0, 10).map(n => ({ name: n.name, category: n.category }))
        });
    }, []);

    return (
        <div style={{ padding: 40, background: '#1a1a2e', color: '#fff', minHeight: '100vh' }}>
            <h1 style={{ color: '#3b82f6' }}>🔍 数据检查</h1>
            
            <div style={{ marginBottom: 20 }}>
                <h3>检查结果:</h3>
                <p>✅ 作品 ID: <strong>{data.workId}</strong></p>
                <p>✅ 节点总数：<strong>{data.nodeCount}</strong></p>
                <p>✅ 设定项：<strong>{data.itemCount}</strong></p>
                <p>✅ 支持的节点：<strong>{data.supportedCount}</strong></p>
            </div>

            {data.nodes.length > 0 && (
                <div style={{ marginBottom: 20 }}>
                    <h3>前 10 个节点:</h3>
                    <ul>
                        {data.nodes.map((n, i) => (
                            <li key={i}>{n.name} ({n.category})</li>
                        ))}
                    </ul>
                </div>
            )}

            {data.supportedCount === 0 && (
                <div style={{ padding: 20, background: '#ef444420', border: '1px solid #ef4444', borderRadius: 8 }}>
                    <h3 style={{ color: '#ef4444' }}>⚠️ 没有找到任何设定项!</h3>
                    <p>请先在设定集管理中创建作品和设定项</p>
                </div>
            )}

            {data.supportedCount > 0 && (
                <div style={{ padding: 20, background: '#22c55e20', border: '1px solid #22c55e', borderRadius: 8, marginTop: 20 }}>
                    <h3 style={{ color: '#22c55e' }}>✅ 数据正常!</h3>
                    <p>关系画布应该可以正常显示这些节点</p>
                    <p style={{ marginTop: 10 }}>
                        <a href="/?tab=settings" style={{ color: '#3b82f6' }}>打开设定集管理</a> | 
                        <a href="/?tab=relation" style={{ color: '#3b82f6', marginLeft: 10 }}>打开关系画布</a>
                    </p>
                </div>
            )}
        </div>
    );
}
