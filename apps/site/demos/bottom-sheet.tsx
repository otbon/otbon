'use client';

import { useState } from 'react';
import { BottomSheet, Button, Checkbox, CheckboxGroup, List, ListItem } from '@otbon/react';

export default function Demo() {
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onPress={() => setSortOpen(true)}>
        정렬
      </Button>
      <BottomSheet isOpen={sortOpen} onOpenChange={setSortOpen} title="정렬">
        <List>
          {['최신순', '인기순', '낮은 가격순', '높은 가격순'].map((t) => (
            <ListItem key={t} title={t} onPress={() => setSortOpen(false)} />
          ))}
        </List>
      </BottomSheet>
      <Button variant="secondary" onPress={() => setFilterOpen(true)}>
        필터
      </Button>
      <BottomSheet
        isOpen={filterOpen}
        onOpenChange={setFilterOpen}
        title="필터"
        showClose
        footer={
          <>
            <Button variant="neutral" size="lg">
              초기화
            </Button>
            <Button size="lg" onPress={() => setFilterOpen(false)}>
              적용
            </Button>
          </>
        }
      >
        <CheckboxGroup label="상태">
          <Checkbox value="new">새 상품</Checkbox>
          <Checkbox value="used">중고</Checkbox>
          <Checkbox value="sale">할인 중</Checkbox>
        </CheckboxGroup>
      </BottomSheet>
    </>
  );
}
