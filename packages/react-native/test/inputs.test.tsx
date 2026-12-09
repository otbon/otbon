import { fireEvent, screen } from '@testing-library/react-native';
import { Checkbox, CheckboxGroup, Radio, RadioGroup, Select, Switch, TextArea, TextField } from '../src';
import { renderOb } from './setup';

describe('TextField', () => {
  it('라벨로 찾고, 오류는 alert로 읽힌다', async () => {
    const onChange = jest.fn();
    await renderOb(<TextField label="닉네임" onChange={onChange} errorMessage="이미 쓰는 닉네임이에요" maxLength={10} />);
    const input = screen.getByLabelText('닉네임');
    await fireEvent.changeText(input, '옷본');
    expect(onChange).toHaveBeenCalledWith('옷본');
    expect(screen.getByRole('alert')).toHaveTextContent('이미 쓰는 닉네임이에요');
    expect(screen.getByLabelText('10자 중 2자')).toBeTruthy();
  });
  it('비밀번호는 보기 버튼으로 드러난다', async () => {
    await renderOb(<TextField label="비밀번호" type="password" />);
    expect(screen.getByLabelText('비밀번호').props.secureTextEntry).toBe(true);
    await fireEvent.press(screen.getByRole('button', { name: '비밀번호 보기' }));
    expect(screen.getByLabelText('비밀번호').props.secureTextEntry).toBe(false);
  });
  it('지우기', async () => {
    await renderOb(<TextField label="검색" defaultValue="포카" isClearable variant="search" />);
    await fireEvent.press(screen.getByRole('button', { name: '지우기' }));
    expect(screen.getByLabelText('검색').props.value).toBe('');
  });
});

describe('TextArea', () => {
  it('넘친 글자 수는 오류로', async () => {
    await renderOb(<TextArea label="후기" defaultValue="가나다라" maxLength={3} />);
    expect(screen.getByLabelText('후기').props['aria-invalid']).toBe(true);
  });
});

describe('선택', () => {
  it('Checkbox·CheckboxGroup', async () => {
    const onChange = jest.fn();
    await renderOb(
      <CheckboxGroup label="상태" onChange={onChange}>
        <Checkbox value="new">새 상품</Checkbox>
        <Checkbox value="used">중고</Checkbox>
      </CheckboxGroup>,
    );
    await fireEvent.press(screen.getByRole('checkbox', { name: '중고' }));
    expect(onChange).toHaveBeenCalledWith(['used']);
    expect(screen.getByRole('checkbox', { name: '중고' })).toBeChecked();
  });
  it('Radio는 하나만', async () => {
    await renderOb(
      <RadioGroup label="배송" defaultValue="a">
        <Radio value="a">일반</Radio>
        <Radio value="b">빠른</Radio>
      </RadioGroup>,
    );
    await fireEvent.press(screen.getByRole('radio', { name: '빠른' }));
    expect(screen.getByRole('radio', { name: '빠른' })).toBeChecked();
    expect(screen.getByRole('radio', { name: '일반' })).not.toBeChecked();
  });
  it('Switch', async () => {
    const onChange = jest.fn();
    await renderOb(<Switch onChange={onChange}>야간 알림</Switch>);
    await fireEvent.press(screen.getByRole('switch', { name: '야간 알림' }));
    expect(onChange).toHaveBeenCalledWith(true);
  });
  it('Select는 시트 목록에서 고른다', async () => {
    const onChange = jest.fn();
    await renderOb(<Select label="정렬" onChange={onChange} options={[{ value: 'new', label: '최신순' }, { value: 'pop', label: '인기순' }]} />);
    await fireEvent.press(screen.getByRole('combobox'));
    await fireEvent.press(screen.getByRole('radio', { name: '인기순' }));
    expect(onChange).toHaveBeenCalledWith('pop');
  });
});
