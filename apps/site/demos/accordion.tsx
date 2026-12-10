'use client';

import { Accordion } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ width: '100%', maxWidth: 480 }}>
      <Accordion
        defaultExpandedKeys={['a']}
        items={[
          { id: 'a', title: '배송은 얼마나 걸려요?', content: '주문 후 평일 기준 2~3일이 걸려요.' },
          { id: 'b', title: '교환이나 반품을 할 수 있나요?', description: '받은 날부터 7일 이내', content: '상품을 받은 날부터 7일 안에 신청할 수 있어요.' },
          { id: 'c', title: '해외로도 보내 주나요?', content: '아직 준비 중이에요.', isDisabled: true },
        ]}
      />
    </div>
  );
}
