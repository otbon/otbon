// 수량 입력
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { QuantityPicker } from '../src';
import { expectNoA11yViolations } from './axe';

describe('QuantityPicker', () => {
  it('−/+로 바뀌고, 끝에 닿으면 그쪽 버튼이 막힌다', async () => {
    const onChange = vi.fn();
    const { container } = render(<QuantityPicker label="아메리카노 수량" defaultValue={1} maxValue={2} onChange={onChange} />);
    await expectNoA11yViolations(container);
    const plus = screen.getByRole('button', { name: '늘리기 아메리카노 수량' });
    const minus = screen.getByRole('button', { name: '줄이기 아메리카노 수량' });
    await userEvent.click(plus);
    expect(onChange).toHaveBeenLastCalledWith(2);
    expect(plus.hasAttribute('disabled') || plus.getAttribute('aria-disabled') === 'true').toBe(true);
    await userEvent.click(minus);
    await userEvent.click(minus);
    expect(onChange).toHaveBeenLastCalledWith(0);
    expect(minus.hasAttribute('disabled') || minus.getAttribute('aria-disabled') === 'true').toBe(true);
  });

  it('숫자를 바로 치거나 화살표로 바꾼다(spinbutton)', async () => {
    const onChange = vi.fn();
    render(<QuantityPicker label="인원" isLabelHidden defaultValue={2} onChange={onChange} />);
    const input = screen.getByRole('textbox', { name: '인원' });
    await userEvent.click(input);
    await userEvent.keyboard('{ArrowUp}');
    expect(onChange).toHaveBeenLastCalledWith(3);
    await userEvent.clear(input);
    await userEvent.type(input, '12');
    await userEvent.tab();
    expect(onChange).toHaveBeenLastCalledWith(12);
  });
});
