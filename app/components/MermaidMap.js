'use client';

import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
    startOnLoad: true,
    theme: 'base',
    themeVariables: {
        primaryColor: '#6366f1',
        primaryTextColor: '#fff',
        primaryBorderColor: '#4f46e5',
        lineColor: '#94a3b8',
        secondaryColor: '#f8fafc',
        tertiaryColor: '#fff',
    },
    flowchart: {
        curve: 'basis',
        htmlLabels: true,
    },
});

export default function MermaidMap({ chart }) {
    const ref = useRef(null);

    useEffect(() => {
        if (ref.current && chart) {
            ref.current.removeAttribute('data-processed');
            mermaid.contentLoaded();
        }
    }, [chart]);

    return (
        <div 
            className="mermaid" 
            ref={ref}
            style={{ 
                background: 'var(--bg-secondary)', 
                padding: '20px', 
                borderRadius: '12px', 
                border: '1px solid var(--border-light)',
                overflow: 'auto',
                maxHeight: '500px',
                marginTop: '15px'
            }}
        >
            {chart}
        </div>
    );
}
