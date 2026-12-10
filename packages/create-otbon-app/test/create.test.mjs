// 임시 폴더에 템플릿 세 개를 질문 없이 만들어 본다.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const bin = fileURLToPath(new URL('../bin/create-otbon-app.mjs', import.meta.url));
const version = JSON.parse(readFileSync(new URL('../../theme-cli/package.json', import.meta.url), 'utf8')).version;
const assert = (cond, msg) => { if (!cond) { console.error('✗ ' + msg); process.exitCode = 1; } else console.log('✓ ' + msg); };
const root = mkdtempSync(join(tmpdir(), 'otbon-create-'));
// 안내 문구는 실행한 패키지 매니저를 따르므로 npm 으로 고정한다
const env = { ...process.env, npm_config_user_agent: 'npm/11' };
const run = (...args) => execFileSync(process.execPath, [bin, ...args], { cwd: root, stdio: 'pipe', env }).toString();
const fails = (...args) => {
  try { run(...args); return null; } catch (e) { return e.stderr.toString() + e.stdout.toString(); }
};
const brand = ['--color', '#ff6f0f', '--gray', 'warm', '--shape', 'pill', '--density', 'comfortable'];
const read = (...p) => readFileSync(join(root, ...p), 'utf8');

try {
  for (const [template, entry, dev] of [['vite-react', 'src/main.tsx', 'npm run dev'], ['next', 'app/layout.tsx', 'npm run dev'], ['expo', 'App.tsx', 'npm run start']]) {
    const dir = `Shop App ${template}`;
    const out = run(dir, '--template', template, ...brand);
    const pkg = JSON.parse(read(dir, 'package.json'));
    const name = `shop-app-${template}`;
    assert(pkg.name === name, `${template}: 이름은 폴더 이름에서`);
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    assert(!Object.values(deps).some((v) => v.startsWith('workspace:')) && deps['@otbon/cli'] === `^${version}`, `${template}: workspace 의존성을 배포 버전으로`);
    assert(existsSync(join(root, dir, '.gitignore')) && !existsSync(join(root, dir, '_gitignore')), `${template}: .gitignore`);
    assert(!existsSync(join(root, dir, 'node_modules')) && !existsSync(join(root, dir, 'dist')), `${template}: 설치·빌드 결과는 복사하지 않음`);
    const config = JSON.parse(read(dir, 'otbon.config.json'));
    assert(config.name === name && config.brandColor === '#ff6f0f' && config.shape === 'pill', `${template}: 입력한 브랜드로 otbon.config.json`);
    assert(read(dir, 'otbon/dist/css/tokens.css').includes('#ff6f0f') && existsSync(join(root, dir, 'otbon/dist/native/index.js')), `${template}: 브랜드 토큰 빌드`);
    assert(read(dir, 'DESIGN.md').includes(`${name} 디자인 시스템`), `${template}: DESIGN.md`);
    assert(existsSync(join(root, dir, entry)) && existsSync(join(root, dir, 'AGENTS.md')), `${template}: 진입 파일과 AGENTS.md`);
    assert(!read(dir, 'README.md').includes('my-app'), `${template}: README의 이름을 바꿈`);
    assert(out.includes(dev), `${template}: 다음 할 일 안내`);
  }
  assert(JSON.parse(read('Shop App expo', 'app.json')).expo.slug === 'shop-app-expo', 'expo: app.json slug');

  // Flutter: 다트 이름, 배포 태그에 고정한 git 의존성, init 이 만든 테마 파일
  const fout = run('Shop App flutter', '--template', 'flutter', ...brand);
  const pubspec = read('Shop App flutter', 'pubspec.yaml');
  assert(pubspec.includes('name: shop_app_flutter'), 'flutter: pubspec 이름은 밑줄로');
  assert(!pubspec.includes('path: ../../packages/flutter') && pubspec.includes(`ref: '@otbon/cli@${version}'`), 'flutter: otbon_flutter 를 배포 태그의 git 의존성으로');
  assert(read('Shop App flutter', 'lib/otbon_theme.dart').includes('0xFFFF6F0F'), 'flutter: 브랜드로 lib/otbon_theme.dart');
  assert(JSON.parse(read('Shop App flutter', 'otbon.config.json')).dartTheme === 'lib/otbon_theme.dart', 'flutter: otbon.config.json 의 dartTheme');
  assert(read('Shop App flutter', 'lib/main.dart').includes("title: 'shop-app-flutter'") && existsSync(join(root, 'Shop App flutter', 'AGENTS.md')), 'flutter: 진입 파일 이름과 AGENTS.md');
  assert(!existsSync(join(root, 'Shop App flutter', '.dart_tool')) && fout.includes('flutter run'), 'flutter: 빌드 결과는 복사하지 않고 다음 할 일 안내');
  assert(fails('Shop App next', '--template', 'next', ...brand)?.includes('비어 있지 않다'), '비어 있지 않은 폴더는 --force 없이 만들지 않음');
  assert(fails('other', '--template', 'svelte', ...brand)?.includes('템플릿'), '없는 템플릿은 오류');
} finally {
  rmSync(root, { recursive: true, force: true });
}
