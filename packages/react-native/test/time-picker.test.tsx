import { act, fireEvent, screen, within } from '@testing-library/react-native';
import { TimeColumns, TimePicker } from '../src';
import { renderOb } from './setup';

describe('TimePicker', () => {
  it('값 글자, 시트에서 고르고 확인하면 바뀐다', async () => {
    const onChange = jest.fn();
    await renderOb(<TimePicker label="공개 시간" defaultValue="09:00" minuteStep={10} onChange={onChange} />);
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '공개 시간, 오전 9:00' })));
    await act(async () => fireEvent.press(within(screen.getByLabelText('오전/오후')).getByRole('radio', { name: '오후' })));
    await act(async () => fireEvent.press(within(screen.getByLabelText('시')).getByRole('radio', { name: '3' })));
    await act(async () => fireEvent.press(within(screen.getByLabelText('분')).getByRole('radio', { name: '30' })));
    expect(onChange).not.toHaveBeenCalled();
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '확인' })));
    expect(onChange).toHaveBeenCalledWith('15:30');
    expect(screen.getByRole('button', { name: '공개 시간, 오후 3:30' })).toBeTruthy();
  });

  it('범위 밖 칸은 막힌다', async () => {
    await renderOb(<TimeColumns value="10:00" minValue="09:00" maxValue="18:00" minuteStep={30} onChange={() => {}} />);
    const hours = screen.getByLabelText('시');
    expect(within(hours).getByRole('radio', { name: '8' }).props.accessibilityState?.disabled ?? within(hours).getByRole('radio', { name: '8' }).props['aria-disabled']).toBe(true);
    expect(within(screen.getByLabelText('분')).getAllByRole('radio')).toHaveLength(2);
  });
});
