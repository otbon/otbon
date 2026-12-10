// 2차 컴포넌트 묶음 4
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button, Carousel, Drawer, Fab, SplitButton, Timeline } from '../src';
import { expectNoA11yViolations } from './axe';

const Plus = () => <svg viewBox="0 0 10 10" />;

describe('Carousel', () => {
  it('슬라이드 묶음 이름, 점으로 옮기고 지금 장만 읽는다', async () => {
    const onChange = vi.fn();
    render(
      <Carousel label="기획전" onChange={onChange}>
        <div>첫째</div>
        <div>둘째</div>
        <div>셋째</div>
      </Carousel>,
    );
    const region = screen.getByRole('region', { name: '기획전' });
    expect(region.getAttribute('aria-roledescription')).toBe('carousel');
    expect(screen.getByRole('group', { name: '1 / 3' })).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: '3번째 슬라이드' }));
    expect(onChange).toHaveBeenLastCalledWith(2);
    expect(screen.getByRole('button', { name: '3번째 슬라이드' }).getAttribute('aria-current')).toBe('true');
    expect(screen.getByRole('button', { name: '다음' }).hasAttribute('disabled')).toBe(true);
  });

  it('counter는 "1/3"을 그린다', () => {
    render(
      <Carousel label="배너" indicator="counter" hasArrows={false}>
        <div>a</div>
        <div>b</div>
        <div>c</div>
      </Carousel>,
    );
    expect(screen.getByText('1/3')).toBeTruthy();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <Carousel label="사진" isPeek>
        <div>a</div>
        <div>b</div>
      </Carousel>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('Timeline', () => {
  it('최근 일이 지금 단계', () => {
    render(
      <Timeline
        label="배송 조회"
        items={[
          { id: '3', title: '배송 중', time: '12월 11일 오전 9:02' },
          { id: '2', title: '집화 처리', time: '12월 10일 오후 6:40' },
          { id: '1', title: '주문 접수', time: '12월 10일 오후 2:14' },
        ]}
      />,
    );
    const items = within(screen.getByRole('list', { name: '배송 조회' })).getAllByRole('listitem');
    expect(items[0].getAttribute('aria-current')).toBe('step');
    expect(items[2].getAttribute('aria-current')).toBeNull();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Timeline items={[{ id: 'a', title: '처리 완료', description: '환불했어요' }]} order="oldest" />);
    await expectNoA11yViolations(container);
  });
});

describe('Drawer', () => {
  it('열면 대화 상자, 닫기로 닫힌다', async () => {
    const onOpenChange = vi.fn();
    render(
      <Drawer isOpen title="전체 메뉴" onOpenChange={onOpenChange}>
        <a href="#a">주문 내역</a>
      </Drawer>,
    );
    expect(screen.getByRole('dialog', { name: '전체 메뉴' })).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: '닫기' }));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('접근성 위반이 없다', async () => {
    const { baseElement } = render(
      <Drawer isOpen title="필터" placement="end" footer={<Button>적용</Button>}>
        <p>내용</p>
      </Drawer>,
    );
    await expectNoA11yViolations(baseElement as HTMLElement);
  });
});

describe('Fab', () => {
  it('아이콘만이면 accessibilityLabel이 이름, 글자가 있으면 글자가 이름', async () => {
    const onPress = vi.fn();
    render(
      <>
        <Fab icon={<Plus />} accessibilityLabel="글쓰기" onPress={onPress} placement="none" />
        <Fab icon={<Plus />} label="글쓰기" placement="none" />
      </>,
    );
    const buttons = screen.getAllByRole('button', { name: '글쓰기' });
    expect(buttons).toHaveLength(2);
    await userEvent.click(buttons[0]);
    expect(onPress).toHaveBeenCalled();
  });
});

describe('SplitButton', () => {
  it('기본 행동과 ▾ 메뉴', async () => {
    const onPress = vi.fn();
    const onAction = vi.fn();
    render(<SplitButton label="저장" onPress={onPress} onAction={onAction} items={[{ id: 'as', label: '다른 이름으로 저장' }, { id: 'draft', label: '임시 저장' }]} />);
    expect(screen.getByRole('group', { name: '저장' })).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: '저장' }));
    expect(onPress).toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: '다른 행동' }));
    await userEvent.click(screen.getByRole('menuitem', { name: '임시 저장' }));
    expect(onAction).toHaveBeenCalledWith('draft');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<SplitButton label="저장" items={[{ id: 'a', label: '임시 저장' }]} variant="outline" size="sm" />);
    await expectNoA11yViolations(container);
  });
});
