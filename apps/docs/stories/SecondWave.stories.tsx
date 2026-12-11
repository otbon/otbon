import { ChartBar, Gear, House, List, MapTrifold, PencilSimple, Plus, Receipt } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { Accordion, Banner, Breadcrumb, Button, Carousel, DatePicker, Drawer, TimePicker, QuantityPicker, Fab, FileUpload, SideNav, Table, OtpField, SplitButton, Timeline, Pagination, Popover, ProgressBar, Rating, SearchField, SegmentedControl, Slider, Stepper, TextButton } from '@otbon/react';
import preview from '../.storybook/preview';

const meta = preview.meta({ title: '2차/모음', parameters: { controls: { disable: true } } });

export const SearchFieldStory = meta.story({
  name: 'SearchField',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 375 }}>
      <SearchField placeholder="굿즈, 가게 이름으로 찾아보세요" />
      <SearchField defaultValue="포토카드" onCancel={() => {}} />
      <SearchField isDisabled placeholder="검색할 수 없어요" />
    </div>
  ),
});

export const SegmentedControlStory = meta.story({
  name: 'SegmentedControl',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 375 }}>
      <SegmentedControl label="보기 방식" size="lg" items={[{ id: 'list', label: '목록', icon: <List /> }, { id: 'map', label: '지도', icon: <MapTrifold /> }]} />
      <SegmentedControl label="기간" items={[{ id: 'w', label: '1주' }, { id: 'm', label: '1개월' }, { id: 'y', label: '1년' }, { id: 'all', label: '전체' }]} defaultValue="m" />
      <SegmentedControl label="정렬" size="sm" isFitContent items={[{ id: 'new', label: '최신순' }, { id: 'pop', label: '인기순' }, { id: 'x', label: '가격순', isDisabled: true }]} />
    </div>
  ),
});

export const BannerStory = meta.story({
  name: 'Banner',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 420 }}>
      <Banner title="새 기능이 생겼어요" description="찜한 굿즈의 가격이 내려가면 알려 드려요." action={<TextButton size="sm">보기</TextButton>} onClose={() => {}} />
      <Banner tone="info" title="12일 새벽 2시~4시에 점검해요" />
      <Banner tone="success" title="본인 인증을 마쳤어요" />
      <Banner tone="warning" title="재고가 3개 남았어요" description="결제를 서두르세요." />
      <Banner tone="danger" title="결제에 실패했어요" description="카드 정보를 확인한 뒤 다시 시도해 주세요." action={<TextButton size="sm" variant="neutral">다시 시도</TextButton>} />
    </div>
  ),
});

function Uploading() {
  const [v, setV] = useState(10);
  useEffect(() => {
    const id = setInterval(() => setV((x) => (x >= 100 ? 0 : x + 15)), 800);
    return () => clearInterval(id);
  }, []);
  return <ProgressBar label="사진 올리는 중" value={Math.min(v, 100)} />;
}

export const ProgressBarStory = meta.story({
  name: 'ProgressBar',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 375 }}>
      <ProgressBar label="프로필 완성" value={3} maxValue={5} valueLabel="5단계 중 3단계" size="sm" />
      <ProgressBar label="저장 공간" value={72} />
      <ProgressBar label="목표 달성" value={40} size="lg" />
      <Uploading />
      <ProgressBar label="불러오는 중" />
    </div>
  ),
});

const won = (v: number) => `${v}만원`;

export const SliderStory = meta.story({
  name: 'Slider',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 375 }}>
      <Slider label="음량" defaultValue={40} />
      <Slider label="월 예산" minValue={100} maxValue={200} step={10} defaultValue={150} formatValue={won} marks={[{ value: 100, label: '100만원' }, { value: 150, label: '150만원' }, { value: 200, label: '200만원' }]} />
      <Slider<[number, number]> label="가격" minValue={0} maxValue={50} defaultValue={[10, 30]} formatValue={won} />
      <Slider label="비활성" defaultValue={60} isDisabled />
    </div>
  ),
});

export const OtpFieldStory = meta.story({
  name: 'OtpField',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 375 }}>
      <OtpField label="인증번호" description="문자로 받은 6자리를 입력해 주세요" autoFocus />
      <OtpField label="인증번호" defaultValue="4829" errorMessage="번호가 맞지 않아요" />
      <OtpField label="PIN" length={4} defaultValue="12" isDisabled />
    </div>
  ),
});

const steps = [{ label: '약관 동의' }, { label: '본인 인증' }, { label: '정보 입력' }, { label: '가입 완료' }];

export const StepperStory = meta.story({
  name: 'Stepper',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 375 }}>
      <Stepper steps={steps} currentIndex={1} />
      <Stepper steps={steps.slice(0, 3)} currentIndex={3} />
      <Stepper
        orientation="vertical"
        currentIndex={1}
        steps={[
          { label: '주문 접수', description: '12월 10일 오후 2:14' },
          { label: '배송 준비', description: '판매자가 상품을 포장하고 있어요' },
          { label: '배송 중' },
          { label: '배송 완료' },
        ]}
      />
    </div>
  ),
});

export const RatingStory = meta.story({
  name: 'Rating',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 375 }}>
      <Rating defaultValue={3} />
      <Rating size="lg" defaultValue={4} />
      <Rating isReadOnly value={4.5} isValueShown count={1280} />
      <Rating isReadOnly size="md" value={3.5} isValueShown />
      <Rating defaultValue={2} isDisabled />
    </div>
  ),
});

const faq = [
  { id: 'a', title: '배송은 얼마나 걸려요?', content: '주문 후 평일 기준 2~3일이 걸려요. 제주·도서 지역은 하루 이틀 더 걸릴 수 있어요.' },
  { id: 'b', title: '교환이나 반품을 할 수 있나요?', description: '받은 날부터 7일 이내', content: '상품을 받은 날부터 7일 안에 신청할 수 있어요.' },
  { id: 'c', title: '해외로도 보내 주나요?', content: '아직 준비 중이에요.', isDisabled: true },
];

export const AccordionStory = meta.story({
  name: 'Accordion',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 420 }}>
      <Accordion items={faq} defaultExpandedKeys={['a']} />
      <Accordion items={faq.slice(0, 2)} variant="separated" allowsMultipleExpanded />
    </div>
  ),
});

export const PaginationStory = meta.story({
  name: 'Pagination',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 420 }}>
      <Pagination pageCount={5} defaultValue={2} />
      <Pagination pageCount={20} defaultValue={10} />
      <Pagination pageCount={12} defaultValue={3} variant="compact" />
    </div>
  ),
});

export const BreadcrumbStory = meta.story({
  name: 'Breadcrumb',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 420 }}>
      <Breadcrumb items={[{ label: '가구', href: '#' }, { label: '침대', href: '#' }, { label: '침대 프레임' }]} />
      <Breadcrumb items={[{ label: '홈', href: '#' }, { label: '설정' }]} />
    </div>
  ),
});

export const PopoverStory = meta.story({
  name: 'Popover',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 420, minHeight: 280 }}>
      <Popover
        trigger={<Button variant="secondary" size="sm">수수료 안내</Button>}
        title="송금 수수료"
        description="한 달에 10번까지 무료예요. 그 뒤로는 건당 500원이 붙어요."
        actions={<TextButton size="sm">자세히 보기</TextButton>}
        hasCloseButton
        defaultOpen
      />
    </div>
  ),
});

const banner = (bg: string, text: string) => (
  <div style={{ height: 180, display: 'grid', placeItems: 'center', background: bg, color: '#fff', fontWeight: 700, fontSize: 20 }}>{text}</div>
);

export const CarouselStory = meta.story({
  name: 'Carousel',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 375 }}>
      <Carousel label="기획전" indicator="counter">
        {banner('#3b6fd8', '겨울 이불 기획전')}
        {banner('#c2410c', '주방 정리 특가')}
        {banner('#15803d', '반려식물 모음')}
      </Carousel>
      <Carousel label="추천 상품" isPeek>
        {banner('#475569', '추천 1')}
        {banner('#6d28d9', '추천 2')}
        {banner('#0f766e', '추천 3')}
        {banner('#9f1239', '추천 4')}
      </Carousel>
    </div>
  ),
});

export const TimelineStory = meta.story({
  name: 'Timeline',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 375 }}>
      <Timeline
        label="배송 조회"
        items={[
          { id: '4', title: '배송 출발', description: '서울 송파 배송 기사님이 출발했어요', time: '12월 11일 오전 9:02' },
          { id: '3', title: '간선 하차', description: '서울 송파 터미널', time: '12월 11일 오전 4:31' },
          { id: '2', title: '집화 처리', time: '12월 10일 오후 6:40' },
          { id: '1', title: '주문 접수', time: '12월 10일 오후 2:14' },
        ]}
      />
    </div>
  ),
});

export const DrawerStory = meta.story({
  name: 'Drawer',
  render: () => (
    <Drawer isOpen title="전체 메뉴" onOpenChange={() => {}} footer={<Button variant="secondary">로그아웃</Button>}>
      <div style={{ padding: '0 20px' }}>주문 내역 · 찜 · 설정</div>
    </Drawer>
  ),
});

export const FabStory = meta.story({
  name: 'FAB · SplitButton',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 375 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <Fab icon={<Plus weight="bold" />} accessibilityLabel="추가" placement="none" />
        <Fab icon={<PencilSimple />} label="글쓰기" placement="none" />
        <Fab icon={<Plus weight="bold" />} accessibilityLabel="추가" variant="neutral" placement="none" />
      </div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <SplitButton label="저장" items={[{ id: 'as', label: '다른 이름으로 저장' }, { id: 'draft', label: '임시 저장' }]} />
        <SplitButton label="내보내기" variant="outline" size="sm" items={[{ id: 'pdf', label: 'PDF' }, { id: 'png', label: '이미지' }]} />
      </div>
    </div>
  ),
});

type Order = { id: string; no: string; name: string; status: string; price: number };
const orders: Order[] = [
  { id: '1', no: '20261210-001', name: '구스 이불 세트', status: '배송 중', price: 129000 },
  { id: '2', no: '20261209-014', name: '메모리폼 베개', status: '배송 완료', price: 39000 },
  { id: '3', no: '20261208-007', name: '수납 바구니 3종', status: '취소', price: 18900 },
];

export const TableStory = meta.story({
  name: 'Table',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 640 }}>
      <Table
        label="주문 내역"
        selectionMode="multiple"
        sort={{ column: 'price', direction: 'descending' }}
        columns={[
          { key: 'no', label: '주문 번호', width: 140 },
          { key: 'name', label: '상품', isRowHeader: true },
          { key: 'status', label: '상태' },
          { key: 'price', label: '금액', align: 'end', isSortable: true, render: (r: Order) => `${r.price.toLocaleString('ko-KR')}원` },
        ]}
        rows={orders}
      />
    </div>
  ),
});

export const SideNavStory = meta.story({
  name: 'SideNav',
  render: () => (
    <SideNav
      currentId="flow"
      sections={[
        { id: 'main', items: [{ id: 'home', label: '홈', href: '#', icon: <House /> }, { id: 'stats', label: '통계', href: '#', icon: <ChartBar /> }] },
        {
          id: 'pay',
          title: '결제',
          items: [
            { id: 'guide', label: '결제 연동하기', icon: <Receipt />, items: [{ id: 'flow', label: '결제 흐름', href: '#' }, { id: 'admin', label: '어드민 설정', href: '#' }] },
            { id: 'settings', label: '설정', href: '#', icon: <Gear /> },
          ],
        },
      ]}
    />
  ),
});

export const DatePickerStory = meta.story({
  name: 'DatePicker',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 360, minHeight: 460 }}>
      <DatePicker label="방문 날짜" defaultValue="2026-12-10" description="평일만 고를 수 있어요" isDateUnavailable={(d) => [0, 6].includes(new Date(d).getDay())} />
      <DatePicker label="생일" />
    </div>
  ),
});

export const TimePickerStory = meta.story({
  name: 'TimePicker',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 360, minHeight: 420 }}>
      <TimePicker label="공개 시간" defaultValue="15:30" minuteStep={10} />
      <TimePicker label="방문 시간" minValue="09:00" maxValue="18:00" minuteStep={30} />
    </div>
  ),
});

export const QuantityPickerStory = meta.story({
  name: 'QuantityPicker',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 360 }}>
      <QuantityPicker label="작게" size="sm" defaultValue={1} />
      <QuantityPicker label="기본" defaultValue={2} />
      <QuantityPicker label="크게" size="lg" defaultValue={3} />
      <QuantityPicker label="인원" defaultValue={2} minValue={1} maxValue={4} errorMessage="최대 4명까지예요" />
    </div>
  ),
});

export const FileUploadStory = meta.story({
  name: 'FileUpload',
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 420 }}>
      <FileUpload
        label="사진"
        maxCount={10}
        onRemove={() => {}}
        items={[
          { id: '1', name: '거실.jpg', previewUrl: 'https://picsum.photos/seed/a/160' },
          { id: '2', name: '침실.jpg', previewUrl: 'https://picsum.photos/seed/b/160', status: 'uploading', progress: 60 },
          { id: '3', name: '주방.jpg', status: 'error', errorMessage: '10MB보다 커요' },
        ]}
      />
      <FileUpload
        label="서류"
        variant="file"
        accept={['.pdf', 'image/*']}
        description="PDF나 사진, 10MB까지"
        onRemove={() => {}}
        items={[
          { id: '1', name: '사업자등록증.pdf', size: 204800, status: 'done' },
          { id: '2', name: '통장 사본.png', status: 'uploading', progress: 40 },
        ]}
      />
    </div>
  ),
});
