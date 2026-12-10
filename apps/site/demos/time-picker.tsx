'use client';

import { DatePicker, TimePicker } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ maxWidth: 360, display: 'grid', gap: 'var(--ob-space-xl)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--ob-space-sm)' }}>
        <DatePicker label="공개 날짜" defaultValue="2026-12-24" />
        <TimePicker label="공개 시간" defaultValue="15:30" minuteStep={10} />
      </div>
      <TimePicker label="방문 시간" minValue="09:00" maxValue="18:00" minuteStep={30} description="오전 9시부터 오후 6시까지" />
    </div>
  );
}
