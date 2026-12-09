import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BottomSheet, Button, IconButton, Menu, Tooltip } from '../src';
import { expectNoA11yViolations } from './axe';

const Dots = () => <svg viewBox="0 0 1 1" />;

describe('Tooltip', () => {
  it('키보드 포커스로 바로 뜨고 버튼 설명으로 연결된다', async () => {
    render(
      <Tooltip content="더 보기">
        <IconButton icon={<Dots />} accessibilityLabel="더 보기" />
      </Tooltip>,
    );
    await userEvent.tab();
    const tip = await screen.findByRole('tooltip');
    expect(tip.textContent).toBe('더 보기');
    expect(screen.getByRole('button').getAttribute('aria-describedby')).toBe(tip.id);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());
  });
});

function SheetDemo(props: Partial<React.ComponentProps<typeof BottomSheet>>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onPress={() => setOpen(true)}>필터</Button>
      <BottomSheet isOpen={open} onOpenChange={setOpen} title="필터" {...props}>
        <p>내용</p>
      </BottomSheet>
    </>
  );
}

describe('BottomSheet', () => {
  it('제목이 이름이고 Esc·손잡이로 닫힌다', async () => {
    render(<SheetDemo />);
    await userEvent.click(screen.getByRole('button', { name: '필터' }));
    const dialog = screen.getByRole('dialog', { name: '필터' });
    await userEvent.click(within(dialog).getByRole('button', { name: '닫기' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await userEvent.click(screen.getByRole('button', { name: '필터' }));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  it('isDismissable=false면 손잡이가 없다', async () => {
    render(<SheetDemo isDismissable={false} footer={<Button>적용</Button>} />);
    await userEvent.click(screen.getByRole('button', { name: '필터' }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).queryByRole('button', { name: '닫기' })).toBeNull();
    expect(within(dialog).getByRole('button', { name: '적용' })).toBeTruthy();
  });

  it('접근성 위반이 없다', async () => {
    render(<BottomSheet isOpen title="정렬" showClose><p>내용</p></BottomSheet>);
    await expectNoA11yViolations(screen.getByRole('dialog'));
  });
});

const items = [
  { id: 'edit', label: '수정' },
  { id: 'share', label: '공유' },
  { id: 'danger', items: [{ id: 'delete', label: '삭제', isDanger: true }] },
];

describe('Menu', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('넓은 화면: 버튼으로 열고 고르면 실행하고 닫힌다', async () => {
    const onAction = vi.fn();
    render(<Menu trigger={<IconButton icon={<Dots />} accessibilityLabel="더 보기" />} label="글 메뉴" items={items} onAction={onAction} />);
    const trigger = screen.getByRole('button', { name: '더 보기' });
    expect(trigger.getAttribute('aria-haspopup')).toBe('true');
    await userEvent.click(trigger);
    const menu = screen.getByRole('menu');
    expect(within(menu).getAllByRole('menuitem')).toHaveLength(3);
    await expectNoA11yViolations(menu);
    await userEvent.click(within(menu).getByRole('menuitem', { name: '삭제' }));
    expect(onAction).toHaveBeenCalledWith('delete');
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
  });

  it('좁은 화면: BottomSheet 안에 메뉴가 열린다', async () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: true, media: q, addEventListener() {}, removeEventListener() {} }));
    render(<Menu trigger={<IconButton icon={<Dots />} accessibilityLabel="더 보기" />} label="글 메뉴" items={items} />);
    await userEvent.click(screen.getByRole('button', { name: '더 보기' }));
    const dialog = await screen.findByRole('dialog', { name: '글 메뉴' });
    expect(within(dialog).getByRole('menu')).toBeTruthy();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  it('selectionMode면 고른 항목이 체크로 표시된다', async () => {
    render(<Menu trigger={<Button>보기</Button>} label="보기 방식" items={[{ id: 'grid', label: '바둑판' }, { id: 'list', label: '목록' }]} selectionMode="single" selectedKeys={['grid']} />);
    await userEvent.click(screen.getByRole('button', { name: '보기' }));
    expect(screen.getByRole('menuitemradio', { name: '바둑판' }).getAttribute('aria-checked')).toBe('true');
  });
});
