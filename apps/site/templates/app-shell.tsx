'use client';

import { useState } from 'react';
import { Badge, Banner, Card, CardBody, CardMedia, CardMeta, CardTitle, EmptyState, IconButton, List, ListItem, TabBar, Tag, TagGroup, TopBar } from '@otbon/react';
import { Bell, ChatCircle, Heart, House, MagnifyingGlass, Receipt, User } from '@phosphor-icons/react';
import styles from './app-shell.module.css';

// 사진 자리(실제 이미지로 바꿔 쓴다)
const photo = (hue: number) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><rect width="4" height="3" fill="hsl(${hue} 30% 86%)"/><circle cx="2.6" cy="1.2" r=".5" fill="hsl(${hue} 30% 74%)"/><path d="M0 3 1.4 1.6 2.6 2.6 3.2 2.1 4 3z" fill="hsl(${hue} 25% 66%)"/></svg>`)}`;

const PRODUCTS = [
  { id: '1', name: '구스 이불 세트', price: '129,000원', shop: '포근상회', hue: 30 },
  { id: '2', name: '메모리폼 베개', price: '39,000원', shop: '잠드는집', hue: 200 },
  { id: '3', name: '린넨 커튼 2장', price: '64,000원', shop: '바람결', hue: 120 },
  { id: '4', name: '수납 바구니 3종', price: '18,900원', shop: '정리상점', hue: 280 },
];

const TABS = [
  { id: 'home', label: '홈', icon: <House />, iconSelected: <House weight="fill" /> },
  { id: 'liked', label: '찜', icon: <Heart />, iconSelected: <Heart weight="fill" /> },
  { id: 'orders', label: '주문', icon: <Receipt />, iconSelected: <Receipt weight="fill" /> },
  { id: 'chat', label: '채팅', icon: <ChatCircle />, iconSelected: <ChatCircle weight="fill" />, badge: 3 },
  { id: 'my', label: '마이', icon: <User />, iconSelected: <User weight="fill" /> },
];

function Home() {
  return (
    <>
      <Banner tone="info" title="오늘 주문하면 내일 도착해요" description="오후 2시까지 결제한 주문만" />
      <TagGroup label="카테고리" selectionMode="single" defaultSelectedKeys={['all']} disallowEmptySelection>
        <Tag id="all">전체</Tag>
        <Tag id="bed">침구</Tag>
        <Tag id="curtain">커튼</Tag>
        <Tag id="storage">수납</Tag>
        <Tag id="light">조명</Tag>
      </TagGroup>
      <h2 className={styles.heading}>오늘의 추천</h2>
      <ul className={styles.grid}>
        {PRODUCTS.map((p) => (
          <Card key={p.id} as="li" href="#">
            <CardMedia src={photo(p.hue)} alt="" aspectRatio="1 / 1" />
            <CardBody>
              <CardMeta>{p.shop}</CardMeta>
              <CardTitle level={3}>{p.name}</CardTitle>
              <strong className={styles.price}>{p.price}</strong>
            </CardBody>
          </Card>
        ))}
      </ul>
    </>
  );
}

function Orders() {
  return (
    <List aria-label="주문 내역">
      <ListItem title="구스 이불 세트" description="12월 10일 주문 · 129,000원" end={<Badge tone="accent">배송 중</Badge>} href="#" />
      <ListItem title="메모리폼 베개" description="12월 3일 주문 · 39,000원" end={<Badge tone="success">배송 완료</Badge>} href="#" />
      <ListItem title="극세사 러그" description="11월 28일 주문 · 45,000원" end={<Badge>취소</Badge>} href="#" />
    </List>
  );
}

/** 앱 기본 틀: 위 TopBar + 스크롤되는 내용 + 아래 TabBar. 탭마다 내용만 바뀐다 */
export default function AppShell() {
  const [tab, setTab] = useState('home');
  const title = TABS.find((t) => t.id === tab)!.label;

  return (
    <div className={styles.app}>
      <TopBar
        variant="large"
        title={tab === 'home' ? '모아' : title}
        end={
          <>
            <IconButton icon={<MagnifyingGlass />} accessibilityLabel="찾기" />
            <IconButton icon={<Bell />} accessibilityLabel="알림" />
          </>
        }
      />
      <main className={styles.content}>
        {tab === 'home' && <Home />}
        {tab === 'orders' && <Orders />}
        {tab !== 'home' && tab !== 'orders' && <EmptyState icon={TABS.find((t) => t.id === tab)!.icon} title={`아직 ${title} 내역이 없어요`} description="둘러보다 마음에 드는 것을 찾아보세요" />}
      </main>
      <div className={styles.tabBar}>
        <TabBar items={TABS} selectedId={tab} onChange={setTab} onReselect={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
      </div>
    </div>
  );
}
