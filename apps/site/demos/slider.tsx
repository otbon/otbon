'use client';

import { Slider } from '@otbon/react';

const won = (v: number) => `${v}만원`;

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-lg)', width: '100%', maxWidth: 360 }}>
      <Slider
        label="월 예산"
        minValue={100}
        maxValue={200}
        step={10}
        defaultValue={150}
        formatValue={won}
        marks={[
          { value: 100, label: '100만원' },
          { value: 150, label: '150만원' },
          { value: 200, label: '200만원' },
        ]}
      />
      <Slider<[number, number]> label="가격" maxValue={50} defaultValue={[10, 30]} formatValue={won} />
    </div>
  );
}
