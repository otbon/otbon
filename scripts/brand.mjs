// 브랜드 값 다섯 개 → tokens/brands/<이름>.tokens.json
// 다섯 값: 브랜드 색, 회색 온도, 글꼴, 모서리 모양, 밀도 (계획서 '테마 교체 구조')
import { rampFromHex, ramp, rampTokens, GRAY_TEMPERATURE } from './palette.mjs';

export const SHAPES = {
  sharp: { control: '{radius.2}', card: '{radius.4}', sheet: '{radius.8}' },
  rounded: { control: '{radius.8}', card: '{radius.12}', sheet: '{radius.16}' },
  pill: { control: '{radius.full}', card: '{radius.20}', sheet: '{radius.24}' },
};

export const DENSITIES = {
  compact: { sm: 28, md: 36, lg: 44, xl: 52 },
  default: { sm: 32, md: 40, lg: 48, xl: 56 },
  comfortable: { sm: 36, md: 44, lg: 52, xl: 60 },
};

export const DEFAULT_FONT = [
  'Pretendard Variable', 'Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui',
  'Roboto', 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', 'sans-serif',
];

/**
 * @param {{ name: string, brandColor: string, grayTemperature: 'cool'|'neutral'|'warm',
 *           font?: string[], shape: 'sharp'|'rounded'|'pill', density: 'compact'|'default'|'comfortable' }} config
 */
export function buildBrandTokens(config) {
  const { brandColor, grayTemperature, font = [], shape, density } = config;
  if (!SHAPES[shape]) throw new Error(`알 수 없는 모양: ${shape}`);
  if (!DENSITIES[density]) throw new Error(`알 수 없는 밀도: ${density}`);
  if (!GRAY_TEMPERATURE[grayTemperature]) throw new Error(`알 수 없는 회색 온도: ${grayTemperature}`);

  const sizes = DENSITIES[density];
  const family = [...font, ...DEFAULT_FONT.filter((f) => !font.includes(f))];

  return {
    $extensions: { 'com.otbon.brand': { ...config, note: `tokens/brands/${config.name}.config.json에서 만든 파일. 직접 고치지 않는다.` } },
    color: {
      brand: rampTokens(rampFromHex(brandColor), `브랜드 색 ${brandColor}에서 만든 단계`),
      gray: rampTokens(ramp(GRAY_TEMPERATURE[grayTemperature]), `회색 (${grayTemperature})`),
    },
    font: {
      family: {
        sans: { $type: 'fontFamily', $value: family },
        mono: { $type: 'fontFamily', $value: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'] },
      },
    },
    radius: Object.fromEntries(Object.entries(SHAPES[shape]).map(([k, v]) => [k, { $type: 'dimension', $value: v }])),
    size: {
      control: Object.fromEntries(Object.entries(sizes).map(([k, v]) => [k, { $type: 'dimension', $value: `{dimension.${v}}` }])),
    },
  };
}
