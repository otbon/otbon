# 위로 뜨는 카드

`data-recipe="lift"`

마우스를 올리면 카드가 살짝 떠오르고 그림자가 짙어져요. 누를 수 있는 카드라는 걸 보여 줘요. 포트폴리오 작업 목록, 랜딩의 기능 카드에 어울려요.

## 쓰기

```tsx
<Card variant="outline" href="/work/1" data-recipe="lift">
  <CardMedia src="/work-1.jpg" />
  <CardBody>
    <CardTitle>덕킵 개편</CardTitle>
  </CardBody>
</Card>
```

- 옷본 Card는 `data-recipe`를 바깥 상자에 그대로 붙여요. 직접 만든 상자에도 같은 속성을 붙이면 돼요.
- 그림 확대와 함께 쓸 수 있어요: `data-recipe="lift zoom"`.
- 상자가 없는 `plain` 카드에는 어울리지 않아요. 떠오른 상자가 보이지 않고 그림자만 생겨요. `plain`에는 [그림 확대](zoom.md)를 써요.

## 움직임

- 마우스를 올리거나, 키보드로 안의 링크에 닿으면 2px 떠오르고 그림자가 `elevation.2`가 돼요.
- 누르는 동안은 제자리로 내려와요.
- 마우스가 없는 기기(터치)에서는 움직이지 않아요. 누를 때의 반응은 Card가 이미 보여 줘요.
- 동작 줄이기를 켜면 떠오르지 않고 그림자만 짙어져요.

## 토큰

| 토큰 | 기본 | |
| --- | --- | --- |
| `recipe.lift.distance` | 2px | 갤러리 사이트 4~8보다 작게 |
| `recipe.lift.shadow` | `elevation.2` | 떠오른 높이 |
| `recipe.lift.duration` | `motion.duration.normal` (0.2초) | 토스·원티드 0.2, 당근 0.22 |
| `recipe.lift.easing` | `motion.easing.standard` | |

근거: [component-metrics 32절](../research/component-metrics.md)
