import { act, fireEvent, screen } from '@testing-library/react-native';
import { Keyboard, StyleSheet } from 'react-native';
import Svg from 'react-native-svg';
import { Button, Dialog, EmptyState, IconButton, Menu, TabBar, TabPanel, Tabs, ToastProvider, TopBar, toast } from '../src';
import { renderOb } from './setup';

const I = () => <Svg />;

describe('피드백', () => {
  it('Toast: 띄우면 보이고 새 것이 이전 것을 바꾼다', async () => {
    await renderOb(<ToastProvider />);
    await act(async () => void toast.show({ message: '저장했어요' }));
    expect(screen.getByText('저장했어요')).toBeTruthy();
    await act(async () => void toast.show({ message: '삭제했어요', action: { label: '실행 취소', onPress: () => {} } }));
    expect(screen.queryByText('저장했어요')).toBeNull();
    expect(screen.getByRole('button', { name: '실행 취소' })).toBeTruthy();
    await act(async () => toast.dismiss());
  });
  it('Toast: 키보드가 올라와 있으면 키보드 위로 뜬다', async () => {
    const listeners: Record<string, (e: { endCoordinates: { height: number } }) => void> = {};
    const spy = jest.spyOn(Keyboard, 'addListener').mockImplementation(((name: string, fn: never) => {
      listeners[name] = fn;
      return { remove: () => {} };
    }) as never);
    await renderOb(<ToastProvider />);
    await act(async () => void toast.show({ message: '추가했어요' }));
    const bottomOf = () => {
      let node = screen.getByText('추가했어요').parent;
      while (node && StyleSheet.flatten(node.props.style)?.position !== 'absolute') node = node.parent;
      return StyleSheet.flatten(node?.props.style).bottom as number;
    };
    const before = bottomOf();
    const showEvent = Object.keys(listeners).find((k) => k.endsWith('Show'))!;
    await act(async () => listeners[showEvent]({ endCoordinates: { height: 336 } }));
    expect(bottomOf()).toBe(before + 336);
    const hideEvent = Object.keys(listeners).find((k) => k.endsWith('Hide'))!;
    await act(async () => listeners[hideEvent]({ endCoordinates: { height: 0 } }));
    expect(bottomOf()).toBe(before);
    await act(async () => toast.dismiss());
    spy.mockRestore();
  });
  it('Dialog: 확인이 Promise면 끝날 때까지 열려 있다', async () => {
    let resolve!: () => void;
    const onOpenChange = jest.fn();
    await renderOb(<Dialog isOpen onOpenChange={onOpenChange} title="주문을 취소할까요?" confirmLabel="주문 취소" onConfirm={() => new Promise<void>((r) => (resolve = r))} />);
    expect(screen.getByRole('heading', { name: '주문을 취소할까요?' })).toBeTruthy();
    const pressing = fireEvent.press(screen.getByRole('button', { name: '주문 취소' }));
    await new Promise<void>((r) => setTimeout(r, 0));
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: '주문 취소' })).toBeBusy();
    resolve();
    await pressing;
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
  it('EmptyState 제목은 heading', async () => {
    await renderOb(<EmptyState title="아직 찜한 굿즈가 없어요" action={<Button variant="secondary">둘러보기</Button>} />);
    expect(screen.getByRole('heading', { name: '아직 찜한 굿즈가 없어요' })).toBeTruthy();
  });
});

describe('겹침·탐색', () => {
  it('Menu는 시트에서 고르면 실행하고 닫힌다', async () => {
    const onAction = jest.fn();
    await renderOb(<Menu trigger={<IconButton icon={<I />} accessibilityLabel="더 보기" />} label="글 메뉴" items={[{ id: 'edit', label: '수정' }, { id: 'del', label: '삭제', isDanger: true }]} onAction={onAction} />);
    await fireEvent.press(screen.getByRole('button', { name: '더 보기' }));
    await fireEvent.press(screen.getByRole('menuitem', { name: '삭제' }));
    expect(onAction).toHaveBeenCalledWith('del');
  });
  it('TopBar 뒤로 가기', async () => {
    const onBack = jest.fn();
    await renderOb(<TopBar title="주문 내역" start="back" onBack={onBack} />);
    expect(screen.getByRole('heading', { name: '주문 내역' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: '뒤로 가기' }));
    expect(onBack).toHaveBeenCalled();
  });
  it('TabBar 다시 누르면 onReselect', async () => {
    const onReselect = jest.fn();
    await renderOb(<TabBar selectedId="home" onReselect={onReselect} items={[{ id: 'home', label: '홈', icon: <I /> }, { id: 'like', label: '찜', icon: <I />, badge: 3 }]} />);
    expect(screen.getByRole('tab', { name: '찜, 새 소식 3개' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('tab', { name: '홈' }));
    expect(onReselect).toHaveBeenCalledWith('home');
  });
  it('Tabs는 선택한 패널만 그린다', async () => {
    await renderOb(
      <Tabs items={[{ id: 'a', label: '정보' }, { id: 'b', label: '리뷰', count: 128 }]}>
        <TabPanel id="a"><Button>정보 내용</Button></TabPanel>
        <TabPanel id="b"><Button>리뷰 내용</Button></TabPanel>
      </Tabs>,
    );
    expect(screen.getByText('정보 내용')).toBeTruthy();
    await fireEvent.press(screen.getByRole('tab', { name: '리뷰 128' }));
    expect(screen.queryByText('정보 내용')).toBeNull();
    expect(screen.getByText('리뷰 내용')).toBeTruthy();
  });
});
