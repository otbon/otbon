'use client';

import { Bell, Heart } from '@phosphor-icons/react';
import { Badge, Button, Card, CardBody, CardMeta, CardTitle, IconButton, Switch, Tag, TagGroup, TextField, toast } from '@otbon/react';

/** 첫 화면 견본. 위쪽에서 테마를 바꾸면 같은 컴포넌트가 다른 브랜드의 옷을 입는다 */
export function Showcase() {
  return (
    <div className="showcase">
      <Card variant="outline">
        <CardBody>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <CardTitle level={2}>시즌 포토카드 세트</CardTitle>
            <Badge tone="accent">할인</Badge>
          </div>
          <CardMeta>역삼동 · 3분 전</CardMeta>
          <TagGroup label="옵션" selectionMode="single" defaultSelectedKeys={['a']} disallowEmptySelection>
            <Tag id="a">A 세트</Tag>
            <Tag id="b">B 세트</Tag>
            <Tag id="c">전체</Tag>
          </TagGroup>
          <TextField label="받는 분" placeholder="이름을 입력하세요" size="lg" />
          <Switch defaultSelected>포장해 주세요</Switch>
          <div style={{ display: 'flex', gap: 'var(--ob-space-xs)' }}>
            <IconButton icon={<Heart />} selectedIcon={<Heart weight="fill" />} accessibilityLabel="찜하기" variant="outline" size="lg" defaultSelected={false} />
            <IconButton icon={<Bell />} accessibilityLabel="입고 알림" variant="outline" size="lg" />
            <Button size="lg" isFullWidth onPress={() => toast.show({ message: '장바구니에 담았어요', icon: 'success' })}>
              장바구니 담기
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
