# @otbon/react

옷본 웹 컴포넌트. 동작·접근성은 React Aria Components(ADR-0003), 모양은 CSS Modules + 옷본 토큰(CSS 변수)이다.

[웹 컴포넌트 문서와 미리보기](https://otbon.yunjichoi.dev/components/)

## 쓰기

```tsx
import '@otbon/tokens/css';        // 기본 테마. 내 브랜드는 npx @otbon/cli init 후 './otbon/dist/css/tokens.css'
import '@otbon/react/styles.css';  // 컴포넌트 스타일
import { Button } from '@otbon/react';

<Button onPress={save}>저장</Button>
```

- 빌드 결과 맨 위에 `'use client'`가 있어 Next.js App Router의 서버 컴포넌트에서도 그대로 불러 쓴다.
- 라이트·다크는 `data-mode="dark"`를 감싼 요소(보통 `<html>`)에 둔다.
- 아이콘은 Phosphor 공식 패키지 `@phosphor-icons/react`를 설치해 요소로 넘긴다(`iconStart={<Plus />}`). 크기와 색은 컴포넌트가 정한다. 선택 상태는 `weight="fill"`.
- `href`를 받는 컴포넌트(Button·IconButton·TextButton·Card·ListItem 등)를 Next.js 라우터와 잇는 법: 앱 바깥을 `RouterProvider`(이 패키지에서 불러온다)로 한 번 감싼다. 바깥 사이트는 `isExternal`.
- 클래스 이름은 `ob-컴포넌트-부분`(예: `ob-Button-root`)으로 고정이다. 상태는 React Aria의 data 속성(`data-hovered`, `data-pressed`, `data-focus-visible`, `data-disabled`, `data-pending`, `data-selected`)과 `data-variant`, `data-size`로 나온다.

## 컴포넌트

49종. 이름과 props는 웹·React Native·Flutter가 같다.

- **행동**: Button, IconButton, TextButton, Fab, SplitButton
- **입력**: TextField, TextArea, Select, Checkbox, CheckboxGroup, RadioGroup, Radio, Switch, SearchField, SegmentedControl, Slider, OtpField, DatePicker, TimePicker, QuantityPicker
- **표시**: Badge, TagGroup, Tag, Avatar, AvatarGroup, Card, CardMedia, CardBody, CardTitle, CardMeta, List, ListItem, Divider, Rating, Accordion, Carousel, Timeline, Table, FileUpload
- **피드백**: Spinner, Toast(`ToastProvider`, `toast.show`), Dialog, Skeleton, EmptyState, Banner, ProgressBar
- **겹침**: Tooltip, BottomSheet, Menu, Popover, Drawer
- **탐색**: TopBar, TabBar, Tabs, TabPanel, Stepper, Pagination, Breadcrumb, SideNav

## 개발

```sh
pnpm --filter @otbon/react build   # dist/index.js, dist/otbon.css, 타입
pnpm --filter @otbon/react test    # Vitest(jsdom) + axe 접근성 검사 + 타입 검사
pnpm --filter @otbon/docs dev      # Storybook
```
