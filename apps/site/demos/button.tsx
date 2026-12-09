'use client';

import { ArrowRight, Plus } from '@phosphor-icons/react';
import { Button } from '@otbon/react';

export default function Demo() {
  return (
    <>
      <Button>저장</Button>
      <Button variant="secondary">임시 저장</Button>
      <Button variant="outline" iconStart={<Plus />}>추가</Button>
      <Button variant="ghost">더 보기</Button>
      <Button variant="neutral">취소</Button>
      <Button variant="danger">탈퇴</Button>
      <Button size="lg" iconEnd={<ArrowRight />}>다음</Button>
      <Button size="lg" isPending>결제</Button>
    </>
  );
}
