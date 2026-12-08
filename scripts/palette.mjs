// OKLCH로 11단계(50~950) 색 단계를 만든다. 테마 CLI(Phase 2)도 이 모듈을 쓴다.
import { converter, toGamut, formatHex, parse } from 'culori';

export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
// 단계별 밝기(L)와 채도 배율. 500~600에서 채도가 가장 높다.
const LIGHTNESS = [0.975, 0.945, 0.89, 0.815, 0.725, 0.635, 0.535, 0.46, 0.39, 0.315, 0.24];
const CHROMA_SCALE = [0.1, 0.2, 0.4, 0.62, 0.85, 1, 1, 0.92, 0.78, 0.62, 0.48];

const toOklch = converter('oklch');
const toRgb = converter('rgb');
const clamp = toGamut('rgb', 'oklch');

/** 하나의 색 단계: { 50: '#..', ..., 950: '#..' } */
export function ramp({ hue, chroma }) {
  const out = {};
  STEPS.forEach((step, i) => {
    const c = clamp({ mode: 'oklch', l: LIGHTNESS[i], c: chroma * CHROMA_SCALE[i], h: hue });
    out[step] = formatHex(c);
  });
  return out;
}

/** 브랜드 색(hex) 하나로 단계를 만든다. 색상(hue)과 채도는 입력에서 가져온다. */
export function rampFromHex(hex) {
  const { h = 0, c = 0 } = toOklch(parse(hex));
  return ramp({ hue: h, chroma: Math.max(c, 0.02) });
}

/** 회색 온도: cool(푸른 회색), neutral(중립), warm(따뜻한 회색) */
export const GRAY_TEMPERATURE = {
  cool: { hue: 255, chroma: 0.014 },
  neutral: { hue: 255, chroma: 0.005 },
  warm: { hue: 70, chroma: 0.012 },
};

/** hex → DTCG 2025.10 색 값 */
export function dtcgColor(hex) {
  const { r, g, b, alpha } = toRgb(parse(hex));
  const round = (n) => Math.round(n * 10000) / 10000;
  return {
    colorSpace: 'srgb',
    components: [round(r), round(g), round(b)],
    ...(alpha !== undefined && alpha < 1 ? { alpha: round(alpha) } : {}),
    hex: hex.slice(0, 7).toLowerCase(),
  };
}

export function rampTokens(rampObj, description) {
  const group = { $type: 'color' };
  if (description) group.$description = description;
  for (const step of STEPS) group[step] = { $value: dtcgColor(rampObj[step]) };
  return group;
}
