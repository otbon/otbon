'use client';

import { Select } from '@otbon/react';

const REGIONS = [
  { value: 'seoul', label: '서울' },
  { value: 'busan', label: '부산' },
  { value: 'daegu', label: '대구' },
  { value: 'jeju', label: '제주', isDisabled: true },
];

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-lg)', width: '100%', maxWidth: 360 }}>
      <Select label="지역" options={REGIONS} description="배송지 기준이에요" />
      <Select label="지역" options={REGIONS} errorMessage="지역을 골라 주세요" isRequired />
    </div>
  );
}
