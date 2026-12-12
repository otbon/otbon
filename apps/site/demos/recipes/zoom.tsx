'use client';

import { Card, CardBody, CardMedia, CardTitle } from '@otbon/react';

// 저작권 걱정 없는 단색 이미지
const img = (hue: number) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="hsl(${hue} 45% 80%)"/><circle cx="20" cy="20" r="9" fill="hsl(${hue} 45% 60%)"/></svg>`)}`;

const BREADS = [
  { title: '모카빵', hue: 30 },
  { title: '쑥 식빵', hue: 110 },
];

export default function Demo() {
  return (
    <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 160px))', gap: 'var(--ob-space-lg)', margin: 0, padding: 0, listStyle: 'none' }}>
      {BREADS.map((b) => (
        <Card key={b.title} as="li" href="#" data-recipe="zoom">
          <CardMedia src={img(b.hue)} />
          <CardBody>
            <CardTitle>{b.title}</CardTitle>
          </CardBody>
        </Card>
      ))}
    </ul>
  );
}
