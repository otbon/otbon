// DESIGN.md 검사: front matter가 YAML로 읽히는지, 참조({colors.x} 등)가 모두 있는지, 절 순서가 명세대로인지.
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

const file = new URL('../dist/design/DESIGN.md', import.meta.url);
const text = readFileSync(file, 'utf8');
const [, fm, body] = text.split(/^---$/m);
const d = parse(fm);
const errors = [];
for (const key of ['name', 'colors', 'typography', 'rounded', 'spacing', 'components']) if (!d[key]) errors.push(`front matter에 ${key}가 없다`);
for (const [name, c] of Object.entries(d.colors ?? {})) if (!/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(c)) errors.push(`색 ${name}: ${c}`);
for (const [comp, props] of Object.entries(d.components ?? {}))
  for (const [k, val] of Object.entries(props))
    for (const m of String(val).matchAll(/\{([^}]+)\}/g)) {
      const [group, ...rest] = m[1].split('.');
      if (!(rest.join('.') in (d[group] ?? {}))) errors.push(`${comp}.${k}: ${m[0]}을 찾을 수 없다`);
    }
const ORDER = ['Overview', 'Colors', 'Typography', 'Layout', 'Elevation & Depth', 'Shapes', 'Motion & Micro-interaction', 'Voice & Content Strategy', 'Components', "Do's and Don'ts"];
const heads = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
let last = -1;
for (const h of heads) {
  const i = ORDER.indexOf(h);
  if (i === -1) continue;
  if (i < last) errors.push(`절 순서: ${h}`);
  last = i;
}
if (/undefined|NaN|\[object Object\]/.test(text)) errors.push('값이 비어 있는 곳이 있다(undefined·NaN)');
if (errors.length) {
  console.error(`DESIGN.md 검사 실패\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`DESIGN.md 검사 통과: 색 ${Object.keys(d.colors).length}, 글자 ${Object.keys(d.typography).length}, 컴포넌트 ${Object.keys(d.components).length}`);
