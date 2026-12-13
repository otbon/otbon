import { userText } from './user-text.mjs';
// DESIGN.md 만들기. 코딩 에이전트(Claude Code, Cursor, Stitch 등)가 옷본 테마로 화면을 만들 때 읽는 한 장짜리 설명서.
// 형식: google-labs-code/design.md 명세(YAML front matter 토큰 + 정해진 순서의 ## 절).
// 값은 빌드에서 해석된 토큰(라이트)을 쓰고, 다크 값은 본문 표에 같이 적는다.

const px = (v) => (v && typeof v === 'object' && 'value' in v ? `${v.value}${v.unit ?? 'px'}` : String(v));
const num = (v) => (v && typeof v === 'object' && 'value' in v ? v.value : v);

function hex(c) {
  if (!c) return undefined;
  if (typeof c === 'string') return c;
  const base = c.hex ?? '#000000';
  if (c.alpha === undefined || c.alpha >= 1) return base;
  const a = Math.round(c.alpha * 255)
    .toString(16)
    .padStart(2, '0');
  return `${base}${a}`;
}

function shadow(v) {
  const list = Array.isArray(v) ? v : [v];
  return list
    .map((s) => `${px(s.offsetX)} ${px(s.offsetY)} ${px(s.blur)} ${px(s.spread)} ${hex(s.color)}`)
    .join(', ');
}

/** 토큰 경로 → DESIGN.md 이름. color.bg.accent → bg-accent */
const colorName = (path) => path.replace(/^color\./, '').replace(/\./g, '-');

const yamlStr = (s) => (/^[A-Za-z][\w.-]*$/.test(s) ? s : JSON.stringify(s));

function yaml(obj, indent = 0) {
  const pad = '  '.repeat(indent);
  return Object.entries(obj)
    .map(([k, v]) => {
      if (v && typeof v === 'object') return `${pad}${k}:\n${yaml(v, indent + 1)}`;
      return `${pad}${k}: ${typeof v === 'number' ? v : yamlStr(String(v))}`;
    })
    .join('\n');
}

/**
 * @param {{ light: Record<string, any>, dark: Record<string, any> }} resolved 빌드가 만든 평평한 토큰(경로 → {type, value, ref, description})
 * @param {{ brand: string, config?: Record<string, any> }} meta
 */
export function formatDesignMd(resolved, { brand, config }) {
  const L = resolved.light;
  const D = resolved.dark;
  const v = (p, mode = L) => mode[p]?.value;
  const has = (p) => p in L;

  // ── front matter: 색
  const colorPaths = Object.keys(L).filter((p) => /^color\.(bg|fg|border|state)\./.test(p));
  const colors = Object.fromEntries(colorPaths.map((p) => [colorName(p), hex(v(p))]));
  const cref = (p) => `{colors.${colorName(p)}}`;

  // ── 글자
  // 브랜드 글꼴(otbon.config.json의 font)이 font.family.sans 맨 앞에 온다. 가변 글꼴 이름의 ' Variable'은 뺀다
  const family = String([v('font.family.sans')].flat()[0] ?? 'Pretendard').replace(/ Variable$/, '');
  const typography = {};
  for (const p of Object.keys(L).filter((p) => p.startsWith('type.'))) {
    const t = v(p);
    typography[p.slice(5)] = {
      fontFamily: family,
      fontSize: px(t.fontSize),
      fontWeight: num(t.fontWeight),
      lineHeight: num(t.lineHeight),
      letterSpacing: px(t.letterSpacing),
    };
  }

  // ── 모서리·간격
  const rounded = Object.fromEntries(
    ['control', 'control-lg', 'control-xl', 'thumbnail', 'card', 'sheet', 'sheet-bottom', 'full'].filter((k) => has(`radius.${k}`)).map((k) => [k, px(v(`radius.${k}`))]),
  );
  const spacing = Object.fromEntries(Object.keys(L).filter((p) => /^space\.[\w-]+$/.test(p)).map((p) => [p.slice(6), px(v(p))]));
  const motion = Object.fromEntries(
    ['fast', 'normal', 'slow'].filter((k) => has(`motion.duration.${k}`)).map((k) => [k, { duration: `${num(v(`motion.duration.${k}`))}ms`, timingFunction: `cubic-bezier(${v('motion.easing.standard').join(', ')})` }]),
  );

  // ── 컴포넌트: 값이 토큰을 가리키면 참조로 쓴다
  const ref = (p) => {
    let r = L[p]?.ref;
    // 색 참조를 의미 색 이름까지 따라간다
    while (r && !/^color\.(bg|fg|border|state)\./.test(r) && L[r]?.ref) r = L[r].ref;
    return r && /^color\.(bg|fg|border|state)\./.test(r) ? cref(r) : hex(v(p));
  };
  const rref = (p) => {
    const r = L[p]?.ref;
    return r && r.startsWith('radius.') && rounded[r.slice(7)] ? `{rounded.${r.slice(7)}}` : px(v(p));
  };
  const tref = (p) => {
    const r = L[p]?.ref;
    return r && r.startsWith('type.') ? `{typography.${r.slice(5)}}` : undefined;
  };
  const btn = (variant, size = 'md') => ({
    backgroundColor: variant === 'ghost' ? 'transparent' : ref(`button.${variant}.bg`),
    textColor: ref(`button.${variant}.fg`),
    typography: tref(`button.size.${size}.type`),
    rounded: rref(`button.size.${size}.radius`),
    height: px(v(`button.size.${size}.height`)),
    padding: `0 ${px(v(`button.size.${size}.padding-x`))}`,
  });
  const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, x]) => x !== undefined));
  const components = {
    'button-primary': btn('primary'),
    'button-primary-pressed': { backgroundColor: ref('button.primary.bg-pressed') },
    'button-secondary': btn('secondary'),
    'button-neutral': btn('neutral'),
    'button-outline': btn('outline'),
    'button-ghost': btn('ghost'),
    'button-danger': btn('danger'),
    'button-lg': { height: px(v('button.size.lg.height')), rounded: rref('button.size.lg.radius'), typography: tref('button.size.lg.type') },
    'button-xl': { height: px(v('button.size.xl.height')), rounded: rref('button.size.xl.radius'), typography: tref('button.size.xl.type') },
    'input': { backgroundColor: ref('input.default.bg'), textColor: ref('input.default.fg'), typography: tref('input.value-type'), rounded: rref('input.size.lg.radius'), height: px(v('input.size.lg.height')), padding: `0 ${px(v('input.size.lg.padding-x'))}` },
    'input-search': { backgroundColor: ref('input.search.bg'), rounded: rref('input.search.radius') },
    'card': { backgroundColor: ref('card.color.bg'), rounded: rref('card.radius'), padding: px(v('card.padding')) },
    'badge': { backgroundColor: ref('badge.neutral.bg'), textColor: ref('badge.neutral.fg'), typography: tref('badge.type'), rounded: px(v('badge.radius')), height: px(v('badge.height')), padding: `0 ${px(v('badge.padding-x'))}` },
    'badge-count': { backgroundColor: ref('badge.count.bg'), textColor: ref('badge.count.fg'), rounded: '{rounded.full}', height: px(v('badge.height')) },
    'tag': { backgroundColor: ref('tag.color.bg'), textColor: ref('tag.color.fg'), typography: tref('tag.type'), rounded: '{rounded.full}', height: px(v('tag.height')), padding: `0 ${px(v('tag.padding-x'))}` },
    'tag-selected': { backgroundColor: ref('tag.color.bg-selected'), textColor: ref('tag.color.fg-selected') },
    'list-item': { typography: tref('list-item.title-type'), height: px(v('list-item.min-height')), padding: `${px(v('list-item.padding-y'))} ${px(v('list-item.padding-x'))}` },
    'toast': { backgroundColor: ref('toast.color.bg'), textColor: ref('toast.color.fg'), typography: tref('toast.type'), rounded: rref('toast.radius'), padding: `${px(v('toast.padding-y'))} ${px(v('toast.padding-x'))}` },
    'dialog': { backgroundColor: ref('dialog.color.bg'), rounded: rref('dialog.radius'), padding: px(v('dialog.padding')), width: px(v('dialog.max-width')) },
    'bottom-sheet': { backgroundColor: ref('bottom-sheet.color.bg'), rounded: rref('bottom-sheet.radius'), padding: `0 ${px(v('bottom-sheet.padding-x'))}` },
    'menu': { backgroundColor: ref('menu.color.bg'), rounded: px(v('menu.radius')), padding: `${px(v('menu.padding-y'))} 0` },
    'menu-item': { typography: tref('menu.item-type'), height: px(v('menu.item-height')), padding: `0 ${px(v('menu.item-padding-x'))}` },
    'top-bar': { backgroundColor: ref('top-bar.color.bg'), textColor: ref('top-bar.color.fg'), typography: tref('top-bar.title-type'), height: px(v('top-bar.height')) },
    'tab-bar': { backgroundColor: ref('tab-bar.color.bg'), textColor: ref('tab-bar.color.fg'), typography: tref('tab-bar.label-type'), height: px(v('tab-bar.height')) },
    'tab-bar-selected': { textColor: ref('tab-bar.color.fg-selected') },
    'tabs': { textColor: ref('tabs.color.fg'), typography: tref('tabs.type'), height: px(v('tabs.height')) },
    'tabs-selected': { textColor: ref('tabs.color.fg-selected') },
    'tooltip': { backgroundColor: ref('tooltip.color.bg'), textColor: ref('tooltip.color.fg'), typography: tref('tooltip.type'), rounded: rref('tooltip.radius') },
  };
  for (const k of Object.keys(components)) components[k] = clean(components[k]);

  const front = {
    version: 'alpha',
    name: brand === 'default' ? '옷본(Otbon) 기본 테마' : `${brand} 디자인 시스템 (옷본 기반)`,
    description: '웹·앱 공용 디자인 시스템. 중립 베이스에 브랜드 색 하나를 얹는다.',
    colors,
    typography,
    rounded,
    spacing,
    motion,
    components,
  };

  // ── 본문
  const row = (p) => `| \`${colorName(p)}\` | ${hex(v(p))} | ${hex(v(p, D))} | ${userText(L[p]?.description).replace(/\|/g, '/').replace(/\n/g, ' ')} |`;
  const pick = (re) => colorPaths.filter((p) => re.test(p));
  const cfg = config ?? {};
  const typeRow = (k) => {
    const t = typography[k];
    return `| \`${k}\` | ${t.fontSize} / ${Math.round(parseFloat(t.fontSize) * t.lineHeight)}px | ${t.fontWeight} | ${userText(L[`type.${k}`]?.description).replace(/\|/g, '/')} |`;
  };

  const body = `# ${front.name}

## Overview

옷본은 브랜드 값만 바꿔 여러 서비스에 입히는 디자인 시스템이다. 바탕은 무채색에 가까운 중립 회색(${cfg.grayTemperature ?? 'cool'})이고, 브랜드 색(${hex(v('color.bg.accent'))})은 주요 버튼·선택 표시처럼 꼭 필요한 곳에만 쓴다.
분위기는 **깔끔하고 친근하며 정보가 잘 읽히는 화면**: 테두리보다 면, 큰 글자보다 또렷한 위계, 장식보다 여백.

- 글꼴은 ${family} 하나. 화면 글자는 줄 높이 1.375, 길게 읽는 글만 1.6.
- 모서리는 높이에 비례해 커진다(작은 컨트롤 ${rounded.control}, 큰 버튼 ${rounded['control-lg']}, 카드 ${rounded.card}).
- 선택·강조 상태는 브랜드 색보다 **진한 글자색**(중립)으로 먼저 표현한다. 브랜드 색은 행동(버튼)에 아낀다.
- 라이트·다크 모두 지원한다. 다크 값은 아래 표에 함께 적었다.

## Colors

색은 역할 이름으로만 쓴다(원시 색 \`blue.500\` 같은 이름을 화면 코드에 쓰지 않는다).

### 바탕 (bg)

| 이름 | 라이트 | 다크 | 쓰는 곳 |
| --- | --- | --- | --- |
${pick(/^color\.bg\./).map(row).join('\n')}

### 글자 (fg)

| 이름 | 라이트 | 다크 | 쓰는 곳 |
| --- | --- | --- | --- |
${pick(/^color\.fg\./).map(row).join('\n')}

### 테두리·상태 층

| 이름 | 라이트 | 다크 | 쓰는 곳 |
| --- | --- | --- | --- |
${pick(/^color\.(border|state)\./).map(row).join('\n')}

- 글자는 바탕 대비 4.5:1, 테두리·아이콘은 3:1 이상(빌드에서 검사한다). 브랜드 버튼 글자는 사람이 읽기 쉬운 쪽(흰색/진한 색)을 자동으로 고른다.
- hover·누름은 색을 바꾸지 않고 반투명 **상태 층**(\`state-hover\`, \`state-pressed\`)을 위에 겹친다. 브랜드 색 버튼만 진한 단계 색으로 바꾼다.
- 키보드 포커스 링은 브랜드와 관계없이 늘 파랑(\`border-focus\`) 2px.

## Typography

| 이름 | 크기 / 줄 높이 | 굵기 | 쓰는 곳 |
| --- | --- | --- | --- |
${Object.keys(typography).map(typeRow).join('\n')}

- 제목은 700, 버튼 글자는 600, 본문은 400. 800 이상은 쓰지 않는다.
- 20px 이상 제목만 자간을 좁힌다. 작은 글자를 넓히지 않는다.
- 가장 작은 글자는 12px(캡션·탭 라벨). 11px 이하는 쓰지 않는다.
- 데스크톱에서도 글자 단계는 같다. 페이지 큰 제목에만 \`display-*\`를 쓴다.

## Layout

- 간격 단계: ${Object.entries(spacing).map(([k, x]) => `\`${k}\` ${x}`).join(', ')}. 이 값 밖의 간격을 만들지 않는다.
- 화면 좌우 여백: 모바일 ${px(v('layout.margin.mobile'))}, 태블릿 ${px(v('layout.margin.tablet'))}, 데스크톱 ${px(v('layout.margin.desktop'))}. 내용 최대 너비 ${px(v('layout.container.default'))}(넓게 ${px(v('layout.container.wide'))}, 폼·글 ${px(v('layout.container.narrow'))}).
- 열: 모바일 ${num(v('layout.columns.mobile'))}, 태블릿 ${num(v('layout.columns.tablet'))}, 데스크톱 ${num(v('layout.columns.desktop'))}. 카드 그리드는 데스크톱 4열이 기본.
- 누르는 영역은 최소 ${px(v('size.touch-min'))}×${px(v('size.touch-min'))}. 보이는 크기가 작으면 누르는 영역만 넓힌다.
- 목록 한 줄은 최소 ${px(v('list-item.min-height'))}, 위아래 ${px(v('list-item.padding-y'))}·좌우 ${px(v('list-item.padding-x'))}. 줄 사이에 구분선을 넣지 않는 것이 기본(여백으로 나눈다).

## Elevation & Depth

| 단계 | 값 (라이트) | 쓰는 곳 |
| --- | --- | --- |
${['1', '2', '3'].filter((k) => has(`elevation.${k}`)).map((k) => `| \`elevation-${k}\` | \`${shadow(v(`elevation.${k}`))}\` | ${userText(L[`elevation.${k}`]?.description).replace(/\|/g, '/')} |`).join('\n')}

- 그림자는 떠 있는 것(메뉴·시트·Toast·확인 창)에만. 카드는 기본으로 그림자도 테두리도 없이 이미지만 둥글게 둔다.
- 다크 모드에서는 그림자 대신 한 단계 밝은 면(\`bg-surface-raised\`)과 옅은 테두리로 띄운다.

## Shapes

| 이름 | 값 | 쓰는 곳 |
| --- | --- | --- |
| \`control\` | ${rounded.control} | 40px 이하 버튼·입력·아이콘 버튼 |
| \`control-lg\` | ${rounded['control-lg']} | 48px 버튼·입력, Toast |
| \`control-xl\` | ${rounded['control-xl']} | 56px 하단 고정 버튼 |
| \`thumbnail\` | ${rounded.thumbnail} | 상품·글 이미지 |
| \`card\` | ${rounded.card} | 면으로 된 카드·덩어리 |
| \`sheet\` | ${rounded.sheet} | 확인 창 |
| \`sheet-bottom\` | ${rounded['sheet-bottom']} | 아래에서 올라오는 시트의 위 모서리 |
| \`full\` | 완전히 둥글게 | 칩(Tag), 아바타, 숫자 배지 |

## Motion & Micro-interaction

- 빠름 ${motion.fast?.duration}(hover·누름·색), 보통 ${motion.normal?.duration}(표시줄·Toast), 느림 ${motion.slow?.duration}(시트·확인 창 등장). 사라질 때는 나타날 때보다 짧게.
- 움직임 줄이기 설정이면 이동·확대 없이 투명도만 바꾼다.
- 처리 중 표시(Spinner·Skeleton)는 ${px(v('spinner.delay'))} 지나서야 보인다. 금방 끝나는 일에 깜빡이지 않게.

## Voice & Content Strategy

- 말투는 '~해요'체. 버튼은 짧은 동사("저장", "다음", "삭제"), "~하기"를 붙이지 않는다.
- 확인 창 제목은 질문("글을 삭제할까요?"), 본문은 무엇이 일어나는지("삭제한 글은 되돌릴 수 없어요").
- 오류는 무엇이 잘못됐는지와 어떻게 하면 되는지를 함께("이미 쓰는 닉네임이에요").
- 빈 화면: 제목은 상황("아직 찜한 굿즈가 없어요"), 설명은 다음 행동("마음에 드는 굿즈에 ♡를 눌러 보세요").
- 사용자가 한 일로(능동형) 쓴다: "주문을 취소했어요"(O), "주문이 취소되었어요"(X). 안 되는 것보다 할 수 있는 것을 먼저: "본인 인증을 하면 송금할 수 있어요".
- 명사를 늘어놓지 않고 쉬운 말로: "본인 인증 진행 필요"(X) → "본인 인증을 해 주세요". 기재·수령·불가 대신 쓰기·받기·할 수 없어요.
- 완료 알림은 과거형으로 짧게("저장했어요"), 결과가 화면에 바로 보이면 알리지 않는다.
- 숫자: 금액 \`129,000원\`, 날짜 올해면 \`12월 10일\`, 시간 \`오후 2:14\`, 최근 일 \`방금\`·\`5분 전\`·\`어제\`.

## Components

이름·props는 웹(\`@otbon/react\`)·앱(\`@otbon/react-native\`)이 같다.

- **Button**: 변형 primary(브랜드 면) · secondary(브랜드 연한 면) · neutral(회색 면, 확인 창의 '취소') · outline · ghost · danger. 크기 sm 32 · md 40 · lg 48 · xl 56(하단 고정). 한 화면에 primary는 하나.
- **TextField**: 라벨은 입력창 위(14 medium), 도움말·오류는 아래(13). 포커스는 안쪽 2px 파랑, 오류는 빨강 테두리 + 아이콘 + 문구. 검색창은 테두리 없는 회색 면.
- **Checkbox·Radio·Switch**: 줄 전체를 누를 수 있다. Switch는 바로 반영되는 설정에만, 줄은 목록 한 줄과 같은 크기.
- **Tag**: 필터·카테고리 칩. 고르면 진한 면(\`bg-inverse\`) + 흰 글자. 모바일에서는 한 줄 가로 스크롤.
- **Card**: 기본은 상자 없이 이미지(모서리 ${rounded.thumbnail}) + 글자. 면·테두리·그림자 변형은 필요한 곳에만.
- **ListItem**: 시작(아이콘 24·아바타·썸네일) + 제목/설명 + 끝(값·배지·꺾쇠). 누름 면은 줄 끝까지.
- **Toast**: 화면 아래 가운데, 진한 면, 한 번에 하나. 행동은 하나("실행 취소").
- **Dialog**: 너비 ${components.dialog.width}, 제목 질문 + 설명 + 버튼 둘(취소 neutral, 확인 primary 또는 danger). 위험한 확인은 처음 포커스가 취소.
- **BottomSheet**: 앱과 좁은 화면의 선택지·짧은 작업. 손잡이·제목·내용·하단 고정 버튼. 끌어서 닫는다.
- **Menu**: 행동 목록. 넓은 화면은 버튼 아래 팝오버, 좁은 화면·앱은 BottomSheet. 위험한 항목은 맨 아래 빨간 글자.
- **TopBar·TabBar·Tabs**: 제목은 가운데 18 굵게. TabBar 선택은 진한 글자 + 채운 아이콘. Tabs는 모든 탭을 굵게 두고 색과 2px 표시줄로 선택을 가른다.

## Do's and Don'ts

- **Do** 색·간격·모서리·글자는 위 이름(토큰)으로만 쓴다. 웹은 CSS 변수 \`--ob-*\`, 앱은 \`@otbon/tokens/native\`.
- **Do** 정보 덩어리는 테두리보다 여백과 면으로 나눈다.
- **Do** 아이콘만 있는 버튼에는 이름(\`accessibilityLabel\`)을 준다.
- **Don't** 브랜드 색을 큰 바탕·긴 글자·선택 상태 전부에 쓰지 않는다.
- **Don't** 버튼에 그림자나 그라데이션을 넣지 않는다.
- **Don't** 위 단계에 없는 글자 크기·간격·모서리(예: 13.5px, 18px 간격, 모서리 6)를 새로 만들지 않는다.
- **Don't** placeholder를 라벨 대신 쓰지 않는다.
- **Don't** 한 화면에 primary 버튼을 둘 이상 두지 않는다.
`;

  return `---\n${yaml(front)}\n---\n\n${body}`;
}
