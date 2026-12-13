# @otbon/lint-config

컴포넌트·화면 CSS에서 색·여백·모서리·글자 값을 직접 쓰지 못하게 막는 stylelint 규칙 (ADR-0002).

[문서 사이트](https://otbon.yunjichoi.dev)

```js
// stylelint.config.js
export default { extends: ['@otbon/lint-config/stylelint'] };
```

| 막는 것 | 대신 쓸 것 |
| --- | --- |
| `#3182f6`, `white`, `rgb()` 등 색 값 | `var(--ob-color-...)` |
| `padding: 16px`, `gap: 1rem` | `var(--ob-space-...)` |
| `border-radius: 8px` | `var(--ob-radius-...)` |
| `font-size`, `line-height`, `letter-spacing`의 px·rem | `var(--ob-type-...)` |
| `font-weight: 600`, `z-index: 999`, 직접 쓴 `box-shadow`, `font-family` | 해당 `var(--ob-...)` 토큰 |

`width`, `max-width` 같은 레이아웃 크기는 막지 않는다. React Native용 ESLint 규칙은 Phase 5에서 추가한다.
