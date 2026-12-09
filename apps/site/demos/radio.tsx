'use client';

import { Radio, RadioGroup } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ width: '100%', maxWidth: 360 }}>
      <RadioGroup label="배송 방법" defaultValue="normal">
        <Radio value="normal" description="2~3일, 무료">일반 배송</Radio>
        <Radio value="fast" description="내일 도착, 3,000원">빠른 배송</Radio>
        <Radio value="pickup" isDisabled>매장 픽업</Radio>
      </RadioGroup>
    </div>
  );
}
