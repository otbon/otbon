'use client';

import { Divider, Switch } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ width: '100%', maxWidth: 375, background: 'var(--ob-color-bg-surface)' }}>
      <div style={{ padding: '0 var(--ob-space-lg)' }}>
        <Switch description="밤 9시~아침 8시">야간 알림</Switch>
      </div>
      <Divider inset="lg" />
      <div style={{ padding: '0 var(--ob-space-lg)' }}>
        <Switch>마케팅 알림</Switch>
      </div>
      <Divider variant="thick" />
      <div style={{ padding: '0 var(--ob-space-lg)' }}>
        <Switch>위치 기반 추천</Switch>
      </div>
    </div>
  );
}
