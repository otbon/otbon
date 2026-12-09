'use client';

import { Bell, MagnifyingGlass } from '@phosphor-icons/react';
import { IconButton, TextButton, TopBar } from '@otbon/react';

const phone = { width: '100%', maxWidth: 375, border: 'var(--ob-border-width-1) solid var(--ob-color-border-subtle)', borderRadius: 'var(--ob-radius-card)', overflow: 'hidden', background: 'var(--ob-color-bg-surface)' };

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-lg)', width: '100%', justifyItems: 'center' }}>
      <div style={phone}>
        <TopBar title="주문 내역" start="back" onBack={() => {}} end={<IconButton icon={<MagnifyingGlass />} accessibilityLabel="검색" size="lg" variant="ghost" />} />
      </div>
      <div style={phone}>
        <TopBar title="프로필 수정" start="close" onBack={() => {}} end={<TextButton variant="neutral">완료</TextButton>} />
      </div>
      <div style={phone}>
        <TopBar title="설정" variant="large" end={<IconButton icon={<Bell />} accessibilityLabel="알림" size="lg" variant="ghost" />} />
      </div>
    </div>
  );
}
