import { act, fireEvent, screen } from '@testing-library/react-native';
import { QuantityPicker } from '../src';
import { renderOb } from './setup';

describe('QuantityPicker', () => {
  it('−/+로 바뀌고 범위 끝에서는 그 버튼이 막힌다', async () => {
    const onChange = jest.fn();
    await renderOb(<QuantityPicker label="아메리카노 수량" defaultValue={1} maxValue={2} onChange={onChange} />);
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '늘리기 아메리카노 수량' })));
    expect(onChange).toHaveBeenLastCalledWith(2);
    expect(screen.getByLabelText('아메리카노 수량 2')).toBeTruthy();
    expect(screen.getByRole('button', { name: '늘리기 아메리카노 수량' })).toBeDisabled();
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '줄이기 아메리카노 수량' })));
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '줄이기 아메리카노 수량' })));
    expect(onChange).toHaveBeenLastCalledWith(0);
    expect(screen.getByRole('button', { name: '줄이기 아메리카노 수량' })).toBeDisabled();
  });

  it('비활성이면 둘 다 막힌다', async () => {
    await renderOb(<QuantityPicker label="인원" defaultValue={2} isDisabled />);
    expect(screen.getByRole('button', { name: '줄이기 인원' })).toBeDisabled();
    expect(screen.getByRole('button', { name: '늘리기 인원' })).toBeDisabled();
  });
});
