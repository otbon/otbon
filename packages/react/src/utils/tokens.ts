/** 토큰(CSS 변수)의 계산된 값을 숫자로 읽는다. 동작 시간·간격처럼 JS에 넘겨야 하는 값에 쓴다 */
function read(name: string): string {
  if (typeof document === 'undefined') return '';
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function readMs(name: string, fallback: number): number {
  const v = read(name);
  const n = parseFloat(v);
  if (!Number.isFinite(n)) return fallback;
  return v.endsWith('ms') ? n : v.endsWith('s') ? n * 1000 : n;
}

export function readPx(name: string, fallback: number): number {
  const n = parseFloat(read(name));
  return Number.isFinite(n) ? n : fallback;
}
