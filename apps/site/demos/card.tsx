'use client';

import { Heart } from '@phosphor-icons/react';
import { Card, CardBody, CardMedia, CardMeta, CardTitle, IconButton } from '@otbon/react';

// 저작권 걱정 없는 단색 이미지
const img = (hue: number) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><rect width="4" height="4" fill="hsl(${hue} 40% 82%)"/></svg>`)}`;

const GOODS = [
  { title: '시즌 포토카드 세트 A', price: '12,000원', meta: '역삼동 · 3분 전', hue: 20 },
  { title: '정규 3집 앨범(랜덤)', price: '18,500원', meta: '성수동 · 12분 전', hue: 210 },
];

export default function Demo() {
  return (
    <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 160px))', gap: 'var(--ob-space-lg)', margin: 0, padding: 0, listStyle: 'none' }}>
      {GOODS.map((g) => (
        <Card key={g.title} as="li" href="#">
          <CardMedia src={img(g.hue)}>
            <span style={{ position: 'absolute', right: 4, bottom: 4 }}>
              <IconButton size="sm" icon={<Heart />} selectedIcon={<Heart weight="fill" />} accessibilityLabel="찜하기" defaultSelected={false} />
            </span>
          </CardMedia>
          <CardBody>
            <CardTitle>{g.title}</CardTitle>
            <strong>{g.price}</strong>
            <CardMeta>{g.meta}</CardMeta>
          </CardBody>
        </Card>
      ))}
    </ul>
  );
}
