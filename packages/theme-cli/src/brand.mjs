// 브랜드 값 다섯 개 → tokens/brands/<이름>/{brand,light,dark}.tokens.json
// 다섯 값: 브랜드 색, 회색 온도, 글꼴, 모서리 모양, 밀도 (계획서 '테마 교체 구조')
import { readFileSync } from 'node:fs';
import { brandRamp, ramp, rampTokens, GRAY_TEMPERATURE, STEPS } from './palette.mjs';
import { mapAccent } from './accent.mjs';

export const SHAPES = {
  // control: 높이 40 이하 컨트롤, control-lg: 48 이상 컨트롤, thumbnail: 이미지 (docs/research/component-metrics.md)
  sharp: { control: '{radius.2}', 'control-lg': '{radius.4}', 'control-xl': '{radius.4}', thumbnail: '{radius.2}', card: '{radius.4}', sheet: '{radius.8}', 'sheet-bottom': '{radius.8}' },
  rounded: { control: '{radius.10}', 'control-lg': '{radius.14}', 'control-xl': '{radius.16}', thumbnail: '{radius.8}', card: '{radius.16}', sheet: '{radius.24}', 'sheet-bottom': '{radius.28}' },
  pill: { control: '{radius.full}', 'control-lg': '{radius.full}', 'control-xl': '{radius.full}', thumbnail: '{radius.12}', card: '{radius.24}', sheet: '{radius.28}', 'sheet-bottom': '{radius.32}' },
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
export const OPTIONS = {
  grayTemperature: Object.keys(GRAY_TEMPERATURE),
  shape: Object.keys(SHAPES),
  density: Object.keys(DENSITIES),
  onAccent: ['auto', 'white', 'dark'],
  contrast: ['perceptual', 'wcag2'],
};

export function validateConfig(config) {
  const errors = [];
  if (!/^[a-z0-9][a-z0-9-]*$/.test(config.name ?? '')) errors.push('name: 영문 소문자·숫자·하이픈만 (예: client-a)');
  if (!/^#?[0-9a-fA-F]{6}$/.test(config.brandColor ?? '')) errors.push('brandColor: 6자리 hex (예: #3088ff)');
  for (const k of ['grayTemperature', 'shape', 'density']) if (!OPTIONS[k].includes(config[k])) errors.push(`${k}: ${OPTIONS[k].join(' | ')} 중 하나`);
  if (config.onAccent && !OPTIONS.onAccent.includes(config.onAccent)) errors.push(`onAccent: ${OPTIONS.onAccent.join(' | ')} 중 하나`);
  if (config.contrast && !OPTIONS.contrast.includes(config.contrast)) errors.push(`contrast: ${OPTIONS.contrast.join(' | ')} 중 하나`);
  if (config.font && !Array.isArray(config.font)) errors.push('font: 글꼴 이름 배열');
  return errors;
}

/** 의미 토큰 파일의 바탕색 참조('{color.gray.50}')를 실제 hex로 */
function surfaceColors(rootDir, rampsByName) {
  const out = {};
  for (const mode of ['light', 'dark']) {
    const sem = JSON.parse(readFileSync(new URL(`tokens/semantic/${mode}.tokens.json`, rootDir)));
    out[mode] = {};
    for (const role of ['canvas', 'surface', 'surface-raised', 'subtle']) {
      const ref = sem.color.bg[role].$value.slice(1, -1).split('.'); // color.gray.50
      out[mode][role] = ref.length === 2 ? rampsByName[ref[1]] : rampsByName[ref[1]][ref[2]];
    }
  }
  return out;
}

/**
 * @param {object} config 브랜드 설정 (tokens/brands/<이름>/config.json)
 * @param {URL} rootDir 저장소 루트 (tokens/ 가 있는 곳)
 */
export function buildBrand(config, rootDir) {
  const errors = validateConfig(config);
  if (errors.length) throw new Error(`브랜드 설정 오류 (${config.name}):\n  ` + errors.join('\n  '));
  const brandColor = config.brandColor.startsWith('#') ? config.brandColor : `#${config.brandColor}`;
  const { ramp: brand, anchorIndex, anchorStep, achromatic } = brandRamp(brandColor);
  const gray = ramp(GRAY_TEMPERATURE[config.grayTemperature]);
  const surfaces = surfaceColors(rootDir, { gray, white: '#ffffff', black: '#000000' });
  const accent = mapAccent({ brand, anchorIndex, surfaces, onColors: { white: '#ffffff', dark: gray[950] }, onAccent: config.onAccent ?? 'auto', contrast: config.contrast ?? 'perceptual' });

  const family = [...(config.font ?? []), ...DEFAULT_FONT.filter((f) => !(config.font ?? []).includes(f))];
  const sizes = DENSITIES[config.density];
  const meta = { config, anchorStep, achromatic, generatedBy: `tokens/brands/${config.name}/config.json 에서 만든 파일. 직접 고치지 않는다.` };

  const base = {
    $extensions: { 'com.otbon.brand': meta },
    color: {
      brand: rampTokens(brand, `브랜드 색 ${brandColor} (${anchorStep}단계에 고정)`),
      gray: rampTokens(gray, `회색 (${config.grayTemperature})`),
    },
    font: {
      family: {
        sans: { $type: 'fontFamily', $value: family },
        mono: { $type: 'fontFamily', $value: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'] },
      },
    },
    radius: Object.fromEntries(Object.entries(SHAPES[config.shape]).map(([k, v]) => [k, { $type: 'dimension', $value: v }])),
    size: { control: Object.fromEntries(Object.entries(sizes).map(([k, v]) => [k, { $type: 'dimension', $value: `{dimension.${v}}` }])) },
  };
  const modeFile = (mode) => ({
    $extensions: { 'com.otbon.accent': { summary: accent[mode].summary, notes: accent[mode].notes } },
    ...accent[mode].tokens,
  });
  return {
    files: { 'brand.tokens.json': base, 'light.tokens.json': modeFile('light'), 'dark.tokens.json': modeFile('dark') },
    report: { anchorStep, achromatic, light: accent.light, dark: accent.dark },
  };
}

export { STEPS };
