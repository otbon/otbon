'use client';

import { SegmentedControl } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-md)', width: '100%', maxWidth: 360 }}>
      <SegmentedControl
        label="기간"
        defaultValue="w"
        items={[
          { id: 'd', label: '일' },
          { id: 'w', label: '주' },
          { id: 'm', label: '월' },
          { id: 'y', label: '연' },
        ]}
      />
      <SegmentedControl
        label="정렬"
        size="sm"
        isFitContent
        defaultValue="new"
        items={[
          { id: 'new', label: '최신순' },
          { id: 'pop', label: '인기순' },
        ]}
      />
    </div>
  );
}
