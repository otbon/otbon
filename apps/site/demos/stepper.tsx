'use client';

import { Stepper } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-xl)', width: '100%', maxWidth: 400 }}>
      <Stepper steps={[{ label: '약관 동의' }, { label: '본인 인증' }, { label: '정보 입력' }, { label: '가입 완료' }]} currentIndex={1} />
      <Stepper
        orientation="vertical"
        currentIndex={1}
        steps={[
          { label: '주문 접수', description: '12월 10일 오후 2:14' },
          { label: '배송 준비', description: '판매자가 상품을 포장하고 있어요' },
          { label: '배송 중' },
        ]}
      />
    </div>
  );
}
