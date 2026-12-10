'use client';

import { Button, ProgressBar } from '@otbon/react';
import { useState } from 'react';

export default function Demo() {
  const [v, setV] = useState(40);
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-lg)', width: '100%', maxWidth: 360 }}>
      <ProgressBar label="업로드" value={v} />
      <ProgressBar label="불러오는 중" isLabelHidden size="sm" />
      <div style={{ display: 'flex', gap: 'var(--ob-space-sm)' }}>
        <Button size="sm" variant="secondary" onPress={() => setV((x) => Math.max(0, x - 20))}>
          -20
        </Button>
        <Button size="sm" variant="secondary" onPress={() => setV((x) => Math.min(100, x + 20))}>
          +20
        </Button>
      </div>
    </div>
  );
}
