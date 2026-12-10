'use client';

import { Pagination } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-md)' }}>
      <Pagination pageCount={20} defaultValue={10} />
      <Pagination pageCount={12} defaultValue={3} variant="compact" label="리뷰 페이지" />
    </div>
  );
}
