import { act, fireEvent, screen } from '@testing-library/react-native';
import { Text } from 'react-native';
import Svg from 'react-native-svg';
import { Carousel, Drawer, Fab, SplitButton, Timeline } from '../src';
import { renderOb } from './setup';

const I = () => <Svg />;

describe('2차 컴포넌트 묶음 4', () => {
  it('Carousel: 점으로 옮기고, 지금 장만 읽는다', async () => {
    const onChange = jest.fn();
    await renderOb(
      <Carousel label="기획전" onChange={onChange}>
        <Text>첫째</Text>
        <Text>둘째</Text>
        <Text>셋째</Text>
      </Carousel>,
    );
    // 폭을 알아야 슬라이드를 그린다
    const box = screen.getByLabelText('기획전').children[0] as never;
    await act(async () => fireEvent(box, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 320, height: 180 } } }));
    expect(screen.getByText('첫째')).toBeTruthy();
    expect(screen.queryByText('둘째')).toBeNull();
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '3번째 슬라이드' })));
    expect(onChange).toHaveBeenLastCalledWith(2);
    expect(screen.getByText('셋째')).toBeTruthy();
  });

  it('Timeline: 항목마다 한 덩어리로 읽고 최근을 알린다', async () => {
    await renderOb(<Timeline label="배송 조회" items={[{ id: '2', title: '배송 중', time: '오전 9:02' }, { id: '1', title: '주문 접수', time: '오후 2:14' }]} />);
    expect(screen.getByLabelText('배송 중, 최근, 오전 9:02')).toBeTruthy();
    expect(screen.getByLabelText('주문 접수, 오후 2:14')).toBeTruthy();
  });

  it('Drawer: 열면 대화 상자, 닫기', async () => {
    const onOpenChange = jest.fn();
    await renderOb(
      <Drawer isOpen title="전체 메뉴" onOpenChange={onOpenChange}>
        <Text>주문 내역</Text>
      </Drawer>,
    );
    expect(screen.getByText('주문 내역')).toBeTruthy();
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '닫기' })));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('Fab: 아이콘만이면 accessibilityLabel, 글자면 글자', async () => {
    const onPress = jest.fn();
    await renderOb(
      <>
        <Fab icon={<I />} accessibilityLabel="추가" onPress={onPress} placement="none" />
        <Fab icon={<I />} label="글쓰기" placement="none" />
      </>,
    );
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '추가' })));
    expect(onPress).toHaveBeenCalled();
    expect(screen.getByRole('button', { name: '글쓰기' })).toBeTruthy();
  });

  it('SplitButton: 기본 행동과 ▾', async () => {
    const onPress = jest.fn();
    await renderOb(<SplitButton label="저장" onPress={onPress} items={[{ id: 'draft', label: '임시 저장' }]} />);
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '저장' })));
    expect(onPress).toHaveBeenCalled();
    expect(screen.getByRole('button', { name: '다른 행동' })).toBeTruthy();
  });
});
