'use client';

import { Checkbox, CheckboxGroup } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-xl)', width: '100%', maxWidth: 360 }}>
      <div>
        <Checkbox defaultSelected>(필수) 이용약관 동의</Checkbox>
        <Checkbox description="할인·이벤트 소식을 문자로 받아요">(선택) 혜택 알림</Checkbox>
        <Checkbox isDisabled>비활성</Checkbox>
      </div>
      <CheckboxGroup label="관심 굿즈" defaultValue={['photo']} orientation="horizontal">
        <Checkbox value="album">앨범</Checkbox>
        <Checkbox value="photo">포토카드</Checkbox>
        <Checkbox value="doll">인형</Checkbox>
      </CheckboxGroup>
    </div>
  );
}
