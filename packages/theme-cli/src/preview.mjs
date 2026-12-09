// 여러 테마를 한 페이지에 나란히 보여 준다 (라이트·다크).
// 테마마다 빌드한 CSS의 선택자를 [data-theme="이름"] 으로 바꿔 한 파일에 담는다.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tokensPackageDir } from './workspace.mjs';
import { buildBrand } from './brand.mjs';

/** 빌드된 tokens.css → 특정 테마 이름으로 범위를 좁힌 CSS */
export function scopeCss(css, name) {
  const t = `[data-theme="${name}"]`;
  const withoutMedia = css.slice(0, css.indexOf('@media (prefers-color-scheme: dark)'));
  return withoutMedia
    .replace(':root, [data-mode="light"] {', `${t} {`)
    .replace('[data-mode="dark"] {', `${t}[data-mode="dark"] {`);
}

/** 테마마다 토큰을 빌드해 [data-theme] 범위 CSS를 만든다. 화면 미리보기(apps/screens)도 쓴다. */
export function buildScopedThemes(configs, rootUrl) {
  const tokensPkg = tokensPackageDir();
  const tmp = mkdtempSync(join(tmpdir(), 'otbon-themes-'));
  const blocks = [];
  try {
    for (const config of configs) {
      const brandDir = join(tmp, config.name);
      mkdirSync(brandDir);
      const { files, report } = buildBrand(config, rootUrl);
      for (const [f, json] of Object.entries(files)) writeFileSync(join(brandDir, f), JSON.stringify(json));
      const dist = join(tmp, `${config.name}-dist`) + '/';
      execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: tokensPkg, env: { ...process.env, OTBON_BRAND_DIR: brandDir, OTBON_DIST: dist }, stdio: 'pipe' });
      blocks.push({ config, report, css: scopeCss(readFileSync(join(dist, 'css/tokens.css'), 'utf8'), config.name) });
    }
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
  return blocks;
}

export function buildThemesPreview(configs, rootUrl, outFile) {
  const blocks = buildScopedThemes(configs, rootUrl);

  const card = ({ config, report }, mode) => `
    <div class="theme" data-theme="${config.name}" data-mode="${mode}">
      <div class="head">
        <span class="name">${config.name}</span>
        <span class="mode">${mode === 'light' ? '라이트' : '다크'}</span>
      </div>
      <p class="desc">${config.brandColor} · ${config.grayTemperature} · ${config.shape} · ${config.density}${` · 버튼 글자 ${report.light.summary.onAccent === 'white' ? '흰색' : '어두운색'} (WCAG 2 ${report.light.summary.wcag})`}${(config.contrast ?? 'perceptual') === 'wcag2' ? ' · 엄격(wcag2)' : ''}</p>
      <h3 class="title">주문을 확인해 주세요</h3>
      <p class="body">배송지와 결제 수단을 확인하면 바로 주문이 접수돼요. <a href="#">자세히 보기</a></p>
      <input class="input" placeholder="받는 분 연락처">
      <div class="row">
        <button class="btn primary">결제하기</button>
        <button class="btn secondary">장바구니</button>
        <button class="btn outline">취소</button>
      </div>
      <div class="row"><span class="badge success">배송 완료</span><span class="badge danger">품절</span><span class="tag">신상품</span></div>
      <div class="alert">쿠폰을 적용하면 3,000원 더 할인돼요.</div>
    </div>`;

  const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>옷본 테마 비교</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<style>
${blocks.map((b) => b.css).join('\n')}
* { box-sizing: border-box; }
body { margin: 0; padding: 32px; background: #e9eaec; font-family: 'Pretendard Variable', Pretendard, system-ui, sans-serif; color: #1c1d1f; }
.page-title { margin: 0 0 4px; font-size: 24px; }
.page-desc { margin: 0 0 24px; color: #55585e; font-size: 14px; }
.grid { display: grid; grid-template-columns: repeat(2, minmax(300px, 420px)); gap: 16px; }
.theme { background: var(--ob-color-bg-canvas); color: var(--ob-color-fg-default); font-family: var(--ob-font-family-sans);
  padding: var(--ob-space-xl); border-radius: var(--ob-radius-sheet); display: grid; gap: var(--ob-space-md); align-content: start; }
.head { display: flex; justify-content: space-between; align-items: center; }
.name { font-size: var(--ob-type-label-md-font-size); font-weight: var(--ob-type-label-md-font-weight); }
.mode { font-size: var(--ob-type-caption-font-size); color: var(--ob-color-fg-tertiary); }
.desc { margin: 0; font-size: var(--ob-type-caption-font-size); color: var(--ob-color-fg-tertiary); }
.title { margin: var(--ob-space-xs) 0 0; font-size: var(--ob-type-title-md-font-size); font-weight: var(--ob-type-title-md-font-weight); line-height: var(--ob-type-title-md-line-height); }
.body { margin: 0; font-size: var(--ob-type-body-md-font-size); line-height: var(--ob-type-body-md-line-height); color: var(--ob-color-fg-secondary); }
.body a { color: var(--ob-color-fg-accent); font-weight: var(--ob-font-weight-medium); }
.row { display: flex; flex-wrap: wrap; gap: var(--ob-space-sm); }
.btn { border: 0; font: inherit; cursor: pointer; border-radius: var(--ob-button-radius); height: var(--ob-button-size-md-height);
  padding: 0 var(--ob-button-size-md-padding-x); font-size: var(--ob-button-size-md-type-font-size); font-weight: var(--ob-button-size-md-type-font-weight); }
.primary { background: var(--ob-button-primary-bg); color: var(--ob-button-primary-fg); } .primary:hover { background: var(--ob-button-primary-bg-hover); }
.secondary { background: var(--ob-button-secondary-bg); color: var(--ob-button-secondary-fg); }
.outline { background: var(--ob-button-outline-bg); color: var(--ob-button-outline-fg); box-shadow: inset 0 0 0 1px var(--ob-button-outline-border); }
.input { height: var(--ob-input-size-md-height); padding: 0 var(--ob-input-padding-x); border-radius: var(--ob-input-radius); font: inherit;
  background: var(--ob-input-default-bg); color: var(--ob-input-default-fg); border: 1px solid var(--ob-input-default-border); }
.input::placeholder { color: var(--ob-input-default-placeholder); }
.input:focus { outline: 2px solid var(--ob-color-border-focus); outline-offset: 1px; }
.badge, .tag { display: inline-flex; align-items: center; height: 24px; padding: 0 var(--ob-space-sm); border-radius: var(--ob-radius-full);
  font-size: var(--ob-type-label-sm-font-size); font-weight: var(--ob-type-label-sm-font-weight); }
.badge.success { background: var(--ob-color-bg-success); color: var(--ob-color-fg-on-success); }
.badge.danger { background: var(--ob-color-bg-danger); color: var(--ob-color-fg-on-danger); }
.tag { background: var(--ob-color-bg-accent-subtle); color: var(--ob-color-fg-accent-subtle); }
.alert { padding: var(--ob-space-md); border-radius: var(--ob-radius-card); background: var(--ob-color-bg-surface-raised); box-shadow: var(--ob-elevation-1);
  font-size: var(--ob-type-body-sm-font-size); color: var(--ob-color-fg-secondary); }
</style>
</head>
<body>
<h1 class="page-title">옷본 테마 비교</h1>
<p class="page-desc">같은 화면을 테마마다 라이트·다크로. 브랜드 값 다섯 개(색, 회색 온도, 모양, 밀도, 글꼴)만 다르다.</p>
<div class="grid">
${blocks.map((b) => card(b, 'light') + card(b, 'dark')).join('\n')}
</div>
</body>
</html>
`;
  writeFileSync(outFile, html);
  return outFile;
}
