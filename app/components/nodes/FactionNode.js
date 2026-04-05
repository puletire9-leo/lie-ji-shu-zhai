'use client';

import { memo } from 'react';
import { Handle, Position } from 'reactflow';

const FactionNode = ({ data, selected }) => {
    const content = data.content || {};
    const displayName = data.name || '未命名势力';
    const icon = data.icon || '🏰';

    return (
        <div
            style={{
                width: 220,
                background: 'var(--bg-primary)',
                border: selected ? '2px solid var(--accent)' : '2px solid var(--cat-world)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: selected
                    ? '0 4px 16px rgba(139, 92, 246, 0.3)'
                    : '0 2px 8px rgba(0, 0, 0, 0.15)',
                overflow: 'hidden',
                transition: 'all 0.2s',
                cursor: 'grab',
            }}
        >
            {/* 输入手柄 (上) */}
            <Handle
                type="target"
                position={Position.Top}
                style={{
                    background: 'var(--cat-world)',
                    border: '2px solid var(--bg-primary)',
                    width: 12,
                    height: 12,
                }}
            />

            {/* 标题栏 */}
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 12px',
                    background: 'var(--cat-world-bg)',
                    borderBottom: '1px solid var(--cat-world)',
                }}
            >
                <span style={{ fontSize: 18 }}>{icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                        style={{
                            fontSize: 13,
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                        }}
                    >
                        {displayName}
                    </div>
                    <div
                        style={{
                            fontSize: 10,
                            color: 'var(--text-muted)',
                            marginTop: 2,
                        }}
                    >
                        势力组织
                    </div>
                </div>
            </div>

            {/* 内容预览 */}
            <div style={{ padding: '10px 12px' }}>
                {content.leader && (
                    <div
                        style={{
                            fontSize: 11,
                            color: 'var(--text-secondary)',
                            marginBottom: 6,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                        }}
                    >
                        👑 {content.leader}
                    </div>
                )}
                {content.description && (
                    <div
                        style={{
                            fontSize: 10,
                            color: 'var(--text-muted)',
                            lineHeight: 1.5,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                        }}
                    >
                        {content.description.slice(0, 60)}
                        {content.description.length > 60 ? '...' : ''}
                    </div>
                )}
                {!content.leader && !content.description && (
                    <div
                        style={{
                            fontSize: 10,
                            color: 'var(--text-muted)',
                            fontStyle: 'italic',
                        }}
                    >
                        点击编辑详情...
                    </div>
                )}
            </div>

            {/* 输出手柄 (下、左、右) */}
            <Handle
                type="source"
                position={Position.Bottom}
                style={{
                    background: 'var(--cat-world)',
                    border: '2px solid var(--bg-primary)',
                    width: 12,
                    height: 12,
                }}
            />
            <Handle
                type="source"
                position={Position.Left}
                style={{
                    background: 'var(--cat-world)',
                    border: '2px solid var(--bg-primary)',
                    width: 12,
                    height: 12,
                }}
            />
            <Handle
                type="source"
                position={Position.Right}
                style={{
                    background: 'var(--cat-world)',
                    border: '2px solid var(--bg-primary)',
                    width: 12,
                    height: 12,
                }}
            />
        </div>
    );
};

export default memo(FactionNode);
