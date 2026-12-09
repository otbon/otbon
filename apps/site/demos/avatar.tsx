'use client';

import { Avatar, AvatarGroup } from '@otbon/react';

export default function Demo() {
  return (
    <>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <Avatar key={s} size={s} name="옷본" />
      ))}
      <Avatar size="lg" />
      <Avatar size="lg" shape="square" name="상점" />
      <AvatarGroup accessibilityLabel="참여자 6명" max={4}>
        {['가', '나', '다', '라', '마', '바'].map((n) => (
          <Avatar key={n} name={n} isDecorative />
        ))}
      </AvatarGroup>
    </>
  );
}
