# 튕김

`data-recipe="bounce"`

누르면 살짝 작아졌다가, 손을 떼면 한 번 튕기며 돌아와요. 처음 나타날 때 튕기며 커지게도 할 수 있어요. 찜, 담기처럼 누르는 맛이 중요한 버튼이나 새로 생긴 배지에 써요.

## 쓰기

```tsx
<IconButton icon={<Heart />} accessibilityLabel="찜하기" data-recipe="bounce" />

<Badge>
  <span data-recipe="bounce" data-recipe-appear>3</span>
</Badge>
```

| 속성 | 값 | 기본 | |
| --- | --- | --- | --- |
| `data-recipe-appear` | 있음/없음 | 없음 | 처음 나타날 때 0.92배에서 튕기며 커져요 |

- 옷본 Button·IconButton은 `data-recipe`를 받아요. 원래 누를 때 작아지니, 레시피는 손을 뗄 때 돌아오는 곡선만 바꿔요.
- 직접 만든 요소에 붙이면 누를 때 작아지는 것까지 레시피가 해요.
- 금융·결제처럼 차분해야 하는 화면에는 쓰지 않아요. 한 화면에 한두 개만 써요.

## 움직임과 접근성

- 누르는 동안은 빠르게 0.97배로 작아지고, 떼면 0.5초 동안 1.006배까지 살짝 넘었다가 돌아와요. 나타날 때는 0.92배에서 1.016배까지 넘쳤다가 자리를 잡아요.
- 동작 줄이기를 켜면 크기가 변하지 않고, 나타날 때도 바로 보여요.

## 토큰

| 토큰 | 기본 | |
| --- | --- | --- |
| `recipe.bounce.easing` | 스프링 곡선(`linear()`) | 움직인 거리의 20%를 넘었다가 한 번 작게 되돌아와요 |
| `recipe.bounce.duration` | 0.5초 | |
| `recipe.bounce.pressed-scale` | `motion.pressed-scale` (0.97) | 기본 컴포넌트와 같아요 |
| `recipe.bounce.appear-scale` | 0.92 | 나타날 때 시작 크기 |

근거: [component-metrics 35절](../research/component-metrics.md)
