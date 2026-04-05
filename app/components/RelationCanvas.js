'use client';

import { useCallback, useState, useEffect } from 'react';
import ReactFlow, {
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    addEdge,
    ConnectionMode,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { getSettingsNodes } from '../lib/settings';
import CharacterNode from './nodes/CharacterNode';
import FactionNode from './nodes/FactionNode';
import RelationPanel from './RelationPanel';
import {
    Download,
    Upload,
    Trash2,
    LayoutGrid,
    Save,
    X,
    RefreshCw,
} from 'lucide-react';

const nodeTypes = {
    character: CharacterNode,
    faction: FactionNode,
    location: FactionNode,
    world: FactionNode,
    object: FactionNode,
    plot: FactionNode,
    rules: FactionNode,
};

const RELATION_TYPES = {
    enemy: { label: '敌对', color: '#ef4444', style: 'solid', arrow: true },
    ally: { label: '盟友', color: '#22c55e', style: 'solid', arrow: false },
    love: { label: '暗恋', color: '#ec4899', style: 'dashed', arrow: true },
    blood: { label: '血缘', color: '#3b82f6', style: 'dotted', arrow: false },
    teacher: { label: '师徒', color: '#f97316', style: 'solid', arrow: true },
    belong: { label: '隶属', color: '#6b7280', style: 'solid', arrow: true },
    friend: { label: '朋友', color: '#8b5cf6', style: 'solid', arrow: false },
    compete: { label: '竞争', color: '#eab308', style: 'dashed', arrow: false },
};

const CATEGORY_CONFIG = {
    character: { label: '人物', icon: '👤', nodeType: 'character' },
    location: { label: '地点', icon: '🗺️', nodeType: 'faction' },
    world: { label: '世界观', icon: '🌍', nodeType: 'faction' },
    object: { label: '物品', icon: '🔮', nodeType: 'faction' },
    plot: { label: '大纲', icon: '📋', nodeType: 'faction' },
    rules: { label: '规则', icon: '📐', nodeType: 'faction' },
};

const SUPPORTED_CATEGORIES = ['character', 'location', 'world', 'object', 'plot', 'rules'];

export default function RelationCanvas({ workId }) {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [selectedElement, setSelectedElement] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (workId) {
            loadFromSettings();
        }
    }, [workId]);

    const loadFromSettings = async () => {
        try {
            console.log('[RelationCanvas] 开始加载，workId:', workId);
            setIsLoading(true);
            
            const workNodes = await getSettingsNodes(workId);
            console.log('[RelationCanvas] 加载到节点:', workNodes.length);
            
            const savedRelations = localStorage.getItem(`author-relations-${workId}`);
            let savedEdges = [];
            let nodePositions = {};

            if (savedRelations) {
                const parsed = JSON.parse(savedRelations);
                savedEdges = parsed.edges || [];
                nodePositions = parsed.nodePositions || {};
            }

            const itemNodes = workNodes.filter(n => n.type === 'item');
            console.log('[RelationCanvas] 设定项:', itemNodes.length);

            const supportedNodes = itemNodes.filter(n => SUPPORTED_CATEGORIES.includes(n.category));
            console.log('[RelationCanvas] 支持的节点:', supportedNodes.length);

            const flowNodes = supportedNodes.map((node, index) => {
                const savedPosition = nodePositions[node.id];
                const config = CATEGORY_CONFIG[node.category] || CATEGORY_CONFIG.world;
                
                return {
                    id: node.id,
                    type: config.nodeType,
                    position: savedPosition || {
                        x: (index % 6) * 220 + 50,
                        y: Math.floor(index / 6) * 180 + 50,
                    },
                    data: {
                        name: node.name || '未命名',
                        category: node.category,
                        content: node.content || {},
                        icon: node.icon || config.icon,
                        nodeId: node.id,
                    },
                };
            });

            console.log('[RelationCanvas] 转换后的节点:', flowNodes.length);

            const validEdges = savedEdges.filter(edge => {
                const sourceExists = flowNodes.some(n => n.id === edge.source);
                const targetExists = flowNodes.some(n => n.id === edge.target);
                return sourceExists && targetExists;
            });

            setNodes(flowNodes);
            setEdges(validEdges);
            setIsLoading(false);

            if (flowNodes.length === 0) {
                console.warn('[RelationCanvas] 没有节点可显示');
            } else {
                console.log('[RelationCanvas] ✅ 加载成功，准备渲染');
            }

        } catch (error) {
            console.error('[RelationCanvas] 加载失败:', error);
            setIsLoading(false);
        }
    };

    const syncWithSettings = useCallback(async () => {
        await loadFromSettings();
    }, [workId]);

    const onConnect = useCallback(
        (params) => {
            const relationType = RELATION_TYPES.friend;
            const edgeData = {
                ...params,
                type: 'smoothstep',
                style: {
                    strokeWidth: 2,
                    stroke: relationType.color,
                },
                markerEnd: {
                    type: 'arrowclosed',
                    color: relationType.arrow ? relationType.color : 'transparent',
                },
                data: {
                    relationType: 'friend',
                    label: '朋友',
                },
            };
            setEdges((eds) => addEdge(edgeData, eds));
        },
        []
    );

    const handleUpdateEdge = (edgeId, newData) => {
        setEdges((eds) =>
            eds.map((e) => {
                if (e.id === edgeId) {
                    const relationType = RELATION_TYPES[newData.relationType] || RELATION_TYPES.friend;
                    return {
                        ...e,
                        data: {
                            ...e.data,
                            ...newData,
                            label: relationType.label,
                        },
                        style: {
                            strokeWidth: 2,
                            stroke: relationType.color,
                            ...(relationType.style === 'dashed' && { strokeDasharray: '5,5' }),
                            ...(relationType.style === 'dotted' && { strokeDasharray: '2,2' }),
                        },
                        markerEnd: {
                            type: 'arrowclosed',
                            color: relationType.arrow ? relationType.color : 'transparent',
                        },
                    };
                }
                return e;
            })
        );
    };

    const handleSave = async () => {
        try {
            const nodePositions = {};
            nodes.forEach(node => {
                nodePositions[node.id] = node.position;
            });

            const data = {
                version: 2,
                workId: workId,
                lastUpdated: new Date().toISOString(),
                nodePositions,
                edges: edges.map(({ id, source, target, data, style, markerEnd }) => ({
                    id,
                    source,
                    target,
                    data,
                    style,
                    markerEnd,
                })),
            };
            localStorage.setItem(`author-relations-${workId}`, JSON.stringify(data));
            alert(`✅ 保存成功!\n节点：${nodes.length} 个\n关系：${edges.length} 条`);
        } catch (error) {
            alert('保存失败');
        }
    };

    const handleExport = () => {
        const data = { nodes: nodes.map(n => ({ id: n.id, name: n.data.name, position: n.position })), edges };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `关系图谱-${workId}.json`;
        a.click();
    };

    const handleImport = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                if (data.nodePositions) {
                    setNodes(nds => nds.map(node => ({ ...node, position: data.nodePositions[node.id] || node.position })));
                }
                if (data.edges) setEdges(data.edges);
                alert('导入成功!');
            } catch (error) {
                alert('导入失败');
            }
        };
        reader.readAsText(file);
    };

    const handleAutoLayout = () => {
        const centerX = 500, centerY = 350;
        const radius = Math.min(400, nodes.length * 50);
        const laidOutNodes = nodes.map((node, index) => {
            const angle = (2 * Math.PI * index) / nodes.length;
            return {
                ...node,
                position: {
                    x: centerX + radius * Math.cos(angle) - 100,
                    y: centerY + radius * Math.sin(angle) - 50,
                },
            };
        });
        setNodes(laidOutNodes);
    };

    const onNodeClick = useCallback((event, node) => {
        console.log('节点点击:', node);
        setSelectedElement({ type: 'node', node });
    }, []);

    const onEdgeClick = useCallback((event, edge) => {
        setSelectedElement({ type: 'edge', edge });
    }, []);

    const onPaneClick = useCallback(() => {
        setSelectedElement(null);
    }, []);

    const handleDeleteSelected = () => {
        if (!selectedElement) return;
        if (selectedElement.type === 'node') {
            alert('节点来自设定集，无法在画布中删除');
        } else {
            setEdges(eds => eds.filter(e => e.id !== selectedElement.edge.id));
            setSelectedElement(null);
        }
    };

    return (
        <div style={{ width: '100%', height: '100%', minHeight: '500px', position: 'relative' }}>
            {isLoading && (
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: '#1a1a2e', zIndex: 1000,
                }}>
                    <div style={{ textAlign: 'center', color: '#fff' }}>
                        <div style={{ fontSize: 32, marginBottom: 16 }}>🔄</div>
                        <div style={{ fontSize: 16 }}>正在加载数据...</div>
                    </div>
                </div>
            )}
            
            {!isLoading && nodes.length === 0 && (
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: '#1a1a2e', zIndex: 999,
                }}>
                    <div style={{ textAlign: 'center', color: '#888' }}>
                        <div style={{ fontSize: 48, marginBottom: 16 }}>📭</div>
                        <div style={{ fontSize: 18, marginBottom: 8 }}>暂无节点</div>
                        <div style={{ fontSize: 14 }}>请点击"从设定集刷新"按钮加载数据</div>
                    </div>
                </div>
            )}

            <div style={{ width: '100%', height: '100%', minHeight: '500px' }}>
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    onNodeClick={onNodeClick}
                    onEdgeClick={onEdgeClick}
                    onPaneClick={onPaneClick}
                    nodeTypes={nodeTypes}
                    connectionMode={ConnectionMode.Loose}
                    fitView
                    snapToGrid
                    snapGrid={[15, 15]}
                    minZoom={0.2}
                    maxZoom={2}
                    defaultEdgeOptions={{
                        type: 'smoothstep',
                        style: { strokeWidth: 2, stroke: '#666' },
                    }}
                >
                    <Background color="#333" gap={20} />
                    <Controls />
                    <MiniMap nodeColor="#3b82f6" maskColor="#1a1a2e" />
                </ReactFlow>
            </div>

            {selectedElement && (
                <RelationPanel
                    element={selectedElement}
                    relationTypes={RELATION_TYPES}
                    onUpdateNode={() => alert('请在设定集中编辑')}
                    onUpdateEdge={handleUpdateEdge}
                    onClose={() => setSelectedElement(null)}
                />
            )}
        </div>
    );
}
