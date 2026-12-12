import { appModes } from './app-tokens.mjs';
import { nest, typeOf, colorString, px, ms, nativeFamily, shadowCss } from './values.mjs';

const HEADER = '// 옷본 토큰. 자동 생성 파일이므로 직접 고치지 않는다.\n';

/** 웹용: 모든 토큰을 CSS 변수 참조 문자열로 */
function varsObject(tokens) {
  return nest(tokens.map((t) => [t.path, `var(--${t.name})`]));
}
export const formatJs = (tokens) =>
  HEADER + `export const vars = ${JSON.stringify(varsObject(tokens), null, 2)};\nexport default vars;\n`;
export const formatDts = (tokens) =>
  HEADER + `export declare const vars: ${typeOf(varsObject(tokens))};\nexport default vars;\n`;

/** React Native용 값 변환 */
function nativeValue({ type, value }) {
  switch (type) {
    case 'color': return colorString(value);
    case 'dimension': return px(value);
    case 'duration': return ms(value);
    case 'fontWeight': return String(value);
    case 'fontFamily': return nativeFamily(value);
    case 'shadow': return shadowCss(value);
    case 'typography': {
      const size = px(value.fontSize);
      return {
        fontFamily: nativeFamily(value.fontFamily),
        fontSize: size,
        fontWeight: String(value.fontWeight),
        lineHeight: Math.round(size * value.lineHeight),
        letterSpacing: px(value.letterSpacing ?? 0),
      };
    }
    default: return value;
  }
}
const nativeTree = (json) => nest(Object.entries(json).map(([path, t]) => [path.split('.'), nativeValue(t)]));

export function formatNative(resolved) {
  resolved = appModes(resolved);
  const light = nativeTree(resolved.light);
  const dark = nativeTree(resolved.dark);
  return (
    HEADER +
    '// React Native용 값. 크기는 숫자(dp), 줄 높이는 px 값, 그림자는 boxShadow 문자열(RN 0.76+).\n' +
    `export const light = ${JSON.stringify(light, null, 2)};\n` +
    `export const dark = ${JSON.stringify(dark, null, 2)};\n` +
    'export const themes = { light, dark };\nexport default themes;\n'
  );
}
export function formatNativeDts(resolved) {
  resolved = appModes(resolved);
  const t = typeOf(nativeTree(resolved.light));
  return (
    HEADER +
    `export type OtbonNativeTokens = ${t};\n` +
    'export declare const light: OtbonNativeTokens;\nexport declare const dark: OtbonNativeTokens;\n' +
    'export declare const themes: { readonly light: OtbonNativeTokens; readonly dark: OtbonNativeTokens };\nexport default themes;\n'
  );
}
