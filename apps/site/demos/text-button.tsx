'use client';

import { CaretRight } from '@phosphor-icons/react';
import { TextButton } from '@otbon/react';

export default function Demo() {
  return (
    <>
      <TextButton>비밀번호 찾기</TextButton>
      <TextButton variant="neutral">나중에 하기</TextButton>
      <TextButton href="#" iconEnd={<CaretRight />}>공지 전체 보기</TextButton>
      <p style={{ margin: 0, width: '100%', textAlign: 'center' }}>
        가입하면 <TextButton href="#" isInline>서비스 이용약관</TextButton>에 동의한 것으로 봐요.
      </p>
    </>
  );
}
