'use client';

import { useState } from 'react';
import { SideNav } from '@otbon/react';

export default function Demo() {
  const [current, setCurrent] = useState('flow');
  return (
    <SideNav
      currentId={current}
      onNavigate={setCurrent}
      sections={[
        { id: 'main', items: [{ id: 'home', label: '홈' }, { id: 'stats', label: '통계' }] },
        {
          id: 'pay',
          title: '결제',
          items: [
            { id: 'guide', label: '결제 연동하기', items: [{ id: 'flow', label: '결제 흐름' }, { id: 'admin', label: '어드민 설정' }] },
            { id: 'settings', label: '설정' },
          ],
        },
      ]}
    />
  );
}
