'use client';

import { MagnifyingGlass } from '@phosphor-icons/react';
import { TextField } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-lg)', width: '100%', maxWidth: 360 }}>
      <TextField label="이메일" type="email" placeholder="example@mail.com" description="로그인할 때 써요" isRequired />
      <TextField label="닉네임" defaultValue="옷본" errorMessage="이미 쓰는 닉네임이에요" maxLength={10} />
      <TextField label="가격" iconEnd="원" inputMode="numeric" defaultValue="12,000" size="lg" />
      <TextField label="검색" isLabelHidden variant="search" iconStart={<MagnifyingGlass />} placeholder="굿즈 이름으로 찾기" isClearable />
    </div>
  );
}
