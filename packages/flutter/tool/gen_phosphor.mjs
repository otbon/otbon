// Phosphor Icons(MIT) core SVG에서 Flutter 아이콘 경로를 만든다.
// node packages/flutter/tool/gen_phosphor.mjs <@phosphor-icons/core 폴더>
import fs from 'node:fs';
import path from 'node:path';

const core = process.argv[2];
const version = JSON.parse(fs.readFileSync(path.join(core, 'package.json'), 'utf8')).version;
const reserved = new Set('abstract as assert async await base break case catch class const continue covariant default deferred do dynamic else enum export extends extension external factory false final finally for function get hide if implements import in interface is late library mixin new null of on operator part required rethrow return sealed set show static super switch sync this throw true try type typedef var void when while with yield hashCode runtimeType toString noSuchMethod'.split(' '));
const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const dPath = (file) => {
  const svg = fs.readFileSync(file, 'utf8');
  const ds = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);
  if (!ds.length || /<(circle|rect|line|polyline|polygon|ellipse)\b|opacity|transform/.test(svg)) throw new Error(`지원하지 않는 SVG: ${file}`);
  return ds.join('');
};
const lines = [];
const names = fs.readdirSync(path.join(core, 'assets/regular')).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)).sort();
for (const n of names) {
  let id = camel(n);
  if (/^[0-9]/.test(id)) id = `n${id}`;
  if (reserved.has(id)) id = `${id}Icon`;
  lines.push(`  static const ${id} = '${dPath(path.join(core, 'assets/regular', `${n}.svg`))}';`);
  lines.push(`  static const ${id}Fill = '${dPath(path.join(core, 'assets/fill', `${n}-fill.svg`))}';`);
}
const out = `// 만든 파일이에요. 고치지 마세요: node tool/gen_phosphor.mjs
// Phosphor Icons ${version} (MIT, Copyright (c) 2023 Phosphor Icons). THIRD_PARTY_LICENSES 참고.
// ignore_for_file: constant_identifier_names

/// Phosphor 아이콘 전체 경로(일반·채움, 256×256). \`OtbonPathIcon(OtbonPhosphor.heart)\`처럼 쓴다.
/// 이름은 Phosphor 이름의 camelCase이고, 채움은 끝에 Fill을 붙인다(\`heartFill\`).
/// 앱 빌드 때 쓰지 않은 아이콘은 빠진다.
abstract final class OtbonPhosphor {
${lines.join('\n')}
}
`;
fs.writeFileSync(new URL('../lib/src/foundation/phosphor.g.dart', import.meta.url), out);
console.log(`${names.length}개 × 2`);
