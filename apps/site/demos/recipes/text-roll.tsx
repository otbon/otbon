'use client';

import { Button } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--ob-space-xl)' }}>
      <a href="#" style={{ color: 'var(--ob-color-fg-default)', fontWeight: 600, textDecoration: 'none' }}>
        <span data-recipe="text-roll">
          <span>작업 보기</span>
        </span>
      </a>
      <Button>
        <span data-recipe="text-roll">
          <span>연락하기</span>
        </span>
      </Button>
    </div>
  );
}
