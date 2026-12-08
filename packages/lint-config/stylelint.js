// 옷본 stylelint 규칙 (ADR-0002)
// 컴포넌트·화면 CSS는 의미 토큰(var(--ob-...))만 쓴다. 색·여백·모서리·글자 값을 직접 쓰면 오류.
// 사용: stylelint.config.js 에서 `export default { extends: ['@otbon/lint-config/stylelint'] }`

const KEYWORDS = ['inherit', 'initial', 'unset', 'currentColor', 'transparent', 'none', '0', 'auto'];
// 문자열은 부분 일치로 처리되므로 모두 ^...$ 정규식으로 고정한다
const TOKEN_ONLY = ['/^var\\(--ob-[a-z0-9-]+\\)$/', ...KEYWORDS.map((k) => `/^${k}$/`)];
const SPACING = /^(margin|padding|gap|row-gap|column-gap|inset)(-.*)?$/;

export default {
  rules: {
    // 색: 16진수, 이름, 색 함수 금지 → color.* 토큰
    'color-no-hex': [true, { message: '색은 var(--ob-color-...) 토큰을 쓴다 (ADR-0002)' }],
    'color-named': ['never', { message: '색 이름 대신 var(--ob-color-...) 토큰을 쓴다' }],
    'function-disallowed-list': [
      ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch', 'color'],
      { message: '색 함수 대신 var(--ob-color-...) 토큰을 쓴다' },
    ],
    // 여백·모서리·글자 크기: px/rem/em 금지 → space.*, radius.*, type.* 토큰
    'declaration-property-unit-disallowed-list': [
      {
        [`/${SPACING.source}/`]: ['px', 'rem', 'em'],
        '/^border(-.*)?-radius$/': ['px', 'rem', 'em', '%'],
        'font-size': ['px', 'rem', 'em', 'pt'],
        'line-height': ['px', 'rem', 'em'],
        'letter-spacing': ['px', 'rem', 'em'],
      },
      { message: '값 대신 var(--ob-space-...), var(--ob-radius-...), var(--ob-type-...) 토큰을 쓴다' },
    ],
    // 굵기·쌓임 순서·그림자: 토큰만
    'declaration-property-value-allowed-list': [
      {
        'font-weight': TOKEN_ONLY,
        'z-index': [...TOKEN_ONLY, '/^-?1$/'],
        'box-shadow': TOKEN_ONLY,
        'font-family': TOKEN_ONLY,
      },
      { message: '이 속성은 var(--ob-...) 토큰만 쓴다' },
    ],
  },
};
