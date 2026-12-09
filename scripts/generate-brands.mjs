// tokens/brands/<이름>/config.json 을 읽어 같은 폴더에 brand·light·dark.tokens.json 을 만든다.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { buildBrand } from '../packages/theme-cli/src/brand.mjs';

const root = new URL('../', import.meta.url);
const dir = new URL('tokens/brands/', root);
for (const name of readdirSync(dir)) {
  const cfgUrl = new URL(`${name}/config.json`, dir);
  if (!existsSync(cfgUrl)) continue;
  const { files, report } = buildBrand(JSON.parse(readFileSync(cfgUrl)), root);
  for (const [file, json] of Object.entries(files)) writeFileSync(new URL(`${name}/${file}`, dir), JSON.stringify(json, null, 2) + '\n');
  const notes = [...report.light.notes.map((n) => `라이트 ${n}`), ...report.dark.notes.map((n) => `다크 ${n}`)];
  console.log(`tokens/brands/${name}/ 생성 (브랜드 색 ${report.anchorStep}단계${notes.length ? ', 자동 조정 ' + notes.length + '건' : ''})`);
}
