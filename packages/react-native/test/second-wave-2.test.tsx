import { act, fireEvent, screen } from '@testing-library/react-native';
import { OtpField, Rating, Slider, Stepper } from '../src';
import { renderOb } from './setup';

const layout = (el: unknown, width: number) => fireEvent(el as never, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 44 } } });
const touch = (x: number) => ({ nativeEvent: { locationX: x, locationY: 10 } });

describe('2차 컴포넌트 묶음 2', () => {
  it('Slider: 끌면 값이 바뀌고, 놓으면 onChangeEnd, 값 글자를 읽는다', async () => {
    const onChange = jest.fn();
    const onChangeEnd = jest.fn();
    await renderOb(<Slider label="음량" defaultValue={0} onChange={onChange} onChangeEnd={onChangeEnd} formatValue={(v) => `${v}%`} />);
    const area = screen.getByText('음량').parent!.parent!.children[1] as never;
    await act(async () => layout(area, 224)); // 움직이는 길이 = 224 - 24 = 200
    await act(async () => fireEvent(area, 'responderGrant', touch(112)));
    expect(onChange).toHaveBeenLastCalledWith(50);
    await act(async () => fireEvent(area, 'responderRelease', touch(112)));
    expect(onChangeEnd).toHaveBeenLastCalledWith(50);
    const thumb = screen.getByLabelText('음량');
    expect(thumb.props.accessibilityValue.text).toBe('50%');
    await act(async () => fireEvent(thumb, 'accessibilityAction', { nativeEvent: { actionName: 'increment' } }));
    expect(onChange).toHaveBeenLastCalledWith(51);
  });

  it('Slider: 범위는 가까운 손잡이를 옮기고 서로 넘지 않는다', async () => {
    const onChange = jest.fn();
    await renderOb(<Slider<[number, number]> label="가격" defaultValue={[20, 80]} onChange={onChange} />);
    const area = screen.getByText('가격').parent!.parent!.children[1] as never;
    await act(async () => layout(area, 224));
    await act(async () => fireEvent(area, 'responderGrant', touch(12 + 170)));
    expect(onChange).toHaveBeenLastCalledWith([20, 85]);
    expect(screen.getByLabelText('가격 최소')).toBeTruthy();
  });

  it('OtpField: 숫자만, 다 채우면 onComplete, 문자 자동 채우기', async () => {
    const onComplete = jest.fn();
    await renderOb(<OtpField label="인증번호" length={4} onComplete={onComplete} />);
    const input = screen.getByLabelText('인증번호');
    expect(input.props.textContentType).toBe('oneTimeCode');
    await act(async () => fireEvent.changeText(input, '12a'));
    expect(screen.getByText('1', { includeHiddenElements: true })).toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();
    await act(async () => fireEvent.changeText(input, '482 913'));
    expect(onComplete).toHaveBeenCalledWith('4829');
  });

  it('Stepper: 단계마다 이름에 상태를 붙인다', async () => {
    await renderOb(<Stepper steps={[{ label: '약관 동의' }, { label: '본인 인증' }, { label: '정보 입력' }]} currentIndex={1} />);
    expect(screen.getByLabelText('1단계 약관 동의, 완료')).toBeTruthy();
    expect(screen.getByLabelText('2단계 본인 인증, 현재 단계')).toBeTruthy();
    expect(screen.getByLabelText('3단계 정보 입력')).toBeTruthy();
  });

  it('Rating: 누른 별까지, 보조 기술 동작, 읽기 전용은 한 이름', async () => {
    const onChange = jest.fn();
    await renderOb(
      <>
        <Rating defaultValue={3} onChange={onChange} />
        <Rating isReadOnly value={4.5} isValueShown count={1280} />
      </>,
    );
    const s = screen.getByLabelText('별점');
    expect(s.props.accessibilityValue.text).toBe('5점 만점 중 3점');
    // md: 별 24, 사이 4 → 줄 136. 둘째 별 왼쪽 끝 근처(30)도 2점
    await act(async () => fireEvent(s, 'responderGrant', touch(30)));
    expect(onChange).toHaveBeenLastCalledWith(2);
    await act(async () => fireEvent(s, 'accessibilityAction', { nativeEvent: { actionName: 'increment' } }));
    expect(onChange).toHaveBeenLastCalledWith(3);
    expect(screen.getByRole('img', { name: '별점 5점 만점에 4.5점, 1,280개' })).toBeTruthy();
    expect(screen.getByText('(1,280)')).toBeTruthy();
  });
});
