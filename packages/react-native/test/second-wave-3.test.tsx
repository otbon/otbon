import { act, fireEvent, screen } from '@testing-library/react-native';
import { Linking } from 'react-native';
import { Accordion, Breadcrumb, Button, Pagination, Popover } from '../src';
import { renderOb } from './setup';

describe('2차 컴포넌트 묶음 3', () => {
  it('Accordion: 펼침 상태를 알리고 기본은 하나만, 접힌 내용은 숨긴다', async () => {
    const onExpandedChange = jest.fn();
    await renderOb(
      <Accordion
        onExpandedChange={onExpandedChange}
        items={[
          { id: 'a', title: '배송', content: '2~3일 걸려요' },
          { id: 'b', title: '교환', content: '7일 안에 돼요' },
          { id: 'c', title: '해외', content: '준비 중', isDisabled: true },
        ]}
      />,
    );
    const a = screen.getByRole('button', { name: '배송' });
    expect(a.props.accessibilityState?.expanded ?? a.props['aria-expanded']).toBe(false);
    expect(screen.queryByText('2~3일 걸려요')).toBeNull();
    await act(async () => fireEvent.press(a));
    expect(onExpandedChange).toHaveBeenLastCalledWith(['a']);
    expect(screen.getByText('2~3일 걸려요')).toBeTruthy();
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '교환' })));
    expect(onExpandedChange).toHaveBeenLastCalledWith(['b']);
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '해외' })));
    expect(onExpandedChange).toHaveBeenCalledTimes(2);
  });

  it('Pagination: 앱 기본은 "3 / 12", 번호형은 지금 쪽 표시', async () => {
    const onChange = jest.fn();
    await renderOb(
      <>
        <Pagination pageCount={12} defaultValue={3} onChange={onChange} />
        <Pagination pageCount={20} defaultValue={10} variant="pages" label="리뷰" />
      </>,
    );
    expect(screen.getByLabelText('12쪽 중 3쪽')).toBeTruthy();
    await act(async () => fireEvent.press(screen.getAllByRole('button', { name: '다음 페이지' })[0]));
    expect(onChange).toHaveBeenLastCalledWith(4);
    const ten = screen.getByRole('button', { name: '10페이지' });
    expect(ten.props['aria-current']).toBe('page');
    expect(screen.getByRole('button', { name: '20페이지' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: '15페이지' })).toBeNull();
  });

  it('Pagination: 좁으면 옆 번호를 줄이고, 더 좁으면 "10 / 20"', async () => {
    await renderOb(<Pagination pageCount={20} defaultValue={10} variant="pages" />);
    const nav = screen.getByLabelText('페이지');
    // 40 칸, 사이 4, 줄임표 16: 옆 번호 1개면 7칸 = 344, 0개면 5칸 = 264
    await act(async () => fireEvent(nav, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 300, height: 40 } } }));
    expect(screen.queryByRole('button', { name: '9페이지' })).toBeNull();
    expect(screen.getByRole('button', { name: '10페이지' })).toBeTruthy();
    await act(async () => fireEvent(nav, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 240, height: 40 } } }));
    expect(screen.getByLabelText('20쪽 중 10쪽')).toBeTruthy();
  });

  it('Breadcrumb: 링크와 지금 화면', async () => {
    const spy = jest.spyOn(Linking, 'openURL').mockResolvedValue(true as never);
    await renderOb(<Breadcrumb items={[{ label: '가구', href: 'https://example.com/f' }, { label: '침대' }]} />);
    await act(async () => fireEvent.press(screen.getByRole('link', { name: '가구' })));
    expect(spy).toHaveBeenCalledWith('https://example.com/f');
    expect(screen.getByText('침대').props['aria-current']).toBe('page');
    spy.mockRestore();
  });

  it('Popover: 버튼으로 열고 닫기로 닫는다', async () => {
    const onOpenChange = jest.fn();
    await renderOb(<Popover trigger={<Button>수수료 안내</Button>} title="송금 수수료" description="10번까지 무료예요" hasCloseButton onOpenChange={onOpenChange} />);
    expect(screen.queryByText('10번까지 무료예요')).toBeNull();
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '수수료 안내' })));
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByText('10번까지 무료예요')).toBeTruthy();
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '닫기' })));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });
});
