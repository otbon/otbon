'use client';

import { TextArea } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ width: '100%', maxWidth: 360 }}>
      <TextArea label="소개" placeholder="좋아하는 것을 적어 주세요" maxLength={100} description="다른 사람에게 보여요" />
    </div>
  );
}
