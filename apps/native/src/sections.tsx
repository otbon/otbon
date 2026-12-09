import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { BottomSheet, Button, Checkbox, CheckboxGroup, IconButton, Radio, RadioGroup, Select, Spinner, Switch, TextArea, TextButton, TextField } from '@otbon/react-native';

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
    title: 'Spinner',
    render: () => (
      <Row>
        <Spinner size="sm" />
        <Spinner size="md" />
        <Spinner size="lg" />
      </Row>
    ),
  },
];
