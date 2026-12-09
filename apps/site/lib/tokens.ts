// @otbon/tokens 빌드 결과(dist/json)에서 기초 문서의 표를 만든다. 값을 손으로 옮겨 적지 않는다(ADR-0013).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { userText } from '@otbon/tokens/user-text';
import { REPO } from './content';

interface Dim { value: number; unit: string }
interface Color { hex: string; alpha?: number }
export interface Token {
  path: string;
  type: string;
  value: unknown;
  ref?: string;
  description?: string;
}

type Json = Record<string, Omit<Token, 'path'>>;
const load = (mode: 'light' | 'dark'): Json => JSON.parse(readFileSync(join(REPO, 'packages/tokens/dist/json', `${mode}.json`), 'utf8'));

let cache: { light: Json; dark: Json } | undefined;
const all = () => (cache ??= { light: load('light'), dark: load('dark') });

/** 접두어로 토큰을 고른다(라이트 값) */
export function tokens(prefix: string, { exact = false } = {}): Token[] {
  return Object.entries(all().light)
    .filter(([k]) => (exact ? k === prefix : k.startsWith(prefix + '.')))
    .map(([path, t]) => ({ path, ...t, description: userText(t.description) || undefined }));
}

export const darkOf = (path: string) => all().dark[path];

/** CSS 변수 이름 */
export const cssVar = (path: string) => `--ob-${path.replace(/\./g, '-')}`;

const dim = (d: Dim) => `${d.value}${d.unit}`;
const hex = (c: Color) => (c.alpha !== undefined && c.alpha < 1 ? `${c.hex} ${Math.round(c.alpha * 100)}%` : c.hex);

/** 사람이 읽는 값 */
export function format(t: Pick<Token, 'type' | 'value'>): string {
  const v = t.value as never;
  switch (t.type) {
    case 'color':
      return hex(v);
    case 'dimension':
    case 'duration':
      return dim(v);
    case 'cubicBezier':
      return `cubic-bezier(${(v as number[]).join(', ')})`;
    case 'fontWeight':
    case 'number':
      return String(v);
    case 'fontFamily':
      return (v as string[]).slice(0, 2).join(', ') + ' …';
    case 'shadow': {
      const list = Array.isArray(v) ? v : [v];
      return list.map((s: { offsetX: Dim; offsetY: Dim; blur: Dim; spread: Dim; color: Color }) => `${dim(s.offsetX)} ${dim(s.offsetY)} ${dim(s.blur)} ${dim(s.spread)} ${hex(s.color)}`).join(', ');
    }
    case 'typography': {
      const ty = v as { fontSize: Dim; fontWeight: number; lineHeight: number };
      return `${dim(ty.fontSize)} / ${ty.fontWeight} / ${ty.lineHeight}`;
    }
    default:
      return typeof v === 'object' ? JSON.stringify(v) : String(v);
  }
}

/** 마지막 이름 조각(color.bg.accent → accent) */
export const leaf = (path: string, prefix: string) => path.slice(prefix.length + 1);
