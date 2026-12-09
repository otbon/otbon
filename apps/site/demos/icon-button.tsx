'use client';

import { BookmarkSimple, Heart, MagnifyingGlass, X } from '@phosphor-icons/react';
import { IconButton } from '@otbon/react';

export default function Demo() {
  return (
    <>
      <IconButton icon={<MagnifyingGlass />} accessibilityLabel="검색" variant="ghost" />
      <IconButton icon={<X />} accessibilityLabel="닫기" variant="outline" />
      <IconButton icon={<Heart />} selectedIcon={<Heart weight="fill" />} accessibilityLabel="찜하기" defaultSelected={false} />
      <IconButton icon={<BookmarkSimple />} selectedIcon={<BookmarkSimple weight="fill" />} accessibilityLabel="저장하기" variant="outline" defaultSelected />
      <IconButton icon={<X />} accessibilityLabel="닫기" isPending />
    </>
  );
}
