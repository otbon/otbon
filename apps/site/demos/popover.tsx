'use client';

import { Button, Popover, TextButton } from '@otbon/react';

export default function Demo() {
  return (
    <Popover
      trigger={
        <Button variant="secondary" size="sm">
          수수료 안내
        </Button>
      }
      title="송금 수수료"
      description="한 달에 10번까지 무료예요. 그 뒤로는 건당 500원이 붙어요."
      actions={<TextButton size="sm">자세히 보기</TextButton>}
      hasCloseButton
    />
  );
}
