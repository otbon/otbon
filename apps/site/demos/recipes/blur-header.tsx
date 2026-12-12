'use client';

import { TopBar } from '@otbon/react';

// 미리보기 칸 안에서 스크롤해 보세요. 머리글이 붙어 있고 뒤 내용이 흐리게 비쳐요
const COLORS = [20, 200, 120, 280, 40, 170];

export default function Demo() {
  return (
    <div style={{ height: 320, width: '100%', maxWidth: 420, overflowY: 'auto', borderRadius: 'var(--ob-radius-card)', background: 'var(--ob-color-bg-default)' }}>
      <header data-recipe="blur-header">
        <TopBar title="동네 빵집" />
      </header>
      <div style={{ display: 'grid', gap: 'var(--ob-space-md)', padding: 'var(--ob-space-lg)' }}>
        {COLORS.map((hue) => (
          <div key={hue} style={{ height: 96, borderRadius: 'var(--ob-radius-card)', background: `hsl(${hue} 70% 65%)` }} />
        ))}
      </div>
    </div>
  );
}
