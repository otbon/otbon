'use client';

import { SplitButton } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'flex', gap: 'var(--ob-space-md)', flexWrap: 'wrap' }}>
      <SplitButton label="저장" items={[{ id: 'as', label: '다른 이름으로 저장' }, { id: 'draft', label: '임시 저장' }]} />
      <SplitButton label="내보내기" variant="outline" size="sm" items={[{ id: 'pdf', label: 'PDF' }, { id: 'png', label: '이미지' }]} />
    </div>
  );
}
