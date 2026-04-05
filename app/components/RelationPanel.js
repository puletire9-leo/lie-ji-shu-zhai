'use client';

import { useState } from 'react';
import { X, User, Link } from 'lucide-react';
import { useI18n } from '../lib/useI18n';

export default function RelationPanel({ element, relationTypes, onUpdateNode, onUpdateEdge, onClose }) {
    const { t } = useI18n();
    const isNode = element.type === 'node';
    const data = isNode ? element.node.data : element.edge.data;
    const [localData, setLocalData] = useState({ ...data });

    const handleChange = (field, value) => {
        const newData = { ...localData, [field]: value };
        setLocalData(newData);

        if (isNode) {
            onUpdateNode(element.node.id, newData);
        } else {
            onUpdateEdge(element.edge.id, newData);
        }
    };

    const getCategoryLabel = (category) => {
        const labels = {
            character: '人物',
            faction: '势力',
            location: '地点',
            object: '物品',
        };
        return labels[category] || category;
    };

    return (
        <div
            style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: 320,
                height: '100%',
                background: 'var(--bg-primary)',
                borderLeft: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-lg)',
                zIndex: 100,
                display: 'flex',
                flexDirection: 'column',
                animation: 'slideInRight 0.2s ease',
            }}
        >
            {/* 头部 */}
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    borderBottom: '1px solid var(--border-light)',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {isNode ? (
                        <User size={16} style={{ color: 'var(--accent)' }} />
                    ) : (
                        <Link size={16} style={{ color: 'var(--accent)' }} />
                    )}
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
                        {isNode ? '编辑节点' : '编辑关系'}
                    </span>
                </div>
                <button
                    onClick={onClose}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--text-muted)',
                        padding: 4,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: 'var(--radius-sm)',
                        transition: 'all 0.15s',
                    }}
                    onMouseEnter={(e) =>
                        (e.currentTarget.style.background = 'var(--bg-secondary)')
                    }
                    onMouseLeave={(e) =>
                        (e.currentTarget.style.background = 'none')
                    }
                >
                    <X size={16} />
                </button>
            </div>

            {/* 内容区域 */}
            <div style={{ flex: 1, overflow: 'auto', padding: '16px' }}>
                {isNode ? (
                    /* 节点编辑 */
                    <>
                        <div style={{ marginBottom: 20 }}>
                            <label
                                style={{
                                    display: 'block',
                                    fontSize: 12,
                                    fontWeight: 500,
                                    color: 'var(--text-secondary)',
                                    marginBottom: 6,
                                }}
                            >
                                名称
                            </label>
                            <input
                                type="text"
                                value={localData.name || ''}
                                onChange={(e) => handleChange('name', e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '8px 12px',
                                    border: '1px solid var(--border-light)',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'var(--bg-secondary)',
                                    color: 'var(--text-primary)',
                                    fontSize: 13,
                                    outline: 'none',
                                    transition: 'border 0.15s',
                                }}
                                onFocus={(e) =>
                                    (e.currentTarget.style.borderColor = 'var(--accent)')
                                }
                                onBlur={(e) =>
                                    (e.currentTarget.style.borderColor = 'var(--border-light)')
                                }
                            />
                        </div>

                        <div style={{ marginBottom: 20 }}>
                            <label
                                style={{
                                    display: 'block',
                                    fontSize: 12,
                                    fontWeight: 500,
                                    color: 'var(--text-secondary)',
                                    marginBottom: 6,
                                }}
                            >
                                图标
                            </label>
                            <input
                                type="text"
                                value={localData.icon || ''}
                                onChange={(e) => handleChange('icon', e.target.value)}
                                placeholder="例如：👤 🏰 ⚔️"
                                style={{
                                    width: '100%',
                                    padding: '8px 12px',
                                    border: '1px solid var(--border-light)',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'var(--bg-secondary)',
                                    color: 'var(--text-primary)',
                                    fontSize: 13,
                                    outline: 'none',
                                    transition: 'border 0.15s',
                                }}
                                onFocus={(e) =>
                                    (e.currentTarget.style.borderColor = 'var(--accent)')
                                }
                                onBlur={(e) =>
                                    (e.currentTarget.style.borderColor = 'var(--border-light)')
                                }
                            />
                            <div
                                style={{
                                    fontSize: 10,
                                    color: 'var(--text-muted)',
                                    marginTop: 4,
                                }}
                            >
                                输入 emoji 表情作为图标
                            </div>
                        </div>

                        <div style={{ marginBottom: 20 }}>
                            <label
                                style={{
                                    display: 'block',
                                    fontSize: 12,
                                    fontWeight: 500,
                                    color: 'var(--text-secondary)',
                                    marginBottom: 6,
                                }}
                            >
                                类型
                            </label>
                            <div
                                style={{
                                    padding: '8px 12px',
                                    background: 'var(--bg-secondary)',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: 12,
                                    color: 'var(--text-primary)',
                                }}
                            >
                                {getCategoryLabel(localData.category)}
                            </div>
                        </div>

                        <div style={{ marginBottom: 20 }}>
                            <label
                                style={{
                                    display: 'block',
                                    fontSize: 12,
                                    fontWeight: 500,
                                    color: 'var(--text-secondary)',
                                    marginBottom: 6,
                                }}
                            >
                                详细信息
                            </label>
                            <div
                                style={{
                                    fontSize: 11,
                                    color: 'var(--text-muted)',
                                    marginBottom: 8,
                                }}
                            >
                                在设定库中编辑完整内容，此处仅显示预览
                            </div>
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => {
                                    // TODO: 跳转到设定库编辑
                                    alert('将在设定库中打开编辑');
                                }}
                                style={{
                                    fontSize: 12,
                                    padding: '6px 12px',
                                    width: '100%',
                                }}
                            >
                                打开设定库编辑
                            </button>
                        </div>
                    </>
                ) : (
                    /* 关系编辑 */
                    <>
                        <div style={{ marginBottom: 20 }}>
                            <label
                                style={{
                                    display: 'block',
                                    fontSize: 12,
                                    fontWeight: 500,
                                    color: 'var(--text-secondary)',
                                    marginBottom: 6,
                                }}
                            >
                                关系类型
                            </label>
                            <div
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(2, 1fr)',
                                    gap: 8,
                                }}
                            >
                                {Object.entries(relationTypes).map(([key, type]) => (
                                    <button
                                        key={key}
                                        onClick={() => handleChange('relationType', key)}
                                        style={{
                                            padding: '8px 10px',
                                            border:
                                                localData.relationType === key
                                                    ? `2px solid ${type.color}`
                                                    : '1px solid var(--border-light)',
                                            borderRadius: 'var(--radius-md)',
                                            background:
                                                localData.relationType === key
                                                    ? `${type.color}15`
                                                    : 'var(--bg-secondary)',
                                            cursor: 'pointer',
                                            fontSize: 11,
                                            fontWeight:
                                                localData.relationType === key ? 600 : 400,
                                            color:
                                                localData.relationType === key
                                                    ? type.color
                                                    : 'var(--text-primary)',
                                            transition: 'all 0.15s',
                                            textAlign: 'left',
                                        }}
                                        onMouseEnter={(e) => {
                                            if (localData.relationType !== key) {
                                                e.currentTarget.style.background =
                                                    'var(--bg-tertiary)';
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (localData.relationType !== key) {
                                                e.currentTarget.style.background =
                                                    'var(--bg-secondary)';
                                            }
                                        }}
                                    >
                                        {type.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div style={{ marginBottom: 20 }}>
                            <label
                                style={{
                                    display: 'block',
                                    fontSize: 12,
                                    fontWeight: 500,
                                    color: 'var(--text-secondary)',
                                    marginBottom: 6,
                                }}
                            >
                                关系描述
                            </label>
                            <textarea
                                value={localData.description || ''}
                                onChange={(e) => handleChange('description', e.target.value)}
                                placeholder="描述这段关系的详情..."
                                rows={4}
                                style={{
                                    width: '100%',
                                    padding: '8px 12px',
                                    border: '1px solid var(--border-light)',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'var(--bg-secondary)',
                                    color: 'var(--text-primary)',
                                    fontSize: 12,
                                    outline: 'none',
                                    resize: 'vertical',
                                    fontFamily: 'inherit',
                                    transition: 'border 0.15s',
                                }}
                                onFocus={(e) =>
                                    (e.currentTarget.style.borderColor = 'var(--accent)')
                                }
                                onBlur={(e) =>
                                    (e.currentTarget.style.borderColor = 'var(--border-light)')
                                }
                            />
                        </div>
                    </>
                )}
            </div>

            {/* 底部信息 */}
            <div
                style={{
                    padding: '12px 16px',
                    borderTop: '1px solid var(--border-light)',
                    background: 'var(--bg-secondary)',
                    fontSize: 10,
                    color: 'var(--text-muted)',
                    textAlign: 'center',
                }}
            >
                {isNode
                    ? '按 Delete 键可删除节点'
                    : '按 Delete 键可删除关系'}
            </div>
        </div>
    );
}
