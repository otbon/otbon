'use client';

import { SearchField } from '@otbon/react';
import { useState } from 'react';

export default function Demo() {
  const [q, setQ] = useState('');
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-md)', width: '100%', maxWidth: 360 }}>
      <SearchField value={q} onChange={setQ} onCancel={() => setQ('')} placeholder="굿즈, 장소를 검색해 보세요" />
      <SearchField defaultValue="응원봉" isDisabled />
    </div>
  );
}
