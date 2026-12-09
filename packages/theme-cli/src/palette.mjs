// OKLCH 색 단계(50~950) 생성기
import { converter, toGamut, formatHex, parse, wcagContrast } from 'culori';

export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
// 고정 색상(빨강·초록 등)과 회색의 단계별 밝기(L)와 채도 배율
const LIGHTNESS = [0.975, 0.945, 0.89, 0.815, 0.725, 0.635, 0.535, 0.46, 0.39, 0.315, 0.24];
const CHROMA_SCALE = [0.1, 0.2, 0.4, 0.62, 0.85, 1, 1, 0.92, 0.78, 0.62, 0.48];
/** 이보다 채도가 낮으면 무채색(회색·검정) 브랜드로 본다 */
export const ACHROMATIC_CHROMA = 0.03;

const toOklch = converter('oklch');
const toRgb = converter('rgb');
const clamp = toGamut('rgb', 'oklch');
const hexOf = (l, c, h) => formatHex(clamp({ mode: 'oklch', l, c, h }));

export const contrast = (a, b) => wcagContrast(a, b);

/** OKLCH 밝기(0~1) */
export const lightness = (hex) => toOklch(parse(hex)).l;

/**
 * 브랜드 색 위 글자 색을 고르는 기준 밝기(OKLCH L).
 * 이보다 어두운 배경에는 흰 글자, 같거나 밝은 배경에는 어두운 글자.
 * 색 34개를 지각 대비(APCA Lc)로 비교해 정했다: docs/research/on-accent-flip.md
 * packages/tokens/scripts/contrast.mjs 에 같은 값이 있다.
 */
export const FLIP_L = 0.71;
/** 지각 기준에서 글자와 배경의 최소 밝기 차(OKLCH L) */
export const MIN_DELTA_L = 0.25;

/** 고정 색상·회색용 단계: { 50: '#..', ..., 950: '#..' } */
export function ramp({ hue, chroma }) {
  return Object.fromEntries(STEPS.map((s, i) => [s, hexOf(LIGHTNESS[i], chroma * CHROMA_SCALE[i], hue)]));
}

/**
 * 브랜드 색 단계. 입력한 색을 밝기가 가장 가까운 단계에 그대로 고정하고(anchor),
 * 나머지 단계는 그 주변으로 밝기·채도를 맞춘다.
 * @returns {{ ramp: Record<number,string>, anchorStep: number, anchorIndex: number, achromatic: boolean }}
 */
export function brandRamp(hex) {
  const input = formatHex(parse(hex));
  if (!input) throw new Error(`색을 읽을 수 없다: ${hex}`);
  const { l, c = 0, h = 0 } = toOklch(parse(input));
  const achromatic = c < ACHROMATIC_CHROMA;

  // 밝기가 가장 가까운 단계를 고정점으로
  let a = 0;
  LIGHTNESS.forEach((L, i) => { if (Math.abs(L - l) < Math.abs(LIGHTNESS[a] - l)) a = i; });

  const top = LIGHTNESS[0];
  const bottom = LIGHTNESS.at(-1);
  const lightnessAt = (i) => {
    if (i === a) return l;
    if (i < a) {
      const span = LIGHTNESS[a] - top;
      return span === 0 ? l : Math.max(l, top + ((LIGHTNESS[i] - top) * (l - top)) / span);
    }
    const span = LIGHTNESS[a] - bottom;
    return span === 0 ? l : Math.min(l, bottom + ((LIGHTNESS[i] - bottom) * (l - bottom)) / span);
  };
  // 노랑 계열은 어두워질수록 색상을 주황 쪽으로 돌려 탁한 올리브색이 되지 않게 한다
  const isYellow = !achromatic && h >= 75 && h <= 115;
  const hueAt = (i) => (isYellow && i > a ? Math.max(55, h - (i - a) * 5) : h);
  const chromaAt = (i) => (achromatic ? 0 : (c * CHROMA_SCALE[i]) / CHROMA_SCALE[a]);

  const out = {};
  STEPS.forEach((s, i) => { out[s] = i === a ? input : hexOf(lightnessAt(i), chromaAt(i), hueAt(i)); });
  return { ramp: out, anchorStep: STEPS[a], anchorIndex: a, achromatic };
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
    hex: formatHex(parse(hex)),
  };
}

export function rampTokens(rampObj, description) {
  const group = { $type: 'color' };
  if (description) group.$description = description;
  for (const step of STEPS) group[step] = { $value: dtcgColor(rampObj[step]) };
  return group;
}
