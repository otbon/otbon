'use client';

import { useState } from 'react';
import { Button, Dialog } from '@otbon/react';

export default function Demo() {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [dangerOpen, setDangerOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onPress={() => setConfirmOpen(true)}>
        로그아웃
      </Button>
      <Dialog isOpen={confirmOpen} onOpenChange={setConfirmOpen} title="로그아웃할까요?" confirmLabel="로그아웃" />
      <Button variant="danger" onPress={() => setDangerOpen(true)}>
        글 삭제
      </Button>
      <Dialog
        isOpen={dangerOpen}
        onOpenChange={setDangerOpen}
        variant="danger"
        title="글을 삭제할까요?"
        description="삭제한 글은 되돌릴 수 없어요."
        confirmLabel="삭제"
        onConfirm={() => new Promise((resolve) => setTimeout(resolve, 1000))}
      />
    </>
  );
}
