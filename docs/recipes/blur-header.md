# 흐림 머리글

`data-recipe="blur-header"`

내려도 화면 맨 위에 붙어 있고, 뒤로 지나가는 내용이 흐리게 비치는 머리글이에요. 토스·원티드 웹이 이렇게 해요.

## 쓰기

```tsx
<header data-recipe="blur-header">
  <TopBar title="옷본" />
</header>
```

| 속성 | 값 | 기본 | |
| --- | --- | --- | --- |
| `data-recipe-reveal` | `'scroll'` | 없음 | 맨 위에서는 투명하고, 내리면 배경이 차올라요. 첫 화면이 큰 사진이나 제목인 랜딩에 써요 |

- 기본은 처음부터 흐린 반투명 배경이고, 조금 내리면 아래에 1px 선이 생겨요.
- `reveal=scroll`이면 머리글 높이만큼 바로 다음 내용을 끌어올려서, 첫 화면이 머리글 밑으로 들어가 비쳐요. 머리글 높이가 TopBar(56)와 다르면 `--ob-blur-header-height`를 고쳐요. 맨 위에서는 첫 화면 위에 글자가 놓이니, 사진이 어두우면 머리글 글자색을 밝게 바꿔요.
- 위치는 `position: sticky; top: 0`이에요. 머리글이 스크롤되는 영역의 맨 위 자식이어야 붙어 있어요.
- 높이와 안의 배치는 정하지 않아요. 안에 든 TopBar나 직접 만든 머리글이 정해요. 안에 옷본 TopBar가 있으면 TopBar 자체의 바탕과 아래 선은 꺼지고 이 레시피의 것이 보여요.
- 스크롤에 따라 바뀌는 부분은 CSS 스크롤 연동 애니메이션으로 해서 자바스크립트가 없어요. 이를 지원하지 않는 브라우저에서는 흐린 배경만 있고 선은 없어요.

## 접근성

- 동작 줄이기: 스크롤에 따라 바뀌지 않고 처음부터 배경과 선이 있어요.
- 투명도 줄이기: 비치지 않는 꽉 찬 배경이에요.
- 흐림을 그리지 못하는 브라우저도 꽉 찬 배경이에요. 뒤 내용 위에 글자가 겹쳐 읽기 어려워지는 일이 없어요.

## 토큰

| 토큰 | 기본 | |
| --- | --- | --- |
| `recipe.blur-header.bg` | `color.bg.surface` | 배경색 |
| `recipe.blur-header.bg-opacity` | 0.85 | 토스 0.75, 원티드 0.88 |
| `recipe.blur-header.blur` | 24px | 토스 20, 원티드 32 |
| `recipe.blur-header.saturate` | 1.5 | 흐린 뒤 색이 바래지 않게 |
| `recipe.blur-header.border` | `color.border.subtle` | 내리면 생기는 아래 선 |
| `recipe.blur-header.reveal-distance` | 64px | 이만큼 내리면 다 차올라요 |

근거: [component-metrics 31절](../research/component-metrics.md)
