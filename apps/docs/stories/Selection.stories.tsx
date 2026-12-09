import { Checkbox, CheckboxGroup, Radio, RadioGroup, Select, Switch } from '@otbon/react';
import preview from '../.storybook/preview';

const meta = preview.meta({ title: '입력/선택', parameters: { controls: { disable: true } } });

const REGIONS = [
  { value: 'seoul', label: '서울' },
  { value: 'busan', label: '부산' },
  { value: 'daegu', label: '대구' },
  { value: 'jeju', label: '제주', isDisabled: true },
];

export const SelectStory = meta.story({
  name: 'Select',
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 360 }}>
      <Select label="지역" options={REGIONS} description="배송지 기준이에요" />
      <Select label="지역(lg)" size="lg" options={REGIONS} defaultValue="busan" allowEmpty />
      <Select label="정렬" options={[{ section: '많이 쓰는', options: [{ value: 'new', label: '최신순' }, { value: 'pop', label: '인기순' }] }, { section: '가격', options: [{ value: 'low', label: '낮은 가격순' }, { value: 'high', label: '높은 가격순' }] }]} />
      <Select label="지역" options={REGIONS} errorMessage="지역을 골라 주세요" isRequired />
      <Select label="지역" options={REGIONS} isDisabled />
    </div>
  ),
});

export const CheckboxStory = meta.story({
  name: 'Checkbox',
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 360 }}>
      <div>
        <Checkbox isIndeterminate>전체 동의</Checkbox>
        <Checkbox defaultSelected>(필수) 이용약관 동의</Checkbox>
        <Checkbox description="할인·이벤트 소식을 문자로 받아요">(선택) 혜택 알림</Checkbox>
        <Checkbox isInvalid>(필수) 개인정보 수집 동의</Checkbox>
        <Checkbox isDisabled>비활성</Checkbox>
        <Checkbox isDisabled defaultSelected>비활성(켜짐)</Checkbox>
      </div>
      <CheckboxGroup label="관심 굿즈" defaultValue={['photo']} orientation="horizontal" description="여러 개 고를 수 있어요">
        <Checkbox value="album">앨범</Checkbox>
        <Checkbox value="photo">포토카드</Checkbox>
        <Checkbox value="doll">인형</Checkbox>
      </CheckboxGroup>
    </div>
  ),
});

export const RadioStory = meta.story({
  name: 'Radio',
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 360 }}>
      <RadioGroup label="배송 방법" defaultValue="normal" isRequired>
        <Radio value="normal" description="2~3일, 무료">일반 배송</Radio>
        <Radio value="fast" description="내일 도착, 3,000원">빠른 배송</Radio>
        <Radio value="pickup" isDisabled>매장 픽업</Radio>
      </RadioGroup>
      <RadioGroup label="크기" orientation="horizontal" errorMessage="크기를 골라 주세요">
        <Radio value="s">S</Radio>
        <Radio value="m">M</Radio>
        <Radio value="l">L</Radio>
      </RadioGroup>
    </div>
  ),
});

export const SwitchStory = meta.story({
  name: 'Switch',
  render: () => (
    <div style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
      <Switch description="새 댓글과 좋아요를 알려 드려요" defaultSelected>
        알림 받기
      </Switch>
      <Switch>마케팅 알림</Switch>
      <Switch size="lg" defaultSelected>
        야간 알림(lg)
      </Switch>
      <Switch isPending defaultSelected>
        저장 중
      </Switch>
      <Switch isDisabled>비활성</Switch>
      <Switch isDisabled defaultSelected>
        비활성(켜짐)
      </Switch>
    </div>
  ),
});
