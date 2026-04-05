'use client';

import { memo } from 'react';
import { Handle, Position } from 'reactflow';

const CharacterNode = ({ data, selected }) => {
    const content = data.content || {};
    const displayName = data.name || '未命名人物';
    const icon = data.icon || '👤';

    return (
        <div
            style={{
                width: 200,
                background: 'var(--bg-primary)',
                border: selected ? '2px solid var(--accent)' : '2px solid var(--cat-character)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: selected
                    ? '0 4px 16px rgba(59, 130, 246, 0.3)'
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
                    background: 'var(--cat-character)',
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
                    background: 'var(--cat-character-bg)',
                    borderBottom: '1px solid var(--cat-character)',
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
                        人物设定
                    </div>
                </div>
            </div>

            {/* 内容预览 */}
            <div style={{ padding: '10px 12px' }}>
                {content.title && (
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
                        📖 {content.title}
                    </div>
                )}
                {content.genre && (
                    <div
                        style={{
                            fontSize: 10,
                            color: 'var(--text-muted)',
                            marginBottom: 6,
                        }}
                    >
                        🏷️ {content.genre}
                    </div>
                )}
                {content.synopsis && (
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
                        {content.synopsis.slice(0, 60)}
                        {content.synopsis.length > 60 ? '...' : ''}
                    </div>
                )}
                {!content.title && !content.genre && !content.synopsis && (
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

            {/* 输出手柄 (下) */}
            <Handle
                type="source"
                position={Position.Bottom}
                style={{
                    background: 'var(--cat-character)',
                    border: '2px solid var(--bg-primary)',
                    width: 12,
                    height: 12,
                }}
            />
        </div>
    );
};

export default memo(CharacterNode);
