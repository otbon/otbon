'use client';

import { Heart, House, MapTrifold, User } from '@phosphor-icons/react';
import { useState } from 'react';
import { TabBar } from '@otbon/react';

const LABELS: Record<string, string> = { home: '홈', map: '지도', like: '찜', my: '마이' };

export default function Demo() {
  const [id, setId] = useState('home');
  return (
    <div style={{ width: '100%', maxWidth: 375, border: 'var(--ob-border-width-1) solid var(--ob-color-border-subtle)', borderRadius: 'var(--ob-radius-card)', overflow: 'hidden', background: 'var(--ob-color-bg-surface)' }}>
      <div style={{ height: 120, display: 'grid', placeItems: 'center', color: 'var(--ob-color-fg-tertiary)' }}>{LABELS[id]} 화면</div>
      <TabBar
        selectedId={id}
        onChange={setId}
        items={[
          { id: 'home', label: '홈', icon: <House />, iconSelected: <House weight="fill" /> },
          { id: 'map', label: '지도', icon: <MapTrifold />, iconSelected: <MapTrifold weight="fill" /> },
          { id: 'like', label: '찜', icon: <Heart />, iconSelected: <Heart weight="fill" />, badge: 3 },
          { id: 'my', label: '마이', icon: <User />, iconSelected: <User weight="fill" /> },
        ]}
      />
    </div>
  );
}
