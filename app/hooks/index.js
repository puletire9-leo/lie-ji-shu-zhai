import { useState, useEffect, useRef, useCallback } from 'react';

export function useSidebarWidth(initialLeft = 280, initialRight = 380) {
  const [leftWidth, setLeftWidth] = useState(initialLeft);
  const [rightWidth, setRightWidth] = useState(initialRight);
  const draggingRef = useRef(null);
  const layoutRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('sidebar-widths') || '{}');
      if (saved.left) setLeftWidth(saved.left);
      if (saved.right) setRightWidth(saved.right);
    } catch { }
  }, []);

  const startDrag = useCallback((side, e) => {
    e.preventDefault();
    draggingRef.current = side;
    const startX = e.clientX;
    const startW = side === 'left' ? leftWidth : rightWidth;
    let lastW = startW;
    let rafId = 0;
    const el = layoutRef.current;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    document.body.classList.add('resizing');

    const onMove = (ev) => {
      const delta = ev.clientX - startX;
      lastW = side === 'left'
        ? Math.max(120, Math.min(800, startW + delta))
        : Math.max(200, Math.min(800, startW - delta));
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          if (el) el.style.setProperty(side === 'left' ? '--sidebar-w' : '--ai-sidebar-w', lastW + 'px');
          rafId = 0;
        });
      }
    };

    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      if (rafId) cancelAnimationFrame(rafId);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.classList.remove('resizing');
      draggingRef.current = null;
      if (side === 'left') setLeftWidth(lastW);
      else setRightWidth(lastW);
      try {
        const cur = JSON.parse(localStorage.getItem('sidebar-widths') || '{}');
        cur[side === 'left' ? 'left' : 'right'] = lastW;
        localStorage.setItem('sidebar-widths', JSON.stringify(cur));
      } catch { }
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }, [leftWidth, rightWidth]);

  return { leftWidth, rightWidth, startDrag, layoutRef, draggingRef };
}

export function useAutoSnapshot(translateFn) {
  useEffect(() => {
    const { createSnapshot } = require('../lib/snapshots');
    const initialTimer = setTimeout(() => {
      createSnapshot(translateFn('page.autoSnapshot'), 'auto').catch(e => console.error(translateFn('page.autoSnapshotFail'), e));
    }, 5 * 60 * 1000);

    const intervalTimer = setInterval(() => {
      createSnapshot(translateFn('page.autoSnapshot'), 'auto').catch(e => console.error(translateFn('page.autoSnapshotFail'), e));
    }, 15 * 60 * 1000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, [translateFn]);
}

export function useToolbarHeight() {
  useEffect(() => {
    const updateToolbarHeight = () => {
      const toolbar = document.querySelector('.editor-toolbar');
      const main = document.querySelector('.main-content');
      if (toolbar && main) {
        const h = toolbar.offsetHeight + 'px';
        main.style.setProperty('--toolbar-h', h);
        document.documentElement.style.setProperty('--toolbar-h', h);
      }
    };
    const observer = new ResizeObserver(updateToolbarHeight);
    const tryObserve = () => {
      const toolbar = document.querySelector('.editor-toolbar');
      if (toolbar) {
        observer.observe(toolbar);
        updateToolbarHeight();
      } else {
        requestAnimationFrame(tryObserve);
      }
    };
    tryObserve();
    return () => observer.disconnect();
  }, []);
}
