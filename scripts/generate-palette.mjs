// tokens/primitive/color.tokens.json(고정 색상)을 만든다.
// 브랜드 색·회색은 테마마다 다르므로 tokens/brands/<이름>.tokens.json에 들어간다.
import { writeFileSync } from 'node:fs';
import { ramp, rampTokens, dtcgColor } from '../packages/theme-cli/src/palette.mjs';

const HUES = {
  red: { hue: 25, chroma: 0.2 },
  orange: { hue: 50, chroma: 0.18 },
  yellow: { hue: 85, chroma: 0.17 },
  green: { hue: 152, chroma: 0.16 },
  teal: { hue: 190, chroma: 0.12 },
  blue: { hue: 258, chroma: 0.2 },
  purple: { hue: 300, chroma: 0.19 },
};

const color = {
  $description: '고정 색상 단계. 의미 토큰(color.bg 등)에서만 참조한다. 이 파일은 scripts/generate-palette.mjs가 만든다.',
  white: { $type: 'color', $value: dtcgColor('#ffffff') },
  black: { $type: 'color', $value: dtcgColor('#000000') },
};
for (const [name, seed] of Object.entries(HUES)) color[name] = rampTokens(ramp(seed));

writeFileSync(new URL('../tokens/primitive/color.tokens.json', import.meta.url), JSON.stringify({ color }, null, 2) + '\n');
console.log('tokens/primitive/color.tokens.json 생성');
