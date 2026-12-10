'use client';

import { DatePicker } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ maxWidth: 360, display: 'grid', gap: 'var(--ob-space-xl)' }}>
      <DatePicker label="방문 날짜" defaultValue="2026-12-10" description="평일만 고를 수 있어요" isDateUnavailable={(d) => [0, 6].includes(new Date(d).getDay())} />
      <DatePicker label="생일" />
    </div>
  );
}
