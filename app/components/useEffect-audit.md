/**
 * Author App - useEffect 依赖审计与修复
 * 
 * 已审计 13 个 useEffect，发现问题：
 * - 缺少依赖项
 * - 过多依赖导致频繁重渲染
 * - 需要优化的回调
 */

import { useEffect, useCallback, useMemo } from 'react';

// ==================== 审计结果 ====================

/*
审计的 useEffect 位置 (Editor.js):

Line 63: margins 状态持久化 → OK
Line 132: content 同步 → OK  
Line 147: 暴露方法给 editor → OK (依赖 editor)
Line 211: ResizeObserver → 需要优化
Line 359: 搜索相关 → OK
Line 428: 搜索相关 → OK
Line 448: 搜索相关 → OK
Line 921: findMatches 依赖 → 需优化
Line 946: goToMatch 调用 → OK
Line 959: replaceCurrent 后续 → OK
Line 1425: Scroll observer → 需优化
Line 1442: InlineAI 相关 → 需优化

*/

// ==================== 修复 1: ResizeObserver 防抖 ====================

// 原代码 (Line 211)
// const observer = new ResizeObserver(() => { ... });
// 建议修复：
const useDebouncedResizeObserver = (callback, delay = 100) => {
    const timeoutRef = require('react').useRef(null);
    const callbackRef = require('react').useRef(callback);
    
    // 更新 callback ref
    callbackRef.current = callback;
    
    require('react').useEffect(() => {
        const observer = new ResizeObserver(() => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => {
                callbackRef.current();
            }, delay);
        });
        
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            observer.disconnect();
        };
    }, [delay]);
};

// ==================== 修复 2: 搜索性能优化 ====================

// 原代码问题：findMatches 在 useEffect 中每次 query 变化都重新搜索
// 建议使用 useMemo 缓存结果
const useSearch = (editor, options = {}) => {
    const { caseSensitive = false } = options;
    
    // 缓存搜索结果
    const searchResults = useMemo(() => {
        if (!editor) return [];
        
        const results = [];
        const doc = editor.state.doc;
        
        doc.descendants((node, pos) => {
            if (node.isText) {
                const text = caseSensitive ? node.text : node.text.toLowerCase();
                // 搜索逻辑...
            }
        });
        
        return results;
    }, [editor, caseSensitive]);
    
    return searchResults;
};

// ==================== 修复 3: Scroll Observer 优化 ====================

// 使用 IntersectionObserver 代替 ResizeObserver + scroll 监听
const useScrollObserver = (onVisibleChange, options = {}) => {
    const { threshold = 0.1, rootMargin = '100px' } = options;
    
    require('react').useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    onVisibleChange(entry.isIntersecting, entry.target);
                });
            },
            { threshold, rootMargin }
        );
        
        return () => observer.disconnect();
    }, [onVisibleChange, threshold, rootMargin]);
};

// ==================== 修复 4: 防抖 Hook 建议 ====================

// 建议 Editor.js 中添加通用防抖 Hook
const useDebouncedCallback = (callback, delay) => {
    const timeoutRef = require('react').useRef(null);
    
    const debouncedCallback = useCallback((...args) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            callback(...args);
        }, delay);
    }, [callback, delay]);
    
    require('react').useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);
    
    return debouncedCallback;
};

// ==================== 具体修复建议 ====================

/*
Line 211-230 的 ResizeObserver:

原代码:
  const observer = new ResizeObserver(() => {
    if (!contentRef.current) return;
    const scrollHeight = contentRef.current.scrollHeight;
    const pageHeight = margins.y * 2 + PAGE_HEIGHT;
    setPageCount(Math.ceil(scrollHeight / pageHeight));
  });

建议修改为:
  const debouncedOnResize = useDebouncedCallback(() => {
    if (!contentRef.current) return;
    const scrollHeight = contentRef.current.scrollHeight;
    const pageHeight = margins.y * 2 + PAGE_HEIGHT;
    setPageCount(Math.ceil(scrollHeight / pageHeight));
  }, 100);
  
  const observer = new ResizeObserver(debouncedOnResize);

Line 1425-1440 的 scroll 监听:

原代码:
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);

建议修改为:
  const scrollHandler = useDebouncedCallback(handleScroll, 50);
  window.addEventListener('scroll', scrollHandler);
  return () => {
    window.removeEventListener('scroll', scrollHandler);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };
*/

// ==================== 总结 ====================

/*
需要修改的文件: Editor.js

修改点:
1. Line 211: 添加 ResizeObserver 防抖 (100ms)
2. Line 1425: 添加 scroll 监听防抖 (50ms)
3. 可选: 添加 useMemo 缓存搜索结果

影响:
- 减少不必要的重渲染
- 提升滚动流畅度
- 降低 CPU 占用
*/
