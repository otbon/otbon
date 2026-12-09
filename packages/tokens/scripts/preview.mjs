// dist/preview/index.html: 토큰을 한눈에 보는 페이지 (빌드할 때 함께 만든다)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const DIST = new URL('../dist/', import.meta.url);
const css = readFileSync(new URL('css/tokens.css', DIST), 'utf8');
const json = Object.fromEntries(['light', 'dark'].map((m) => [m, JSON.parse(readFileSync(new URL(`json/${m}.json`, DIST)))]));
const L = json.light;
const v = (path) => `var(--ob-${path.replace(/\./g, '-')})`;
const hex = (t) => t?.value?.hex && (t.value.alpha ?? 1) === 1 ? t.value.hex : t?.value?.alpha !== undefined ? `${t.value.hex} / ${t.value.alpha}` : '';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const paths = (prefix) => Object.keys(L).filter((p) => p.startsWith(prefix));
const ramps = [...new Set(paths('color.').filter((p) => /\.\d+$/.test(p)).map((p) => p.split('.')[1]))];

const swatch = (p) => `
  <div class="sw">
    <div class="chip" style="background:${v(p)}"></div>
    <div class="meta"><code>${p.replace('color.', '')}</code>
      <span class="val l">${hex(json.light[p])}${json.light[p].ref ? ' ← ' + json.light[p].ref.replace('color.', '') : ''}</span>
      <span class="val d">${hex(json.dark[p])}${json.dark[p].ref ? ' ← ' + json.dark[p].ref.replace('color.', '') : ''}</span>
    </div>
  </div>`;

const html = `<!doctype html>
<html lang="ko" data-mode="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>옷본 토큰 미리보기</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<style>
${css}
* { box-sizing: border-box; }
body { margin: 0; background: var(--ob-color-bg-canvas); color: var(--ob-color-fg-default);
  font-family: var(--ob-type-body-md-font-family); font-size: var(--ob-type-body-md-font-size); line-height: var(--ob-type-body-md-line-height); }
header { position: sticky; top: 0; z-index: var(--ob-z-sticky); display: flex; align-items: center; gap: var(--ob-space-lg);
  padding: var(--ob-space-lg) var(--ob-space-xl); background: var(--ob-color-bg-surface); border-bottom: var(--ob-border-width-default) solid var(--ob-color-border-default); }
header h1 { margin: 0; font-size: var(--ob-type-title-md-font-size); font-weight: var(--ob-type-title-md-font-weight); }
header .note { color: var(--ob-color-fg-tertiary); font-size: var(--ob-type-body-sm-font-size); margin-left: auto; }
main { max-width: 1120px; margin: 0 auto; padding: var(--ob-space-xl); display: grid; gap: var(--ob-space-3xl); }
h2 { margin: 0 0 var(--ob-space-lg); font-size: var(--ob-type-title-lg-font-size); line-height: var(--ob-type-title-lg-line-height); font-weight: var(--ob-type-title-lg-font-weight); }
h3 { margin: var(--ob-space-xl) 0 var(--ob-space-sm); font-size: var(--ob-type-title-sm-font-size); font-weight: var(--ob-type-title-sm-font-weight); color: var(--ob-color-fg-secondary); }
code { font-family: var(--ob-font-family-mono); font-size: var(--ob-type-label-sm-font-size); }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: var(--ob-space-sm); }
.sw { display: flex; gap: var(--ob-space-md); align-items: center; padding: var(--ob-space-sm); border-radius: var(--ob-radius-card); background: var(--ob-color-bg-surface); border: var(--ob-border-width-default) solid var(--ob-color-border-subtle); }
.chip { width: 44px; height: 44px; flex: none; border-radius: var(--ob-radius-control); border: var(--ob-border-width-default) solid var(--ob-color-border-default); }
.meta { display: grid; min-width: 0; }
.val { color: var(--ob-color-fg-tertiary); font-size: var(--ob-type-caption-font-size); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
[data-mode="light"] .val.d, [data-mode="dark"] .val.l { display: none; }
.ramp { display: grid; grid-template-columns: 72px repeat(11, 1fr); gap: 2px; align-items: center; margin-bottom: 2px; }
.ramp div { height: 36px; }
.ramp .n { height: auto; color: var(--ob-color-fg-secondary); font-size: var(--ob-type-label-sm-font-size); }
.ramp.head div { height: auto; text-align: center; color: var(--ob-color-fg-tertiary); font-size: var(--ob-type-caption-font-size); }
.card { padding: var(--ob-space-xl); border-radius: var(--ob-radius-card); background: var(--ob-color-bg-surface-raised); box-shadow: var(--ob-elevation-2); display: grid; gap: var(--ob-space-lg); }
.row { display: flex; flex-wrap: wrap; gap: var(--ob-space-sm); align-items: center; }
.btn { border: 0; cursor: pointer; border-radius: var(--ob-button-radius); font-family: inherit;
  height: var(--ob-button-size-md-height); padding: 0 var(--ob-button-size-md-padding-x);
  font-size: var(--ob-button-size-md-type-font-size); font-weight: var(--ob-button-size-md-type-font-weight);
  transition: background var(--ob-motion-duration-fast) var(--ob-motion-easing-standard); }
.btn.sm { height: var(--ob-button-size-sm-height); padding: 0 var(--ob-button-size-sm-padding-x); font-size: var(--ob-button-size-sm-type-font-size); }
.btn.lg { height: var(--ob-button-size-lg-height); padding: 0 var(--ob-button-size-lg-padding-x); }
.btn.xl { height: var(--ob-button-size-xl-height); padding: 0 var(--ob-button-size-xl-padding-x); font-size: var(--ob-button-size-xl-type-font-size); font-weight: var(--ob-button-size-xl-type-font-weight); }
.primary { background: var(--ob-button-primary-bg); color: var(--ob-button-primary-fg); }
.primary:hover { background: var(--ob-button-primary-bg-hover); } .primary:active { background: var(--ob-button-primary-bg-pressed); }
.secondary { background: var(--ob-button-secondary-bg); color: var(--ob-button-secondary-fg); }
.secondary:hover { background-image: linear-gradient(var(--ob-color-state-hover) 0 0); } .secondary:active { background-image: linear-gradient(var(--ob-color-state-pressed) 0 0); }
.outline { background: var(--ob-button-outline-bg); color: var(--ob-button-outline-fg); box-shadow: inset 0 0 0 1px var(--ob-button-outline-border); }
.outline:hover { background-image: linear-gradient(var(--ob-color-state-hover) 0 0); }
.ghost { background: transparent; color: var(--ob-button-ghost-fg); } .ghost:hover { background-image: linear-gradient(var(--ob-color-state-hover) 0 0); }
.danger { background: var(--ob-button-danger-bg); color: var(--ob-button-danger-fg); }
.btn:disabled { background: var(--ob-button-disabled-bg); color: var(--ob-button-disabled-fg); cursor: not-allowed; box-shadow: none; }
.btn:focus-visible, .input:focus-visible { outline: 2px solid var(--ob-color-border-focus); outline-offset: 2px; }
.input { height: var(--ob-input-size-lg-height); padding: 0 var(--ob-input-padding-x); border-radius: var(--ob-input-radius); min-width: 260px;
  background: var(--ob-input-default-bg); color: var(--ob-input-default-fg); border: var(--ob-border-width-default) solid var(--ob-input-default-border); font: inherit; }
.input::placeholder { color: var(--ob-input-default-placeholder); }
.input:hover { border-color: var(--ob-input-default-border-hover); } .input:focus { border-color: var(--ob-input-default-border-focus); }
.input.error { border-color: var(--ob-input-default-border-error); }
.alert { padding: var(--ob-space-md) var(--ob-space-lg); border-radius: var(--ob-radius-control); font-size: var(--ob-type-body-sm-font-size); }
${['success', 'warning', 'danger', 'info'].map((k) => `.alert.${k} { background: var(--ob-color-bg-${k}-subtle); color: var(--ob-color-fg-${k}); box-shadow: inset 0 0 0 1px var(--ob-color-border-${k}); }
.badge.${k} { background: var(--ob-color-bg-${k}); color: var(--ob-color-fg-on-${k}); }`).join('\n')}
.badge { display: inline-flex; align-items: center; height: 24px; padding: 0 var(--ob-space-sm); border-radius: var(--ob-radius-full); font-size: var(--ob-type-label-sm-font-size); font-weight: var(--ob-type-label-sm-font-weight); }
.type-row { display: grid; grid-template-columns: 160px 1fr; gap: var(--ob-space-lg); align-items: baseline; padding: var(--ob-space-sm) 0; border-bottom: var(--ob-border-width-default) solid var(--ob-color-border-subtle); }
.type-row .n { color: var(--ob-color-fg-tertiary); }
.bar { height: 16px; background: var(--ob-color-bg-accent); border-radius: 2px; }
.box { width: 96px; height: 64px; background: var(--ob-color-bg-surface-raised); display: grid; place-items: center; font-size: var(--ob-type-caption-font-size); color: var(--ob-color-fg-secondary); }
.toggle { display: inline-flex; padding: 2px; border-radius: var(--ob-radius-full); background: var(--ob-color-bg-subtle); }
.toggle button { border: 0; background: transparent; color: var(--ob-color-fg-secondary); height: 32px; padding: 0 var(--ob-space-lg); border-radius: var(--ob-radius-full); font: inherit; cursor: pointer; }
.toggle button[aria-pressed="true"] { background: var(--ob-color-bg-surface); color: var(--ob-color-fg-default); box-shadow: var(--ob-elevation-1); }
</style>
</head>
<body>
<header>
  <h1>옷본 토큰</h1>
  <div class="toggle" role="group" aria-label="모드">
    <button type="button" data-set="light" aria-pressed="true">라이트</button>
    <button type="button" data-set="dark" aria-pressed="false">다크</button>
  </div>
  <span class="note">브랜드 default · 자동 생성 페이지</span>
</header>
<main>
  <section>
    <h2>조합 예시</h2>
    <div class="card">
      <div class="row">
        <button class="btn primary sm">작게</button><button class="btn primary">저장하기</button><button class="btn primary lg">다음</button><button class="btn primary xl">시작하기</button>
      </div>
      <div class="row">
        <button class="btn secondary">보조</button><button class="btn outline">테두리</button><button class="btn ghost">글자만</button><button class="btn danger">삭제</button><button class="btn primary" disabled>비활성</button>
      </div>
      <div class="row">
        <input class="input" placeholder="이메일을 입력하세요"><input class="input error" value="잘못된 형식">
      </div>
      <div class="row">${['success', 'warning', 'danger', 'info'].map((k, i) => `<span class="badge ${k}">${['완료', '확인 필요', '실패', '안내'][i]}</span>`).join('')}</div>
      <div class="alert success">저장했어요.</div>
      <div class="alert warning">입력하지 않은 항목이 있어요.</div>
      <div class="alert danger">결제에 실패했어요. 다시 시도해 주세요.</div>
      <div class="alert info">새 기능이 추가됐어요.</div>
    </div>
  </section>

  <section>
    <h2>의미 색</h2>
    <h3>배경 color.bg</h3><div class="grid">${paths('color.bg.').map(swatch).join('')}</div>
    <h3>글자·아이콘 color.fg</h3><div class="grid">${paths('color.fg.').map(swatch).join('')}</div>
    <h3>테두리 color.border</h3><div class="grid">${paths('color.border.').map(swatch).join('')}</div>
  </section>

  <section>
    <h2>원시 색 단계</h2>
    <div class="ramp head"><div></div>${[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((s) => `<div>${s}</div>`).join('')}</div>
    ${ramps.map((r) => `<div class="ramp"><div class="n">${r}</div>${paths(`color.${r}.`).map((p) => `<div title="${p} ${hex(L[p])}" style="background:${v(p)}"></div>`).join('')}</div>`).join('\n    ')}
  </section>

  <section>
    <h2>글자</h2>
    ${[...new Set(paths('type.').map((p) => p.split('.')[1]))].map((t) => {
      const val = L[`type.${t}`].value;
      return `<div class="type-row"><div class="n"><code>${t}</code><br><small>${val.fontSize.value}px · ${val.fontWeight} · ${val.lineHeight}</small></div>
      <div style="font-size:var(--ob-type-${t}-font-size);font-weight:var(--ob-type-${t}-font-weight);line-height:var(--ob-type-${t}-line-height)">옷본은 본 하나로 여러 벌을 만듭니다. Otbon 1,234,567원</div></div>`;
    }).join('\n    ')}
  </section>

  <section>
    <h2>여백 · 크기 · 모서리 · 그림자</h2>
    <h3>여백 space</h3>
    ${paths('space.').map((p) => `<div class="type-row"><div class="n"><code>${p}</code> ${L[p].value.value}px</div><div class="bar" style="width:${v(p)}"></div></div>`).join('\n    ')}
    <h3>컨트롤 높이 size.control</h3>
    <div class="row">${paths('size.control.').map((p) => `<button class="btn outline" style="height:${v(p)}">${p.split('.').pop()} ${L[p].value.value}</button>`).join('')}</div>
    <h3>모서리 radius (모양 프리셋: 둥근)</h3>
    <div class="row">${['control', 'card', 'sheet', 'full'].map((k) => `<div class="box" style="border-radius:var(--ob-radius-${k});border:1px solid var(--ob-color-border-default)">${k}</div>`).join('')}</div>
    <h3>그림자 elevation</h3>
    <div class="row">${[0, 1, 2, 3].map((k) => `<div class="box" style="border-radius:var(--ob-radius-card);box-shadow:var(--ob-elevation-${k})">${k}</div>`).join('')}</div>
  </section>
</main>
<script>
  const btns = document.querySelectorAll('[data-set]');
  btns.forEach((b) => b.addEventListener('click', () => {
    document.documentElement.dataset.mode = b.dataset.set;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }));
</script>
</body>
</html>
`;
mkdirSync(new URL('preview/', DIST), { recursive: true });
writeFileSync(new URL('preview/index.html', DIST), html);
console.log('미리보기: packages/tokens/dist/preview/index.html');
