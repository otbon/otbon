'use client';

import { Bell, CaretRight, Gear, Package } from '@phosphor-icons/react';
import { Badge, List, ListItem } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ width: '100%', maxWidth: 375, background: 'var(--ob-color-bg-surface)' }}>
      <List aria-label="설정">
        <ListItem title="알림" description="새 댓글과 좋아요" start={<Bell />} href="#" />
        <ListItem title="주문 내역" start={<Package />} href="#" end={<Badge variant="count" count={2} />} />
        <ListItem title="언어" start={<Gear />} end={<>한국어<CaretRight /></>} onPress={() => {}} />
        <ListItem title="버전" end="1.2.0" />
      </List>
    </div>
  );
}
