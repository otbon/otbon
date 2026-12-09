import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconButton, TabBar, TabPanel, Tabs, TopBar } from '../src';
import { expectNoA11yViolations } from './axe';

const I = () => <svg viewBox="0 0 1 1" />;

describe('TopBar', () => {
  it('제목은 h1, 뒤로 가기는 onBack을 부른다', async () => {
    const onBack = vi.fn();
    const { container } = render(<TopBar title="주문 내역" start="back" onBack={onBack} end={<IconButton icon={<I />} accessibilityLabel="검색" size="lg" />} />);
    expect(screen.getByRole('heading', { level: 1, name: '주문 내역' })).toBeTruthy();
    expect(screen.getByRole('banner')).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: '뒤로 가기' }));
    expect(onBack).toHaveBeenCalled();
    await expectNoA11yViolations(container);
  });
  it('large는 h1이 하나다', () => {
    render(<TopBar title="홈" variant="large" />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });
});

const tabItems = [
  { id: 'home', label: '홈', icon: <I /> },
  { id: 'map', label: '지도', icon: <I /> },
  { id: 'like', label: '찜', icon: <I />, badge: 3 },
  { id: 'my', label: '마이', icon: <I /> },
];

describe('TabBar', () => {
  it('선택된 항목은 aria-current, 다시 누르면 onReselect', async () => {
    const onChange = vi.fn();
    const onReselect = vi.fn();
    const { container } = render(<TabBar items={tabItems} selectedId="home" onChange={onChange} onReselect={onReselect} />);
    expect(screen.getByRole('navigation', { name: '주 메뉴' })).toBeTruthy();
    expect(screen.getByRole('button', { name: '홈' }).getAttribute('aria-current')).toBe('page');
    expect(screen.getByRole('button', { name: '찜, 새 소식 3개' })).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: '지도' }));
    expect(onChange).toHaveBeenCalledWith('map');
    await userEvent.click(screen.getByRole('button', { name: '홈' }));
    expect(onReselect).toHaveBeenCalledWith('home');
    await expectNoA11yViolations(container);
  });
});

describe('Tabs', () => {
  it('방향키로 옮기면 바로 바뀌고 패널이 따라간다', async () => {
    const onChange = vi.fn();
    const { container } = render(
      <Tabs items={[{ id: 'info', label: '정보' }, { id: 'review', label: '리뷰', count: 128 }, { id: 'qna', label: '문의', isDisabled: true }]} onChange={onChange} accessibilityLabel="상품">
        <TabPanel id="info">정보 내용</TabPanel>
        <TabPanel id="review">리뷰 내용</TabPanel>
        <TabPanel id="qna">문의 내용</TabPanel>
      </Tabs>,
    );
    expect(screen.getByRole('tab', { name: '리뷰 128' })).toBeTruthy();
    expect(screen.getByRole('tabpanel').textContent).toBe('정보 내용');
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenLastCalledWith('review');
    expect(screen.getByRole('tabpanel').textContent).toBe('리뷰 내용');
    expect(screen.getByRole('tab', { name: '문의' }).getAttribute('aria-disabled')).toBe('true');
    await expectNoA11yViolations(container);
  });
});
