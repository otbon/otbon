import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button, IconButton, Spinner, TextButton } from '../src';
import { expectNoA11yViolations } from './axe';

const Heart = () => <svg data-testid="heart" />;
const HeartFill = () => <svg data-testid="heart-fill" />;

describe('Button', () => {
  it('누르면 onPress, 기본 type은 button', async () => {
    const onPress = vi.fn();
    render(<Button onPress={onPress}>저장</Button>);
    const button = screen.getByRole('button', { name: '저장' });
    expect(button).toHaveProperty('type', 'button');
    await userEvent.click(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('변형·크기를 data 속성으로 내보낸다', () => {
    render(<Button variant="outline" size="lg" isFullWidth>취소</Button>);
    const button = screen.getByRole('button');
    expect(button.dataset.variant).toBe('outline');
    expect(button.dataset.size).toBe('lg');
    expect(button.hasAttribute('data-full-width')).toBe(true);
  });

  it('비활성이면 눌리지 않는다', async () => {
    const onPress = vi.fn();
    render(<Button isDisabled onPress={onPress}>저장</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onPress).not.toHaveBeenCalled();
    expect(screen.getByRole('button')).toHaveProperty('disabled', true);
  });

  it('처리 중이면 눌리지 않고, 포커스는 남고, 진행 표시가 있다', async () => {
    const onPress = vi.fn();
    render(<Button isPending onPress={onPress}>저장</Button>);
    const button = screen.getByRole('button');
    await userEvent.tab();
    expect(document.activeElement).toBe(button);
    await userEvent.click(button);
    await userEvent.keyboard('{Enter}');
    expect(onPress).not.toHaveBeenCalled();
    expect(button.hasAttribute('data-pending')).toBe(true);
    expect(screen.getByRole('progressbar')).toBeTruthy();
  });

  it('아이콘은 읽지 않고, accessibilityLabel이 이름이 된다', () => {
    render(<Button iconEnd={<Heart />} accessibilityLabel="다음 단계로">다음</Button>);
    expect(screen.getByRole('button', { name: '다음 단계로' })).toBeTruthy();
    expect(screen.getByTestId('heart').parentElement?.getAttribute('aria-hidden')).toBe('true');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        <Button>저장</Button>
        <Button variant="danger" isDisabled>탈퇴</Button>
        <Button isPending>결제</Button>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('IconButton', () => {
  it('이름은 accessibilityLabel', async () => {
    const onPress = vi.fn();
    render(<IconButton icon={<Heart />} accessibilityLabel="닫기" onPress={onPress} />);
    await userEvent.click(screen.getByRole('button', { name: '닫기' }));
    expect(onPress).toHaveBeenCalled();
    expect(screen.getByRole('button').dataset.variant).toBe('ghost');
  });

  it('isSelected·onChange를 주면 토글 버튼이 되고 켠 아이콘으로 바뀐다', async () => {
    const onChange = vi.fn();
    render(<IconButton icon={<Heart />} selectedIcon={<HeartFill />} accessibilityLabel="찜하기" defaultSelected={false} onChange={onChange} />);
    const button = screen.getByRole('button', { name: '찜하기' });
    expect(button.getAttribute('aria-pressed')).toBe('false');
    await userEvent.click(button);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByTestId('heart-fill')).toBeTruthy();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<IconButton icon={<Heart />} accessibilityLabel="찜하기" isSelected onChange={() => {}} />);
    await expectNoA11yViolations(container);
  });
});

describe('TextButton', () => {
  it('href가 있으면 링크', () => {
    render(<TextButton href="/notice">공지 전체 보기</TextButton>);
    expect(screen.getByRole('link', { name: '공지 전체 보기' }).getAttribute('href')).toBe('/notice');
  });

  it('외부 링크는 새 창으로 열고 그 사실을 이름에 넣는다', () => {
    render(<TextButton href="https://example.com" isExternal>이용약관</TextButton>);
    const link = screen.getByRole('link', { name: /이용약관.*새 창에서 열림/ });
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
  });

  it('href가 없으면 버튼', async () => {
    const onPress = vi.fn();
    render(<TextButton variant="neutral" onPress={onPress}>나중에 하기</TextButton>);
    await userEvent.click(screen.getByRole('button', { name: '나중에 하기' }));
    expect(onPress).toHaveBeenCalled();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <p>
        가입하면 <TextButton href="/terms" isInline>약관</TextButton>에 동의한 것으로 본다. <TextButton onPress={() => {}}>로그아웃</TextButton>
      </p>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('Spinner', () => {
  it('이름 있는 진행 표시', () => {
    render(<Spinner />);
    expect(screen.getByRole('progressbar', { name: '불러오는 중' })).toBeTruthy();
  });
});
