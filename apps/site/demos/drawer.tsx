'use client';

import { Button, Drawer, TextButton } from '@otbon/react';
import { useState } from 'react';

export default function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onPress={() => setOpen(true)}>
        전체 메뉴 열기
      </Button>
      <Drawer isOpen={open} onOpenChange={setOpen} title="전체 메뉴" footer={<Button variant="secondary">로그아웃</Button>}>
        <div style={{ display: 'grid', justifyItems: 'start', padding: '0 20px' }}>
          <TextButton>주문 내역</TextButton>
          <TextButton>찜</TextButton>
          <TextButton>설정</TextButton>
        </div>
      </Drawer>
    </>
  );
}
