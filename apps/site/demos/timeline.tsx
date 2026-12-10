'use client';

import { Timeline } from '@otbon/react';

export default function Demo() {
  return (
    <Timeline
      label="배송 조회"
      items={[
        { id: '3', title: '배송 출발', description: '서울 송파 배송 기사님이 출발했어요', time: '12월 11일 오전 9:02' },
        { id: '2', title: '집화 처리', time: '12월 10일 오후 6:40' },
        { id: '1', title: '주문 접수', time: '12월 10일 오후 2:14' },
      ]}
    />
  );
}
