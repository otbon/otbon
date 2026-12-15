'use client';

import { useState } from 'react';
import { Avatar, Badge, Button, IconButton, Menu, Pagination, SearchField, SegmentedControl, SideNav, Table } from '@otbon/react';
import { Bell, ChartBar, Gear, House, Package, Receipt, Storefront } from '@phosphor-icons/react';
import styles from './dashboard.module.css';

type Status = '결제 완료' | '배송 중' | '배송 완료' | '취소';
type Order = { id: string; no: string; name: string; buyer: string; status: Status; price: number };

const TONE = { '결제 완료': 'warning', '배송 중': 'accent', '배송 완료': 'success', 취소: 'neutral' } as const;

const ORDERS: Order[] = [
  { id: '1', no: '20261210-0142', name: '구스 이불 세트 Q', buyer: '김*진', status: '결제 완료', price: 129000 },
  { id: '2', no: '20261210-0139', name: '메모리폼 베개', buyer: '이*호', status: '배송 중', price: 39000 },
  { id: '3', no: '20261210-0131', name: '수납 바구니 3종', buyer: '박*연', status: '배송 중', price: 18900 },
  { id: '4', no: '20261209-0127', name: '린넨 커튼 2장', buyer: '최*아', status: '배송 완료', price: 64000 },
  { id: '5', no: '20261209-0120', name: '극세사 러그', buyer: '정*우', status: '취소', price: 45000 },
];

const PERIODS = {
  today: { label: '오늘', sales: 1284000, orders: 23, visitors: 1920, bars: [3, 5, 2, 6, 8, 4, 7] },
  week: { label: '이번 주', sales: 8420000, orders: 151, visitors: 12480, bars: [5, 7, 6, 9, 8, 10, 6] },
  month: { label: '이번 달', sales: 31600000, orders: 602, visitors: 48200, bars: [6, 8, 7, 9, 10, 9, 11] },
};
type Period = keyof typeof PERIODS;
const DAYS = ['월', '화', '수', '목', '금', '토', '일'];

const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;

/** 대시보드: 왼쪽 메뉴 + 위 머리글 + 요약 숫자 + 막대 그래프 + 최근 주문 표 */
export default function Dashboard() {
  const [period, setPeriod] = useState<Period>('today');
  const [page, setPage] = useState('home');
  const p = PERIODS[period];
  const max = Math.max(...p.bars);

  return (
    <div className={styles.layout}>
      <aside className={styles.side}>
        <a className={styles.logo} href="#">
          모아 스토어
        </a>
        <SideNav
          currentId={page}
          onNavigate={setPage}
          sections={[
            {
              id: 'main',
              items: [
                { id: 'home', label: '홈', icon: <House /> },
                { id: 'orders', label: '주문', icon: <Receipt /> },
                { id: 'products', label: '상품', icon: <Package />, items: [{ id: 'list', label: '상품 목록' }, { id: 'stock', label: '재고' }] },
                { id: 'stats', label: '통계', icon: <ChartBar /> },
              ],
            },
            { id: 'store', title: '가게', items: [{ id: 'channels', label: '판매 채널', icon: <Storefront /> }, { id: 'settings', label: '설정', icon: <Gear /> }] },
          ]}
        />
      </aside>

      <div className={styles.body}>
        <header className={styles.header}>
          <SearchField label="주문·상품 찾기" placeholder="주문 번호, 상품 이름으로 찾아보세요" className={styles.search} />
          <div className={styles.headerEnd}>
            <IconButton icon={<Bell />} accessibilityLabel="알림" variant="ghost" />
            <Menu
              label="계정"
              trigger={
                <button className={styles.account} aria-label="계정 메뉴">
                  <Avatar name="김옷본" size="sm" isDecorative />
                </button>
              }
              placement="bottom end"
              items={[
                { id: 'profile', label: '내 정보' },
                { id: 'logout', label: '로그아웃', isDanger: true },
              ]}
            />
          </div>
        </header>

        <main className={styles.main}>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>홈</h1>
            <SegmentedControl
              label="기간"
              size="sm"
              isFitContent
              value={period}
              onChange={(v) => setPeriod(v as Period)}
              items={(Object.keys(PERIODS) as Period[]).map((k) => ({ id: k, label: PERIODS[k].label }))}
            />
          </div>

          <dl className={styles.kpis}>
            <div className={styles.kpi}>
              <dt>매출</dt>
              <dd>{won(p.sales)}</dd>
            </div>
            <div className={styles.kpi}>
              <dt>주문</dt>
              <dd>{p.orders.toLocaleString('ko-KR')}건</dd>
            </div>
            <div className={styles.kpi}>
              <dt>방문</dt>
              <dd>{p.visitors.toLocaleString('ko-KR')}명</dd>
            </div>
            <div className={styles.kpi}>
              <dt>보낼 주문</dt>
              <dd>
                7건 <Badge tone="danger">2건 늦음</Badge>
              </dd>
            </div>
          </dl>

          <section className={styles.panel} aria-labelledby="chart-title">
            <div className={styles.panelHead}>
              <h2 id="chart-title" className={styles.panelTitle}>
                요일별 주문
              </h2>
            </div>
            <ul className={styles.chart} aria-label={`${p.label} 요일별 주문`}>
              {p.bars.map((v, i) => (
                <li key={DAYS[i]} className={styles.barItem}>
                  <span className={styles.bar} style={{ height: `${(v / max) * 100}%` }} aria-label={`${DAYS[i]}요일 ${v}건`} />
                  <span className={styles.barLabel} aria-hidden="true">
                    {DAYS[i]}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.panel} aria-labelledby="orders-title">
            <div className={styles.panelHead}>
              <h2 id="orders-title" className={styles.panelTitle}>
                최근 주문
              </h2>
              <Button size="sm" variant="outline">
                엑셀 받기
              </Button>
            </div>
            <Table
              label="최근 주문"
              columns={[
                { key: 'no', label: '주문 번호', width: 150 },
                { key: 'name', label: '상품', isRowHeader: true },
                { key: 'buyer', label: '주문한 분', width: 100 },
                { key: 'status', label: '상태', width: 110, render: (o: Order) => <Badge tone={TONE[o.status]}>{o.status}</Badge> },
                { key: 'price', label: '금액', width: 120, align: 'end', render: (o: Order) => won(o.price) },
              ]}
              rows={ORDERS}
            />
            <Pagination pageCount={12} defaultValue={1} className={styles.pagination} />
          </section>
        </main>
      </div>
    </div>
  );
}
