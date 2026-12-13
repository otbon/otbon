# @otbon/tokens

옷본 디자인 토큰. 원본은 저장소의 `tokens/`(W3C DTCG 2025.10 JSON)이고, 이 패키지는 그것을 Style Dictionary v5로 빌드한 결과다.

[토큰·기초 문서](https://otbon.yunjichoi.dev/foundations/)

빌드된 결과만 쓰는 프로젝트(`@otbon/react`, `@otbon/react-native`)는 다른 패키지를 더 받지 않는다. 브랜드 토큰을 다시 만드는 도구(Style Dictionary, culori)는 `@otbon/cli`를 설치할 때 함께 들어온다.

## 출력

| 경로 | 쓰는 곳 | 내용 |
| --- | --- | --- |
| `@otbon/tokens/css` | 웹 (모든 스타일 방식) | CSS 변수 `--ob-*`. 라이트는 `:root`, 다크는 `[data-mode="dark"]`, 시스템 다크 모드 자동 대응 |
| `@otbon/tokens/scss` | SCSS | `$ob-*` 변수 (CSS 변수를 가리켜 모드 전환이 그대로 동작) |
| `@otbon/tokens` | CSS-in-JS (styled-components 등) | `vars.color.bg.surface` → `'var(--ob-color-bg-surface)'` |
| `@otbon/tokens/native` | React Native | `light`, `dark` 두 벌의 실제 값. 크기는 숫자, 줄 높이는 px, 그림자는 `boxShadow` 문자열 |
| `dist/dart/otbon_theme.dart` | Flutter | `otbonThemes`(라이트·다크 `OtbonTokens`). 클래스는 `otbon_flutter` 패키지에 있다(ADR-0014) |
| `@otbon/tokens/json/light`, `/dark` | 도구 | 해석된 값 전체 (대비 검사·미리보기가 사용) |

## 사용 예

```css
/* 웹: 앱 진입점에서 한 번 */
@import '@otbon/tokens/css';

.card {
  padding: var(--ob-space-lg);
  border-radius: var(--ob-radius-card);
  background: var(--ob-color-bg-surface);
}
```

```html
<!-- 다크 모드 고정: data-mode="dark", 라이트 고정: data-mode="light", 생략하면 시스템 설정을 따른다 -->
<html data-mode="dark">
```

```ts
// React Native
import { light, dark } from '@otbon/tokens/native';
const styles = StyleSheet.create({
  card: { padding: light.space.lg, borderRadius: light.radius.card, backgroundColor: light.color.bg.surface },
});
```

## 빌드와 검사

```bash
pnpm --filter @otbon/tokens build   # dist/ 생성 + 미리보기 페이지
pnpm --filter @otbon/tokens test    # WCAG AA 대비 검사 + 타입 검사
OTBON_BRAND=default pnpm --filter @otbon/tokens build   # 브랜드 지정 (기본 default)
```

빌드 후 `dist/preview/index.html`을 브라우저로 열면 색·글자·여백·버튼 예시를 라이트·다크로 볼 수 있다.

## 토큰을 고칠 때

- 의미·컴포넌트 토큰: `tokens/semantic/*.tokens.json`, `tokens/component/*.tokens.json`을 직접 고친다.
- 색 단계: `scripts/palette.mjs`(밝기·채도 곡선)나 `scripts/generate-palette.mjs`(색상)를 고치고 `pnpm tokens:generate`.
- 브랜드: `pnpm otbon theme create`로 만들거나 `tokens/brands/<이름>/config.json`을 고치고 `pnpm tokens:generate`. `*.tokens.json`은 직접 고치지 않는다.
- 브랜드 색과 관련된 의미 토큰(`color.bg.accent*`, `color.fg.accent*`, `color.fg.on-accent`, `color.border.focus`, `color.border.accent`)은 `tokens/semantic`이 아니라 테마 폴더의 `light/dark.tokens.json`에 있다. 대비를 맞춰 자동으로 정해지기 때문이다.
- 고친 뒤 `pnpm test`로 대비 검사를 통과하는지 확인한다.

## DESIGN.md

빌드하면 `dist/design/DESIGN.md`가 함께 생긴다(`@otbon/tokens/design.md`). 코딩 에이전트(Claude Code, Cursor, Stitch 등)가 옷본 테마로 화면을 만들 때 읽는 한 장짜리 설명서로, [DESIGN.md 명세](https://github.com/google-labs-code/design.md)(YAML 토큰 + 정해진 절)를 따른다.

- 앞부분(YAML): 색·글자·모서리·간격·움직임·컴포넌트 값. 브랜드 테마로 빌드하면 그 브랜드 값이 들어간다(`pnpm otbon build --brand <이름>`).
- 본문: 색 역할(라이트·다크), 글자 단계, 배치, 그림자, 모서리, 움직임, 말투, 컴포넌트 규칙, 하지 말 것.
- 프로젝트 루트에 복사해 두면 에이전트가 읽는다. `pnpm test`가 YAML·참조·절 순서를 검사한다.
