'use client';

import { Rating } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-md)', justifyItems: 'start' }}>
      <Rating size="lg" defaultValue={4} />
      <Rating isReadOnly value={4.5} isValueShown count={1280} />
    </div>
  );
}
