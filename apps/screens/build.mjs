// 화면 미리보기 만들기: tokens/brands 의 테마를 모두 빌드해 한 페이지(dist/index.html)에 담는다.
import { mkdirSync, readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { buildScopedThemes } from '@otbon/cli/preview';
import { forcedCss, statesHtml } from './states.mjs';

const root = new URL('../../', import.meta.url);
const here = (p) => new URL(p, import.meta.url);
const read = (p) => readFileSync(here(p), 'utf8');

const brandsDir = new URL('tokens/brands/', root);
const configs = readdirSync(brandsDir)
  .filter((n) => existsSync(new URL(`${n}/config.json`, brandsDir)))
  .map((n) => JSON.parse(readFileSync(new URL(`${n}/config.json`, brandsDir))))
  .sort((a, b) => (a.name === 'default' ? -1 : b.name === 'default' ? 1 : a.name.localeCompare(b.name)));
const blocks = buildScopedThemes(configs, root);

const LABELS = { default: '기본', 'example-finance': '금융', 'example-commerce': '커머스', 'example-lifestyle': '라이프스타일' };
const themeTags = configs
  .map((c) => `<button class="ob-tag" data-theme-button="${c.name}" aria-pressed="${c.name === 'default'}"><span class="page-swatch" style="--swatch: ${c.brandColor}"></span>${LABELS[c.name] ?? c.name}</button>`)
  .join('\n      ');

const GOODS = [
  { kind: 'photo', icon: 'cards', title: '시즌 포토카드 세트 A', meta: '역삼동 · 3분 전', price: '12,000원', discount: '20%', badge: ['accent', '할인'] },
  { kind: 'album', icon: 'vinyl-record', title: '정규 3집 앨범 (랜덤)', meta: '성수동 · 12분 전', price: '18,500원' },
  { kind: 'season', icon: 'calendar-blank', title: '2027 시즌그리팅', meta: '합정동 · 1시간 전', price: '35,000원', badge: ['danger', '품절'] },
  { kind: 'photo', icon: 'cards', title: '팬미팅 한정 포토카드', meta: '망원동 · 2시간 전', price: '8,000원', liked: true },
  { kind: 'album', icon: 'vinyl-record', title: '미니 앨범 포토북 버전', meta: '판교동 · 어제', price: '15,900원', badge: ['success', '오늘 출발'] },
];
const card = (g) => `
          <article class="ob-card" data-kind="${g.kind}" tabindex="0">
            <div class="ob-card-media"><i class="ph ph-${g.icon}"></i>${g.badge ? `<span class="ob-badge" data-tone="${g.badge[0]}">${g.badge[1]}</span>` : ''}
              <button class="ob-icon-button" data-like aria-pressed="${!!g.liked}" aria-label="찜"><i class="ob-icon ${g.liked ? 'ph-fill' : 'ph'} ph-heart"></i></button>
            </div>
            <div class="ob-card-body">
              <h3 class="ob-card-title">${g.title}</h3>
              <span class="ob-card-price">${g.discount ? `<span class="ob-discount">${g.discount}</span>` : ''}${g.price}</span>
              <span class="ob-card-meta">${g.meta}</span>
            </div>
          </article>`;
const skeleton = `
          <div class="list-skeleton" aria-hidden="true"><div class="ob-skeleton"></div><div class="ob-skeleton"></div><div class="ob-skeleton"></div></div>`;

const MORE = [
  { kind: 'light', icon: 'flashlight', title: '공식 응원봉 ver.3', meta: '신림동 · 3시간 전', price: '42,000원' },
  { kind: 'photo', icon: 'cards', title: '럭키드로우 포토카드 B', meta: '연남동 · 5시간 전', price: '6,500원', badge: ['success', '오늘 출발'] },
  { kind: 'album', icon: 'vinyl-record', title: 'LP 한정판 (미개봉)', meta: '을지로 · 어제', price: '58,000원' },
];
const body = read('src/body.html')
  .replace('<!--THEME_TAGS-->', themeTags)
  .replace('<!--CARDS-->', GOODS.map(card).join('') + skeleton)
  .replace('<!--STATES-->', statesHtml())
  .replace('<!--DESKTOP-->', read('src/desktop.html').replace('<!--DESKTOP_CARDS-->', [...GOODS, ...MORE].map(card).join('')));

const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>옷본 화면 3개</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/fill/style.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/bold/style.css">
<style>
${blocks.map((b) => b.css).join('\n')}
${read('src/components.css')}
${read('src/page.css')}
/* 상태 점검표용: :hover 등을 data-force 로도 걸리게 복제 */
${forcedCss(read('src/components.css'))}
</style>
</head>
<body>
${body}
<script>
${read('src/app.js')}
</script>
</body>
</html>
`;
mkdirSync(here('dist/'), { recursive: true });
writeFileSync(here('dist/index.html'), html);
console.log(`화면 미리보기 (테마 ${configs.length}개): apps/screens/dist/index.html`);
