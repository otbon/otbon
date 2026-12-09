// 대비 검사: 글자·배경 조합이 WCAG 2.2 AA를 만족하는지 확인한다.
// 글자 4.5:1, 테두리·아이콘 같은 UI 요소 3:1. 비활성(disabled)은 WCAG 예외라 검사하지 않는다.
// 브랜드 색 배경 위 글자(버튼)만은 브랜드 설정의 contrast 값에 따라 기준이 다르다(ADR-0008).
//   perceptual(기본): 배경 밝기로 정한 쪽의 글자이고 밝기 차가 충분한가
//   wcag2: 다른 조합과 같이 4.5:1
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { converter, wcagContrast } from 'culori';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const BRAND_DIR = process.env.OTBON_BRAND_DIR ?? `${ROOT}tokens/brands/${process.env.OTBON_BRAND ?? 'default'}`;
const brandFile = `${BRAND_DIR}/brand.tokens.json`;
const STANDARD = (existsSync(brandFile) && JSON.parse(readFileSync(brandFile))?.$extensions?.['com.otbon.brand']?.config?.contrast) || 'perceptual';

// packages/theme-cli/src/palette.mjs 의 FLIP_L, MIN_DELTA_L 과 같은 값
const FLIP_L = 0.71;
const MIN_DELTA_L = 0.25;
const toOklch = converter('oklch');
const perceptualOk = (fg, bg) => {
  const lf = toOklch(fg).l;
  const lb = toOklch(bg).l;
  return (lb < FLIP_L ? lf > lb : lf < lb) && Math.abs(lf - lb) >= MIN_DELTA_L;
};
const ON_BRAND = 'on-brand';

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
for (const b of ['accent', 'accent-hover', 'accent-pressed']) add('color.fg.on-accent', `color.bg.${b}`, ON_BRAND);
add('color.fg.on-accent-strong', 'color.bg.accent-strong', UI);
add('color.fg.accent-subtle', 'color.bg.accent-subtle', TEXT);
add('color.fg.accent-subtle', 'color.bg.accent-subtle-pressed', TEXT);
add('color.fg.inverse', 'color.bg.inverse', TEXT);
for (const k of FEEDBACK) {
  add(`color.fg.on-${k}`, `color.bg.${k}`, TEXT);
  add(`color.fg.${k}`, `color.bg.${k}-subtle`, TEXT);
  add(`color.border.${k}`, 'color.bg.surface', UI);
}
add('button.primary.fg', 'button.primary.bg', ON_BRAND);
add('button.primary.fg', 'button.primary.bg-pressed', ON_BRAND);
for (const v of ['secondary', 'outline', 'danger']) add(`button.${v}.fg`, `button.${v}.bg`, TEXT);
add('button.secondary.fg', 'button.secondary.bg-pressed', TEXT);
add('input.default.fg', 'input.default.bg', TEXT);
add('input.default.placeholder', 'input.default.bg', TEXT);
add('input.default.border', 'input.default.bg', UI);
add('input.default.border-focus', 'input.default.bg', UI);
add('input.description.fg', 'color.bg.surface', TEXT);
add('input.default.placeholder', 'input.search.bg', TEXT);
add('input.default.fg', 'input.search.bg', TEXT);
add('selection.color.border', 'selection.color.bg', UI);
add('selection.color.mark', 'selection.color.bg-checked', UI);
add('selection.color.bg-checked', 'color.bg.surface', UI);
add('switch.color.track-off', 'color.bg.surface', UI);
add('switch.color.thumb-off', 'switch.color.track-off', UI);
add('switch.color.thumb-on', 'switch.color.track-on', UI);
add('switch.color.track-on', 'color.bg.surface', UI);
for (const v of ['count', 'neutral', 'accent']) add(`badge.${v}.fg`, `badge.${v}.bg`, TEXT);
add('tag.color.fg', 'tag.color.bg', TEXT);
add('tag.color.fg', 'tag.color.bg-hover', TEXT);
add('tag.color.fg-selected', 'tag.color.bg-selected', TEXT);
add('avatar.color.fg', 'avatar.color.bg', TEXT);
add('list-item.color.title', 'list-item.color.bg-selected', TEXT);
add('list-item.color.description', 'list-item.color.bg-pressed', TEXT);
add('toast.color.fg', 'toast.color.bg', TEXT);
add('tooltip.color.fg', 'tooltip.color.bg', TEXT);
add('dialog.color.body', 'dialog.color.bg', TEXT);
add('empty-state.color.body', 'color.bg.canvas', TEXT);
add('spinner.color.default', 'color.bg.surface', UI);
for (const f of ['item-fg', 'item-fg-danger', 'item-check', 'section']) add(`menu.color.${f}`, 'menu.color.bg', TEXT);
add('menu.color.item-fg', 'menu.color.item-bg-hover', TEXT);
add('tab-bar.color.fg', 'tab-bar.color.bg', TEXT);
add('tabs.color.fg', 'color.bg.surface', TEXT);
add('tabs.color.indicator', 'color.bg.surface', UI);

const hex = (t) => t.value.hex ?? t.value;
let failed = 0;
for (const mode of ['light', 'dark']) {
  const dist = process.env.OTBON_DIST ? new URL(`file://${process.env.OTBON_DIST.replace(/\/?$/, '/')}`) : new URL('../dist/', import.meta.url);
  const tokens = JSON.parse(readFileSync(new URL(`json/${mode}.json`, dist)));
  const rows = [];
  for (const { fg, bg, min } of pairs) {
    if (!tokens[fg] || !tokens[bg]) throw new Error(`토큰 없음: ${tokens[fg] ? bg : fg}`);
    const f = hex(tokens[fg]);
    const b = hex(tokens[bg]);
    const ratio = wcagContrast(f, b);
    if (min === ON_BRAND && STANDARD === 'perceptual') {
      if (!perceptualOk(f, b)) {
        failed++;
        rows.push(`  ✗ ${fg} / ${bg}: 브랜드 색 위 글자가 잘 읽히지 않음 (지각 기준, WCAG 2 대비 ${ratio.toFixed(2)})`);
      }
      continue;
    }
    const need = min === ON_BRAND ? TEXT : min;
    if (ratio < need) {
      failed++;
      rows.push(`  ✗ ${fg} / ${bg}: ${ratio.toFixed(2)} (기준 ${need})`);
    }
  }
  console.log(`[${mode}] ${pairs.length}개 조합 검사 (브랜드 버튼 글자: ${STANDARD === 'wcag2' ? 'WCAG 2' : '지각 기준'}), 실패 ${rows.length}개`);
  rows.forEach((r) => console.log(r));
}
if (failed) {
  console.error(`\n대비 기준 미달 ${failed}개. tokens/semantic 의 매핑을 고친다.`);
  process.exit(1);
}
console.log(STANDARD === 'wcag2' ? '\n모든 조합이 WCAG AA를 만족한다.' : '\n모든 조합이 기준을 만족한다 (브랜드 버튼 글자는 지각 기준, 나머지는 WCAG AA).');
