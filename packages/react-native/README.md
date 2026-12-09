# @otbon/react-native

React Native(Expo SDK 58, React Native 0.88) 컴포넌트. 웹(`@otbon/react`)과 같은 스펙, 같은 props 이름을 쓴다. 결정 배경은 [ADR-0011](../../docs/adr/0011-react-native-stack.md).

```tsx
import { OtbonProvider, Button } from '@otbon/react-native';

export default function App() {
  return (
    <OtbonProvider mode="system">
      <Button size="xl" isFullWidth onPress={() => {}}>다음</Button>
    </OtbonProvider>
  );
}
```

- 브랜드 테마: 테마 CLI가 만든 native 토큰을 `themes`로 넘긴다.
- 글꼴: 앱에서 Pretendard 정적 글꼴 4개를 `Pretendard-Regular`·`-Medium`·`-SemiBold`·`-Bold` 이름으로 불러온다(ADR-0005). 다른 이름이면 `fonts`로 알려 준다.

| 컴포넌트 | 스펙 |
| --- | --- |
| Button | [button.md](../../docs/specs/button.md) |
| Spinner | [spinner.md](../../docs/specs/spinner.md) |
