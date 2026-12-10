'use client';

import { useState } from 'react';
import { Table } from '@otbon/react';

type Order = { id: string; name: string; status: string; price: number };

const orders: Order[] = [
  { id: '1', name: '구스 이불 세트', status: '배송 중', price: 129000 },
  { id: '2', name: '메모리폼 베개', status: '배송 완료', price: 39000 },
  { id: '3', name: '수납 바구니 3종', status: '취소', price: 18900 },
];

export default function Demo() {
  const [sort, setSort] = useState<{ column: string; direction: 'ascending' | 'descending' }>({ column: 'price', direction: 'descending' });
  const rows = [...orders].sort((a, b) => (sort.direction === 'ascending' ? a.price - b.price : b.price - a.price));
  return (
    <Table
      label="주문 내역"
      selectionMode="multiple"
      sort={sort}
      onSortChange={setSort}
      columns={[
        { key: 'name', label: '상품', isRowHeader: true },
        { key: 'status', label: '상태' },
        { key: 'price', label: '금액', align: 'end', isSortable: true, render: (r: Order) => `${r.price.toLocaleString('ko-KR')}원` },
      ]}
      rows={rows}
    />
  );
}
