// 해석된 DTCG 값을 플랫폼 값으로 바꾸는 도우미
export const camel = (s) => String(s).replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());

export function colorString({ components, alpha = 1, hex }) {
  if (alpha >= 1) return (hex ?? toHex(components)).toLowerCase();
  const [r, g, b] = components.map((c) => Math.round(c * 255));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
function toHex(components) {
  return '#' + components.map((c) => Math.round(c * 255).toString(16).padStart(2, '0')).join('');
}
export function argb({ components, alpha = 1 }) {
  const h = (n) => Math.round(n * 255).toString(16).padStart(2, '0').toUpperCase();
  return '0x' + h(alpha) + components.map(h).join('');
}
export const px = (d) => (typeof d === 'object' ? d.value : parseFloat(d));
export const ms = (d) => (typeof d === 'object' ? (d.unit === 's' ? d.value * 1000 : d.value) : parseFloat(d));

/** 글꼴 목록에서 앱에 실제로 넣을 글꼴 이름 하나를 고른다(가변·시스템·일반 글꼴 제외). */
const GENERIC = new Set(['-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif', 'serif', 'monospace', 'ui-monospace', 'Roboto', 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', 'SFMono-Regular', 'Menlo', 'Consolas']);
export function nativeFamily(list) {
  const arr = Array.isArray(list) ? list : String(list).split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, ''));
  return arr.find((f) => !GENERIC.has(f) && !/Variable$/.test(f)) ?? arr[0];
}

export function shadowCss(v) {
  const layers = Array.isArray(v) ? v : [v];
  return layers
    .map((l) => `${px(l.offsetX)}px ${px(l.offsetY)}px ${px(l.blur)}px ${px(l.spread)}px ${colorString(l.color)}`)
    .join(', ');
}

/** 경로 목록 → 중첩 객체 */
export function nest(entries) {
  const root = {};
  for (const [path, value] of entries) {
    const keys = path.map(camel);
    let node = root;
    keys.slice(0, -1).forEach((k) => (node = node[k] ??= {}));
    node[keys.at(-1)] = value;
  }
  return root;
}

/** 값 객체 → TypeScript 타입 문자열 */
export function typeOf(value, indent = '') {
  if (Array.isArray(value)) return value.every((x) => typeof x === 'number') ? 'readonly number[]' : 'readonly string[]';
  if (value && typeof value === 'object') {
    const inner = indent + '  ';
    const props = Object.entries(value).map(([k, v]) => `${inner}readonly ${/^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${typeOf(v, inner)};`);
    return `{\n${props.join('\n')}\n${indent}}`;
  }
  return typeof value;
}
