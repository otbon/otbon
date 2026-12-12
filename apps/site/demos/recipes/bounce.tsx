'use client';

import { Heart } from '@phosphor-icons/react';
import { useState } from 'react';
import { Badge, Button, IconButton } from '@otbon/react';

// 누르고 떼 보세요. 담기를 누르면 배지가 튕기며 나타나요
export default function Demo() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--ob-space-lg)' }}>
      <IconButton icon={<Heart />} selectedIcon={<Heart weight="fill" />} defaultSelected={false} accessibilityLabel="찜하기" data-recipe="bounce" />
      <Button data-recipe="bounce" onPress={() => setCount((n) => n + 1)}>
        담기
      </Button>
      {count > 0 && (
        <Badge key={count}>
          <span data-recipe="bounce" data-recipe-appear style={{ display: 'inline-block' }}>
            {count}
          </span>
        </Badge>
      )}
    </div>
  );
}
