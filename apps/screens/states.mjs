// 상태 점검표: 컴포넌트마다 기본·hover·누름·키보드 포커스·선택·비활성·오류를 나란히 그린다.
// 상태는 실제 마우스·키보드 대신 data-force 속성으로 고정한다(build.mjs가 CSS의 :hover 등을 이 속성으로도 걸리게 복제한다).
import postcss from 'postcss';

export const STATES = [
  ['default', '기본'],
  ['hover', 'hover'],
  ['pressed', '누름'],
  ['focus', '키보드 포커스'],
  ['selected', '선택'],
  ['disabled', '비활성'],
  ['invalid', '오류'],
];

const PSEUDO = { ':hover': 'hover', ':active': 'pressed', ':focus-visible': 'focus', ':focus-within': 'focus-within' };

/** components.css 의 상태 규칙을 data-force 로도 걸리게 복제한 CSS */
export function forcedCss(css) {
  const out = postcss.root();
  postcss.parse(css).walkRules((rule) => {
    if (rule.parent.type === 'atrule' && rule.parent.name === 'keyframes') return;
    if (!/:(hover|active|focus-visible|focus-within)/.test(rule.selector)) return;
    const selectors = rule.selectors
      .filter((s) => /:(hover|active|focus-visible|focus-within)(?![\w-])/.test(s.replace(/:not\([^)]*\)/g, '')))
      .map((s) => s.replace(/:(hover|active|focus-visible|focus-within)(?![\w-])/g, (m) => `[data-force~="${PSEUDO[m]}"]`));
    if (selectors.length) out.append(rule.clone({ selectors: selectors.map((s) => (s.startsWith('.ob-root ') ? s.replace('.ob-root ', '.ob-root .states ') : `.states ${s}`)) }));
  });
  return out.toString();
}

const f = (state, on) => (state === on ? ` data-force="${on}"` : '');
const dis = (s) => (s === 'disabled' ? ' disabled' : '');
const NA = '<span class="states-na">—</span>';

const button = (variant) => (s) =>
  ['selected', 'invalid'].includes(s) ? NA : `<button class="ob-button" data-variant="${variant}"${f(s, 'hover')}${f(s, 'pressed')}${f(s, 'focus')}${dis(s)}>저장하기</button>`;

const field = (variant) => (s) => {
  if (s === 'selected' || s === 'pressed') return NA;
  const force = s === 'focus' ? ' data-force="focus-within"' : s === 'hover' ? ' data-force="hover"' : '';
  const inv = s === 'invalid' ? ' data-invalid' : '';
  const d = s === 'disabled' ? ' data-disabled' : '';
  const icon = variant === 'search' ? '<i class="ob-icon ph ph-magnifying-glass"></i>' : '';
  const value = s === 'invalid' ? 'mail@' : '';
  return `<div class="ob-input"${variant === 'search' ? ' data-variant="search"' : ''}${force}${inv}${d}>${icon}<input placeholder="${variant === 'search' ? '굿즈 이름으로 찾기' : 'example@mail.com'}" value="${value}"${dis(s)}></div>`;
};

const check = (kind) => (s) => {
  if (s === 'invalid') return NA;
  const checked = s === 'selected' || s === 'disabled' ? ' checked' : '';
  const box = kind === 'radio' ? '<span class="ob-checkbox-box"></span>' : '<span class="ob-checkbox-box"><i class="ph-bold ph-check"></i></span>';
  const label = `<label class="ob-checkbox"${kind === 'radio' ? ' data-kind="radio"' : ''}${f(s, 'hover')}${f(s, 'pressed')}${s === 'disabled' ? ' data-disabled' : ''}>`;
  return `${label}<input type="${kind}"${checked}${f(s, 'focus')}${dis(s)}>${box}${kind === 'radio' ? '택배' : '동의'}</label>`;
};

const ROWS = [
  ['Button primary', button('primary')],
  ['Button secondary', button('secondary')],
  ['Button outline', button('outline')],
  ['Button ghost', button('ghost')],
  ['Button danger', button('danger')],
  ['IconButton', (s) => (s === 'invalid' ? NA : `<button class="ob-icon-button" aria-label="찜" aria-pressed="${s === 'selected'}"${f(s, 'hover')}${f(s, 'pressed')}${f(s, 'focus')}${dis(s)}><i class="ob-icon ${s === 'selected' ? 'ph-fill' : 'ph'} ph-heart"></i></button>`)],
  ['TextButton', (s) => (['selected', 'invalid'].includes(s) ? NA : `<button class="ob-text-button"${f(s, 'hover')}${f(s, 'pressed')}${f(s, 'focus')}${dis(s)}>비밀번호 찾기</button>`)],
  ['TextButton neutral', (s) => (['selected', 'invalid'].includes(s) ? NA : `<button class="ob-text-button" data-variant="neutral"${f(s, 'hover')}${f(s, 'pressed')}${f(s, 'focus')}${dis(s)}>더보기</button>`)],
  ['TextField', field('outline')],
  ['TextField search', field('search')],
  ['Checkbox', check('checkbox')],
  ['Radio', check('radio')],
  ['Switch', (s) => (['invalid', 'pressed'].includes(s) ? NA : `<button class="ob-switch" role="switch" aria-label="알림" aria-checked="${s === 'selected'}"${f(s, 'hover')}${f(s, 'focus')}${dis(s)}></button>`)],
  ['Tag', (s) => (s === 'invalid' ? NA : `<button class="ob-tag" aria-pressed="${s === 'selected'}"${f(s, 'hover')}${f(s, 'pressed')}${f(s, 'focus')}${dis(s)}>포토카드</button>`)],
  ['Tag 선택+누름', (s) => (s === 'pressed' ? `<button class="ob-tag" aria-pressed="true" data-force="pressed">포토카드</button>` : NA)],
  ['ListItem', (s) => (['invalid'].includes(s) ? NA : `<div class="states-box"><button class="ob-list-item"${s === 'selected' ? ' aria-current="true"' : ''}${f(s, 'hover')}${f(s, 'pressed')}${f(s, 'focus')}${dis(s)}><span class="ob-list-item-text"><span class="ob-list-item-title">알림 설정</span></span><span class="ob-list-item-end"><i class="ph ph-caret-right"></i></span></button></div>`)],
  ['Menu 항목', (s) => (s === 'invalid' ? NA : `<div class="ob-menu states-menu"><button class="ob-menu-item" role="menuitemradio" aria-checked="${s === 'selected'}"${f(s, 'hover')}${f(s, 'pressed')}${f(s, 'focus')}${dis(s)}><i class="ob-icon ph ph-gear"></i>설정</button></div>`)],
  ['Header 링크', (s) => (['invalid', 'disabled'].includes(s) ? NA : `<a class="ob-nav-link" href="#"${s === 'selected' ? ' aria-current="page"' : ''}${f(s, 'hover')}${f(s, 'pressed')}${f(s, 'focus')}>둘러보기</a>`)],
  ['SideNav 항목', (s) => (['invalid', 'disabled'].includes(s) ? NA : `<a class="ob-side-nav-item" href="#"${s === 'selected' ? ' aria-current="page"' : ''}${f(s, 'hover')}${f(s, 'pressed')}${f(s, 'focus')}><i class="ob-icon ph ph-bell"></i>알림</a>`)],
  ['Tabs', (s) => (['invalid', 'disabled'].includes(s) ? NA : `<div class="ob-tabs states-tabs"><button class="ob-tab" role="tab" aria-selected="${s === 'selected'}"${f(s, 'hover')}${f(s, 'pressed')}${f(s, 'focus')}>판매 중</button></div>`)],
  ['TabBar 항목', (s) => (['invalid', 'disabled'].includes(s) ? NA : `<div class="ob-tab-bar states-tab-bar"><button class="ob-tab-bar-item" role="tab" aria-selected="${s === 'selected'}"${f(s, 'hover')}${f(s, 'pressed')}${f(s, 'focus')}><i class="ob-icon ${s === 'selected' ? 'ph-fill' : 'ph'} ph-house"></i>홈</button></div>`)],
  ['Card', (s) => (['invalid', 'disabled', 'selected'].includes(s) ? NA : `<article class="ob-card states-card" tabindex="0"${f(s, 'hover')}${f(s, 'pressed')}${f(s, 'focus')}><div class="ob-card-media"><i class="ph ph-cards"></i></div><div class="ob-card-body"><h3 class="ob-card-title">시즌 포토카드</h3><span class="ob-card-price">12,000원</span></div></article>`)],
];

export function statesHtml() {
  const head = STATES.map(([, label]) => `<th scope="col">${label}</th>`).join('');
  const rows = ROWS.map(([name, render]) => `<tr><th scope="row">${name}</th>${STATES.map(([s]) => `<td>${render(s)}</td>`).join('')}</tr>`).join('\n');
  return `<main class="page-states states" data-for="states">
  <p class="states-note">상태를 고정해 그린 점검표. 마우스·키보드 없이 한눈에 비교한다. 실제 hover는 마우스 기기에서만 나온다.</p>
  <table class="states-table"><thead><tr><th></th>${head}</tr></thead><tbody>
${rows}
  </tbody></table>
</main>`;
}
