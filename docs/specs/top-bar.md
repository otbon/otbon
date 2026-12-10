# TopBar

- 상태: 초안
- 묶음: 탐색
- 토큰: `tokens/component/navigation.tokens.json` (`top-bar.*`)

화면 맨 위의 막대. 지금 어느 화면인지(제목)와 뒤로 가기, 화면의 행동 1~2개를 담는다. 계획서의 TopBar/Header이며, 웹 사이트의 전체 머리글(로고 + 메뉴)은 서비스마다 달라 2차 SideNav·Header 패턴에서 다룬다.

## 구조

```
┌──────────────────────────────────────┐
│ [←]        제목               [🔍][⋯] │  ← 시작: 뒤로 / 가운데: 제목 / 끝: 행동 최대 2개
└──────────────────────────────────────┘
```

- **시작** (선택): 뒤로 가기(`CaretLeft`) 또는 닫기(`X`, 모달로 연 화면). 첫 화면(탭의 루트)은 비우거나 로고.
- **제목** (선택): 한 줄, 넘치면 말줄임.
- **끝** (선택): IconButton 최대 2개, 또는 TextButton 하나("완료", "저장"). 세 번째 행동이 필요하면 두 번째 자리를 "더보기"(Menu)로 바꿔 그 안에 넣거나, 자주 쓰면 하단 TabBar로 옮긴다. 국내 서비스 다섯 곳 모두 1~2개였다(docs/research/component-metrics.md 27). 화면을 옮기는 아이콘은 `IconButton`의 `href`를 쓴다.

## 데스크톱: Header

너비 `layout.breakpoint.lg`(1024) 이상에서는 TopBar 대신 Header를 쓴다. 높이 `top-bar.height-desktop`(64), 아래 경계선은 늘 보인다.

```
[로고]  홈 지도 이벤트 커뮤니티   [검색창 360]          [🔔][아바타 ▾]
```

- 시작: 로고(홈 링크). 이어서 주 메뉴 링크(모바일 TabBar 항목과 같은 것). 지금 화면은 `aria-current="page"`로 굵게.
- 가운데: 검색창(TextField `variant="search"`) 선택.
- 끝: IconButton `md`와 계정 Menu(아바타 버튼 → 팝오버).
- 내용은 `layout.container`에 맞춰 가운데 정렬한다.
- 하위 화면의 뒤로 가기·제목은 Header 아래 본문 맨 위에 둔다(브라우저 뒤로 가기가 있으므로 뒤로 버튼은 선택).

## 변형

| variant | 모양 | 쓰는 곳 |
| --- | --- | --- |
| `default` | 제목 가운데, 높이 56 | 대부분의 하위 화면 |
| `large` | 막대 아래에 큰 제목(`title-lg`), 스크롤하면 작아져 막대 안으로 | 탭의 첫 화면("홈", "설정") |
| `transparent` | 배경 없음, 스크롤하면 배경이 생김 | 큰 이미지로 시작하는 상세 화면 |

제목 정렬은 플랫폼과 관계없이 **가운데**다(국내 앱 대부분이 그렇다). Android 기본(왼쪽)과 다르지만 한 서비스 안에서 같은 모양이 낫다.

## 크기

높이 `top-bar.height`(56) + 기기 위쪽 안전 영역(상태 표시줄). 양 끝 여백 `padding-x`(4) — 아이콘 버튼은 `lg`(48)라 눈에 보이는 아이콘은 가장자리에서 16 안쪽에 온다(Seed와 같음). TextButton·로고는 글자가 16에 오도록 띄운다. 글자 `title-md`(18). 실측 component-metrics 15절.

## 동작

- 스크롤하면 아래 경계선(`top-bar.color.border`)이 나타난다. 맨 위에서는 선이 없다.
- 위치는 고정(sticky). 길게 내려 읽는 화면(글 상세)에서도 고정하되, 2차에서 '내릴 때 숨기기'를 검토.
- 뒤로 가기는 앱의 뒤로 가기(Android 버튼·iOS 밀기)와 같은 동작.

## 접근성

- 웹: 머리글(`header`) 랜드마크, 제목은 화면의 `h1`. 앱: 제목은 헤더 역할(`accessibilityRole="header"`), 화면에 들어오면 제목을 먼저 읽는다.
- 뒤로 가기 버튼 이름 "뒤로 가기"(이전 화면 이름이 있으면 "홈으로 돌아가기").

## 쓰는 토큰

`top-bar.*`, 버튼은 IconButton `lg`.

## props

| 이름 | 타입 | 기본값 | 플랫폼 |
| --- | --- | --- | --- |
| `title` | string | | 모두 |
| `variant` | `'default' \| 'large' \| 'transparent'` | `'default'` | 모두 |
| `start` | `'back' \| 'close' \| 요소` | | 모두 |
| `onBack` | `() => void` | 라우터의 뒤로 | 모두 |
| `end` | 요소(최대 2개) | | 모두 |

## 플랫폼별 구현

- **웹**: `header` + sticky. 스크롤 감지는 `IntersectionObserver`.
- **RN**: Expo Router(React Navigation) 화면 머리글에 `header` 옵션으로 넣는다(`headerShown: false` 후 직접 그리기). 안전 영역 `useSafeAreaInsets`.
- **Flutter**: `PreferredSizeWidget`으로 직접. `AppBar`는 쓰지 않는다(Material 테마가 섞인다).

## 해야 할 것 / 하지 말 것

- 하지 말 것: 끝에 아이콘 3개 이상(→ ⋯ Menu), 제목에 브랜드 색, 로고와 뒤로 가기를 같이.
