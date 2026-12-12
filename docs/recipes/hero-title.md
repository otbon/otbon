# 큰 제목

`data-recipe="hero-title"`

랜딩이나 포트폴리오 첫 화면의 큰 제목이에요. 휴대폰(375)에서 40px로 시작해 넓은 화면(1440)에서 96px까지, 화면 폭을 따라 부드럽게 커져요.

## 쓰기

```tsx
<h1 data-recipe="hero-title">작은 가게도 한 번에 단단한 화면을</h1>
```

- 크기, 굵기, 행간, 자간을 정해요. 색과 정렬은 쓰는 쪽에서 정해요.
- 한글이 낱말 중간에서 끊기지 않고, 줄 길이가 고르게 나뉘어요.
- 한 화면에 하나만 써요. 첫 화면의 가장 중요한 한 문장이에요.
- 더 크게 쓰고 싶으면 그 요소에서 `--ob-recipe-hero-title-size-max`를 바꿔요(예: `8rem`).

| 너비 | 375 | 768 | 1024 | 1440 이상 |
| --- | --- | --- | --- | --- |
| 크기 | 40 | 61 | 74 | 96 |

## 접근성

- 글자 크기에 rem이 섞여 있어서, 사용자가 브라우저 글자 크기를 키우면 함께 커져요.
- 움직임이 없어서 동작 줄이기와 상관없어요.

## 토큰

| 토큰 | 기본 | |
| --- | --- | --- |
| `recipe.hero-title.size-min` | 2.5rem (40px) | 토스 40, 당근·뱅크샐러드 36 |
| `recipe.hero-title.size-max` | 6rem (96px) | 토스 80, 원티드랩 128 |
| `recipe.hero-title.size-base` · `size-slope` | 1.27rem · 5.26 | 크기 = base + slope × 1vw |
| `recipe.hero-title.line-height` | 1.15 | 원티드랩 1.08, 토스 1.2 |
| `recipe.hero-title.letter-spacing` | -0.02em | 원티드랩 -0.035em |
| `recipe.hero-title.font-weight` | `font-weight.bold` | 토스·당근 700 |

근거: [component-metrics 33절](../research/component-metrics.md)
