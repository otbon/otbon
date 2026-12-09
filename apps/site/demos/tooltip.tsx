'use client';

import { Bell, Gear, Heart } from '@phosphor-icons/react';
import { IconButton, Tooltip } from '@otbon/react';

export default function Demo() {
  return (
    <>
      <Tooltip content="찜하기">
        <IconButton icon={<Heart />} accessibilityLabel="찜하기" variant="ghost" />
      </Tooltip>
      <Tooltip content="알림">
        <IconButton icon={<Bell />} accessibilityLabel="알림" variant="ghost" />
      </Tooltip>
      <Tooltip content="설정" placement="bottom">
        <IconButton icon={<Gear />} accessibilityLabel="설정" variant="ghost" />
      </Tooltip>
    </>
  );
}
