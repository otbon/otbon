'use client';

import { Bell } from '@phosphor-icons/react';
import { Badge, IconButton } from '@otbon/react';

export default function Demo() {
  return (
    <>
      <Badge>품절</Badge>
      <Badge tone="accent">할인</Badge>
      <Badge tone="success">배송 중</Badge>
      <Badge tone="warning">마감 임박</Badge>
      <Badge tone="danger">취소</Badge>
      <Badge variant="count" count={27} />
      <span style={{ position: 'relative', display: 'inline-flex' }}>
        <IconButton icon={<Bell />} accessibilityLabel="알림, 새 알림 3개" variant="ghost" />
        <span style={{ position: 'absolute', top: 2, right: 0 }}>
          <Badge variant="count" count={3} isOutlined />
        </span>
      </span>
    </>
  );
}
