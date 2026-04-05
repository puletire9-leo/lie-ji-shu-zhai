'use client';

import MermaidMap from './MermaidMap';

const RELATION_CHART = `
graph LR
    TJ[灵龛教廷] -- 极端献祭 --> GS[归墟院]
    GS -- 逻辑解析 --> TJ
    SM[裂海商盟] -- 垄断残片 --> TJ
    SM -- 提供资金 --> GS
    XY[虚影] -- 暗杀监测 --> TJ
    XY -- 摧毁成果 --> GS
    XY -. 警告 .- SM

    style XY fill:#333,stroke:#f00,color:#fff
    style TJ fill:#fff4dd,stroke:#d4a017
    style GS fill:#e1f5fe,stroke:#01579b
    style SM fill:#e8f5e9,stroke:#2e7d32
`;

export default function WorldGraph() {
    return (
        <div className="world-graph-wrapper">
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                * 实时同步设定文件：势力影响关系拓扑图
            </p>
            <MermaidMap chart={RELATION_CHART} />
            <div style={{ 
                marginTop: '15px', 
                fontSize: '11px', 
                color: 'var(--cat-rules)',
                borderLeft: '2px solid var(--cat-rules)',
                paddingLeft: '10px'
            }}>
                <strong>里昂的推演提醒：</strong><br/>
                当前虚影组织对“归墟院”的破坏权重正在上升，建议在剧情中加入归墟院实验室内鬼被虚影渗透的伏笔。
            </div>
        </div>
    );
}
