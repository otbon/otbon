'use client';

import { Carousel } from '@otbon/react';

const slide = (bg: string, text: string) => (
  <div style={{ height: 180, display: 'grid', placeItems: 'center', background: bg, color: '#fff', fontWeight: 700 }}>{text}</div>
);

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-lg)', width: '100%', maxWidth: 400 }}>
      <Carousel label="기획전" indicator="counter">
        {slide('#3b6fd8', '겨울 이불 기획전')}
        {slide('#c2410c', '주방 정리 특가')}
        {slide('#15803d', '반려식물 모음')}
      </Carousel>
      <Carousel label="추천 상품" isPeek>
        {slide('#475569', '추천 1')}
        {slide('#6d28d9', '추천 2')}
        {slide('#0f766e', '추천 3')}
      </Carousel>
    </div>
  );
}
