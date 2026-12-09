// 대비 검사: 글자·배경 조합이 WCAG 2.2 AA를 만족하는지 확인한다.
// 글자 4.5:1, 테두리·아이콘 같은 UI 요소 3:1. 비활성(disabled)은 WCAG 예외라 검사하지 않는다.
import { readFileSync } from 'node:fs';
import { wcagContrast } from 'culori';

const TEXT = 4.5;
const UI = 3;
const SURFACES = ['color.bg.canvas', 'color.bg.surface', 'color.bg.surface-raised', 'color.bg.subtle'];
const FEEDBACK = ['success', 'warning', 'danger', 'info'];

const pairs = [];
const add = (fg, bg, min) => pairs.push({ fg, bg, min });
for (const s of SURFACES) {
  for (const f of ['default', 'secondary', 'tertiary', 'accent']) add(`color.fg.${f}`, s, TEXT);
  for (const k of FEEDBACK) add(`color.fg.${k}`, s, TEXT);
  add('color.border.strong', s, UI);
  add('color.border.focus', s, UI);
}
for (const b of ['accent', 'accent-hover', 'accent-pressed']) add('color.fg.on-accent', `color.bg.${b}`, TEXT);
add('color.fg.accent-subtle', 'color.bg.accent-subtle', TEXT);
add('color.fg.accent-subtle', 'color.bg.accent-subtle-pressed', TEXT);
add('color.fg.inverse', 'color.bg.inverse', TEXT);
for (const k of FEEDBACK) {
  add(`color.fg.on-${k}`, `color.bg.${k}`, TEXT);
  add(`color.fg.${k}`, `color.bg.${k}-subtle`, TEXT);
  add(`color.border.${k}`, 'color.bg.surface', UI);
}
for (const v of ['primary', 'secondary', 'outline', 'danger']) add(`button.${v}.fg`, `button.${v}.bg`, TEXT);
add('button.primary.fg', 'button.primary.bg-pressed', TEXT);
add('button.secondary.fg', 'button.secondary.bg-pressed', TEXT);
add('input.default.fg', 'input.default.bg', TEXT);
add('input.default.placeholder', 'input.default.bg', TEXT);
add('input.default.border', 'input.default.bg', UI);
add('input.default.border-focus', 'input.default.bg', UI);

const hex = (t) => t.value.hex ?? t.value;
let failed = 0;
for (const mode of ['light', 'dark']) {
  const dist = process.env.OTBON_DIST ? new URL(`file://${process.env.OTBON_DIST.replace(/\/?$/, '/')}`) : new URL('../dist/', import.meta.url);
  const tokens = JSON.parse(readFileSync(new URL(`json/${mode}.json`, dist)));
  const rows = [];
  for (const { fg, bg, min } of pairs) {
    if (!tokens[fg] || !tokens[bg]) throw new Error(`토큰 없음: ${tokens[fg] ? bg : fg}`);
    const ratio = wcagContrast(hex(tokens[fg]), hex(tokens[bg]));
    if (ratio < min) {
      failed++;
      rows.push(`  ✗ ${fg} / ${bg}: ${ratio.toFixed(2)} (기준 ${min})`);
    }
  }
  console.log(`[${mode}] ${pairs.length}개 조합 검사, 실패 ${rows.length}개`);
  rows.forEach((r) => console.log(r));
}
if (failed) {
  console.error(`\n대비 기준 미달 ${failed}개. tokens/semantic 의 매핑을 고친다.`);
  process.exit(1);
}
console.log('\n모든 조합이 WCAG AA를 만족한다.');
