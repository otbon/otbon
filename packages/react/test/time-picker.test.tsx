// 시간 고르기
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nProvider } from 'react-aria-components/I18nProvider';
import { describe, expect, it, vi } from 'vitest';
import { TimePicker } from '../src';
import { formatKoreanTime, fromParts, hasAny, toParts } from '../src/TimePicker/time';
import { expectNoA11yViolations } from './axe';

describe('TimePicker', () => {
  it('글자 규칙: 24시간 ↔ 오전/오후', () => {
    expect(formatKoreanTime('00:05')).toBe('오전 12:05');
    expect(formatKoreanTime('12:00')).toBe('오후 12:00');
    expect(formatKoreanTime('15:30')).toBe('오후 3:30');
    expect(fromParts(toParts(23, 59))).toBe('23:59');
    expect(fromParts({ period: 0, hour: 12, minute: 0 })).toBe('00:00');
    expect(hasAny(0, null, 30, '13:00')).toBe(false);
  });

  it('목록에서 오후·3시·30분을 고르면 15:30, 분을 고르면 닫힌다', async () => {
    const onChange = vi.fn();
    const { container } = render(
      <I18nProvider locale="ko-KR">
        <TimePicker label="공개 시간" defaultValue="09:00" minuteStep={10} onChange={onChange} />
      </I18nProvider>,
    );
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole('button', { name: '시간 목록 열기' }));
    const dialog = screen.getByRole('dialog', { name: '공개 시간 시간' });
    const minuteList = within(dialog).getByRole('listbox', { name: '분' });
    expect(within(minuteList).getAllByRole('option')).toHaveLength(6);
    await userEvent.click(within(within(dialog).getByRole('listbox', { name: '오전/오후' })).getByRole('option', { name: '오후' }));
    await userEvent.click(within(within(dialog).getByRole('listbox', { name: '시' })).getByRole('option', { name: '3' }));
    await userEvent.click(within(minuteList).getByRole('option', { name: '30' }));
    expect(onChange).toHaveBeenLastCalledWith('15:30');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('범위 밖 시간은 고를 수 없다', async () => {
    render(
      <I18nProvider locale="ko-KR">
        <TimePicker label="방문 시간" defaultValue="10:00" minValue="09:00" maxValue="18:00" minuteStep={30} />
      </I18nProvider>,
    );
    await userEvent.click(screen.getByRole('button', { name: '시간 목록 열기' }));
    const hours = screen.getByRole('listbox', { name: '시' });
    expect(within(hours).getByRole('option', { name: '8' }).getAttribute('aria-disabled')).toBe('true');
    expect(within(hours).getByRole('option', { name: '9' }).getAttribute('aria-disabled')).toBeNull();
  });
});
