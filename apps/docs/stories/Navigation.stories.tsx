import { Bell, Heart, House, MagnifyingGlass, MapTrifold, User, DotsThree } from '@phosphor-icons/react';
import { useState } from 'react';
import { IconButton, TabBar, TabPanel, Tabs, TextButton, TopBar } from '@otbon/react';
import preview from '../.storybook/preview';

const meta = preview.meta({ title: '탐색/모음', parameters: { controls: { disable: true } } });

const phone = { width: 375, border: '1px solid var(--ob-color-border-subtle)', borderRadius: 16, overflow: 'hidden', background: 'var(--ob-color-bg-surface)' } as const;

export const TopBarStory = meta.story({
  name: 'TopBar',
  render: () => (
    <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fill, 375px)' }}>
      <div style={phone}>
        <TopBar title="주문 내역" start="back" onBack={() => {}} end={<IconButton icon={<MagnifyingGlass />} accessibilityLabel="검색" size="lg" />} />
      </div>
      <div style={phone}>
        <TopBar title="프로필 수정" start="close" onBack={() => {}} end={<TextButton variant="neutral">완료</TextButton>} />
      </div>
      <div style={{ ...phone, height: 240, overflowY: 'auto' }}>
        <TopBar title="설정" variant="large" end={<IconButton icon={<Bell />} accessibilityLabel="알림" size="lg" />} />
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i} style={{ margin: 0, padding: '12px 16px' }}>스크롤하면 큰 제목이 막대 안으로 들어가고 아래 선이 생긴다 {i + 1}</p>
        ))}
      </div>
    </div>
  ),
});

function TabBarDemo() {
  const [id, setId] = useState('home');
  return (
    <div style={phone}>
      <div style={{ height: 120, display: 'grid', placeItems: 'center', color: 'var(--ob-color-fg-tertiary)' }}>{id}</div>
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

export const TabBarStory = meta.story({ name: 'TabBar', render: () => <TabBarDemo /> });

export const TabsStory = meta.story({
  name: 'Tabs',
  render: () => (
    <div style={{ display: 'grid', gap: 32 }}>
      <div style={phone}>
        <Tabs items={[{ id: 'info', label: '정보' }, { id: 'review', label: '리뷰', count: 128 }, { id: 'qna', label: '문의' }]} accessibilityLabel="상품">
          <TabPanel id="info"><p style={{ padding: 16, margin: 0 }}>정보</p></TabPanel>
          <TabPanel id="review"><p style={{ padding: 16, margin: 0 }}>리뷰</p></TabPanel>
          <TabPanel id="qna"><p style={{ padding: 16, margin: 0 }}>문의</p></TabPanel>
        </Tabs>
      </div>
      <div style={phone}>
        <Tabs
          variant="scrollable"
          size="sm"
          accessibilityLabel="카테고리"
          items={['전체', '포토카드', '앨범', '응원봉', '키링', '인형', '포스터', '의류'].map((l, i) => ({ id: String(i), label: l, isDisabled: l === '의류' }))}
        />
      </div>
      <div style={phone}>
        <TopBar title="굿즈 상세" start="back" onBack={() => {}} end={<IconButton icon={<DotsThree weight="bold" />} accessibilityLabel="더 보기" size="lg" />} />
        <Tabs items={[{ id: 'a', label: '게시글' }, { id: 'b', label: '댓글' }]} accessibilityLabel="프로필" />
      </div>
    </div>
  ),
});
