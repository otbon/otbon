// tokens/brands/*.config.json 을 읽어 같은 이름의 .tokens.json 을 만든다.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { buildBrandTokens } from './brand.mjs';

const dir = new URL('../tokens/brands/', import.meta.url);
for (const file of readdirSync(dir).filter((f) => f.endsWith('.config.json'))) {
  const config = JSON.parse(readFileSync(new URL(file, dir)));
  const out = file.replace('.config.json', '.tokens.json');
  writeFileSync(new URL(out, dir), JSON.stringify(buildBrandTokens(config), null, 2) + '\n');
  console.log(`tokens/brands/${out} 생성`);
}
