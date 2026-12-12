'use client';

import { Card, CardBody, CardMeta, CardTitle } from '@otbon/react';

const WORKS = [
  { title: '덕킵 개편', meta: '웹 · 2026' },
  { title: '동네 빵집 주문', meta: '앱 · 2026' },
];

export default function Demo() {
  return (
    <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 180px))', gap: 'var(--ob-space-lg)', margin: 0, padding: 0, listStyle: 'none' }}>
      {WORKS.map((w) => (
        <Card key={w.title} as="li" variant="outline" href="#" data-recipe="lift">
          <CardBody>
            <CardTitle>{w.title}</CardTitle>
            <CardMeta>{w.meta}</CardMeta>
          </CardBody>
        </Card>
      ))}
    </ul>
  );
}
