# 그림 확대

`data-recipe="zoom"`

마우스를 올리면 카드 안의 그림이 살짝 커져요. 토스·당근·원티드가 카드 목록에서 이렇게 해요. 상품, 글, 작업 목록처럼 그림이 있는 카드에 써요.

## 쓰기

```tsx
<Card href="/p/1" data-recipe="zoom">
  <CardMedia src="/bread.jpg" />
  <CardBody>
    <CardTitle>모카빵</CardTitle>
  </CardBody>
</Card>
```

- 안에 있는 `img`, `video`가 커져요. 그림을 감싼 상자가 `overflow: hidden`이어야 모서리 밖으로 넘치지 않아요. 옷본 CardMedia는 이미 그래요.
- 위로 뜨는 카드와 함께 쓸 수 있어요: `data-recipe="lift zoom"`.

## 움직임

- 마우스를 올리거나, 키보드로 안의 링크에 닿으면 그림이 1.04배가 돼요.
- 마우스가 없는 기기(터치)에서는 움직이지 않아요.
- 동작 줄이기를 켜면 커지지 않아요.

## 토큰

| 토큰 | 기본 | |
| --- | --- | --- |
| `recipe.zoom.scale` | 1.04 | 토스·당근 1.05, 원티드 1.025 |
| `recipe.zoom.duration` | `motion.duration.normal` (0.2초) | 토스·원티드 0.2, 당근 0.22 |
| `recipe.zoom.easing` | `motion.easing.standard` | |

근거: [component-metrics 32절](../research/component-metrics.md)
