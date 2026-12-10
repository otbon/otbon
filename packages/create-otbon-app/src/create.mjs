// npm create otbon-app: 템플릿을 복사하고 otbon init 으로 브랜드를 입힌다(ADR-0012).
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import * as p from '@clack/prompts';
import { SKIP, TEMPLATES, templatesDir } from './templates.mjs';

const require = createRequire(import.meta.url);
// 템플릿의 @otbon/* 버전은 함께 설치된 @otbon/cli 버전을 따른다(모두 같은 번호, ADR-0006)
const VERSION = JSON.parse(readFileSync(require.resolve('@otbon/cli/package.json'), 'utf8')).version;

const HELP = `옷본 새 프로젝트 만들기

사용법
  npm create otbon-app [폴더] [옵션]

옵션
  --template <이름>    ${Object.keys(TEMPLATES).join(' | ')}
  --color, --gray, --font, --shape, --density, --on-accent, --contrast
                       브랜드 값 (otbon init 과 같다. 빼면 질문으로 입력)
  --force              폴더가 비어 있지 않아도 만들기
`;

function bail(value) {
  if (p.isCancel(value)) {
    p.cancel('취소했다.');
    process.exit(0);
  }
  return value;
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');

/** 실행한 패키지 매니저(npm·pnpm·yarn·bun) */
function packageManager() {
  const agent = process.env.npm_config_user_agent ?? '';
  return ['pnpm', 'yarn', 'bun'].find((m) => agent.startsWith(m)) ?? 'npm';
}

/** workspace:* 의존성을 배포 버전으로 바꾸고 이름을 정한다 */
function writePackageJson(dir, name) {
  const file = join(dir, 'package.json');
  const pkg = JSON.parse(readFileSync(file, 'utf8'));
  pkg.name = name;
  for (const field of ['dependencies', 'devDependencies']) {
    for (const [k, v] of Object.entries(pkg[field] ?? {})) if (String(v).startsWith('workspace:')) pkg[field][k] = `^${VERSION}`;
  }
  writeFileSync(file, JSON.stringify(pkg, null, 2) + '\n');
}

/** Dart 패키지 이름: 소문자·숫자·밑줄, 숫자로 시작하지 않는다 */
const dartName = (name) => {
  const n = name.replace(/-/g, '_').replace(/[^a-z0-9_]/g, '');
  return /^[a-z]/.test(n) ? n : `app_${n}`;
};

/**
 * Flutter 템플릿: pubspec 이름을 바꾸고, 저장소 안 경로 의존성을 배포된 옷본(git 태그)으로 바꾼다.
 * otbon_flutter 는 pub.dev 가 아니라 git 의존성이고, 같은 번호의 @otbon/cli 배포 태그에 고정한다(ADR-0014).
 */
function writePubspec(dir, name) {
  const file = join(dir, 'pubspec.yaml');
  if (!existsSync(file)) return;
  const s = readFileSync(file, 'utf8')
    .replace(/^name: .*$/m, `name: ${dartName(name)}`)
    .replace(/  otbon_flutter:\n    path: .*\n/, `  otbon_flutter:\n    git:\n      url: https://github.com/otbon/otbon.git\n      path: packages/flutter\n      ref: '@otbon/cli@${VERSION}'\n`);
  writeFileSync(file, s);
}

/** flutter 명령이 있으면 iOS·Android 프로젝트를 만든다(lib/ 등 이미 있는 파일은 그대로 둔다) */
function flutterCreate(dir, name) {
  try {
    execFileSync('flutter', ['--version'], { stdio: 'ignore', shell: process.platform === 'win32' });
  } catch {
    return false;
  }
  execFileSync('flutter', ['create', '--platforms=ios,android', '--project-name', dartName(name), '--empty', '--no-pub', '.'], {
    cwd: dir,
    stdio: 'ignore',
    shell: process.platform === 'win32',
  });
  return true;
}

/** 템플릿 안의 my-app 을 프로젝트 이름으로 */
function rename(dir, name) {
  for (const f of ['README.md', 'index.html', 'app.json', 'app/layout.tsx', 'lib/main.dart']) {
    const file = join(dir, f);
    if (!existsSync(file)) continue;
    let s = readFileSync(file, 'utf8').replaceAll('my-app', name);
    if (f === 'app.json') {
      const json = JSON.parse(s);
      json.expo.slug = name;
      s = JSON.stringify(json, null, 2) + '\n';
    }
    writeFileSync(file, s);
  }
}

export async function main(argv = process.argv.slice(2)) {
  const { values: flags, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      template: { type: 'string', short: 't' },
      color: { type: 'string' }, gray: { type: 'string' }, font: { type: 'string' },
      shape: { type: 'string' }, density: { type: 'string' }, 'on-accent': { type: 'string' }, contrast: { type: 'string' },
      force: { type: 'boolean' }, help: { type: 'boolean', short: 'h' },
    },
  });
  if (flags.help) return console.log(HELP);
  const interactive = process.stdin.isTTY;
  if (interactive) p.intro('옷본 새 프로젝트');

  const target = positionals[0] ?? (interactive ? bail(await p.text({ message: '프로젝트 폴더', placeholder: 'my-app', defaultValue: 'my-app' })) : 'my-app');
  const dir = resolve(target);
  const name = slug(basename(dir)) || 'my-app';
  if (existsSync(dir) && readdirSync(dir).length && !flags.force) {
    const ok = interactive ? bail(await p.confirm({ message: `${target} 폴더가 비어 있지 않다. 그래도 만들까?`, initialValue: false })) : false;
    if (!ok) throw new Error(`${target} 폴더가 비어 있지 않다. 다른 폴더를 고르거나 --force`);
  }

  let template = flags.template;
  if (!template && interactive) {
    template = bail(await p.select({ message: '템플릿', options: Object.entries(TEMPLATES).map(([value, t]) => ({ value, label: t.label, hint: t.hint })) }));
  }
  if (!TEMPLATES[template]) throw new Error(`템플릿: ${Object.keys(TEMPLATES).join(' | ')} 중 하나 (--template)\n\n${HELP}`);

  cpSync(join(templatesDir(), template), dir, { recursive: true, filter: (src) => !SKIP.has(basename(src)) });
  if (existsSync(join(dir, '_gitignore'))) renameSync(join(dir, '_gitignore'), join(dir, '.gitignore'));
  writePackageJson(dir, name);
  writePubspec(dir, name);
  rename(dir, name);
  if (interactive) p.log.success(`${TEMPLATES[template].label} 템플릿을 ${relative(process.cwd(), dir) || '.'} 에 복사했다`);

  // 브랜드: otbon init 이 질문하고 토큰·DESIGN.md 를 만든다
  const bin = join(dirname(require.resolve('@otbon/cli/package.json')), 'bin/otbon.mjs');
  const brandFlags = ['color', 'gray', 'font', 'shape', 'density', 'on-accent', 'contrast'].flatMap((k) => (flags[k] !== undefined ? [`--${k}`, flags[k]] : []));
  try {
    execFileSync(process.execPath, [bin, 'init', name, ...brandFlags, '--force'], { cwd: dir, stdio: 'inherit' });
  } catch (e) {
    if (e.status === 1 && existsSync(join(dir, 'otbon.config.json'))) {
      console.log('대비 기준에 못 미치는 조합이 있다. otbon.config.json 을 고치고 otbon:build 를 다시 실행한다.');
    } else throw e;
  }

  const pm = packageManager();
  const run = pm === 'npm' ? 'npm run' : pm;
  const cd = `cd ${relative(process.cwd(), dir) || '.'}`;
  let steps;
  if (template === 'flutter') {
    // 브랜드 토큰은 위 init 이 이미 만들었다. npm install 은 나중에 브랜드를 바꿀 때(otbon:build) 필요하다
    const made = flutterCreate(dir, name);
    steps = [cd, ...(made ? [] : ['flutter create --platforms=ios,android --empty .   # flutter 를 설치한 뒤']), `${pm} install`, 'flutter run'].join('\n');
  } else {
    steps = [cd, `${pm} install`, `${run} ${TEMPLATES[template].dev}`].join('\n');
  }
  if (interactive) p.outro(`다음:\n${steps}`);
  else console.log(`\n다음:\n${steps}`);
}
