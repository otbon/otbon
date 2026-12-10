// 2차 컴포넌트 묶음 3
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Accordion, Breadcrumb, Button, Pagination, Popover } from '../src';
import { pageItems } from '../src/Pagination/Pagination';
import { expectNoA11yViolations } from './axe';

const faq = [
  { id: 'a', title: '배송은 얼마나 걸려요?', content: '주문 후 2~3일이 걸려요.' },
  { id: 'b', title: '교환할 수 있나요?', description: '7일 이내', content: '받은 날부터 7일 안에 할 수 있어요.' },
  { id: 'c', title: '해외 배송', content: '준비 중이에요.', isDisabled: true },
];

describe('Accordion', () => {
  it('제목 버튼이 펼침 상태를 알리고, 기본은 하나만 펼친다', async () => {
    const onExpandedChange = vi.fn();
    render(<Accordion items={faq} onExpandedChange={onExpandedChange} />);
    const a = screen.getByRole('button', { name: '배송은 얼마나 걸려요?' });
    const b = screen.getByRole('button', { name: /교환할 수 있나요/ });
    expect(a.getAttribute('aria-expanded')).toBe('false');
    expect(screen.getByRole('heading', { level: 3, name: '배송은 얼마나 걸려요?' })).toBeTruthy();
    await userEvent.click(a);
    expect(a.getAttribute('aria-expanded')).toBe('true');
    await userEvent.click(b);
    expect(a.getAttribute('aria-expanded')).toBe('false');
    expect(onExpandedChange).toHaveBeenLastCalledWith(['b']);
    expect(screen.getByRole('button', { name: '해외 배송' }).hasAttribute('disabled')).toBe(true);
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Accordion items={faq} variant="separated" defaultExpandedKeys={['a']} />);
    await expectNoA11yViolations(container);
  });
});

describe('Pagination', () => {
  it('보일 번호: 첫·끝은 늘, 가운데는 줄인다', () => {
    expect(pageItems(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(pageItems(1, 20)).toEqual([1, 2, 3, 4, 5, 'gap', 20]);
    expect(pageItems(10, 20)).toEqual([1, 'gap', 9, 10, 11, 'gap', 20]);
    expect(pageItems(20, 20)).toEqual([1, 'gap', 16, 17, 18, 19, 20]);
  });

  it('지금 쪽은 aria-current, 이전·다음', async () => {
    const onChange = vi.fn();
    render(<Pagination pageCount={20} defaultValue={10} onChange={onChange} />);
    expect(screen.getByRole('navigation', { name: '페이지' })).toBeTruthy();
    expect(screen.getByRole('button', { name: '10페이지' }).getAttribute('aria-current')).toBe('page');
    await userEvent.click(screen.getByRole('button', { name: '다음 페이지' }));
    expect(onChange).toHaveBeenLastCalledWith(11);
    await userEvent.click(screen.getByRole('button', { name: '20페이지' }));
    expect(screen.getByRole('button', { name: '다음 페이지' }).hasAttribute('disabled')).toBe(true);
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <Pagination pageCount={8} />
        <Pagination pageCount={8} variant="compact" label="리뷰 페이지" />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('Breadcrumb', () => {
  it('마지막은 지금 쪽(링크 아님)', () => {
    render(<Breadcrumb items={[{ label: '가구', href: '/furniture' }, { label: '침대', href: '/bed' }, { label: '침대 프레임' }]} />);
    expect(screen.getByRole('navigation', { name: '현재 위치' })).toBeTruthy();
    expect(screen.getByRole('link', { name: '가구' }).getAttribute('href')).toBe('/furniture');
    expect(screen.getByText('침대 프레임').getAttribute('aria-current')).toBe('page');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Breadcrumb items={[{ label: '홈', href: '/' }, { label: '설정' }]} />);
    await expectNoA11yViolations(container);
  });
});

describe('Popover', () => {
  it('누르면 열리고, 제목이 창 이름, Esc로 닫힌다', async () => {
    render(<Popover trigger={<Button>수수료 안내</Button>} title="수수료" description="송금 수수료는 무료예요" hasCloseButton />);
    await userEvent.click(screen.getByRole('button', { name: '수수료 안내' }));
    const dialog = screen.getByRole('dialog', { name: '수수료' });
    expect(dialog.textContent).toContain('무료예요');
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('닫기 버튼', async () => {
    const onOpenChange = vi.fn();
    render(<Popover trigger={<Button>열기</Button>} label="도움말" description="설명" hasCloseButton onOpenChange={onOpenChange} />);
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    expect(screen.getByRole('dialog', { name: '도움말' })).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: '닫기' }));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('접근성 위반이 없다', async () => {
    const { baseElement } = render(<Popover trigger={<Button>열기</Button>} title="안내" description="설명" defaultOpen />);
    await expectNoA11yViolations(baseElement as HTMLElement);
  });
});
