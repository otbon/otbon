// otbon 명령: 테마 만들기·목록·검사, 토큰 빌드
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { dirname, join, relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import * as p from '@clack/prompts';
import { buildBrand, validateConfig, OPTIONS } from './brand.mjs';
import { checkBrand, describe } from './check.mjs';
import { buildThemesPreview } from './preview.mjs';
import { tokensPackageDir } from './workspace.mjs';

const HELP = `옷본(otbon) 테마 도구

고객 프로젝트에서
  otbon init [이름] [옵션]           브랜드를 정하고 otbon.config.json·토큰·DESIGN.md 만들기
  otbon build                       otbon.config.json 으로 토큰과 DESIGN.md 다시 만들기

옷본 저장소에서
  otbon theme create [이름] [옵션]   새 브랜드 테마 만들기 (옵션을 빼면 질문으로 입력)
  otbon theme list                  테마 목록
  otbon theme check [이름...]        테마 대비 검사 (이름을 빼면 전체)
  otbon theme preview [이름...]      테마 비교 페이지 만들기 (packages/tokens/dist/preview/themes.html)
  otbon build [--brand 이름]         토큰 빌드 (기본 default)

theme create 옵션
  --color <hex>        브랜드 색 (예: #3088ff)
  --gray <값>          회색 온도: ${OPTIONS.grayTemperature.join(' | ')}
  --font <이름,...>    브랜드 글꼴 (쉼표로 구분, 생략하면 Pretendard)
  --shape <값>         모서리 모양: ${OPTIONS.shape.join(' | ')}
  --density <값>       밀도: ${OPTIONS.density.join(' | ')}
  --on-accent <값>     브랜드 색 위 글자: ${OPTIONS.onAccent.join(' | ')} (기본 auto)
  --contrast <값>      버튼 글자 검사 기준: ${OPTIONS.contrast.join(' | ')} (기본 perceptual, 공공·인증 프로젝트는 wcag2)
  --force              같은 이름의 테마(init은 otbon.config.json)가 있으면 덮어쓰기

init 옵션 (theme create 옵션도 모두 쓴다)
  --out <폴더>         토큰을 둘 폴더 (기본 otbon)
  --design-md <경로>   DESIGN.md를 복사할 경로, none이면 복사 안 함 (기본 DESIGN.md)
`;

/** tokens/semantic 이 있는 저장소 루트를 위로 올라가며 찾는다 */
function findRoot(from = process.cwd()) {
  let dir = resolve(from);
  while (true) {
    if (existsSync(join(dir, 'tokens/semantic/light.tokens.json'))) return pathToFileURL(dir + '/');
    const up = dirname(dir);
    if (up === dir) throw new Error('옷본 저장소도, otbon.config.json 도 찾지 못했다. 고객 프로젝트라면 먼저 otbon init');
    dir = up;
  }
}

const brandsDir = (root) => new URL('tokens/brands/', root);
const listBrands = (root) =>
  readdirSync(brandsDir(root))
    .filter((n) => existsSync(new URL(`${n}/config.json`, brandsDir(root))))
    .map((n) => JSON.parse(readFileSync(new URL(`${n}/config.json`, brandsDir(root)))));

function bail(value) {
  if (p.isCancel(value)) {
    p.cancel('취소했다.');
    process.exit(0);
  }
  return value;
}

/** 브랜드 설정을 옵션에서 받고, 빠진 값은 질문한다(터미널이 아니면 질문 없이 오류) */
async function askConfig(positionals, flags, { interactive, defaultName } = {}) {
  const ask = async (current, prompt) => (current !== undefined ? current : interactive ? bail(await prompt()) : undefined);
  const select = (message, key, labels) => () =>
    p.select({ message, options: OPTIONS[key].map((v) => ({ value: v, label: labels[v] ?? v })) });

  const config = {
    name: await ask(positionals[0] ?? (interactive ? undefined : defaultName), () => p.text({ message: '테마 이름 (영문 소문자·하이픈)', placeholder: defaultName ?? 'client-a', defaultValue: defaultName, validate: (v) => (/^[a-z0-9][a-z0-9-]*$/.test(v || defaultName || '') ? undefined : '영문 소문자·숫자·하이픈만') })),
    brandColor: await ask(flags.color, () => p.text({ message: '브랜드 색 (hex)', placeholder: '#3088ff', validate: (v) => (/^#?[0-9a-fA-F]{6}$/.test(v ?? '') ? undefined : '6자리 hex (예: #3088ff)') })),
    grayTemperature: await ask(flags.gray, select('회색 온도', 'grayTemperature', { cool: 'cool: 푸른 회색 (차분·기술)', neutral: 'neutral: 중립', warm: 'warm: 따뜻한 회색 (생활·식품)' })),
    font: flags.font !== undefined ? flags.font.split(',').map((s) => s.trim()).filter(Boolean)
      : interactive ? bail(await p.text({ message: '브랜드 글꼴 (쉼표로 구분, 비우면 Pretendard)', placeholder: '비워 두기', defaultValue: '' })).split(',').map((s) => s.trim()).filter(Boolean)
      : [],
    shape: await ask(flags.shape, select('모서리 모양', 'shape', { sharp: 'sharp: 각진 (버튼 2px)', rounded: 'rounded: 둥근 (버튼 10px)', pill: 'pill: 알약형 (버튼 완전히 둥글게)' })),
    density: await ask(flags.density, select('밀도', 'density', { compact: 'compact: 촘촘 (버튼 36px)', default: 'default: 기본 (버튼 40px)', comfortable: 'comfortable: 넉넉 (버튼 44px)' })),
    onAccent: flags['on-accent'] ?? 'auto',
    contrast: flags.contrast ?? 'perceptual',
  };
  if (config.brandColor && !config.brandColor.startsWith('#')) config.brandColor = `#${config.brandColor}`;

  const errors = validateConfig(config);
  if (errors.length) throw new Error('입력 오류:\n  ' + errors.join('\n  ') + '\n\n' + HELP);
  return config;
}

async function themeCreate(root, positionals, flags) {
  const interactive = process.stdin.isTTY;
  if (interactive) p.intro('옷본 테마 만들기');
  const config = await askConfig(positionals, flags, { interactive });

  const dir = new URL(`${config.name}/`, brandsDir(root));
  if (existsSync(dir) && !flags.force) {
    const overwrite = interactive ? bail(await p.confirm({ message: `'${config.name}' 테마가 이미 있다. 덮어쓸까?`, initialValue: false })) : false;
    if (!overwrite) throw new Error(`'${config.name}' 테마가 이미 있다. 덮어쓰려면 --force`);
  }

  const s = interactive ? p.spinner() : null;
  s?.start('색 단계를 만들고 대비를 검사하는 중');
  const result = checkBrand(config, root);
  s?.stop(result.ok ? '대비 검사 통과' : '대비 검사 실패');

  mkdirSync(dir, { recursive: true });
  writeFileSync(new URL('config.json', dir), JSON.stringify(config, null, 2) + '\n');
  const { files } = buildBrand(config, root);
  for (const [f, json] of Object.entries(files)) writeFileSync(new URL(f, dir), JSON.stringify(json, null, 2) + '\n');

  const summary = describe(config, result.report);
  const next = `다음: otbon build --brand ${config.name} 로 이 테마의 토큰을 빌드한다`;
  if (interactive) {
    p.note(summary, `tokens/brands/${config.name}/`);
    if (!result.ok) p.log.warn('기준 미달 조합:\n' + result.failures.join('\n'));
    p.outro(next);
  } else {
    console.log(`tokens/brands/${config.name}/ 생성\n${summary}`);
    if (!result.ok) console.log('기준 미달 조합:\n' + result.failures.join('\n'));
  }
  if (!result.ok) process.exitCode = 1;
}

function themeList(root) {
  for (const c of listBrands(root)) {
    console.log(`${c.name.padEnd(20)} ${c.brandColor}  회색 ${c.grayTemperature}, 모양 ${c.shape}, 밀도 ${c.density}, 글자 ${c.onAccent ?? 'auto'}, 대비 ${c.contrast ?? 'perceptual'}${c.font?.length ? ', 글꼴 ' + c.font.join('/') : ''}`);
  }
}

function themeCheck(root, names) {
  const all = listBrands(root);
  const targets = names.length ? all.filter((c) => names.includes(c.name)) : all;
  if (names.length && targets.length !== names.length) throw new Error(`없는 테마: ${names.filter((n) => !all.some((c) => c.name === n)).join(', ')}`);
  let failed = 0;
  for (const c of targets) {
    const r = checkBrand(c, root);
    console.log(`${r.ok ? '✓' : '✗'} ${c.name}`);
    if (!r.ok) { failed++; r.failures.forEach((f) => console.log('    ' + f)); }
  }
  if (failed) process.exitCode = 1;
}

function themePreview(root, names) {
  const all = listBrands(root);
  const targets = names.length ? all.filter((c) => names.includes(c.name)) : all;
  const dir = fileURLToPath(new URL('packages/tokens/dist/preview/', root));
  mkdirSync(dir, { recursive: true });
  const file = buildThemesPreview(targets, root, join(dir, 'themes.html'));
  console.log(`테마 ${targets.length}개 비교 페이지: ${file}`);
}

// ── 고객 프로젝트 ──────────────────────────────────────────────
const CONFIG_FILE = 'otbon.config.json';
const BRAND_KEYS = ['name', 'brandColor', 'grayTemperature', 'font', 'shape', 'density', 'onAccent', 'contrast'];

/** otbon.config.json 이 있는 프로젝트 폴더를 위로 올라가며 찾는다 */
function findProject(from = process.cwd()) {
  let dir = resolve(from);
  while (true) {
    if (existsSync(join(dir, CONFIG_FILE))) return dir;
    const up = dirname(dir);
    if (up === dir) return null;
    dir = up;
  }
}

function readJson(file) {
  try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return null; }
}

/** package.json·pubspec.yaml 로 어떤 플랫폼인지 짐작한다 */
export function detectPlatforms(dir) {
  const pkg = readJson(join(dir, 'package.json'));
  const deps = { ...pkg?.dependencies, ...pkg?.devDependencies };
  const out = [];
  if (deps['react-native'] || deps.expo) out.push('native');
  if (deps.next || deps.vite || deps['react-dom'] || deps['@otbon/react']) out.push('web');
  if (existsSync(join(dir, 'pubspec.yaml'))) out.push('flutter');
  return out;
}

const slug = (s) => (s ?? '').replace(/^@[^/]+\//, '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') || undefined;

/** 설정대로 브랜드 파일을 쓰고, 토큰과 DESIGN.md를 빌드한다 */
function buildProject(dir, settings, { quiet = false } = {}) {
  const config = Object.fromEntries(BRAND_KEYS.filter((k) => settings[k] !== undefined).map((k) => [k, settings[k]]));
  const errors = validateConfig(config);
  if (errors.length) throw new Error(`${CONFIG_FILE} 오류:\n  ` + errors.join('\n  '));
  const out = join(dir, settings.out ?? 'otbon');
  const brandDir = join(out, 'brand');
  const distDir = join(out, 'dist') + '/';
  mkdirSync(brandDir, { recursive: true });
  writeFileSync(join(brandDir, 'config.json'), JSON.stringify(config, null, 2) + '\n');
  const { files } = buildBrand(config);
  for (const [f, json] of Object.entries(files)) writeFileSync(join(brandDir, f), JSON.stringify(json, null, 2) + '\n');

  const env = { ...process.env, OTBON_BRAND: config.name, OTBON_BRAND_DIR: brandDir, OTBON_DIST: distDir };
  const pkg = tokensPackageDir();
  execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: pkg, env, stdio: quiet ? 'pipe' : 'inherit' });
  let contrast = { ok: true, failures: [] };
  try {
    execFileSync(process.execPath, ['scripts/contrast.mjs'], { cwd: pkg, env, stdio: 'pipe' });
  } catch (e) {
    contrast = { ok: false, failures: e.stdout.toString().split('\n').filter((l) => l.includes('✗')).map((l) => l.trim()) };
  }
  const designMd = settings.designMd === false ? null : join(dir, settings.designMd ?? 'DESIGN.md');
  if (designMd) {
    mkdirSync(dirname(designMd), { recursive: true });
    copyFileSync(join(distDir, 'design/DESIGN.md'), designMd);
  }
  // Flutter: Dart는 lib/ 밖 파일을 가져올 수 없어 테마 파일을 lib/ 아래로 복사한다(ADR-0014)
  const dartTheme = settings.dartTheme ? join(dir, settings.dartTheme) : null;
  if (dartTheme) {
    mkdirSync(dirname(dartTheme), { recursive: true });
    copyFileSync(join(distDir, 'dart/otbon_theme.dart'), dartTheme);
  }
  return { config, out, distDir, designMd, dartTheme, contrast };
}

function usage(dir, platforms, result) {
  const rel = (f) => relative(dir, f).split('\\').join('/');
  const dist = rel(result.distDir) + '/';
  // 웹 진입 파일(src/main.tsx 등)에서 본 경로
  const entryDir = existsSync(join(dir, 'src')) ? join(dir, 'src') : dir;
  const fromEntry = (f) => {
    const r = relative(entryDir, f).split('\\').join('/');
    return r.startsWith('.') ? r : `./${r}`;
  };
  const lines = [];
  if (!platforms.length || platforms.includes('web')) lines.push(
    // 진입점은 보통 src/ 안에 있으므로 그 기준 경로로 보여 준다
    `웹: 앱 진입점(${existsSync(join(dir, 'src')) ? 'src/main.tsx 등' : '진입 파일'})에서 아래를 불러온다. create-otbon-app으로 만들었으면 이미 들어 있다`,
    `  import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'; // 기본 글꼴(npm i pretendard)`,
    `  import '${fromEntry(join(result.distDir, 'css/tokens.css'))}'; // 이 프로젝트의 토큰`,
    `  import '@otbon/react/styles.css';`,
    '  Toast를 쓰면 앱을 <ToastProvider>로 감싼다',
  );
  if (platforms.includes('native')) lines.push(
    'React Native: OtbonProvider에 이 테마를 넘긴다',
    `  import themes from './${dist}native';`,
    '  <OtbonProvider themes={themes}>…</OtbonProvider>',
  );
  if (platforms.includes('flutter')) {
    const file = result.dartTheme ? rel(result.dartTheme) : `${dist}dart/otbon_theme.dart`;
    lines.push(
      `Flutter: pubspec.yaml 에 otbon_flutter 를 넣고, ${file} 의 otbonThemes 를 OtbonTheme 에 넘긴다`,
      `  import '${file.replace(/^lib\//, '')}';`,
      '  WidgetsApp(builder: (context, child) => OtbonTheme(themes: otbonThemes, child: child!), …)',
    );
  }
  if (result.designMd) lines.push(`코딩 에이전트용 설명서: ${rel(result.designMd)}`);
  lines.push(`브랜드를 바꾸면 ${CONFIG_FILE}을 고치고 otbon build`);
  return lines.join('\n');
}

async function init(positionals, flags) {
  const dir = process.cwd();
  const file = join(dir, CONFIG_FILE);
  const interactive = process.stdin.isTTY;
  if (interactive) p.intro('옷본 시작하기');
  if (existsSync(file) && !flags.force) {
    const overwrite = interactive ? bail(await p.confirm({ message: `${CONFIG_FILE}이 이미 있다. 덮어쓸까?`, initialValue: false })) : false;
    if (!overwrite) throw new Error(`${CONFIG_FILE}이 이미 있다. 브랜드를 바꾸려면 파일을 고치고 otbon build, 새로 만들려면 --force`);
  }
  const pkg = readJson(join(dir, 'package.json'));
  const pubspecName = existsSync(join(dir, 'pubspec.yaml')) ? /^name:\s*(\S+)/m.exec(readFileSync(join(dir, 'pubspec.yaml'), 'utf8'))?.[1] : undefined;
  const config = await askConfig(positionals, flags, { interactive, defaultName: slug(pkg?.name) ?? slug(pubspecName) ?? slug(dir.split(/[\\/]/).pop()) });
  const settings = {
    ...config,
    out: flags.out ?? 'otbon',
    designMd: flags['design-md'] === 'none' ? false : (flags['design-md'] ?? 'DESIGN.md'),
    // Flutter 프로젝트면 Dart 테마를 lib/ 아래에 둔다
    ...(pubspecName ? { dartTheme: 'lib/otbon_theme.dart' } : {}),
  };
  writeFileSync(file, JSON.stringify(settings, null, 2) + '\n');

  // package.json 에 다시 빌드하는 스크립트를 넣는다(이미 있으면 그대로)
  if (pkg && !pkg.scripts?.['otbon:build']) {
    pkg.scripts = { ...pkg.scripts, 'otbon:build': 'otbon build' };
    writeFileSync(join(dir, 'package.json'), JSON.stringify(pkg, null, 2) + '\n');
  }

  const s = interactive ? p.spinner() : null;
  s?.start('토큰과 DESIGN.md를 만드는 중');
  const result = buildProject(dir, settings, { quiet: true });
  s?.stop(result.contrast.ok ? '대비 검사 통과' : '대비 검사 실패');
  const platforms = detectPlatforms(dir);
  const text = usage(dir, platforms, result);
  if (interactive) {
    p.note(text, '사용법');
    if (!result.contrast.ok) p.log.warn('기준 미달 조합:\n' + result.contrast.failures.join('\n'));
    p.outro(`${CONFIG_FILE}, ${relative(dir, result.out)}/ 생성`);
  } else {
    console.log(`${CONFIG_FILE}, ${relative(dir, result.out)}/ 생성\n${text}`);
    if (!result.contrast.ok) console.log('기준 미달 조합:\n' + result.contrast.failures.join('\n'));
  }
  if (!result.contrast.ok) process.exitCode = 1;
}

function buildInProject(dir) {
  const settings = readJson(join(dir, CONFIG_FILE));
  if (!settings) throw new Error(`${CONFIG_FILE}을 읽지 못했다`);
  const result = buildProject(dir, settings);
  if (!result.contrast.ok) {
    console.log('기준 미달 조합:\n' + result.contrast.failures.join('\n'));
    process.exitCode = 1;
  }
}

// ── 옷본 저장소 ──────────────────────────────────────────────
function build(root, brand) {
  const pkg = fileURLToPath(new URL('packages/tokens/', root));
  execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: pkg, env: { ...process.env, OTBON_BRAND: brand }, stdio: 'inherit' });
}

export async function main(argv = process.argv.slice(2)) {
  const { values: flags, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      color: { type: 'string' }, gray: { type: 'string' }, font: { type: 'string' },
      shape: { type: 'string' }, density: { type: 'string' }, 'on-accent': { type: 'string' }, contrast: { type: 'string' },
      brand: { type: 'string' }, force: { type: 'boolean' }, help: { type: 'boolean', short: 'h' },
      out: { type: 'string' }, 'design-md': { type: 'string' },
    },
  });
  const [cmd, sub, ...rest] = positionals;
  if (flags.help || !cmd) return console.log(HELP);
  if (cmd === 'init') return init([sub, ...rest].filter(Boolean), flags);
  if (cmd === 'build' && !flags.brand) {
    const project = findProject();
    if (project) return buildInProject(project);
  }
  const root = findRoot();
  if (cmd === 'theme' && sub === 'create') return themeCreate(root, rest, flags);
  if (cmd === 'theme' && sub === 'list') return themeList(root);
  if (cmd === 'theme' && sub === 'check') return themeCheck(root, rest);
  if (cmd === 'theme' && sub === 'preview') return themePreview(root, rest);
  if (cmd === 'build') return build(root, flags.brand ?? 'default');

  console.error(`알 수 없는 명령: ${positionals.join(' ')}\n`);
  console.log(HELP);
  process.exitCode = 1;
}
