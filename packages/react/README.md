# @otbon/react

옷본 웹 컴포넌트. 동작·접근성은 React Aria Components(ADR-0003), 모양은 CSS Modules + 옷본 토큰(CSS 변수)이다.

## 쓰기

```tsx
import '@otbon/tokens/css';        // 기본 테마. 내 브랜드는 npx @otbon/cli init 후 './otbon/dist/css/tokens.css'
import '@otbon/react/styles.css';  // 컴포넌트 스타일
import { Button } from '@otbon/react';

<Button onPress={save}>저장</Button>
```

- 빌드 결과 맨 위에 `'use client'`가 있어 Next.js App Router의 서버 컴포넌트에서도 그대로 불러 쓴다.
- 라이트·다크는 `data-mode="dark"`를 감싼 요소(보통 `<html>`)에 둔다.
- 아이콘은 요소로 넘긴다(`iconStart={<Plus />}`). 크기와 색은 컴포넌트가 정한다. Phosphor 아이콘은 크기 기본값이 `1em`이라 그대로 맞는다.
- 클래스 이름은 `ob-컴포넌트-부분`(예: `ob-Button-root`)으로 고정이다. 상태는 React Aria의 data 속성(`data-hovered`, `data-pressed`, `data-focus-visible`, `data-disabled`, `data-pending`, `data-selected`)과 `data-variant`, `data-size`로 나온다.

## 컴포넌트

| 컴포넌트 | 스펙 |
| --- | --- |
| Button | [button.md](https://github.com/otbon/otbon/blob/main/docs/specs/button.md) |
| IconButton | [icon-button.md](https://github.com/otbon/otbon/blob/main/docs/specs/icon-button.md) |
| TextButton | [text-button.md](https://github.com/otbon/otbon/blob/main/docs/specs/text-button.md) |
| Spinner | [spinner.md](https://github.com/otbon/otbon/blob/main/docs/specs/spinner.md) |
| TextField | [text-field.md](https://github.com/otbon/otbon/blob/main/docs/specs/text-field.md) |
| TextArea | [text-area.md](https://github.com/otbon/otbon/blob/main/docs/specs/text-area.md) |
| Select | [select.md](https://github.com/otbon/otbon/blob/main/docs/specs/select.md) (좁은 화면의 BottomSheet 목록은 BottomSheet 구현 때) |
| Checkbox, CheckboxGroup | [checkbox.md](https://github.com/otbon/otbon/blob/main/docs/specs/checkbox.md) |
| RadioGroup, Radio | [radio.md](https://github.com/otbon/otbon/blob/main/docs/specs/radio.md) |
| Switch | [switch.md](https://github.com/otbon/otbon/blob/main/docs/specs/switch.md) |
| Badge | [badge.md](https://github.com/otbon/otbon/blob/main/docs/specs/badge.md) |
| TagGroup, Tag | [tag.md](https://github.com/otbon/otbon/blob/main/docs/specs/tag.md) |
| Avatar, AvatarGroup | [avatar.md](https://github.com/otbon/otbon/blob/main/docs/specs/avatar.md) |
| Card, CardMedia, CardBody, CardTitle, CardMeta | [card.md](https://github.com/otbon/otbon/blob/main/docs/specs/card.md) |
| List, ListItem | [list-item.md](https://github.com/otbon/otbon/blob/main/docs/specs/list-item.md) |
| Toast(`ToastProvider`, `toast.show`) | [toast.md](https://github.com/otbon/otbon/blob/main/docs/specs/toast.md) |
| Dialog | [dialog.md](https://github.com/otbon/otbon/blob/main/docs/specs/dialog.md) |
| Skeleton | [skeleton.md](https://github.com/otbon/otbon/blob/main/docs/specs/skeleton.md) |
| EmptyState | [empty-state.md](https://github.com/otbon/otbon/blob/main/docs/specs/empty-state.md) |
| Tooltip | [tooltip.md](https://github.com/otbon/otbon/blob/main/docs/specs/tooltip.md) |
| BottomSheet | [bottom-sheet.md](https://github.com/otbon/otbon/blob/main/docs/specs/bottom-sheet.md) |
| Menu | [menu.md](https://github.com/otbon/otbon/blob/main/docs/specs/menu.md) |
| TopBar | [top-bar.md](https://github.com/otbon/otbon/blob/main/docs/specs/top-bar.md) |
| TabBar | [tab-bar.md](https://github.com/otbon/otbon/blob/main/docs/specs/tab-bar.md) |
| Tabs, TabPanel | [tabs.md](https://github.com/otbon/otbon/blob/main/docs/specs/tabs.md) |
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
| SideNav | [side-nav.md](https://github.com/otbon/otbon/blob/main/docs/specs/side-nav.md) |
| DatePicker | [date-picker.md](https://github.com/otbon/otbon/blob/main/docs/specs/date-picker.md) |
| FileUpload | [file-upload.md](https://github.com/otbon/otbon/blob/main/docs/specs/file-upload.md) |

## 개발

```sh
pnpm --filter @otbon/react build   # dist/index.js, dist/otbon.css, 타입
pnpm --filter @otbon/react test    # Vitest(jsdom) + axe 접근성 검사 + 타입 검사
pnpm --filter @otbon/docs dev      # Storybook
```
