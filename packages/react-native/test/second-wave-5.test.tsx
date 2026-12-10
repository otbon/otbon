import { act, fireEvent, screen } from '@testing-library/react-native';
import { Calendar, DatePicker, FileUpload, Table } from '../src';
import { addMonth, firstWeekday, monthCells } from '../src/DatePicker/calendar';
import { renderOb } from './setup';

type Order = { id: string; name: string; price: number };
const rows: Order[] = [
  { id: 'a', name: '이불', price: 39000 },
  { id: 'b', name: '베개', price: 12000 },
];

describe('2차 컴포넌트 묶음 5', () => {
  it('달력 계산', () => {
    expect(firstWeekday(2026, 12)).toBe(2); // 2026-12-01은 화요일
    expect(monthCells(2026, 2).filter(Boolean)).toHaveLength(28);
    expect(addMonth(2026, 12, 1)).toEqual({ y: 2027, m: 1 });
    expect(addMonth(2026, 1, -1)).toEqual({ y: 2025, m: 12 });
  });

  it('Table: 정렬 머리, 줄 고르기, 모두 고르기', async () => {
    const onSortChange = jest.fn();
    const onSelectionChange = jest.fn();
    await renderOb(
      <Table
        label="주문"
        rows={rows}
        columns={[
          { key: 'name', label: '상품' },
          { key: 'price', label: '금액', align: 'end', isSortable: true, render: (r) => `${r.price.toLocaleString('ko-KR')}원` },
        ]}
        sort={{ column: 'price', direction: 'ascending' }}
        onSortChange={onSortChange}
        selectionMode="multiple"
        selectedKeys={['a']}
        onSelectionChange={onSelectionChange}
      />,
    );
    await act(async () => fireEvent.press(screen.getByLabelText('금액, 오름차순')));
    expect(onSortChange).toHaveBeenCalledWith({ column: 'price', direction: 'descending' });
    expect(screen.getByRole('checkbox', { name: '모두 고르기', checked: 'mixed' })).toBeTruthy();
    await act(async () => fireEvent.press(screen.getByLabelText('모두 고르기')));
    expect(onSelectionChange).toHaveBeenLastCalledWith(['a', 'b']);
    expect(screen.getByText('39,000원')).toBeTruthy();
  });

  it('Calendar: 고를 수 없는 날은 막히고, 고르면 onSelect', async () => {
    const onSelect = jest.fn();
    await renderOb(<Calendar value="2026-12-10" onSelect={onSelect} isDateUnavailable={(d) => d === '2026-12-25'} />);
    expect(screen.getByText('2026년 12월')).toBeTruthy();
    await act(async () => fireEvent.press(screen.getByLabelText('12월 24일')));
    expect(onSelect).toHaveBeenCalledWith('2026-12-24');
    expect(screen.getByRole('button', { name: '12월 25일, 고를 수 없음', disabled: true })).toBeTruthy();
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '다음 달' })));
    expect(screen.getByText('2027년 1월')).toBeTruthy();
  });

  it('DatePicker: 값 글자와 이름', async () => {
    await renderOb(<DatePicker label="방문 날짜" defaultValue="2026-12-10" />);
    expect(screen.getByRole('button', { name: '방문 날짜, 2026년 12월 10일' })).toBeTruthy();
  });

  it('FileUpload: 개수, 추가, 지우기, 가득 차면 막힌다', async () => {
    const onAdd = jest.fn();
    const onRemove = jest.fn();
    const { rerender } = await renderOb(<FileUpload label="사진" items={[{ id: '1', name: 'a.jpg' }]} maxCount={2} onAdd={onAdd} onRemove={onRemove} />);
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '사진 추가, 2장 중 1장' })));
    expect(onAdd).toHaveBeenCalled();
    await act(async () => fireEvent.press(screen.getByRole('button', { name: 'a.jpg 지우기' })));
    expect(onRemove).toHaveBeenCalledWith('1');
    void rerender;
  });

  it('FileUpload: 파일 줄', async () => {
    await renderOb(
      <FileUpload
        label="서류"
        variant="file"
        items={[
          { id: '1', name: '계약서.pdf', size: 204800 },
          { id: '2', name: '통장.jpg', status: 'error', errorMessage: '10MB보다 커요' },
        ]}
      />,
    );
    expect(screen.getByText('200KB')).toBeTruthy();
    expect(screen.getByText('10MB보다 커요')).toBeTruthy();
    expect(screen.getByRole('button', { name: '파일 추가' })).toBeTruthy();
  });
});
