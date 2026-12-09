'use client';

import { Skeleton } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-xl)', width: '100%', maxWidth: 360 }}>
      <div style={{ display: 'flex', gap: 'var(--ob-space-md)', alignItems: 'center' }}>
        <Skeleton variant="circle" width={40} />
        <div style={{ flex: 1 }}>
          <Skeleton lines={2} />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--ob-space-md)' }}>
        {[0, 1].map((i) => (
          <div key={i} style={{ display: 'grid', gap: 'var(--ob-space-xs)' }}>
            <Skeleton variant="rect" height={120} radius="var(--ob-radius-thumbnail)" />
            <Skeleton lines={2} />
          </div>
        ))}
      </div>
    </div>
  );
}
