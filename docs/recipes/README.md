# 레시피

써도 되고 안 써도 되는 표현이에요(ADR-0015). 기본 컴포넌트는 그대로 두고, 화면에 맛을 더하고 싶을 때 골라 얹어요. 빼도 화면은 제대로 동작해요.

```bash
npm i @otbon/recipes
```

```tsx
import './otbon/dist/css/tokens.css';   // 토큰을 먼저
import '@otbon/recipes/styles.css';

<header data-recipe="blur-header">…</header>
```

| 레시피 | 이럴 때 | 웹 | 앱 |
| --- | --- | --- | --- |
| [흐림 머리글](blur-header.md) | 내려도 머리글이 떠 있고, 뒤 내용이 흐리게 비쳐요 | ✓ | |

## 공통 규칙

- 켜는 법은 `data-recipe="이름"` 하나예요. 여러 개는 띄어 써요(`data-recipe="blur-header lift"`).
- 값은 모두 레시피 토큰(`--ob-recipe-*`)에서 와요. 테마를 바꾸면 레시피도 따라가요.
- 기기에서 '동작 줄이기'를 켜면 움직임이 꺼지고 모양만 남아요. '투명도 줄이기'를 켜면 비치는 배경이 꽉 찬 배경으로 바뀌어요.
- 지금은 웹만 있어요. 앱은 실제로 필요해질 때 같은 이름으로 만들어요.
