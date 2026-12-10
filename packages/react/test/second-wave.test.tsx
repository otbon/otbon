// 2차 컴포넌트
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Banner, ProgressBar, SearchField, SegmentedControl, TextButton } from '../src';
import { expectNoA11yViolations } from './axe';

describe('SearchField', () => {
  it('검색 영역 안의 검색창, Enter로 검색, 지우기', async () => {
    const onSubmit = vi.fn();
    const onChange = vi.fn();
    render(<SearchField onSubmit={onSubmit} onChange={onChange} />);
    expect(screen.getByRole('search')).toBeTruthy();
    const box = screen.getByRole('searchbox', { name: '검색' });
    await userEvent.type(box, '포토카드{Enter}');
    expect(onSubmit).toHaveBeenCalledWith('포토카드');
    await userEvent.click(screen.getByRole('button', { name: '지우기' }));
    expect(onChange).toHaveBeenLastCalledWith('');
  });

  it('onCancel이 있으면 포커스 중에 취소', async () => {
    const onCancel = vi.fn();
    render(<SearchField onCancel={onCancel} />);
    expect(screen.queryByRole('button', { name: '취소' })).toBeNull();
    await userEvent.click(screen.getByRole('searchbox'));
    await userEvent.click(screen.getByRole('button', { name: '취소' }));
    expect(onCancel).toHaveBeenCalled();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<SearchField defaultValue="앨범" onCancel={() => {}} />);
    await expectNoA11yViolations(container);
  });
});

describe('SegmentedControl', () => {
  const items = [
    { id: 'list', label: '목록' },
    { id: 'map', label: '지도' },
    { id: 'off', label: '사진', isDisabled: true },
  ];
  it('하나만 고르는 라디오 묶음, 화살표로 옮긴다', async () => {
    const onChange = vi.fn();
    render(<SegmentedControl label="보기 방식" items={items} onChange={onChange} />);
    const group = screen.getByRole('radiogroup', { name: '보기 방식' });
    expect(group).toBeTruthy();
    expect((screen.getByRole('radio', { name: '목록' }) as HTMLInputElement).checked).toBe(true);
    await userEvent.click(screen.getByText('지도'));
    expect(onChange).toHaveBeenLastCalledWith('map');
    await userEvent.keyboard('{ArrowLeft}');
    expect(onChange).toHaveBeenLastCalledWith('list');
  });
  it('접근성 위반이 없다', async () => {
    const { container } = render(<SegmentedControl label="기간" items={items} size="lg" />);
    await expectNoA11yViolations(container);
  });
});

describe('Banner', () => {
  it('처음부터 있는 안내는 읽어 주지 않고, 나중에 끼우면 알린다', () => {
    const { rerender } = render(<Banner tone="warning" title="점검 예정이에요" description="12일 새벽 2시~4시" />);
    expect(screen.queryByRole('status')).toBeNull();
    rerender(<Banner tone="danger" title="결제에 실패했어요" isLive />);
    expect(screen.getByRole('alert').textContent).toContain('결제에 실패했어요');
  });
  it('닫기와 행동', async () => {
    const onClose = vi.fn();
    render(<Banner title="새 기능이 있어요" action={<TextButton size="sm">보기</TextButton>} onClose={onClose} />);
    await userEvent.click(screen.getByRole('button', { name: '닫기' }));
    expect(onClose).toHaveBeenCalled();
  });
  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        {(['neutral', 'info', 'success', 'warning', 'danger'] as const).map((t) => (
          <Banner key={t} tone={t} title={`${t} 안내`} description="설명" />
        ))}
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('ProgressBar', () => {
  it('값을 읽고, 값이 없으면 끝을 모르는 진행', () => {
    const { rerender } = render(<ProgressBar label="업로드" value={40} />);
    const bar = screen.getByRole('progressbar', { name: '업로드' });
    expect(bar.getAttribute('aria-valuenow')).toBe('40');
    expect(screen.getByText('40%')).toBeTruthy();
    rerender(<ProgressBar label="불러오는 중" isLabelHidden />);
    expect(screen.getByRole('progressbar', { name: '불러오는 중' }).getAttribute('aria-valuenow')).toBeNull();
  });
  it('접근성 위반이 없다', async () => {
    const { container } = render(<ProgressBar label="프로필 완성" value={3} maxValue={5} valueLabel="3/5" size="lg" />);
    await expectNoA11yViolations(container);
  });
});
