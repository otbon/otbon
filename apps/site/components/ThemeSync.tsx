'use client';

import { useEffect } from 'react';

/** 다른 창(문서 사이트)에서 테마·밝기를 바꾸면 이 창에도 바로 반영한다 */
export function ThemeSync() {
  useEffect(() => {
    const apply = () => {
      const d = document.documentElement;
      try {
        const t = localStorage.getItem('ob-theme') || 'default';
        const m = localStorage.getItem('ob-mode') || 'system';
        d.dataset.theme = t;
        d.dataset.mode = m === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : m;
      } catch {
        /* 저장소를 못 쓰면 처음 값 그대로 */
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'ob-theme' || e.key === 'ob-mode') apply();
    };
    addEventListener('storage', onStorage);
    return () => removeEventListener('storage', onStorage);
  }, []);
  return null;
}
