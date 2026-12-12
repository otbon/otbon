import { act, fireEvent, screen } from '@testing-library/react-native';
import { Banner, ProgressBar, SearchField, SegmentedControl, TextButton } from '../src';
import { renderOb } from './setup';

// 글자에서 위로 올라가며 role을 찾는다
const roleAbove = (text: string) => {
  let n = screen.getByText(text).parent;
  while (n && n.props.role === undefined) n = n.parent;
  return n?.props.role as string | undefined;
};

describe('2차 컴포넌트', () => {
  it('SearchField: 입력·검색·지우기·취소', async () => {
    const onSubmit = jest.fn();
    const onCancel = jest.fn();
    const onChange = jest.fn();
    await renderOb(<SearchField onChange={onChange} onSubmit={onSubmit} onCancel={onCancel} />);
    const box = screen.getByRole('searchbox', { name: '검색' });
    expect(screen.queryByRole('button', { name: '지우기' })).toBeNull();
    await act(async () => fireEvent.changeText(box, '옷본'));
    expect(onChange).toHaveBeenLastCalledWith('옷본');
    await act(async () => fireEvent(box, 'submitEditing'));
    expect(onSubmit).toHaveBeenCalledWith('옷본');
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '지우기' })));
    expect(onChange).toHaveBeenLastCalledWith('');
    expect(screen.queryByRole('button', { name: '취소' })).toBeNull();
    await act(async () => fireEvent(box, 'focus'));
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '취소' })));
    expect(onCancel).toHaveBeenCalled();
  });
  it('SegmentedControl: 라디오 묶음, 고르면 바뀐다, 비활성은 건너뛴다', async () => {
    const onChange = jest.fn();
    const items = [
      { id: 'd', label: '일' },
      { id: 'w', label: '주' },
      { id: 'm', label: '월', isDisabled: true },
    ];
    await renderOb(<SegmentedControl label="기간" items={items} defaultValue="d" onChange={onChange} />);
    expect(screen.getByLabelText('기간').props.role).toBe('radiogroup');
    expect(screen.getByRole('radio', { name: '일', checked: true })).toBeTruthy();
    await act(async () => fireEvent.press(screen.getByRole('radio', { name: '주' })));
    expect(onChange).toHaveBeenCalledWith('w');
    await act(async () => fireEvent.press(screen.getByRole('radio', { name: '월' })));
    expect(onChange).toHaveBeenCalledTimes(1);
  });
  it('Banner: 제목·설명·행동·닫기, isLive면 알림 역할', async () => {
    const onClose = jest.fn();
    await renderOb(<Banner tone="danger" title="결제에 실패했어요" description="카드를 확인해 주세요" action={<TextButton size="sm">다시 시도</TextButton>} onClose={onClose} isLive />);
    expect(roleAbove('결제에 실패했어요')).toBe('alert');
    expect(screen.getByText('카드를 확인해 주세요')).toBeTruthy();
    expect(screen.getByRole('button', { name: '다시 시도' })).toBeTruthy();
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '닫기' })));
    expect(onClose).toHaveBeenCalled();
  });
  it('Banner: 기본은 역할 없음', async () => {
    await renderOb(<Banner title="안내" />);
    expect(roleAbove('안내')).toBeUndefined();
  });
  it('ProgressBar: 값과 백분율, 끝을 모르면 값이 없다', async () => {
    await renderOb(
      <>
        <ProgressBar label="업로드" value={40} />
        <ProgressBar label="불러오는 중" />
      </>,
    );
    const bars = [screen.getByRole('progressbar', { name: '업로드' }), screen.getByRole('progressbar', { name: '불러오는 중' })];
    expect(bars[0].props.role).toBe('progressbar');
    expect(bars[0].props['aria-valuenow']).toBe(40);
    expect(screen.getByText('40%')).toBeTruthy();
    expect(bars[1].props['aria-valuenow']).toBeUndefined();
  });
});
