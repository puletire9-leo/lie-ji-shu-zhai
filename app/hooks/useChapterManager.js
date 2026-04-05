import { useCallback, useEffect } from 'react';
import { useChapterStore } from '../store/useChapterStore';
import { useUiStore } from '../store/useUiStore';
import {
  getChapters,
  createChapter,
  updateChapter as updateChapterStorage,
  deleteChapter as deleteChapterStorage,
  saveChapters,
  migrateGlobalChapters,
} from '../lib/storage';
import { getActiveWorkId } from '../lib/settings';
import { useI18n } from '../lib/useI18n';

export function useChapterManager() {
  const {
    chapters, setChapters, addChapter, updateChapter, deleteChapter,
    activeChapterId, setActiveChapterId,
    activeWorkId, setActiveWorkId
  } = useChapterStore();
  
  const { t } = useI18n();

  const loadChaptersForWork = useCallback(async (workId) => {
    let saved = await getChapters(workId);
    if (Array.isArray(saved)) {
      const cleaned = saved.filter(ch => ch && typeof ch === 'object' && ch.id);
      if (cleaned.length !== saved.length) {
        console.warn(`[数据修复] 发现 ${saved.length - cleaned.length} 条损坏的章节数据，已自动清理`);
        saved = cleaned;
        await saveChapters(saved, workId);
      }
    } else {
      saved = [];
    }
    if (saved.length === 0) {
      const first = await createChapter(t('page.firstChapterTitle'), workId);
      setChapters([first]);
      setActiveChapterId(first.id);
    } else {
      setChapters(saved);
      setActiveChapterId(saved[0].id);
    }
  }, [t, setChapters, setActiveChapterId]);

  const handleEditorUpdate = useCallback(async ({ html, wordCount }) => {
    if (!activeChapterId) return;
    const updated = await updateChapterStorage(activeChapterId, { content: html, wordCount }, activeWorkId);
    if (updated) {
      updateChapter(activeChapterId, { content: html, wordCount });
    }
  }, [activeChapterId, activeWorkId, updateChapter]);

  return {
    chapters,
    activeChapterId,
    activeWorkId,
    setActiveWorkId,
    setActiveChapterId,
    addChapter,
    updateChapter,
    deleteChapter,
    loadChaptersForWork,
    handleEditorUpdate,
  };
}

export function useAppInit() {
  const { setActiveWorkId } = useChapterStore();
  const { setTheme, setWritingMode } = useUiStore();
  const { t } = useI18n();
  const { loadChaptersForWork } = useChapterManager();

  useEffect(() => {
    const initData = async () => {
      const workId = getActiveWorkId();
      if (workId) {
        setActiveWorkId(workId);
        await migrateGlobalChapters(workId);
      }
      await loadChaptersForWork(workId);

      const savedTheme = localStorage.getItem('author-theme') || 'light';
      setTheme(savedTheme);
      setWritingMode(require('../lib/settings').getWritingMode());
    };
    initData();
  }, []);
}
