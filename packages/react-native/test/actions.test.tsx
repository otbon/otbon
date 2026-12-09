import { fireEvent, screen } from '@testing-library/react-native';
import { Linking } from 'react-native';
import Svg from 'react-native-svg';
import { IconButton, TextButton } from '../src';
import { renderOb } from './setup';

const I = () => <Svg />;

describe('IconButton', () => {
  it('이름은 accessibilityLabel, 누르는 영역은 44 이상', async () => {
    await renderOb(<IconButton icon={<I />} accessibilityLabel="닫기" size="sm" />);
    const b = screen.getByRole('button', { name: '닫기' });
    expect(b.props.hitSlop).toBe(6);
  });
  it('토글은 눌린 상태를 알린다', async () => {
    const onChange = jest.fn();
    await renderOb(<IconButton icon={<I />} accessibilityLabel="찜하기" defaultSelected={false} onChange={onChange} />);
    const b = screen.getByRole('button', { name: '찜하기' });
    expect(b).not.toBeSelected();
    await fireEvent.press(b);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole('button', { name: '찜하기' }).props['aria-pressed']).toBe(true);
  });
});

describe('TextButton', () => {
  it('href면 링크로 열고, 바깥 링크는 "새 창"을 알린다', async () => {
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    await renderOb(<TextButton href="https://otbon.dev" isExternal>이용 약관</TextButton>);
    await fireEvent.press(screen.getByRole('link', { name: '이용 약관, 새 창' }));
    expect(open).toHaveBeenCalledWith('https://otbon.dev');
  });
  it('비활성이면 눌리지 않는다', async () => {
    const onPress = jest.fn();
    await renderOb(<TextButton isDisabled onPress={onPress}>더보기</TextButton>);
    await fireEvent.press(screen.getByRole('button', { name: '더보기' }));
    expect(onPress).not.toHaveBeenCalled();
  });
});
