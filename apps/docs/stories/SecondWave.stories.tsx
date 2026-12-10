import { List, MapTrifold } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { Banner, ProgressBar, SearchField, SegmentedControl, TextButton } from '@otbon/react';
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
