import { fireEvent, render, screen } from '@testing-library/react-native';
import { Button, OtbonProvider } from '../src';

const wrap = (ui: React.ReactElement) => render(<OtbonProvider mode="light">{ui}</OtbonProvider>);

describe('Button', () => {
  it('누르면 onPress, 이름은 라벨', async () => {
    const onPress = jest.fn();
    await wrap(<Button onPress={onPress}>저장</Button>);
    const b = screen.getByRole('button', { name: '저장' });
    await fireEvent.press(b);
    expect(onPress).toHaveBeenCalled();
  });

  it('비활성이면 눌리지 않고 상태를 알린다', async () => {
    const onPress = jest.fn();
    await wrap(<Button onPress={onPress} isDisabled>저장</Button>);
    const b = screen.getByRole('button', { name: '저장' });
    expect(b).toBeDisabled();
    await fireEvent.press(b);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('처리 중이면 busy이고 눌리지 않는다', async () => {
    const onPress = jest.fn();
    await wrap(<Button onPress={onPress} isPending>결제하기</Button>);
    const b = screen.getByRole('button', { name: '결제하기' });
    expect(b).toBeBusy();
    await fireEvent.press(b);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('토큰 크기를 쓴다(lg 48, 모서리 14)', async () => {
    await wrap(<Button size="lg">다음</Button>);
    const b = screen.getByRole('button', { name: '다음' });
    expect(b).toHaveStyle({ height: 48, borderRadius: 14 });
  });

  it('Provider가 없으면 알려 준다', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    await expect(render(<Button>저장</Button>)).rejects.toThrow(/OtbonProvider/);
  });
});
