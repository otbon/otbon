// 2차 컴포넌트 묶음 2
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { OtpField, Rating, Slider, Stepper } from '../src';
import { expectNoA11yViolations } from './axe';

describe('Slider', () => {
  it('키보드로 움직이고 값 글자를 스크린리더도 읽는다', async () => {
    const onChange = vi.fn();
    render(<Slider label="가격" defaultValue={50} step={10} formatValue={(v) => `${v}만원`} onChange={onChange} />);
    const thumb = screen.getByRole('slider', { name: '가격' });
    expect(thumb.getAttribute('aria-valuetext')).toBe('50만원');
    expect(screen.getByText('50만원')).toBeTruthy();
    await userEvent.click(thumb);
    await userEvent.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenLastCalledWith(60);
    expect(thumb.getAttribute('aria-valuetext')).toBe('60만원');
  });

  it('범위: 손잡이 둘, 이름은 최소·최대', () => {
    render(<Slider<[number, number]> label="가격" defaultValue={[20, 80]} marks={[{ value: 0, label: '0' }, { value: 100, label: '100' }]} />);
    const thumbs = screen.getAllByRole('slider');
    expect(thumbs).toHaveLength(2);
    expect(screen.getByRole('slider', { name: /최소/ })).toBeTruthy();
    expect(screen.getByText('20 ~ 80')).toBeTruthy();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Slider label="음량" defaultValue={30} />);
    await expectNoA11yViolations(container);
  });
});

describe('OtpField', () => {
  it('숫자만, 다 채우면 onComplete', async () => {
    const onComplete = vi.fn();
    render(<OtpField label="인증번호" length={4} onComplete={onComplete} />);
    const input = screen.getByRole('textbox', { name: '인증번호' });
    expect(input.getAttribute('autocomplete')).toBe('one-time-code');
    expect(input.getAttribute('inputmode')).toBe('numeric');
    await userEvent.type(input, '1a23');
    expect(onComplete).not.toHaveBeenCalled();
    await userEvent.type(input, '4');
    expect(onComplete).toHaveBeenCalledWith('1234');
  });

  it('붙여넣기도 칸에 나눠 보인다', async () => {
    render(<OtpField label="인증번호" />);
    const input = screen.getByRole('textbox', { name: '인증번호' });
    await userEvent.click(input);
    await userEvent.paste('482 913');
    expect((input as HTMLInputElement).value).toBe('482913');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<OtpField label="인증번호" errorMessage="번호가 맞지 않아요" />);
    await expectNoA11yViolations(container);
  });
});

describe('Stepper', () => {
  it('지금 단계는 aria-current, 앞 단계는 완료', () => {
    render(<Stepper steps={[{ label: '약관 동의' }, { label: '본인 인증' }, { label: '정보 입력' }]} currentIndex={1} />);
    expect(screen.getByRole('list', { name: '진행 단계' })).toBeTruthy();
    const items = screen.getAllByRole('listitem');
    expect(items[1].getAttribute('aria-current')).toBe('step');
    expect(items[0].textContent).toContain('완료');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Stepper orientation="vertical" steps={[{ label: '주문', description: '12월 10일' }, { label: '배송' }]} currentIndex={0} />);
    await expectNoA11yViolations(container);
  });
});

describe('Rating', () => {
  it('고르기: 키보드와 누르기', async () => {
    const onChange = vi.fn();
    render(<Rating defaultValue={3} onChange={onChange} />);
    const s = screen.getByRole('slider', { name: '별점' });
    expect(s.getAttribute('aria-valuetext')).toBe('5점 만점 중 3점');
    s.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenLastCalledWith(4);
    // 둘째 별의 왼쪽 반을 눌러도 2점
    s.querySelector('span')!.getBoundingClientRect = () => ({ left: 0, width: 100, top: 0, height: 20, right: 100, bottom: 20, x: 0, y: 0, toJSON() {} });
    s.setPointerCapture = () => {};
    fireEvent.pointerDown(s, { clientX: 22, pointerId: 1 });
    expect(onChange).toHaveBeenLastCalledWith(2);
  });

  it('보여 주기: 반 별, 숫자와 개수를 한 이름으로 읽는다', () => {
    render(<Rating isReadOnly value={4.5} isValueShown count={1280} />);
    expect(screen.getByRole('img', { name: '별점 5점 만점에 4.5점, 1,280개' })).toBeTruthy();
    expect(screen.getByText('(1,280)')).toBeTruthy();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <Rating defaultValue={2} />
        <Rating isReadOnly value={4} isValueShown />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
