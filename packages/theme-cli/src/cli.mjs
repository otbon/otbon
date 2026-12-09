// otbon 명령: 테마 만들기·목록·검사, 토큰 빌드
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import * as p from '@clack/prompts';
import { buildBrand, validateConfig, OPTIONS } from './brand.mjs';
import { checkBrand, describe } from './check.mjs';
import { buildThemesPreview } from './preview.mjs';

const HELP = `옷본(otbon) 테마 도구

사용법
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
  --force              같은 이름의 테마가 있으면 덮어쓰기
`;

/** tokens/semantic 이 있는 저장소 루트를 위로 올라가며 찾는다 */
function findRoot(from = process.cwd()) {
  let dir = resolve(from);
  while (true) {
    if (existsSync(join(dir, 'tokens/semantic/light.tokens.json'))) return pathToFileURL(dir + '/');
    const up = dirname(dir);
    if (up === dir) throw new Error('옷본 저장소(tokens/semantic)를 찾지 못했다. 저장소 안에서 실행한다.');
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

async function themeCreate(root, positionals, flags) {
  const interactive = process.stdin.isTTY;
  if (interactive) p.intro('옷본 테마 만들기');
  const ask = async (current, prompt) => (current !== undefined ? current : interactive ? bail(await prompt()) : undefined);
  const select = (message, key, labels) => () =>
    p.select({ message, options: OPTIONS[key].map((v) => ({ value: v, label: labels[v] ?? v })) });

  const config = {
    name: await ask(positionals[0], () => p.text({ message: '테마 이름 (영문 소문자·하이픈)', placeholder: 'client-a', validate: (v) => (/^[a-z0-9][a-z0-9-]*$/.test(v ?? '') ? undefined : '영문 소문자·숫자·하이픈만') })),
    brandColor: await ask(flags.color, () => p.text({ message: '브랜드 색 (hex)', placeholder: '#3088ff', validate: (v) => (/^#?[0-9a-fA-F]{6}$/.test(v ?? '') ? undefined : '6자리 hex (예: #3088ff)') })),
    grayTemperature: await ask(flags.gray, select('회색 온도', 'grayTemperature', { cool: 'cool: 푸른 회색 (차분·기술)', neutral: 'neutral: 중립', warm: 'warm: 따뜻한 회색 (생활·식품)' })),
    font: flags.font !== undefined ? flags.font.split(',').map((s) => s.trim()).filter(Boolean)
      : interactive ? bail(await p.text({ message: '브랜드 글꼴 (쉼표로 구분, 비우면 Pretendard)', placeholder: '비워 두기', defaultValue: '' })).split(',').map((s) => s.trim()).filter(Boolean)
      : [],
    shape: await ask(flags.shape, select('모서리 모양', 'shape', { sharp: 'sharp: 각진 (버튼 2px)', rounded: 'rounded: 둥근 (버튼 8px)', pill: 'pill: 알약형 (버튼 완전히 둥글게)' })),
    density: await ask(flags.density, select('밀도', 'density', { compact: 'compact: 촘촘 (버튼 36px)', default: 'default: 기본 (버튼 40px)', comfortable: 'comfortable: 넉넉 (버튼 44px)' })),
    onAccent: flags['on-accent'] ?? 'auto',
    contrast: flags.contrast ?? 'perceptual',
  };
  if (config.brandColor && !config.brandColor.startsWith('#')) config.brandColor = `#${config.brandColor}`;

  const errors = validateConfig(config);
  if (errors.length) throw new Error('입력 오류:\n  ' + errors.join('\n  ') + '\n\n' + HELP);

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
    },
  });
  const [cmd, sub, ...rest] = positionals;
  if (flags.help || !cmd) return console.log(HELP);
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
