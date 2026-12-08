# ADR-0002: 토큰 이름 규칙

- 상태: 확정
- 날짜: 2026-12-08

## 상황

토큰 하나가 CSS 변수, TypeScript, Dart, Figma 변수, DESIGN.md로 동시에 나간다. 이름이 흔들리면 다섯 곳이 함께 흔들린다.
테마 교체(브랜드 × 모드)가 가능하려면 화면 코드가 '값'이 아니라 '역할'을 가리켜야 한다.
기본값의 근거는 [Phase 0 비교](../research/comparison.md)다.

## 결정

### 1. 공통 규칙

- 원본은 W3C DTCG 2025.10 JSON(`$value`, `$type`, `$description`). 참조는 `{color.blue.500}` 형식.
- 이름은 영어 소문자 kebab-case 조각을 점으로 잇는다: `분류.역할.변형`. 상태는 마지막 조각 뒤에 붙인다: `bg-hover`.
  DTCG에서는 토큰이 하위 토큰을 가질 수 없으므로 `bg`와 `bg-hover`는 형제로 둔다.
- 의미 토큰과 컴포넌트 토큰에는 색 이름(blue)·브랜드 이름·플랫폼 이름을 넣지 않는다.
- 없앨 토큰은 바로 지우지 않고 `$deprecated`로 표시해 새 토큰을 가리키게 한 뒤, 다음 메이저 버전에서 지운다.

### 2. 원시(Primitive) 토큰: 이름 = 값

값이 이름이라 플랫폼이 달라도 따로 계산할 필요가 없다. 화면 코드에서는 쓰지 않는다.

| 분류 | 이름 | 값 |
| --- | --- | --- |
| 색 | `color.{hue}.{50…950}`, `color.gray.{50…950}`, `color.white`, `color.black` | 11단계, OKLCH로 생성 |
| 크기 | `dimension.{0,2,4,8,12,16,20,24,32,40,48,56,64}` | px 값 그대로 |
| 모서리 | `radius.{0,2,4,8,12,16,20,24}`, `radius.full` | px, full = 9999 |
| 글자 크기 | `font-size.{12,14,16,18,20,24,28,32,40,48}` | px |
| 줄 높이 | `line-height.{tight,snug,normal,relaxed}` | 1.3, 1.4, 1.5, 1.6 |
| 굵기 | `font-weight.{regular,medium,semibold,bold}` | 400, 500, 600, 700 |
| 시간 | `duration.{100,200,300,400}` | ms |

### 3. 의미(Semantic) 토큰: 이름 = 역할

화면과 컴포넌트 코드는 이 계층만 쓴다. 라이트·다크와 브랜드에 따라 가리키는 원시 값이 바뀐다.

**색**: 모든 색 토큰은 `color.{그룹}.{역할}[-{변형}][-{상태}]` 순서를 따른다. 그룹이 맨 앞이라, 배경에는 `color.bg.*`, 글자·아이콘에는 `color.fg.*`, 테두리에는 `color.border.*`만 쓰도록 린트로 검사할 수 있다.

| 그룹 | 토큰 |
| --- | --- |
| 배경 `color.bg` | 회색 계열: `canvas`(페이지 바닥), `surface`(카드·시트), `surface-raised`(떠 있는 면), `subtle`(구분 띠), `inverse`, `overlay`(모달 뒤 딤) |
| | 브랜드: `accent`, `accent-hover`, `accent-pressed`, `accent-subtle`, `accent-subtle-pressed` |
| | 상태: `{success,warning,danger,info}`, `{…}-subtle` |
| 글자·아이콘 `color.fg` | 회색 계열: `default`, `secondary`, `tertiary`, `disabled`, `inverse` |
| | 브랜드·상태: `accent`, `accent-subtle`, `{success,warning,danger,info}`, `on-accent`, `on-{success,warning,danger,info}`(진한 배경 위) |
| 테두리 `color.border` | `default`, `subtle`, `strong`, `focus`, `accent`, `{success,warning,danger,info}` |

변형은 `subtle`(약하게) 하나만 둔다. 진한 쪽은 기본값이므로 이름을 붙이지 않는다. 상태는 `-hover`, `-pressed`, `-disabled`를 맨 끝에 붙인다.

**크기·모양** (밀도·모양 프리셋이 값을 바꾼다)

| 토큰 | 기본값(밀도 '기본', 모양 '둥근') |
| --- | --- |
| `space.{2xs,xs,sm,md,lg,xl,2xl,3xl}` | 2, 4, 8, 12, 16, 24, 32, 48 |
| `size.control.{sm,md,lg,xl}` | 32, 40, 48, 56 (버튼·입력창 높이) |
| `size.icon.{sm,md,lg}` | 16, 20, 24 |
| `size.touch-min` | 44 |
| `radius.{control,card,sheet,full}` | 8, 12, 16, full |
| `border-width.{default,strong}` | 1, 2 |
| `elevation.{0,1,2,3}` | 그림자 묶음 (Android는 elevation 값으로 변환) |
| `z.{dropdown,sticky,overlay,modal,toast}` | 쌓임 순서 |
| `opacity.{disabled,overlay}` | 0.4, 0.5 |
| `motion.duration.{fast,normal,slow}`, `motion.easing.{standard,enter,exit}` | 100, 200, 300 ms |

**글자** (복합 토큰: 글꼴, 크기, 굵기, 줄 높이, 자간)

| 토큰 | 크기 / 줄 높이 / 굵기 |
| --- | --- |
| `type.display-lg`, `type.display-md` | 40, 32 / 1.3 / bold |
| `type.title-lg`, `type.title-md`, `type.title-sm` | 24, 20, 18 / 1.4 / semibold |
| `type.body-lg`, `type.body-md`, `type.body-sm` | 18, 16, 14 / 1.5 / regular |
| `type.label-md`, `type.label-sm` | 14, 12 / 1.4 / medium |
| `type.caption` | 12 / 1.4 / regular |

가장 작은 글자는 12px이다. 숫자는 Phase 1에서 실제 화면을 보며 조정한다.

### 4. 컴포넌트(Component) 토큰

`{컴포넌트}.{변형}.{속성}-{상태}` 형식으로 쓰고, 의미 토큰을 가리킨다.
예: `button.primary.bg` → `{color.bg.accent}`, `button.primary.bg-pressed`, `input.default.border-focus`.

### 5. 플랫폼 출력 이름

| 출력 | 형식 | 예 |
| --- | --- | --- |
| CSS 변수 | `--ob-` + kebab-case | `--ob-color-bg-surface`, `--ob-radius-control` |
| SCSS | `$ob-` + kebab-case | `$ob-color-bg-surface` |
| TypeScript | 점 경로 + camelCase | `tokens.color.bg.surfaceRaised` |
| Dart | camelCase, ThemeExtension | `context.otbon.color.bgSurfaceRaised` |
| Figma 변수 | 슬래시 경로 | `color/bg/surface` |

접두어 `ob`는 고객사 프로젝트의 기존 CSS 변수와 충돌하지 않게 하기 위함이다.

## 검토한 대안

- 크기를 배수로 부르기(`space.1` = 4px): 플랫폼마다 곱셈을 해야 하고, 2px 같은 반 단계를 끼우기 어렵다. 원시는 값 그대로, 의미는 티셔츠 사이즈로 나눴다.
- 역할을 앞에 두기(`color.accent.bg`, `color.feedback.danger.bg`): 처음 초안의 방식. 회색 계열(`color.bg.surface`)과 순서가 섞여 일관성이 없었다. 당근 SEED가 쓰는 그룹 우선 방식(`$color.bg.brand-solid`)으로 통일했다.
- Material 방식(`primary`, `on-primary`, `primary-container`): 널리 쓰이지만 `container`·`on-` 조합이 직관적이지 않다. `bg`/`fg` 짝으로 바꿨다.
  Duckeep의 기존 DESIGN.md가 Material 방식이므로 옮길 때 이름 대응표가 필요하다.
- 의미 토큰에 `text`와 `icon`을 따로 두기: 대부분 같은 색이라 `fg` 하나로 합쳤다. 필요해지면 `fg-icon`을 추가한다.

## 결과

- 화면 코드는 `color.*`, `space.*`, `radius.*`, `size.*`, `type.*` 의미 토큰만 쓰며, 린트 규칙(@otbon/lint-config)이 이를 검사한다.
- 브랜드 교체는 브랜드(`accent`)·회색 계열이 가리키는 원시 값, 글꼴, `radius` 프리셋, `space`·`size` 밀도만 바꾼다.
- 이름을 바꾸는 비용이 크므로, v1.0 전까지는 이 ADR을 고쳐 쓰는 대신 새 ADR로 대체한다.

## 변경 기록

- 2026-12-08: 확정 직후, 공식 문서(Material 3, Apple HIG, 당근 SEED) 대조에서 색 토큰 이름 순서가 섞여 있는 것을 발견해 그룹 우선으로 통일했다. 이 ADR을 쓰는 코드가 아직 없어 새 ADR 대신 본문을 고쳤다.
