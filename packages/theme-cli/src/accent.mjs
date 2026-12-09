// 브랜드 색(accent)을 라이트·다크 의미 토큰에 연결한다. WCAG AA를 만족하도록 단계를 자동으로 고른다.
import { STEPS, contrast } from './palette.mjs';

const TEXT = 4.5;
const UI = 3;
const SURFACE_ROLES = ['canvas', 'surface', 'surface-raised', 'subtle'];

/**
 * @param {object} p
 * @param {Record<number,string>} p.brand 브랜드 단계 hex
 * @param {number} p.anchorIndex 입력 색이 놓인 단계 위치
 * @param {Record<'light'|'dark', Record<string,string>>} p.surfaces 모드별 바탕색 hex (canvas, surface, surface-raised, subtle)
 * @param {{ white: string, dark: string }} p.onColors 브랜드 색 위 글자 후보 hex
 * @param {'auto'|'white'|'dark'} [p.onAccent] 브랜드 색 위 글자 색 고정 여부
 */
export function mapAccent({ brand, anchorIndex, surfaces, onColors, onAccent = 'auto' }) {
  const hex = (i) => brand[STEPS[i]];
  const clampI = (i) => Math.max(0, Math.min(STEPS.length - 1, i));
  const result = {};

  for (const mode of ['light', 'dark']) {
    const notes = [];
    const bgs = SURFACE_ROLES.map((r) => surfaces[mode][r]);
    const minOn = (fgHex, list) => Math.min(...list.map((b) => contrast(fgHex, b)));
    // 어두워지는 방향: 라이트는 단계 번호가 커지는 쪽, 다크는 작아지는 쪽(밝아짐)이 '바탕과 멀어지는' 방향
    const away = mode === 'light' ? 1 : -1;
    const searchFrom = (start, ok) => {
      for (let i = start; i >= 0 && i < STEPS.length; i += away) if (ok(i)) return i;
      return null;
    };

    // 1) 브랜드 색 배경과 그 위 글자
    //    auto: 흰 글자 우선. 입력 색 위 흰 글자가 기준 미달이면 한 단계 진한 색까지만 시도하고,
    //    그래도 안 되는 아주 밝은 색(노랑 등)은 입력 색을 그대로 두고 어두운 글자를 쓴다.
    const input = anchorIndex;
    const onWhite = (i) => contrast(onColors.white, hex(i));
    const onDark = (i) => contrast(onColors.dark, hex(i));
    let a = input;
    let on;
    if (onAccent === 'white' || (onAccent === 'auto' && onWhite(input) >= TEXT)) {
      on = 'white';
      while (onWhite(a) < TEXT && a < STEPS.length - 1) a++;
    } else if (onAccent === 'auto') {
      const shift = [1].map((n) => clampI(input + n)).find((i) => onWhite(i) >= TEXT);
      if (shift !== undefined) { on = 'white'; a = shift; }
      else { on = 'dark'; while (onDark(a) < TEXT && a > 0) a--; }
    } else {
      on = 'dark';
      while (onDark(a) < TEXT && a > 0) a--;
    }
    if (a !== input) {
      const r = (on === 'white' ? onWhite : onDark)(input);
      notes.push(`bg.accent: 입력 색(${STEPS[input]}) 위 ${on === 'white' ? '흰' : '어두운'} 글자 대비 ${r.toFixed(2)} → ${STEPS[a]}단계 사용`);
    }
    const onHex = onColors[on];
    const okOn = (i) => contrast(onHex, hex(i)) >= TEXT;
    // 누를수록 글자와 대비가 커지는 쪽으로. 그쪽이 안 되면 반대쪽.
    const darker = on === 'white' ? 1 : -1;
    const pick = (n) => [a + darker * n, a - darker * n].map(clampI).find(okOn) ?? a;
    const hover = pick(1);
    const pressed = pick(2);

    // 2) 연한 브랜드 배경
    const subtle = mode === 'light' ? 0 : 10;
    const subtlePressed = mode === 'light' ? 1 : 9;

    // 3) 바탕 위에 쓰는 브랜드 글자·테두리: 기준을 넘는 단계 중 입력 색에 가장 가까운 것
    const fgAccent = searchFrom(a, (i) => minOn(hex(i), bgs) >= TEXT);
    if (fgAccent === null) notes.push('fg.accent: 기준을 넘는 단계가 없음');
    else if (fgAccent !== a) notes.push(`fg.accent: 브랜드 색(${STEPS[a]})은 바탕 대비 ${minOn(hex(a), bgs).toFixed(2)} → ${STEPS[fgAccent]}단계 사용`);
    const subtleBgs = [hex(subtle), hex(subtlePressed)];
    const fgSubtle = searchFrom(clampI(a + away), (i) => minOn(hex(i), subtleBgs) >= TEXT);
    const focus = searchFrom(a, (i) => minOn(hex(i), bgs) >= UI);

    const ref = (i) => `{color.brand.${STEPS[i ?? (mode === 'light' ? 10 : 0)]}}`;
    result[mode] = {
      tokens: {
        color: {
          bg: {
            $type: 'color',
            accent: { $value: ref(a), $description: '브랜드 색 배경 (주요 버튼 등)' },
            'accent-hover': { $value: ref(hover) },
            'accent-pressed': { $value: ref(pressed) },
            'accent-subtle': { $value: ref(subtle) },
            'accent-subtle-pressed': { $value: ref(subtlePressed) },
          },
          fg: {
            $type: 'color',
            accent: { $value: ref(fgAccent), $description: '바탕 위 브랜드 색 글자·링크' },
            'accent-subtle': { $value: ref(fgSubtle) },
            'on-accent': { $value: on === 'white' ? '{color.white}' : '{color.gray.950}', $description: '브랜드 색 배경 위 글자' },
          },
          border: {
            $type: 'color',
            focus: { $value: ref(focus) },
            accent: { $value: ref(focus) },
          },
        },
      },
      notes,
      summary: { accent: STEPS[a], onAccent: on, hover: STEPS[hover], pressed: STEPS[pressed], fgAccent: STEPS[fgAccent], fgAccentSubtle: STEPS[fgSubtle], focus: STEPS[focus] },
    };
  }
  return result;
}
