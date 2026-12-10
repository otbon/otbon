'use client';

import { OtpField } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-lg)' }}>
      <OtpField label="인증번호" description="문자로 받은 6자리를 입력해 주세요" />
      <OtpField label="인증번호" defaultValue="4829" errorMessage="번호가 맞지 않아요" />
    </div>
  );
}
