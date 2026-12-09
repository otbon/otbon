'use client';

import { Switch } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-xs)', width: '100%', maxWidth: 360 }}>
      <Switch description="새 댓글과 좋아요를 알려 드려요" defaultSelected>
        알림 받기
      </Switch>
      <Switch>마케팅 알림</Switch>
      <Switch isDisabled>비활성</Switch>
    </div>
  );
}
