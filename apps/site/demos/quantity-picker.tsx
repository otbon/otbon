'use client';

import { QuantityPicker } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-xl)' }}>
      <div style={{ display: 'flex', gap: 'var(--ob-space-lg)', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <QuantityPicker label="작게" size="sm" defaultValue={1} />
        <QuantityPicker label="기본" defaultValue={2} />
        <QuantityPicker label="크게" size="lg" defaultValue={3} />
      </div>
      <QuantityPicker label="인원" defaultValue={2} minValue={1} maxValue={4} description="최대 4명까지 예약할 수 있어요" />
      <QuantityPicker label="수량" defaultValue={0} isDisabled />
    </div>
  );
}
