// 브랜드 색(accent)을 라이트·다크 의미 토큰에 연결한다.
// 원칙(ADR-0008): 버튼 배경(bg.accent)은 입력한 브랜드 색 그대로 쓰고, 어떤 경우에도 바꾸지 않는다.
import { STEPS, contrast, lightness, FLIP_L, MIN_DELTA_L } from './palette.mjs';

const TEXT = 4.5;
const UI = 3;
const SURFACE_ROLES = ['canvas', 'surface', 'surface-raised', 'subtle'];
// hover 상태 층(tokens/semantic 의 color.state.hover와 같은 값): 라이트는 검정, 다크는 흰색을 얹는다
const STATE_HOVER = { light: [0, 0.05], dark: [255, 0.06] };
const overlay = (bg, [c, a]) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(bg.slice(i, i + 2), 16) * (1 - a) + c * a).toString(16).padStart(2, '0')).join('');

/**
 * 지각 기준: 배경 밝기가 기준보다 어두우면 밝은 글자, 밝으면 어두운 글자이고, 밝기 차가 충분한가.
 * @param {string} fg @param {string} bg
 */
export function perceptualOk(fg, bg) {
  const lf = lightness(fg);
  const lb = lightness(bg);
  const rightSide = lb < FLIP_L ? lf > lb : lf < lb;
  return rightSide && Math.abs(lf - lb) >= MIN_DELTA_L;
}

/**
 * @param {object} p
 * @param {Record<number,string>} p.brand 브랜드 단계 hex
 * @param {number} p.anchorIndex 입력 색이 놓인 단계 위치
 * @param {Record<'light'|'dark', Record<string,string>>} p.surfaces 모드별 바탕색 hex (canvas, surface, surface-raised, subtle)
 * @param {{ white: string, dark: string }} p.onColors 브랜드 색 위 글자 후보 hex
 * @param {'auto'|'white'|'dark'} [p.onAccent] 브랜드 색 위 글자 색 고정 여부
 * @param {'perceptual'|'wcag2'} [p.contrast] 브랜드 색 위 글자 검사 기준
 */
export function mapAccent({ brand, anchorIndex, surfaces, onColors, onAccent = 'auto', contrast: standard = 'perceptual' }) {
  const hex = (i) => brand[STEPS[i]];
  const clampI = (i) => Math.max(0, Math.min(STEPS.length - 1, i));
  const result = {};
  const a = anchorIndex; // 버튼 배경은 항상 입력 색

  // 1) 브랜드 색 위 글자. 자동이면 기준에 따라 고른다.
  //    perceptual: 배경 밝기로 흰/어두운 글자를 정한다(주황·파랑은 흰 글자, 노랑·민트는 어두운 글자).
  //    wcag2: WCAG 2 대비가 더 높은 쪽을 고른다.
  let on = onAccent;
  if (on === 'auto') {
    on = standard === 'wcag2'
      ? (contrast(onColors.white, hex(a)) >= contrast(onColors.dark, hex(a)) ? 'white' : 'dark')
      : (lightness(hex(a)) < FLIP_L ? 'white' : 'dark');
  }
  const onHex = onColors[on];
  const readable = (i) => (standard === 'wcag2' ? contrast(onHex, hex(i)) >= TEXT : perceptualOk(onHex, hex(i)));

  // 누르면 글자와 더 멀어지는 쪽(흰 글자는 진하게, 어두운 글자는 연하게). 끝 단계면 반대쪽.
  const away = on === 'white' ? 1 : -1;
  const step = (n) => {
    const toward = clampI(a + away * n);
    const back = clampI(a - away * n);
    if (toward !== a && readable(toward)) return toward;
    if (back !== a && readable(back)) return back;
    return toward !== a ? toward : back;
  };
  const hover = step(1);
  const pressed = step(2);

  const shared = [];
  const wcag = contrast(onHex, hex(a));
  if (!readable(a)) {
    shared.push(standard === 'wcag2'
      ? `bg.accent: 브랜드 색 위 ${on === 'white' ? '흰' : '어두운'} 글자 WCAG 2 대비 ${wcag.toFixed(2)} (기준 4.5 미달). 색은 바꾸지 않았다. ${suggest(on, a)}`
      : `bg.accent: 브랜드 색 위 ${on === 'white' ? '흰' : '어두운'} 글자가 잘 읽히지 않는다. --on-accent ${on === 'white' ? 'dark' : 'white'} 를 쓴다`);
  } else if (standard !== 'wcag2' && wcag < TEXT) {
    shared.push(`참고: 버튼 글자 WCAG 2 대비 ${wcag.toFixed(2)} (4.5 미만). 공공·인증 프로젝트는 --contrast wcag2 로 검사한다`);
  }

  function suggest(onName, i) {
    const other = onName === 'white' ? 'dark' : 'white';
    const otherOk = contrast(onColors[other], hex(i)) >= TEXT;
    const dir = onName === 'white' ? 1 : -1;
    let s = i + dir;
    while (s >= 0 && s < STEPS.length && contrast(onColors[onName], hex(s)) < TEXT) s += dir;
    const opts = [];
    if (otherOk) opts.push(`--on-accent ${other}`);
    if (s >= 0 && s < STEPS.length) opts.push(`브랜드 색을 ${STEPS[s]}단계(${hex(s)})로 바꾸기`);
    return opts.length ? `선택지: ${opts.join(' 또는 ')}` : '';
  }

  for (const mode of ['light', 'dark']) {
    const notes = [...shared];
    const bgs = SURFACE_ROLES.map((r) => surfaces[mode][r]);
    const minOn = (fgHex, list) => Math.min(...list.map((b) => contrast(fgHex, b)));
    // 바탕과 멀어지는 방향: 라이트는 단계 번호가 커지는 쪽, 다크는 작아지는 쪽
    const far = mode === 'light' ? 1 : -1;
    const searchFrom = (start, ok) => {
      for (let i = start; i >= 0 && i < STEPS.length; i += far) if (ok(i)) return i;
      return null;
    };

    // 2) 연한 브랜드 배경
    const subtle = mode === 'light' ? 0 : 10;
    const subtlePressed = mode === 'light' ? 1 : 9;

    // 3) 바탕 위에 쓰는 브랜드 글자·링크·테두리: WCAG 기준을 넘는 단계 중 브랜드 색에 가장 가까운 것.
    //    버튼 배경과 달리 글자로 쓸 때는 같은 계열의 진한(다크는 연한) 단계를 쓴다.
    const fgAccent = searchFrom(a, (i) => minOn(hex(i), bgs) >= TEXT);
    if (fgAccent === null) notes.push('fg.accent: 기준을 넘는 단계가 없음');
    else if (fgAccent !== a) notes.push(`fg.accent: 브랜드 색(${STEPS[a]})은 바탕 대비 ${minOn(hex(a), bgs).toFixed(2)} → 글자는 ${STEPS[fgAccent]}단계 사용`);
    // secondary 버튼 글자는 연한 배경, 그 위 hover 층, 눌린 단계 모두에서 읽혀야 한다
    const subtleBgs = [hex(subtle), hex(subtlePressed), overlay(hex(subtle), STATE_HOVER[mode])];
    const fgSubtle = searchFrom(clampI(a + far), (i) => minOn(hex(i), subtleBgs) >= TEXT);
    // 브랜드 테두리(border.accent): 바탕 위 3:1. 포커스 링(border.focus)은 브랜드와 관계없이 파랑이라 여기서 만들지 않는다
    const focus = searchFrom(a, (i) => minOn(hex(i), bgs) >= UI);

    const ref = (i) => `{color.brand.${STEPS[i ?? (mode === 'light' ? 10 : 0)]}}`;
    result[mode] = {
      tokens: {
        color: {
          bg: {
            $type: 'color',
            accent: { $value: ref(a), $description: '브랜드 색 배경 (주요 버튼 등). 입력한 브랜드 색 그대로' },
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
            accent: { $value: ref(focus) },
          },
        },
      },
      notes,
      summary: {
        accent: STEPS[a], onAccent: on, contrast: standard, readable: readable(a), wcag: Number(wcag.toFixed(2)),
        hover: STEPS[hover], pressed: STEPS[pressed], fgAccent: STEPS[fgAccent], fgAccentSubtle: STEPS[fgSubtle], borderAccent: STEPS[focus],
      },
    };
  }
  return result;
}
