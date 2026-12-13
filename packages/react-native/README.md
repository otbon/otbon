# @otbon/react-native

React Native(Expo SDK 58, React Native 0.88) 컴포넌트. 웹(`@otbon/react`)과 같은 스펙, 같은 props 이름을 쓴다.

[컴포넌트 문서](https://otbon.yunjichoi.dev/components/)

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
- 아이콘: `phosphor-react-native`를 설치해 요소로 넘긴다(`icon={<HeartIcon />}`). 컴포넌트가 `size`·`color`를 정해 준다. 선택 상태는 `weight="fill"`.

## 컴포넌트

48종(웹 전용 SideNav 빼고). 이름과 props는 웹·Flutter와 같다.

- **행동**: Button, IconButton, TextButton, Fab, SplitButton
- **입력**: TextField, TextArea, Select, Checkbox, CheckboxGroup, Radio, RadioGroup, Switch, SearchField, SegmentedControl, Slider, OtpField, DatePicker, Calendar, TimePicker, TimeColumns, QuantityPicker
- **표시**: Badge, Divider, Rating, Accordion, Carousel, Timeline, Table, FileUpload, Avatar, AvatarGroup, TagGroup, Tag, Card, CardMedia, CardBody, CardTitle, CardMeta, List, ListItem
- **피드백**: Spinner, Banner, ProgressBar, Toast(`ToastProvider`, `toast.show`), Dialog, Skeleton, EmptyState
- **겹침**: Popover, Drawer, Tooltip(길게 누르기), BottomSheet, Menu(늘 시트로)
- **탐색**: Stepper, Pagination, Breadcrumb, TopBar, TabBar, Tabs, TabPanel

앱에서 바로 확인하려면 `apps/native`(Expo 미리보기 앱)를 연다: `pnpm --filter @otbon/native-preview start`.
