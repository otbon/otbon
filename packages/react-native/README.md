# @otbon/react-native

React Native(Expo SDK 58, React Native 0.88) 컴포넌트. 웹(`@otbon/react`)과 같은 스펙, 같은 props 이름을 쓴다. 결정 배경은 [ADR-0011](https://github.com/otbon/otbon/blob/main/docs/adr/0011-react-native-stack.md).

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

- 브랜드 테마: `npx @otbon/cli init`이 만든 `./otbon/dist/native`를 `themes`로 넘긴다(`<OtbonProvider themes={themes}>`). 넘기지 않으면 기본 테마.
- 글꼴: 앱에서 Pretendard 정적 글꼴 4개를 `Pretendard-Regular`·`-Medium`·`-SemiBold`·`-Bold` 이름으로 불러온다(ADR-0005). 다른 이름이면 `fonts`로 알려 준다.

| 컴포넌트 | 스펙 |
| --- | --- |
| Button | [button.md](https://github.com/otbon/otbon/blob/main/docs/specs/button.md) |
| IconButton | [icon-button.md](https://github.com/otbon/otbon/blob/main/docs/specs/icon-button.md) |
| TextButton | [text-button.md](https://github.com/otbon/otbon/blob/main/docs/specs/text-button.md) |
| Spinner | [spinner.md](https://github.com/otbon/otbon/blob/main/docs/specs/spinner.md) |
| TextField | [text-field.md](https://github.com/otbon/otbon/blob/main/docs/specs/text-field.md) |
| TextArea | [text-area.md](https://github.com/otbon/otbon/blob/main/docs/specs/text-area.md) |
| Select | [select.md](https://github.com/otbon/otbon/blob/main/docs/specs/select.md) |
| Checkbox, CheckboxGroup | [checkbox.md](https://github.com/otbon/otbon/blob/main/docs/specs/checkbox.md) |
| Radio, RadioGroup | [radio.md](https://github.com/otbon/otbon/blob/main/docs/specs/radio.md) |
| Switch | [switch.md](https://github.com/otbon/otbon/blob/main/docs/specs/switch.md) |
| Badge | [badge.md](https://github.com/otbon/otbon/blob/main/docs/specs/badge.md) |
| Divider | [divider.md](https://github.com/otbon/otbon/blob/main/docs/specs/divider.md) |
| SearchField | [search-field.md](https://github.com/otbon/otbon/blob/main/docs/specs/search-field.md) |
| SegmentedControl | [segmented-control.md](https://github.com/otbon/otbon/blob/main/docs/specs/segmented-control.md) |
| Banner | [banner.md](https://github.com/otbon/otbon/blob/main/docs/specs/banner.md) |
| ProgressBar | [progress-bar.md](https://github.com/otbon/otbon/blob/main/docs/specs/progress-bar.md) |
| Slider | [slider.md](https://github.com/otbon/otbon/blob/main/docs/specs/slider.md) |
| OtpField | [otp-field.md](https://github.com/otbon/otbon/blob/main/docs/specs/otp-field.md) |
| Stepper | [stepper.md](https://github.com/otbon/otbon/blob/main/docs/specs/stepper.md) |
| Rating | [rating.md](https://github.com/otbon/otbon/blob/main/docs/specs/rating.md) |
| Accordion | [accordion.md](https://github.com/otbon/otbon/blob/main/docs/specs/accordion.md) |
| Pagination | [pagination.md](https://github.com/otbon/otbon/blob/main/docs/specs/pagination.md) |
| Breadcrumb | [breadcrumb.md](https://github.com/otbon/otbon/blob/main/docs/specs/breadcrumb.md) |
| Popover | [popover.md](https://github.com/otbon/otbon/blob/main/docs/specs/popover.md) |
| Carousel | [carousel.md](https://github.com/otbon/otbon/blob/main/docs/specs/carousel.md) |
| Timeline | [timeline.md](https://github.com/otbon/otbon/blob/main/docs/specs/timeline.md) |
| Drawer | [drawer.md](https://github.com/otbon/otbon/blob/main/docs/specs/drawer.md) |
| Fab | [fab.md](https://github.com/otbon/otbon/blob/main/docs/specs/fab.md) |
| SplitButton | [split-button.md](https://github.com/otbon/otbon/blob/main/docs/specs/split-button.md) |
| Table | [table.md](https://github.com/otbon/otbon/blob/main/docs/specs/table.md) |
| DatePicker, Calendar | [date-picker.md](https://github.com/otbon/otbon/blob/main/docs/specs/date-picker.md) |
| FileUpload | [file-upload.md](https://github.com/otbon/otbon/blob/main/docs/specs/file-upload.md) |
| Avatar, AvatarGroup | [avatar.md](https://github.com/otbon/otbon/blob/main/docs/specs/avatar.md) |
| TagGroup, Tag | [tag.md](https://github.com/otbon/otbon/blob/main/docs/specs/tag.md) |
| Card, CardMedia, CardBody, CardTitle, CardMeta | [card.md](https://github.com/otbon/otbon/blob/main/docs/specs/card.md) |
| List, ListItem | [list-item.md](https://github.com/otbon/otbon/blob/main/docs/specs/list-item.md) |
| Toast(`ToastProvider`, `toast.show`) | [toast.md](https://github.com/otbon/otbon/blob/main/docs/specs/toast.md) |
| Dialog | [dialog.md](https://github.com/otbon/otbon/blob/main/docs/specs/dialog.md) |
| Skeleton | [skeleton.md](https://github.com/otbon/otbon/blob/main/docs/specs/skeleton.md) |
| EmptyState | [empty-state.md](https://github.com/otbon/otbon/blob/main/docs/specs/empty-state.md) |
| Tooltip(길게 누르기) | [tooltip.md](https://github.com/otbon/otbon/blob/main/docs/specs/tooltip.md) |
| BottomSheet | [bottom-sheet.md](https://github.com/otbon/otbon/blob/main/docs/specs/bottom-sheet.md) |
| Menu(늘 시트로) | [menu.md](https://github.com/otbon/otbon/blob/main/docs/specs/menu.md) |
| TopBar | [top-bar.md](https://github.com/otbon/otbon/blob/main/docs/specs/top-bar.md) |
| TabBar | [tab-bar.md](https://github.com/otbon/otbon/blob/main/docs/specs/tab-bar.md) |
| Tabs, TabPanel | [tabs.md](https://github.com/otbon/otbon/blob/main/docs/specs/tabs.md) |

앱에서 바로 확인하려면 `apps/native`(Expo 미리보기 앱)를 연다: `pnpm --filter @otbon/native-preview start`.
