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
| IconButton | [icon-button.md](../../docs/specs/icon-button.md) |
| TextButton | [text-button.md](../../docs/specs/text-button.md) |
| Spinner | [spinner.md](../../docs/specs/spinner.md) |
| TextField | [text-field.md](../../docs/specs/text-field.md) |
| TextArea | [text-area.md](../../docs/specs/text-area.md) |
| Select | [select.md](../../docs/specs/select.md) |
| Checkbox, CheckboxGroup | [checkbox.md](../../docs/specs/checkbox.md) |
| Radio, RadioGroup | [radio.md](../../docs/specs/radio.md) |
| Switch | [switch.md](../../docs/specs/switch.md) |
| Badge | [badge.md](../../docs/specs/badge.md) |
| Divider | [divider.md](../../docs/specs/divider.md) |
| Avatar, AvatarGroup | [avatar.md](../../docs/specs/avatar.md) |
| TagGroup, Tag | [tag.md](../../docs/specs/tag.md) |
| Card, CardMedia, CardBody, CardTitle, CardMeta | [card.md](../../docs/specs/card.md) |
| List, ListItem | [list-item.md](../../docs/specs/list-item.md) |
| Toast(`ToastProvider`, `toast.show`) | [toast.md](../../docs/specs/toast.md) |
| Dialog | [dialog.md](../../docs/specs/dialog.md) |
| Skeleton | [skeleton.md](../../docs/specs/skeleton.md) |
| EmptyState | [empty-state.md](../../docs/specs/empty-state.md) |
| Tooltip(길게 누르기) | [tooltip.md](../../docs/specs/tooltip.md) |
| BottomSheet | [bottom-sheet.md](../../docs/specs/bottom-sheet.md) |
| Menu(늘 시트로) | [menu.md](../../docs/specs/menu.md) |
| TopBar | [top-bar.md](../../docs/specs/top-bar.md) |
| TabBar | [tab-bar.md](../../docs/specs/tab-bar.md) |
| Tabs, TabPanel | [tabs.md](../../docs/specs/tabs.md) |

앱에서 바로 확인하려면 `apps/native`(Expo 미리보기 앱)를 연다: `pnpm --filter @otbon/native-preview start`.
