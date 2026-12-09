import { Bell, CaretRight, Gear, Heart, Package } from '@phosphor-icons/react';
import { Avatar, AvatarGroup, Badge, Card, CardBody, CardMedia, CardMeta, CardTitle, Divider, IconButton, List, ListItem, Switch, Tag, TagGroup } from '@otbon/react';
import preview from '../.storybook/preview';

const meta = preview.meta({ title: '표시/모음', parameters: { controls: { disable: true } } });

// 저작권 걱정 없는 단색 이미지
const img = (hue: number) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><rect width="4" height="4" fill="hsl(${hue} 40% 82%)"/></svg>`)}`;

export const BadgeStory = meta.story({
  name: 'Badge',
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <div className="sb-row">
        {(['neutral', 'accent', 'success', 'warning', 'danger', 'info'] as const).map((t) => (
          <Badge key={t} tone={t}>{{ neutral: '품절', accent: '할인', success: '배송 중', warning: '마감 임박', danger: '취소', info: '예약' }[t]}</Badge>
        ))}
      </div>
      <div className="sb-row">
        <Badge variant="count" count={3} />
        <Badge variant="count" count={27} />
        <Badge variant="count" count={128} />
        <Badge variant="dot" />
        <span style={{ position: 'relative', display: 'inline-flex' }}>
          <IconButton icon={<Bell />} accessibilityLabel="알림, 새 알림 3개" />
          <span style={{ position: 'absolute', top: 2, right: 0 }}>
            <Badge variant="count" count={3} isOutlined />
          </span>
        </span>
      </div>
    </div>
  ),
});

export const TagStory = meta.story({
  name: 'Tag',
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 420 }}>
      <TagGroup label="종류" selectionMode="single" defaultSelectedKeys={['all']} disallowEmptySelection>
        {['전체', '앨범', '포토카드', '시즌그리팅', '인형'].map((t, i) => (
          <Tag key={t} id={i === 0 ? 'all' : t}>{t}</Tag>
        ))}
      </TagGroup>
      <TagGroup label="관심사" isLabelVisible onRemove={() => {}}>
        <Tag id="a">포카</Tag>
        <Tag id="b">앨범</Tag>
      </TagGroup>
      <TagGroup label="해시태그">
        <Tag id="h1" href="#">#시즌그리팅</Tag>
        <Tag id="h2" href="#" icon={<Heart />}>찜 많은</Tag>
      </TagGroup>
    </div>
  ),
});

export const AvatarStory = meta.story({
  name: 'Avatar',
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <div className="sb-row">
        {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
          <Avatar key={s} size={s} name="옷본" />
        ))}
        <Avatar size="lg" />
        <Avatar size="lg" src={img(200)} name="파랑" />
        <Avatar size="lg" shape="square" name="상점" />
      </div>
      <AvatarGroup accessibilityLabel="참여자 6명" max={4}>
        {['가', '나', '다', '라', '마', '바'].map((n, i) => (
          <Avatar key={n} name={n} src={i % 2 ? img(i * 50) : undefined} isDecorative />
        ))}
      </AvatarGroup>
    </div>
  ),
});

const GOODS = [
  { t: '시즌 포토카드 세트 A', p: '12,000원', m: '역삼동 · 3분 전', h: 20 },
  { t: '정규 3집 앨범(랜덤)', p: '18,500원', m: '성수동 · 12분 전', h: 210 },
  { t: '2027 시즌그리팅', p: '35,000원', m: '합정동 · 1시간 전', h: 300 },
  { t: '팬미팅 한정 포토카드', p: '8,000원', m: '망원동 · 2시간 전', h: 120 },
];

export const CardStory = meta.story({
  name: 'Card',
  render: () => (
    <div style={{ display: 'grid', gap: 32 }}>
      <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, maxWidth: 720, margin: 0, padding: 0, listStyle: 'none' }}>
        {GOODS.map((g) => (
          <Card key={g.t} as="li" href="#">
            <CardMedia src={img(g.h)}>
              <span style={{ position: 'absolute', right: 4, bottom: 4 }}>
                <IconButton size="sm" icon={<Heart />} selectedIcon={<Heart weight="fill" />} accessibilityLabel="찜하기" defaultSelected={false} />
              </span>
            </CardMedia>
            <CardBody>
              <CardTitle>{g.t}</CardTitle>
              <strong style={{ fontSize: 14 }}>{g.p}</strong>
              <CardMeta>{g.m}</CardMeta>
            </CardBody>
          </Card>
        ))}
      </ul>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, maxWidth: 720 }}>
        {(['outline', 'elevated', 'filled'] as const).map((v) => (
          <Card key={v} variant={v} onPress={() => {}}>
            <CardBody>
              <CardTitle>{v}</CardTitle>
              <CardMeta>이번 달 주문 3건</CardMeta>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  ),
});

export const ListStory = meta.story({
  name: 'ListItem · Divider',
  render: () => (
    <div style={{ maxWidth: 375, background: 'var(--ob-color-bg-surface)' }}>
      <List aria-label="설정">
        <ListItem title="알림" description="새 댓글과 좋아요" start={<Bell />} href="#" />
        <ListItem title="주문 내역" start={<Package />} href="#" end={<Badge variant="count" count={2} />} />
        <ListItem title="언어" start={<Gear />} end={<>한국어<CaretRight /></>} onPress={() => {}} />
        <ListItem title="김옷본" description="오늘 오후 3:12 · 포토카드 거래 문의가 왔어요. 내일 직거래 가능할까요?" start={<Avatar name="김옷본" isDecorative />} href="#" isSelected />
        <ListItem title="버전" end="1.2.0" />
        <ListItem title="회원 탈퇴" isDisabled onPress={() => {}} />
      </List>
      <Divider variant="thick" />
      <div style={{ padding: '0 16px' }}>
        <Switch description="밤 9시~아침 8시">야간 알림</Switch>
      </div>
      <Divider inset="lg" />
      <div style={{ padding: '0 16px' }}>
        <Switch>마케팅 알림</Switch>
      </div>
    </div>
  ),
});
