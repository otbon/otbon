# 유리

`data-recipe="glass"`

사진이나 색이 있는 배경 위에 뜨는 반투명 판이에요. 뒤가 흐리게 비쳐서 배경을 가리지 않고 글자나 버튼을 올릴 수 있어요. 첫 화면 사진 위의 버튼, 작업 사진 위의 설명 같은 곳에 써요.

## 쓰기

```tsx
<div data-recipe="glass" style={{ borderRadius: 'var(--ob-radius-card)', padding: 'var(--ob-space-lg)' }}>
  사진 위의 설명
</div>

<div data-recipe="glass" data-recipe-tone="dark">어두운 사진 위</div>
```

| 속성 | 값 | 기본 | |
| --- | --- | --- | --- |
| `data-recipe-tone` | `'dark'` | 없음(밝은 판) | 어두운 판에 흰 글자. 어두운 사진 위에 써요 |

- 바탕, 흐림, 테두리만 바꿔요. 크기, 모서리, 안쪽 여백은 쓰는 쪽에서 정해요.
- 흰 바탕 위에서는 차이가 거의 없어요. 사진이나 색 배경 위에서 써요.
- 넓은 판보다 작은 버튼이나 짧은 설명에 어울려요. 흐림은 그리는 비용이 커서, 한 화면에 몇 개만 써요.
- 굴절이나 색 번짐이 있는 효과(Liquid Glass)는 아니에요. 그런 효과는 WebGL이 필요해요.

## 접근성

- 밝은 판은 뒤가 검정이어도, 어두운 판은 뒤가 흰색이어도 글자 대비가 4.5:1을 넘어요.
- 투명도 줄이기를 켜거나 흐림을 그리지 못하는 브라우저에서는 거의 비치지 않는 판이 돼요.
- 고대비 모드에서는 판의 테두리가 보여요.

## 토큰

| 토큰 | 기본 | |
| --- | --- | --- |
| `recipe.glass.light-bg` · `light-opacity` | `color.bg.surface` · 0.7 | 밝은 판 |
| `recipe.glass.light-edge` | `color.border.subtle` | 밝은 판 테두리 |
| `recipe.glass.dark-bg` · `dark-opacity` | `color.black` · 0.56 | 어두운 판 |
| `recipe.glass.dark-fg` · `dark-edge-opacity` | `color.white` · 0.06 | 어두운 판 글자와 테두리 |
| `recipe.glass.blur` | 16px | |
| `recipe.glass.saturate` | 1.5 | 흐린 뒤 색이 바래지 않게 |

근거: [component-metrics 36절](../research/component-metrics.md)
