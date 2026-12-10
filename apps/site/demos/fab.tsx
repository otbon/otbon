'use client';

import { Fab } from '@otbon/react';

const Plus = () => (
  <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
    <path d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z" />
  </svg>
);

export default function Demo() {
  return (
    <div style={{ display: 'flex', gap: 'var(--ob-space-lg)', alignItems: 'center' }}>
      <Fab icon={<Plus />} accessibilityLabel="추가" placement="none" />
      <Fab icon={<Plus />} label="글쓰기" placement="none" />
      <Fab icon={<Plus />} accessibilityLabel="추가" variant="neutral" placement="none" />
    </div>
  );
}
