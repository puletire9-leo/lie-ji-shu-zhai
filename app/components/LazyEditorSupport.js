/**
 * Author App - 大文件渲染优化
 * 实现：内容分片 + 渐进式加载
 * 
 * 使用方法：
 * import { useLazyEditor, splitLargeFile } from './LazyEditorSupport';
 * 
 * <LazyEditor fileContent={largeText} onChunkChange={...} />
 */

import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import Editor from './Editor';

// ==================== 配置 ====================
const CHUNK_SIZE = 50000; // 每次加载 50KB
const PRELOAD_CHUNKS = 2; // 预加载前后 2 个 chunk

// ==================== 文件分片器 ====================
export function splitLargeFile(content, maxChunkSize = CHUNK_SIZE) {
  if (!content || content.length <= maxChunkSize) {
    return [content || ''];
  }
  
  const paragraphs = content.split(/(\n\n+)/);
  const chunks = [];
  let currentChunk = '';
  let currentSize = 0;
  
  for (let i = 0; i < paragraphs.length; i++) {
    const p = paragraphs[i];
    const pSize = p.length;
    
    // 如果单个段落超限，强制分割
    if (pSize > maxChunkSize) {
      // 保存当前 chunk
      if (currentChunk) {
        chunks.push(currentChunk);
        currentChunk = '';
        currentSize = 0;
      }
      // 强制分割长段落（按句子或固定长度）
      const sentences = p.split(/(。|！|？|\n)/);
      let sentenceChunk = '';
      for (const s of sentences) {
        if ((sentenceChunk + s).length > maxChunkSize) {
          chunks.push(sentenceChunk);
          sentenceChunk = s;
        } else {
          sentenceChunk += s;
        }
      }
      if (sentenceChunk) chunks.push(sentenceChunk);
      continue;
    }
    
    // 正常堆积
    if (currentSize + pSize > maxChunkSize && currentChunk) {
      chunks.push(currentChunk);
      currentChunk = p;
      currentSize = pSize;
    } else {
      currentChunk += p;
      currentSize += pSize;
    }
  }
  
  // 最后一块
  if (currentChunk) {
    chunks.push(currentChunk);
  }
  
  return chunks;
}

// ==================== 章节检测 ====================
export function detectChapters(content) {
  const chapterPatterns = [
    { regex: /^第[一二三四五六七八九十\d]+章[ \t]*(.+)$/gm, type: 'chapter' },
    { regex: /^Chapter \d+[ \t]*(.+)$/gm, type: 'chapter' },
    { regex: /^#{1,3}\s+(.+)$/gm, type: 'heading' },
    { regex: /^卷\s*\d+[ \t]*(.+)$/gm, type: 'volume' },
  ];
  
  const chapters = [];
  
  for (const { regex, type } of chapterPatterns) {
    let match;
    const regexCopy = new RegExp(regex.source, regex.flags);
    while ((match = regexCopy.exec(content)) !== null) {
      chapters.push({
        type,
        title: match[1] || match[0],
        position: match.index,
      });
    }
  }
  
  // 按位置排序
  chapters.sort((a, b) => a.position - b.position);
  
  return chapters;
}

// ==================== 懒加载 Editor Hook ====================
export function useLazyEditor(fileContent, options = {}) {
  const {
    chunkSize = CHUNK_SIZE,
    onChunkChange,
    initialChunk = 0,
  } = options;
  
  // 分片
  const chunks = useMemo(() => {
    return splitLargeFile(fileContent, chunkSize);
  }, [fileContent, chunkSize]);
  
  // 当前 chunk 索引
  const [currentChunkIndex, setCurrentChunkIndex] = useState(initialChunk);
  
  // 当前内容
  const currentContent = chunks[currentChunkIndex] || '';
  
  // 总大小
  const totalSize = fileContent?.length || 0;
  const totalChunks = chunks.length;
  
  // 是否是大文件
  const isLargeFile = totalSize > chunkSize;
  
  // 切换 chunk
  const goToChunk = useCallback((index) => {
    if (index >= 0 && index < chunks.length) {
      setCurrentChunkIndex(index);
      onChunkChange?.(chunks[index], index);
    }
  }, [chunks, onChunkChange]);
  
  // 下一个 chunk
  const nextChunk = useCallback(() => {
    goToChunk(currentChunkIndex + 1);
  }, [currentChunkIndex, goToChunk]);
  
  // 上一个 chunk
  const prevChunk = useCallback(() => {
    goToChunk(currentChunkIndex - 1);
  }, [currentChunkIndex, goToChunk]);
  
  // 跳转到指定位置（字符位置）
  const goToPosition = useCallback((charPosition) => {
    // 找到包含该位置的 chunk
    let cumSize = 0;
    for (let i = 0; i < chunks.length; i++) {
      cumSize += chunks[i].length;
      if (charPosition < cumSize) {
        goToChunk(i);
        return;
      }
    }
    // 超范围则跳到最后
    goToChunk(chunks.length - 1);
  }, [chunks, goToChunk]);
  
  // 获取整体进度
  const progress = useMemo(() => {
    if (!isLargeFile || totalChunks === 0) return 100;
    let cumSize = 0;
    for (let i = 0; i < currentChunkIndex; i++) {
      cumSize += chunks[i].length;
    }
    return Math.round((cumSize / totalSize) * 100);
  }, [currentChunkIndex, chunks, totalSize, isLargeFile, totalChunks]);
  
  return {
    chunks,
    currentContent,
    currentChunkIndex,
    totalChunks,
    totalSize,
    isLargeFile,
    progress,
    goToChunk,
    nextChunk,
    prevChunk,
    goToPosition,
  };
}

// ==================== 懒加载 Editor 组件 ====================
export function LazyEditor({ fileContent, onUpdate, ...editorProps }) {
  const {
    chunks,
    currentContent,
    currentChunkIndex,
    totalChunks,
    isLargeFile,
    progress,
    goToChunk,
    nextChunk,
    prevChunk,
  } = useLazyEditor(fileContent, {
    onChunkChange: (chunk, index) => {
      console.log(`[LazyEditor] Switched to chunk ${index + 1}/${totalChunks}`);
    },
  });
  
  // 处理内容更新（需要合并所有 chunk）
  const handleUpdate = useCallback(({ html, text, wordCount }) => {
    // 如果是分片模式，需要特殊处理
    if (isLargeFile) {
      // 更新当前 chunk 并触发回调
      onUpdate?.({
        html,
        text,
        wordCount,
        chunkIndex: currentChunkIndex,
        totalChunks,
        isLargeFile: true,
      });
    } else {
      onUpdate?.({ html, text, wordCount });
    }
  }, [isLargeFile, currentChunkIndex, totalChunks, onUpdate]);
  
  // 大文件模式显示导航
  if (isLargeFile) {
    return (
      <div className="lazy-editor-container">
        {/* Editor */}
        <Editor
          content={currentContent}
          onUpdate={handleUpdate}
          {...editorProps}
        />
        
        {/* 分片导航栏 */}
        <div className="lazy-editor-nav" style={{
          position: 'fixed',
          bottom: '60px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(0,0,0,0.8)',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontSize: '12px',
          zIndex: 1000,
        }}>
          <button 
            onClick={prevChunk}
            disabled={currentChunkIndex === 0}
            style={{ opacity: currentChunkIndex === 0 ? 0.5 : 1 }}
          >
            ◀ 上一页
          </button>
          
          <span>
            {currentChunkIndex + 1} / {totalChunks} ({progress}%)
          </span>
          
          <button 
            onClick={nextChunk}
            disabled={currentChunkIndex >= totalChunks - 1}
            style={{ opacity: currentChunkIndex >= totalChunks - 1 ? 0.5 : 1 }}
          >
            下一页 ▶
          </button>
        </div>
      </div>
    );
  }
  
  // 小文件直接渲染
  return (
    <Editor
      content={fileContent}
      onUpdate={onUpdate}
      {...editorProps}
    />
  );
}

// ==================== 智能内容管理器 ====================
export function useSmartContent() {
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // 加载文件（自动检测大小）
  const loadFile = useCallback(async (filePath) => {
    setIsLoading(true);
    try {
      const response = await fetch(filePath);
      const text = await response.text();
      setContent(text);
      return text;
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  // 加载大文件（使用分片）
  const loadLargeFile = useCallback(async (filePath) => {
    setIsLoading(true);
    try {
      const response = await fetch(filePath);
      const text = await response.text();
      
      // 检测是否需要分片
      if (text.length > CHUNK_SIZE) {
        const chapters = detectChapters(text);
        return {
          content: text,
          chunks: splitLargeFile(text),
          chapters,
          isLargeFile: true,
        };
      }
      
      setContent(text);
      return { content: text, isLargeFile: false };
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  return {
    content,
    setContent,
    isLoading,
    loadFile,
    loadLargeFile,
  };
}
