// 2차 컴포넌트 묶음 5
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nProvider } from 'react-aria-components/I18nProvider';
import { describe, expect, it, vi } from 'vitest';
import { DatePicker, FileUpload, SideNav, Table } from '../src';
import { formatBytes } from '../src/FileUpload/FileUpload';
import { expectNoA11yViolations } from './axe';

type Order = { id: string; name: string; price: number };
const rows: Order[] = [
  { id: 'a', name: '이불', price: 39000 },
  { id: 'b', name: '베개', price: 12000 },
];
const columns = [
  { key: 'name', label: '상품', isRowHeader: true },
  { key: 'price', label: '금액', align: 'end' as const, isSortable: true, render: (r: Order) => `${r.price.toLocaleString('ko-KR')}원` },
];

describe('Table', () => {
  it('표 이름, 열 머리, 정렬 버튼, 줄 고르기', async () => {
    const onSortChange = vi.fn();
    const onSelectionChange = vi.fn();
    render(<Table label="주문" columns={columns} rows={rows} sort={{ column: 'price', direction: 'ascending' }} onSortChange={onSortChange} selectionMode="multiple" onSelectionChange={onSelectionChange} />);
    const grid = screen.getByRole('grid', { name: '주문' });
    expect(within(grid).getAllByRole('columnheader')).toHaveLength(3);
    expect(screen.getByRole('rowheader', { name: '이불' })).toBeTruthy();
    expect(screen.getByText('39,000원')).toBeTruthy();
    const price = within(grid).getByRole('columnheader', { name: '금액' });
    expect(price.getAttribute('aria-sort')).toBe('ascending');
    await userEvent.click(price);
    expect(onSortChange).toHaveBeenLastCalledWith({ column: 'price', direction: 'descending' });
    await userEvent.click(within(grid).getAllByRole('checkbox')[1]);
    expect(onSelectionChange).toHaveBeenLastCalledWith(['a']);
  });

  it('줄이 없으면 빈 상태', () => {
    render(<Table label="주문" columns={columns} rows={[]} emptyState="주문이 없어요" />);
    expect(screen.getByText('주문이 없어요')).toBeTruthy();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Table label="주문" columns={columns} rows={rows} />);
    await expectNoA11yViolations(container);
  });
});

describe('SideNav', () => {
  const sections = [
    { id: 'main', items: [{ id: 'home', label: '홈', href: '/' }] },
    { id: 'pay', title: '결제', items: [{ id: 'guide', label: '결제 연동하기', items: [{ id: 'flow', label: '결제 흐름', href: '/flow' }, { id: 'admin', label: '어드민 설정', href: '/admin' }] }] },
  ];

  it('지금 쪽은 aria-current, 지금 쪽이 든 묶음은 펼쳐 둔다', async () => {
    render(<SideNav sections={sections} currentId="flow" />);
    expect(screen.getByRole('navigation', { name: '메뉴' })).toBeTruthy();
    expect(screen.getByRole('link', { name: '결제 흐름' }).getAttribute('aria-current')).toBe('page');
    const group = screen.getByRole('button', { name: '결제 연동하기' });
    expect(group.getAttribute('aria-expanded')).toBe('true');
    await userEvent.click(group);
    expect(screen.queryByRole('link', { name: '결제 흐름' })).toBeNull();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<SideNav sections={sections} currentId="home" />);
    await expectNoA11yViolations(container);
  });
});

describe('DatePicker', () => {
  it('값은 YYYY-MM-DD, 달력에서 고르면 바뀐다', async () => {
    const onChange = vi.fn();
    render(
      <I18nProvider locale="ko-KR">
        <DatePicker label="방문 날짜" defaultValue="2026-12-10" onChange={onChange} />
      </I18nProvider>,
    );
    expect(screen.getByRole('group', { name: '방문 날짜' })).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: /달력 열기/ }));
    const dialog = screen.getByRole('dialog');
    await userEvent.click(within(dialog).getByRole('button', { name: /24일/ }));
    expect(onChange).toHaveBeenLastCalledWith('2026-12-24');
  });

  it('고를 수 없는 날', async () => {
    render(
      <I18nProvider locale="ko-KR">
        <DatePicker label="날짜" defaultValue="2026-12-10" isDateUnavailable={(d) => d === '2026-12-25'} />
      </I18nProvider>,
    );
    await userEvent.click(screen.getByRole('button', { name: /달력 열기/ }));
    const cell = within(screen.getByRole('dialog')).getByRole('button', { name: /25일/ });
    expect(cell.getAttribute('aria-disabled')).toBe('true');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<DatePicker label="날짜" description="평일만 고를 수 있어요" />);
    await expectNoA11yViolations(container);
  });
});

describe('FileUpload', () => {
  it('크기 글자', () => {
    expect(formatBytes(900)).toBe('900B');
    expect(formatBytes(2048)).toBe('2KB');
    expect(formatBytes(1_258_291)).toBe('1.2MB');
  });

  it('사진 칸: 개수, 고르기, 지우기, 가득 차면 막힌다', async () => {
    const onSelect = vi.fn();
    const onRemove = vi.fn();
    const items = [{ id: '1', name: 'a.jpg', previewUrl: 'data:,' }];
    const { rerender } = render(<FileUpload label="사진" items={items} maxCount={2} onSelect={onSelect} onRemove={onRemove} />);
    const add = screen.getByRole('button', { name: '사진 추가, 2장 중 1장' });
    expect(add).toBeTruthy();
    const input = document.querySelector('input[type=file]') as HTMLInputElement;
    const f1 = new File(['x'], 'b.jpg', { type: 'image/jpeg' });
    const f2 = new File(['y'], 'c.jpg', { type: 'image/jpeg' });
    await act(async () => fireEvent.change(input, { target: { files: [f1, f2] } }));
    expect(onSelect).toHaveBeenCalledWith([f1]);
    await userEvent.click(screen.getByRole('button', { name: 'a.jpg 지우기' }));
    expect(onRemove).toHaveBeenCalledWith('1');
    rerender(<FileUpload label="사진" items={[...items, { id: '2', name: 'b.jpg' }]} maxCount={2} onSelect={onSelect} />);
    expect(screen.getByRole('button', { name: '사진 추가, 2장 중 2장' }).hasAttribute('disabled')).toBe(true);
  });

  it('파일 줄: 크기·올리는 중·오류', () => {
    render(
      <FileUpload
        label="서류"
        variant="file"
        items={[
          { id: '1', name: '계약서.pdf', size: 204800, status: 'done' },
          { id: '2', name: '신분증.png', status: 'uploading', progress: 40 },
          { id: '3', name: '통장.jpg', status: 'error', errorMessage: '10MB보다 커요' },
        ]}
      />,
    );
    expect(screen.getByText('200KB')).toBeTruthy();
    expect(screen.getByRole('progressbar', { name: '신분증.png 올리는 중' })).toBeTruthy();
    expect(screen.getByText('10MB보다 커요')).toBeTruthy();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <FileUpload label="사진" items={[{ id: '1', name: 'a.jpg', previewUrl: 'data:,' }]} maxCount={10} onRemove={() => {}} />
        <FileUpload label="서류" variant="file" items={[{ id: '1', name: '계약서.pdf', size: 1000 }]} onRemove={() => {}} />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
