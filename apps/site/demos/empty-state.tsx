'use client';

import { Heart } from '@phosphor-icons/react';
import { Button, EmptyState } from '@otbon/react';

export default function Demo() {
  return (
    <EmptyState
      icon={<Heart />}
      title="아직 찜한 굿즈가 없어요"
      description="마음에 드는 굿즈에 ♡를 눌러 보세요"
      action={
        <Button variant="secondary" size="sm">
          둘러보기
        </Button>
      }
    />
  );
}
