'use client';

import { Banner, TextButton } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-md)', width: '100%', maxWidth: 420 }}>
      <Banner tone="info" title="점검 안내" description="오늘 밤 2시부터 30분 동안 쓸 수 없어요" onClose={() => {}} />
      <Banner tone="success" title="본인 인증을 마쳤어요" />
      <Banner tone="warning" title="저장 공간이 거의 찼어요" action={<TextButton size="sm">정리하기</TextButton>} />
      <Banner tone="danger" title="결제에 실패했어요" description="카드 정보를 확인해 주세요" />
    </div>
  );
}
