import { act, fireEvent, screen } from '@testing-library/react-native';
import { Pressable, Text } from 'react-native';
import { BottomSheet, Button, Divider, OtbonProvider, Skeleton, Spinner, Tooltip } from '../src';
import { renderOb } from './setup';

describe('기본 표시와 겹침', () => {
  it('Spinner: 기본은 "불러오는 중"으로 읽고, 빈 이름이면 읽지 않는다', async () => {
    await renderOb(
      <>
        <Spinner />
        <Spinner accessibilityLabel="" />
      </>,
    );
    expect(screen.getAllByRole('progressbar')).toHaveLength(1);
    expect(screen.getByLabelText('불러오는 중')).toBeTruthy();
  });

  it('Divider·Skeleton은 화면 읽기에서 빠진다', async () => {
    await renderOb(
      <>
        <Text>위</Text>
        <Divider />
        <Divider variant="thick" />
        <Skeleton lines={3} />
        <Text>아래</Text>
      </>,
    );
    expect(screen.getByText('위')).toBeTruthy();
    expect(screen.queryAllByRole('progressbar')).toHaveLength(0);
    expect(screen.toJSON()).toBeTruthy();
  });

  it('Tooltip: 길게 누르면 보이고 1.5초 뒤 사라진다, 꺼져 있으면 안 보인다', async () => {
    jest.useFakeTimers();
    await renderOb(
      <>
        <Tooltip content="찜 목록에 담기">
          <Pressable role="button" aria-label="찜" />
        </Tooltip>
        <Tooltip content="꺼진 도움말" isDisabled>
          <Pressable role="button" aria-label="공유" />
        </Tooltip>
      </>,
    );
    await act(async () => fireEvent(screen.getByRole('button', { name: '찜' }), 'longPress'));
    expect(screen.getByText('찜 목록에 담기', { includeHiddenElements: true })).toBeTruthy();
    await act(async () => jest.advanceTimersByTime(1600));
    expect(screen.queryByText('찜 목록에 담기', { includeHiddenElements: true })).toBeNull();
    await act(async () => fireEvent(screen.getByRole('button', { name: '공유' }), 'longPress'));
    expect(screen.queryByText('꺼진 도움말', { includeHiddenElements: true })).toBeNull();
    jest.useRealTimers();
  });

  it('BottomSheet: 제목으로 읽는 대화 상자, 손잡이로 닫고, 닫기 막으면 손잡이가 없다', async () => {
    const onOpenChange = jest.fn();
    const { rerender } = await renderOb(
      <BottomSheet isOpen onOpenChange={onOpenChange} title="정렬" footer={<Button onPress={() => {}}>적용</Button>}>
        <Text>최신순</Text>
      </BottomSheet>,
    );
    expect(screen.getByRole('heading', { name: '정렬' })).toBeTruthy();
    expect(screen.getByText('최신순')).toBeTruthy();
    expect(screen.getByRole('button', { name: '적용' })).toBeTruthy();
    await act(async () => fireEvent.press(screen.getAllByRole('button', { name: '닫기' })[0]));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    onOpenChange.mockClear();
    await rerender(
      <OtbonProvider mode="light">
        <BottomSheet isOpen onOpenChange={onOpenChange} title="결제 진행 중" isDismissable={false}>
          <Text>잠시만요</Text>
        </BottomSheet>
      </OtbonProvider>,
    );
    expect(screen.queryByRole('button', { name: '닫기' })).toBeNull();
  });
});
