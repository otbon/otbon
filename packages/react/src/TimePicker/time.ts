// 'HH:mm'(24시간) 글자와 오전/오후·시·분 사이를 오간다. 웹·RN·Flutter가 같은 규칙을 쓴다(docs/specs/time-picker.md)

export interface TimeParts {
  /** 0 = 오전, 1 = 오후 */
  period: 0 | 1;
  /** 1~12 */
  hour: number;
  minute: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

export function parseTime(v?: string | null): { h: number; m: number } | null {
  const m = v ? /^(\d{1,2}):(\d{2})$/.exec(v) : null;
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  return h < 24 && min < 60 ? { h, m: min } : null;
}

export const toKey = (h: number, m: number) => `${pad(h)}:${pad(m)}`;

export function toParts(h: number, m: number): TimeParts {
  return { period: h < 12 ? 0 : 1, hour: h % 12 || 12, minute: m };
}

export function fromParts({ period, hour, minute }: TimeParts): string {
  return toKey((hour % 12) + (period ? 12 : 0), minute);
}

/** '15:05' → '오후 3:05' */
export function formatKoreanTime(v: string): string {
  const t = parseTime(v);
  if (!t) return '';
  const p = toParts(t.h, t.m);
  return `${p.period ? '오후' : '오전'} ${p.hour}:${pad(p.minute)}`;
}

export const PERIODS = ['오전', '오후'] as const;
export const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
export const minutes = (step: number) => Array.from({ length: Math.ceil(60 / step) }, (_, i) => i * step);

/** 범위 밖이면 true. min·max는 'HH:mm' */
export function isOutside(key: string, min?: string, max?: string): boolean {
  return (min !== undefined && key < min) || (max !== undefined && key > max);
}

/** 그 시(또는 오전/오후)에 고를 수 있는 분이 하나라도 있는지 */
export function hasAny(period: 0 | 1, hour: number | null, step: number, min?: string, max?: string): boolean {
  const hours = hour === null ? HOURS : [hour];
  return hours.some((hr) => minutes(step).some((mi) => !isOutside(fromParts({ period, hour: hr, minute: mi }), min, max)));
}
