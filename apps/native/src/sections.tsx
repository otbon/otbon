import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Accordion, Avatar, AvatarGroup, Badge, Banner, Breadcrumb, Carousel, DatePicker, TimePicker, QuantityPicker, Drawer, Fab, FileUpload, Table, SplitButton, Timeline, Pagination, Popover, OtpField, ProgressBar, Rating, SearchField, SegmentedControl, Slider, Stepper, BottomSheet, Button, Card, CardBody, CardMedia, CardMeta, CardTitle, Checkbox, CheckboxGroup, Dialog, Divider, EmptyState, IconButton, List, ListItem, Menu, Radio, RadioGroup, Select, Skeleton, Spinner, Switch, TabBar, TabPanel, Tabs, Tag, TagGroup, TextArea, TextButton, TextField, Tooltip, TopBar, toast } from '@otbon/react-native';

// 미리보기용 아이콘(Phosphor Heart). size·color를 받는 아이콘 요소 예시
const Heart = ({ size = 20, color = '#000', fill = false }: { size?: number; color?: string; fill?: boolean }) => (
  <Svg viewBox="0 0 256 256" width={size} height={size} fill={color}>
    <Path d={fill ? 'M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z' : 'M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z'} />
  </Svg>
);

function SheetDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onPress={() => setOpen(true)}>시트 열기</Button>
      <BottomSheet isOpen={open} onOpenChange={setOpen} title="필터" footer={[<Button key="r" variant="neutral" size="lg" isFullWidth onPress={() => setOpen(false)}>초기화</Button>, <Button key="a" size="lg" isFullWidth onPress={() => setOpen(false)}>적용</Button>]}>
        <CheckboxGroup label="상태" defaultValue={['new']}>
          <Checkbox value="new">새 상품</Checkbox>
          <Checkbox value="used">중고</Checkbox>
        </CheckboxGroup>
      </BottomSheet>
    </>
  );
}

const Row = ({ children }: { children: ReactNode }) => <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>{children}</View>;

function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onPress={() => setOpen(true)}>확인 창</Button>
      <Dialog isOpen={open} onOpenChange={setOpen} variant="danger" title="글을 삭제할까요?" description="삭제한 글은 되돌릴 수 없어요." confirmLabel="삭제" />
    </>
  );
}

function TabBarDemo() {
  const [id, setId] = useState('home');
  return <TabBar selectedId={id} onChange={setId} items={[{ id: 'home', label: '홈', icon: <Heart /> }, { id: 'map', label: '지도', icon: <Heart /> }, { id: 'like', label: '찜', icon: <Heart />, iconSelected: <Heart fill />, badge: 3 }, { id: 'my', label: '마이', icon: <Heart /> }]} />;
}

function ProgressDemo() {
  const [v, setV] = useState(40);
  return (
    <View style={{ gap: 16 }}>
      <ProgressBar label="업로드" value={v} />
      <ProgressBar label="끝을 모르는 진행" isLabelHidden size="sm" />
      <Row>
        <Button size="sm" variant="secondary" onPress={() => setV((x) => Math.max(0, x - 20))}>-20</Button>
        <Button size="sm" variant="secondary" onPress={() => setV((x) => Math.min(100, x + 20))}>+20</Button>
      </Row>
    </View>
  );
}

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size="sm" variant="secondary" onPress={() => setOpen(true)}>
        전체 메뉴 열기
      </Button>
      <Drawer isOpen={open} onOpenChange={setOpen} title="전체 메뉴">
        <View style={{ paddingHorizontal: 20 }}>
          <TextButton>주문 내역</TextButton>
        </View>
      </Drawer>
    </>
  );
}

const slide = (bg: string) => <View style={{ height: 160, backgroundColor: bg }} />;

const img = 'https://picsum.photos/seed/otbon/400/400';

export const sections: Array<{ title: string; render: () => ReactNode }> = [
  {
    title: 'Button · 변형',
    render: () => (
      <Row>
        {(['primary', 'secondary', 'outline', 'ghost', 'neutral', 'danger'] as const).map((v) => (
          <Button key={v} variant={v}>
            저장하기
          </Button>
        ))}
      </Row>
    ),
  },
  {
    title: 'Button · 크기',
    render: () => (
      <View style={{ gap: 8 }}>
        {(['sm', 'md', 'lg', 'xl'] as const).map((s) => (
          <Row key={s}>
            <Button size={s}>저장</Button>
            <Button size={s} variant="secondary">
              다음
            </Button>
            <Button size={s} isPending>
              결제
            </Button>
            <Button size={s} isDisabled>
              비활성
            </Button>
          </Row>
        ))}
        <Button size="xl" isFullWidth>
          다음
        </Button>
      </View>
    ),
  },
  {
    title: 'IconButton · TextButton',
    render: () => (
      <Row>
        <IconButton icon={<Heart />} selectedIcon={<Heart fill />} accessibilityLabel="찜하기" defaultSelected={false} />
        <IconButton icon={<Heart />} accessibilityLabel="찜하기" variant="outline" />
        <IconButton icon={<Heart />} accessibilityLabel="찜하기" variant="secondary" size="lg" />
        <TextButton>비밀번호 찾기</TextButton>
        <TextButton variant="neutral" size="sm">더보기</TextButton>
        <TextButton href="https://otbon.dev" isExternal>이용 약관</TextButton>
      </Row>
    ),
  },
  {
    title: '입력',
    render: () => (
      <View style={{ gap: 20 }}>
        <TextField label="이메일" placeholder="example@mail.com" description="로그인할 때 써요" isRequired />
        <TextField label="비밀번호" type="password" />
        <TextField label="닉네임" defaultValue="옷본" errorMessage="이미 쓰는 닉네임이에요" maxLength={10} />
        <TextField label="검색" isLabelHidden variant="search" placeholder="포토카드" isClearable defaultValue="포토카드" />
        <TextArea label="후기" placeholder="굿즈는 어땠나요?" maxLength={200} />
        <Select label="정렬" options={[{ value: 'new', label: '최신순' }, { value: 'pop', label: '인기순' }]} defaultValue="new" />
      </View>
    ),
  },
  {
    title: '선택',
    render: () => (
      <View style={{ gap: 12 }}>
        <CheckboxGroup label="상태" defaultValue={['new']} orientation="horizontal">
          <Checkbox value="new">새 상품</Checkbox>
          <Checkbox value="used">중고</Checkbox>
          <Checkbox value="sale" isDisabled>할인 중</Checkbox>
        </CheckboxGroup>
        <RadioGroup label="배송" defaultValue="a" orientation="horizontal">
          <Radio value="a">일반</Radio>
          <Radio value="b">빠른 배송</Radio>
        </RadioGroup>
        <View>
          <Switch defaultSelected description="밤 9시~아침 8시">야간 알림</Switch>
          <Switch>마케팅 알림</Switch>
          <Switch isPending defaultSelected>위치 정보</Switch>
        </View>
      </View>
    ),
  },
  {
    title: 'BottomSheet',
    render: () => <SheetDemo />,
  },
  {
    title: '표시',
    render: () => (
      <View style={{ gap: 16 }}>
        <Row>
          <Badge>품절</Badge>
          <Badge tone="accent">할인</Badge>
          <Badge tone="success">배송 중</Badge>
          <Badge tone="danger">취소</Badge>
          <Badge variant="count" count={3} />
          <Badge variant="count" count={128} />
          <Badge variant="dot" />
        </Row>
        <Row>
          <Avatar name="김옷본" size="lg" />
          <Avatar size="md" />
          <AvatarGroup accessibilityLabel="참여자 6명" max={3}>{['가', '나', '다', '라', '마', '바'].map((n) => <Avatar key={n} name={n} />)}</AvatarGroup>
        </Row>
        <TagGroup label="카테고리" selectionMode="single" defaultSelectedKeys={['all']}>
          {['전체', '포토카드', '앨범', '응원봉', '키링', '인형'].map((l, i) => <Tag key={l} id={i === 0 ? 'all' : l}>{l}</Tag>)}
        </TagGroup>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={{ flex: 1 }}>
            <Card onPress={() => {}} accessibilityLabel="응원봉 키링">
              <CardMedia src={img} />
              <CardBody>
                <CardTitle>응원봉 키링 한정판</CardTitle>
                <CardMeta>12,000원</CardMeta>
              </CardBody>
            </Card>
          </View>
          <View style={{ flex: 1 }}>
            <Card variant="elevated">
              <CardMedia src={img} aspectRatio="4 / 3" />
              <CardBody>
                <CardTitle>떠 있는 카드</CardTitle>
                <CardMeta>elevated</CardMeta>
              </CardBody>
            </Card>
          </View>
        </View>
        <View style={{ marginHorizontal: -16 }}>
          <List>
            <ListItem title="알림" description="새 댓글과 좋아요" start={<Heart />} onPress={() => {}} hasChevron />
            <ListItem title="주문 내역" start={<Heart />} end={<Badge variant="count" count={2} />} onPress={() => {}} />
            <Divider inset="list-icon" />
            <ListItem title="버전" end="1.2.0" />
          </List>
          <Divider variant="thick" />
        </View>
      </View>
    ),
  },
  {
    title: '피드백',
    render: () => (
      <View style={{ gap: 12 }}>
        <Row>
          <Button variant="secondary" onPress={() => toast.show({ message: '찜 목록에 담았어요', icon: 'success' })}>Toast</Button>
          <Button variant="secondary" onPress={() => toast.show({ message: '글을 삭제했어요', action: { label: '실행 취소', onPress: () => {} } })}>행동 Toast</Button>
          <DialogDemo />
        </Row>
        <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
          <Skeleton variant="circle" width={40} />
          <View style={{ flex: 1 }}><Skeleton lines={2} /></View>
        </View>
        <EmptyState icon={<Heart />} title="아직 찜한 굿즈가 없어요" description="마음에 드는 굿즈에 ♡를 눌러 보세요" action={<Button variant="secondary" size="sm">둘러보기</Button>} />
      </View>
    ),
  },
  {
    title: '겹침',
    render: () => (
      <Row>
        <Tooltip content="찜하기">
          <IconButton icon={<Heart />} accessibilityLabel="찜하기" variant="outline" />
        </Tooltip>
        <Menu trigger={<Button variant="secondary">메뉴</Button>} label="글 메뉴" items={[{ id: 'edit', label: '수정' }, { id: 'share', label: '공유' }, { id: 'd', items: [{ id: 'del', label: '삭제', isDanger: true }] }]} />
      </Row>
    ),
  },
  {
    title: '탐색',
    render: () => (
      <View style={{ marginHorizontal: -16, gap: 16 }}>
        <TopBar title="주문 내역" start="back" withSafeArea={false} end={<IconButton icon={<Heart />} accessibilityLabel="찜하기" size="lg" />} isScrolled />
        <Tabs items={[{ id: 'a', label: '정보' }, { id: 'b', label: '리뷰', count: 128 }, { id: 'c', label: '문의' }]}>
          <TabPanel id="a"><View style={{ padding: 16 }}><TextButton>정보 탭 내용</TextButton></View></TabPanel>
          <TabPanel id="b"><View style={{ padding: 16 }}><TextButton>리뷰 탭 내용</TextButton></View></TabPanel>
          <TabPanel id="c"><View style={{ padding: 16 }}><TextButton>문의 탭 내용</TextButton></View></TabPanel>
        </Tabs>
        <Tabs variant="scrollable" size="sm" items={['전체', '포토카드', '앨범', '응원봉', '키링', '인형', '포스터'].map((l) => ({ id: l, label: l }))} />
        <TabBarDemo />
      </View>
    ),
  },
  {
    title: 'Spinner',
    render: () => (
      <Row>
        <Spinner size="sm" />
        <Spinner size="md" />
        <Spinner size="lg" />
      </Row>
    ),
  },
  {
    title: 'SearchField',
    render: () => (
      <View style={{ gap: 12 }}>
        <SearchField onCancel={() => {}} />
        <SearchField defaultValue="옷본" isDisabled />
      </View>
    ),
  },
  {
    title: 'SegmentedControl',
    render: () => (
      <View style={{ gap: 12 }}>
        <SegmentedControl label="기간" items={[{ id: 'd', label: '일' }, { id: 'w', label: '주' }, { id: 'm', label: '월' }, { id: 'y', label: '연' }]} defaultValue="w" />
        <SegmentedControl label="정렬" size="sm" isFitContent items={[{ id: 'new', label: '최신순' }, { id: 'pop', label: '인기순' }]} defaultValue="new" />
      </View>
    ),
  },
  {
    title: 'Banner',
    render: () => (
      <View style={{ gap: 12 }}>
        <Banner title="새 기능이 나왔어요" description="설정에서 바로 써 볼 수 있어요" onClose={() => {}} />
        <Banner tone="info" title="점검 안내" description="오늘 밤 2시부터 30분 동안 쓸 수 없어요" />
        <Banner tone="success" title="본인 인증을 마쳤어요" />
        <Banner tone="warning" title="저장 공간이 거의 찼어요" action={<TextButton size="sm">정리하기</TextButton>} />
        <Banner tone="danger" title="결제에 실패했어요" description="카드 정보를 확인해 주세요" />
      </View>
    ),
  },
  { title: 'ProgressBar', render: () => <ProgressDemo /> },
  {
    title: 'Slider',
    render: () => (
      <View style={{ gap: 16 }}>
        <Slider label="음량" defaultValue={40} />
        <Slider label="월 예산" minValue={100} maxValue={200} step={10} defaultValue={150} formatValue={(v) => `${v}만원`} marks={[{ value: 100, label: '100만원' }, { value: 150, label: '150만원' }, { value: 200, label: '200만원' }]} />
        <Slider<[number, number]> label="가격" maxValue={50} defaultValue={[10, 30]} formatValue={(v) => `${v}만원`} />
      </View>
    ),
  },
  {
    title: 'OtpField',
    render: () => (
      <View style={{ gap: 16 }}>
        <OtpField label="인증번호" description="문자로 받은 6자리를 입력해 주세요" />
        <OtpField label="인증번호" defaultValue="4829" errorMessage="번호가 맞지 않아요" />
      </View>
    ),
  },
  {
    title: 'Stepper',
    render: () => (
      <View style={{ gap: 24 }}>
        <Stepper steps={[{ label: '약관 동의' }, { label: '본인 인증' }, { label: '정보 입력' }, { label: '가입 완료' }]} currentIndex={1} />
        <Stepper
          orientation="vertical"
          currentIndex={1}
          steps={[{ label: '주문 접수', description: '12월 10일 오후 2:14' }, { label: '배송 준비', description: '판매자가 상품을 포장하고 있어요' }, { label: '배송 중' }, { label: '배송 완료' }]}
        />
      </View>
    ),
  },
  {
    title: 'Rating',
    render: () => (
      <View style={{ gap: 12 }}>
        <Rating defaultValue={3} />
        <Rating size="lg" defaultValue={4} />
        <Rating isReadOnly value={4.5} isValueShown count={1280} />
      </View>
    ),
  },
  {
    title: 'Accordion',
    render: () => (
      <Accordion
        defaultExpandedKeys={['a']}
        items={[
          { id: 'a', title: '배송은 얼마나 걸려요?', content: '주문 후 평일 기준 2~3일이 걸려요.' },
          { id: 'b', title: '교환이나 반품을 할 수 있나요?', description: '받은 날부터 7일 이내', content: '상품을 받은 날부터 7일 안에 신청할 수 있어요.' },
          { id: 'c', title: '해외로도 보내 주나요?', content: '아직 준비 중이에요.', isDisabled: true },
        ]}
      />
    ),
  },
  {
    title: 'Pagination',
    render: () => (
      <View style={{ gap: 12 }}>
        <Pagination pageCount={12} defaultValue={3} />
        <Pagination pageCount={20} defaultValue={10} variant="pages" />
      </View>
    ),
  },
  { title: 'Breadcrumb', render: () => <Breadcrumb items={[{ label: '가구', onPress: () => {} }, { label: '침대', onPress: () => {} }, { label: '침대 프레임' }]} /> },
  {
    title: 'Popover',
    render: () => (
      <Popover trigger={<Button size="sm" variant="secondary">수수료 안내</Button>} title="송금 수수료" description="한 달에 10번까지 무료예요. 그 뒤로는 건당 500원이 붙어요." hasCloseButton actions={<TextButton size="sm">자세히 보기</TextButton>} />
    ),
  },
  {
    title: 'Carousel',
    render: () => (
      <View style={{ gap: 16 }}>
        <Carousel label="기획전" indicator="counter">
          {slide('#3b6fd8')}
          {slide('#c2410c')}
          {slide('#15803d')}
        </Carousel>
        <Carousel label="추천 상품" isPeek>
          {slide('#475569')}
          {slide('#6d28d9')}
          {slide('#0f766e')}
        </Carousel>
      </View>
    ),
  },
  {
    title: 'Timeline',
    render: () => (
      <Timeline
        label="배송 조회"
        items={[
          { id: '3', title: '배송 출발', description: '서울 송파 배송 기사님이 출발했어요', time: '12월 11일 오전 9:02' },
          { id: '2', title: '집화 처리', time: '12월 10일 오후 6:40' },
          { id: '1', title: '주문 접수', time: '12월 10일 오후 2:14' },
        ]}
      />
    ),
  },
  { title: 'Drawer', render: () => <DrawerDemo /> },
  {
    title: 'FAB · SplitButton',
    render: () => (
      <View style={{ gap: 16 }}>
        <Row>
          <Fab icon={<Heart />} accessibilityLabel="추가" placement="none" />
          <Fab icon={<Heart />} label="글쓰기" placement="none" />
          <Fab icon={<Heart />} accessibilityLabel="추가" variant="neutral" placement="none" />
        </Row>
        <SplitButton label="저장" items={[{ id: 'as', label: '다른 이름으로 저장' }, { id: 'draft', label: '임시 저장' }]} />
      </View>
    ),
  },
  {
    title: 'Table',
    render: () => (
      <Table
        label="주문 내역"
        columns={[
          { key: 'name', label: '상품', width: 140, isRowHeader: true },
          { key: 'status', label: '상태', width: 96 },
          { key: 'price', label: '금액', align: 'end', width: 110, isSortable: true },
        ]}
        sort={{ column: 'price', direction: 'descending' }}
        rows={[
          { id: '1', name: '구스 이불 세트', status: '배송 중', price: '129,000원' },
          { id: '2', name: '메모리폼 베개', status: '배송 완료', price: '39,000원' },
        ]}
      />
    ),
  },
  { title: 'DatePicker', render: () => <DatePicker label="방문 날짜" defaultValue="2026-12-10" description="평일만 고를 수 있어요" /> },
  { title: 'TimePicker', render: () => <TimePicker label="공개 시간" defaultValue="15:30" minuteStep={10} description="10분 단위로 골라요" /> },
  { title: 'QuantityPicker', render: () => <QuantityPicker label="인원" defaultValue={2} minValue={1} maxValue={4} description="최대 4명까지 예약할 수 있어요" /> },
  {
    title: 'FileUpload',
    render: () => (
      <View style={{ gap: 16 }}>
        <FileUpload label="사진" maxCount={10} onAdd={() => {}} onRemove={() => {}} items={[{ id: '1', name: '거실.jpg', previewUrl: img }, { id: '2', name: '침실.jpg', status: 'uploading', progress: 60 }]} />
        <FileUpload label="서류" variant="file" onAdd={() => {}} onRemove={() => {}} items={[{ id: '1', name: '사업자등록증.pdf', size: 204800 }]} />
      </View>
    ),
  },
];
