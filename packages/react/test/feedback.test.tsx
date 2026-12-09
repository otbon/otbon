import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Button, Dialog, EmptyState, Skeleton, ToastProvider, toast } from '../src';
import { expectNoA11yViolations } from './axe';

function DialogDemo(props: Partial<React.ComponentProps<typeof Dialog>>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onPress={() => setOpen(true)}>열기</Button>
      <Dialog isOpen={open} onOpenChange={setOpen} title="글을 삭제할까요?" description="삭제하면 되돌릴 수 없어요." {...props} />
    </>
  );
}

describe('Dialog', () => {
  it('열면 제목이 이름, 본문이 설명이고 확인하면 닫힌다', async () => {
    const onConfirm = vi.fn();
    render(<DialogDemo onConfirm={onConfirm} />);
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    const dialog = screen.getByRole('alertdialog', { name: '글을 삭제할까요?' });
    expect(dialog.getAttribute('aria-describedby')).toBeTruthy();
    expect(document.activeElement?.textContent).toBe('확인');
    await userEvent.click(screen.getByRole('button', { name: '확인' }));
    expect(onConfirm).toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
  });

  it('danger는 처음 포커스가 취소에, Esc로 닫힌다', async () => {
    render(<DialogDemo variant="danger" confirmLabel="삭제" />);
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    expect(document.activeElement?.textContent).toBe('취소');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
  });

  it('확인이 Promise면 끝날 때까지 열려 있다', async () => {
    let resolve!: () => void;
    const onConfirm = () => new Promise<void>((r) => (resolve = r));
    render(<DialogDemo onConfirm={onConfirm} />);
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    await userEvent.click(screen.getByRole('button', { name: /확인/ }));
    expect(screen.getByRole('alertdialog')).toBeTruthy();
    await act(async () => resolve());
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
  });

  it('접근성 위반이 없다', async () => {
    render(<Dialog isOpen onOpenChange={() => {}} title="결제에 실패했어요" variant="alert" description="카드 정보를 확인해 주세요." />);
    await expectNoA11yViolations(screen.getByRole("alertdialog"));
  });
});

describe('Toast', () => {
  it('띄우면 읽히고, 새 것이 오면 이전 것은 사라진다', async () => {
    render(<ToastProvider />);
    act(() => void toast.show({ message: '저장했어요', icon: 'success' }));
    expect(await screen.findByText('저장했어요')).toBeTruthy();
    act(() => void toast.show({ message: '삭제했어요' }));
    expect(await screen.findByText('삭제했어요')).toBeTruthy();
    await waitFor(() => expect(screen.queryByText('저장했어요')).toBeNull());
    act(() => toast.dismiss());
  });

  it('행동을 누르면 실행하고 닫힌다', async () => {
    const undo = vi.fn();
    render(<ToastProvider />);
    act(() => void toast.show({ message: '삭제했어요', action: { label: '실행 취소', onPress: undo } }));
    await userEvent.click(await screen.findByRole('button', { name: '실행 취소' }));
    expect(undo).toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByText('삭제했어요')).toBeNull());
  });
});

describe('Toast 키보드', () => {
  it('화면 키보드가 아래를 가리면 그 높이만큼 위로 띄운다', async () => {
    const vv = Object.assign(new EventTarget(), { height: window.innerHeight, offsetTop: 0, scale: 1 });
    vi.stubGlobal('visualViewport', vv);
    render(<ToastProvider />);
    act(() => void toast.show({ message: '추가했어요' }));
    const region = (await screen.findByText('추가했어요')).closest('[role="region"]') as HTMLElement;
    expect(region.style.getPropertyValue('--otbon-toast-keyboard')).toBe('0px');
    act(() => {
      vv.height = window.innerHeight - 336;
      vv.dispatchEvent(new Event('resize'));
    });
    expect(region.style.getPropertyValue('--otbon-toast-keyboard')).toBe('336px');
    act(() => toast.dismiss());
    vi.unstubAllGlobals();
  });
});

describe('Skeleton·EmptyState', () => {
  it('Skeleton은 스크린리더에서 숨긴다', () => {
    const { container } = render(<Skeleton lines={3} />);
    expect(container.firstElementChild!.getAttribute('aria-hidden')).toBe('true');
    expect(container.querySelectorAll('[data-variant="text"]')).toHaveLength(3);
  });
  it('EmptyState는 제목 요소를 가진다', async () => {
    const { container } = render(<EmptyState title="아직 찜한 굿즈가 없어요" description="마음에 드는 굿즈에 ♡를 눌러 보세요" action={<Button variant="secondary">둘러보기</Button>} />);
    expect(screen.getByRole('heading', { name: '아직 찜한 굿즈가 없어요' })).toBeTruthy();
    await expectNoA11yViolations(container);
  });
});
