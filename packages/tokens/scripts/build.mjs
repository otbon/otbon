// 옷본 토큰 빌드: tokens/(DTCG) → dist/{css,scss,js,json,dart}
// 브랜드는 OTBON_BRAND 환경 변수로 고른다(기본 default).
import StyleDictionary from 'style-dictionary';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { formatJs, formatDts, formatNative, formatNativeDts } from './format-js.mjs';
import { formatDartTheme, formatDartTypes } from './format-dart.mjs';

import { SOURCE } from './paths.mjs';
import { appModes } from './app-tokens.mjs';
const DIST = process.env.OTBON_DIST ?? fileURLToPath(new URL('../dist/', import.meta.url));
const BRAND = process.env.OTBON_BRAND ?? 'default';
const MODES = ['light', 'dark'];

const BRAND_DIR = process.env.OTBON_BRAND_DIR ?? `${SOURCE}brands/${BRAND}`;
const DIST_OVERRIDE = process.env.OTBON_DIST;

const sources = (mode) => [
  `${SOURCE}primitive/*.tokens.json`,
  `${BRAND_DIR}/brand.tokens.json`,
  `${SOURCE}semantic/base.tokens.json`,
  `${SOURCE}semantic/${mode}.tokens.json`,
  `${BRAND_DIR}/${mode}.tokens.json`,
  `${SOURCE}component/*.tokens.json`,
];
// 다크 CSS에는 모드마다 달라지는 토큰(의미 토큰 + 브랜드 accent)만 넣는다
const isModeToken = (mode) => (token) =>
  token.filePath.endsWith(`semantic/${mode}.tokens.json`) || token.filePath.endsWith(`${BRAND_DIR.replace(/\/$/, '')}/${mode}.tokens.json`);

// 해석된 원래 값(DTCG 객체 그대로)을 경로별로 모은다. JS·Dart·대비 검사·미리보기가 이 JSON을 쓴다.
StyleDictionary.registerFormat({
  name: 'otbon/resolved-json',
  format: ({ dictionary }) => {
    const out = {};
    for (const t of dictionary.allTokens) {
      const original = t.original.$value;
      out[t.path.join('.')] = {
        type: t.$type,
        value: t.$value,
        ...(typeof original === 'string' && original.startsWith('{') ? { ref: original.slice(1, -1) } : {}),
        ...(t.$description ? { description: t.$description } : {}),
      };
    }
    return JSON.stringify(out, null, 2) + '\n';
  },
});

// SCSS: CSS 변수를 가리키는 변수. 라이트·다크 전환이 그대로 동작한다.
StyleDictionary.registerFormat({
  name: 'otbon/scss',
  format: ({ dictionary }) =>
    '// 자동 생성 파일. 직접 고치지 않는다.\n' +
    dictionary.allTokens.map((t) => `$${t.name}: var(--${t.name});`).join('\n') + '\n',
});

// 웹 JS: CSS 변수 참조를 중첩 객체로 (styled-components 등 CSS-in-JS용)
StyleDictionary.registerFormat({ name: 'otbon/js', format: ({ dictionary }) => formatJs(dictionary.allTokens) });
StyleDictionary.registerFormat({ name: 'otbon/dts', format: ({ dictionary }) => formatDts(dictionary.allTokens) });

// 웹 글자 크기는 rem으로: 사용자가 브라우저 기본 글자 크기를 바꾸면 함께 커진다(접근성). 여백 등은 px 유지.
StyleDictionary.registerTransform({
  name: 'otbon/font-size/rem',
  type: 'value',
  transitive: true,
  filter: (t) => t.$type === 'dimension' && (t.path[0] === 'font-size' || t.path.at(-1) === 'fontSize'),
  transform: (t) => {
    const v = t.$value;
    const px = typeof v === 'object' ? v.value : parseFloat(v);
    return `${px / 16}rem`;
  },
});

rmSync(DIST, { recursive: true, force: true });

const cssBlocks = {};
for (const mode of MODES) {
  const light = mode === 'light';
  const sd = new StyleDictionary({
    source: sources(mode),
    // 다크 CSS는 일부러 :root 의 토큰을 참조하므로 '걸러진 토큰 참조' 경고가 난다. 다크 빌드에서만 경고를 끈다.
    log: { warnings: light ? 'warn' : 'disabled', verbosity: process.env.SD_VERBOSE ? 'verbose' : 'silent' },
    platforms: {
      css: {
        transformGroup: 'css',
        transforms: [...StyleDictionary.hooks.transformGroups.css, 'otbon/font-size/rem'],
        prefix: 'ob',
        expand: { include: ['typography'] },
        buildPath: `${DIST}tmp/`,
        files: [
          {
            destination: `${mode}.css`,
            format: 'css/variables',
            filter: light ? undefined : isModeToken(mode),
            options: { outputReferences: true, showFileHeader: false, selector: light ? ':root, [data-mode="light"]' : '[data-mode="dark"]' },
          },
          ...(light
            ? [
                { destination: '../scss/_tokens.scss', format: 'otbon/scss' },
                { destination: '../js/index.js', format: 'otbon/js' },
                { destination: '../js/index.d.ts', format: 'otbon/dts' },
              ]
            : []),
        ],
      },
      raw: {
        transforms: ['name/kebab'],
        buildPath: `${DIST}json/`,
        files: [{ destination: `${mode}.json`, format: 'otbon/resolved-json' }],
      },
    },
  });
  await sd.buildAllPlatforms();
  cssBlocks[mode] = readFileSync(`${DIST}tmp/${mode}.css`, 'utf8').trim();
}

// CSS: 라이트(:root) + 다크(data-mode) + 시스템 다크 모드 자동 대응
const darkBody = cssBlocks.dark.slice(cssBlocks.dark.indexOf('{') + 1, cssBlocks.dark.lastIndexOf('}'));
const css = [
  '/* 옷본 토큰. 자동 생성 파일이므로 직접 고치지 않는다. */',
  cssBlocks.light,
  cssBlocks.dark,
  '@media (prefers-color-scheme: dark) {',
  '  :root:not([data-mode="light"]) {' + darkBody.replace(/\n/g, '\n  ') + '}',
  '}',
  '',
].join('\n');
mkdirSync(`${DIST}css`, { recursive: true });
writeFileSync(`${DIST}css/tokens.css`, css);
rmSync(`${DIST}tmp`, { recursive: true, force: true });

// React Native·Flutter: 해석된 값으로 만든다
// 레시피 토큰(recipe.*)은 웹(@otbon/recipes)만 쓰므로 앱 출력에서는 뺀다(ADR-0015)
const appOnly = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => !k.startsWith('recipe.')));
const resolved = Object.fromEntries(MODES.map((m) => [m, appOnly(JSON.parse(readFileSync(`${DIST}json/${m}.json`, 'utf8')))]));
mkdirSync(`${DIST}native`, { recursive: true });
writeFileSync(`${DIST}native/index.js`, formatNative(resolved));
writeFileSync(`${DIST}native/index.d.ts`, formatNativeDts(resolved));
mkdirSync(`${DIST}dart`, { recursive: true });
writeFileSync(`${DIST}dart/otbon_tokens.g.dart`, formatDartTypes(resolved.light));
writeFileSync(`${DIST}dart/otbon_theme.dart`, formatDartTheme(resolved, { brand: BRAND }));

// DESIGN.md: 코딩 에이전트가 읽는 한 장짜리 설명서(google-labs-code/design.md 형식)
const { formatDesignMd } = await import('./format-design-md.mjs');
const brandConfigPath = `${BRAND_DIR}/config.json`;
const brandConfig = existsSync(brandConfigPath) ? JSON.parse(readFileSync(brandConfigPath, 'utf8')) : undefined;
mkdirSync(`${DIST}design`, { recursive: true });
writeFileSync(`${DIST}design/DESIGN.md`, formatDesignMd(resolved, { brand: BRAND, config: brandConfig }));

if (!DIST_OVERRIDE) await import('./preview.mjs');
console.log(`\n옷본 토큰 빌드 완료 (브랜드: ${BRAND}) → ${DIST_OVERRIDE ?? 'packages/tokens/dist'}`);
