# @otbon/recipes

옷본(Otbon)의 레시피예요. 써도 되고 안 써도 되는 웹 표현(움직임, 효과)을 `data-recipe` 속성 하나로 얹어요. 옷본 토큰만 쓰고, 기기에서 '동작 줄이기'를 켜면 움직임을 꺼요.

```bash
npm i @otbon/recipes
```

```tsx
import './otbon/dist/css/tokens.css'; // 옷본 토큰을 먼저
import '@otbon/recipes/styles.css';

<header data-recipe="blur-header">…</header>
<Card href="/work/1" data-recipe="lift zoom">…</Card>
<h1 data-recipe="hero-title">작은 가게도 단단한 화면을</h1>
```

| 레시피 | 이럴 때 |
| --- | --- |
| `blur-header` | 내려도 머리글이 떠 있고, 뒤 내용이 흐리게 비쳐요 |
| `lift` | 마우스를 올리면 카드가 살짝 떠올라요 |
| `zoom` | 마우스를 올리면 카드 안 그림이 살짝 커져요 |
| `hero-title` | 첫 화면 제목이 화면 폭을 따라 커져요 |
| `text-roll` | 마우스를 올리면 글자가 위로 굴러 바뀌어요 |
| `bounce` | 누르고 떼면 한 번 튕기며 돌아와요 |
| `glass` | 사진 위에 뜨는 반투명 판이에요 |

- 한 화면에 두세 개까지만 써요.
- 지금은 웹만 있어요.

[쓰는 법과 미리보기](https://otbon.yunjichoi.dev/recipes/)
