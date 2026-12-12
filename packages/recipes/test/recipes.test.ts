import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const srcDir = new URL('../src/', import.meta.url);
const recipes = readdirSync(srcDir).filter((f) => f.endsWith('.css'));
const tokensCss = readFileSync(new URL('../../tokens/dist/css/tokens.css', import.meta.url), 'utf8');
const defined = new Set([...tokensCss.matchAll(/(--ob-[\w-]+):/g)].map((m) => m[1]));

describe.each(recipes)('%s', (file) => {
  const css = readFileSync(new URL(file, srcDir), 'utf8');
  const name = file.replace(/\.css$/, '');

  it('data-recipe 속성 하나로 켠다', () => {
    expect(css).toContain(`[data-recipe~='${name}']`);
  });

  it('옷본 토큰만 쓴다(없는 --ob- 변수를 부르지 않는다)', () => {
    const own = new Set([...css.matchAll(/(?:@property |^\s*)(--ob-[\w-]+)(?=[\s:{])/gm)].map((m) => m[1]));
    const used = [...css.matchAll(/var\((--ob-[\w-]+)/g)].map((m) => m[1]);
    const missing = used.filter((v) => !defined.has(v) && !own.has(v));
    expect(missing).toEqual([]);
  });

  it('레시피 값은 레시피 토큰에서 온다(숫자를 박지 않는다)', () => {
    expect(css).toMatch(new RegExp(`var\\(--ob-recipe-${name}-`));
  });

  it('움직이는 레시피는 동작 줄이기를 켜면 움직임을 끈다', () => {
    if (!/transition|animation/.test(css)) return;
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
  });
});

describe('묶음', () => {
  it('레시피 토큰은 문서와 짝이 맞다', () => {
    for (const file of recipes) {
      const doc = new URL(`../../../docs/recipes/${file.replace(/\.css$/, '.md')}`, import.meta.url);
      expect(() => readFileSync(doc)).not.toThrow();
    }
  });
});
