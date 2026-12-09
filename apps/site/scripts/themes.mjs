// tokens/brands 의 테마를 [data-theme] 범위 CSS 하나로 만든다(app/themes.css, 커밋하지 않음). Storybook과 같은 방식.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { buildScopedThemes } from '@otbon/cli/preview';

const root = new URL('../../../', import.meta.url);
const brandsDir = new URL('tokens/brands/', root);
const configs = readdirSync(brandsDir)
  .filter((n) => existsSync(new URL(`${n}/config.json`, brandsDir)))
  .map((n) => JSON.parse(readFileSync(new URL(`${n}/config.json`, brandsDir))));

const blocks = buildScopedThemes(configs, root);
writeFileSync(new URL('../app/themes.css', import.meta.url), blocks.map((b) => b.css).join('\n'));
writeFileSync(new URL('../lib/themes.json', import.meta.url), JSON.stringify(configs.map((c) => ({ name: c.name, brandColor: c.brandColor })), null, 2) + '\n');
console.log(`테마 ${blocks.length}개`);
