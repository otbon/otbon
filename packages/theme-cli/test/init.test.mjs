// 고객 프로젝트(임시 폴더)에서 otbon init·build 를 질문 없이 실행해 본다.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const bin = fileURLToPath(new URL('../bin/otbon.mjs', import.meta.url));
const assert = (cond, msg) => { if (!cond) { console.error('✗ ' + msg); process.exitCode = 1; } else console.log('✓ ' + msg); };
const project = mkdtempSync(join(tmpdir(), 'otbon-init-'));
const run = (cwd, ...args) => execFileSync(process.execPath, [bin, ...args], { cwd, stdio: 'pipe' }).toString();
const fails = (cwd, ...args) => {
  try { run(cwd, ...args); return null; } catch (e) { return e.stderr.toString() + e.stdout.toString(); }
};
const brandArgs = ['--color', '#00b386', '--gray', 'neutral', '--shape', 'rounded', '--density', 'default'];

try {
  writeFileSync(join(project, 'package.json'), JSON.stringify({ name: '@acme/shop-app', dependencies: { expo: '58.0.0', 'react-native': '0.88.2' } }));
  const out = run(project, 'init', ...brandArgs);
  const settings = JSON.parse(readFileSync(join(project, 'otbon.config.json'), 'utf8'));
  assert(settings.name === 'shop-app' && settings.brandColor === '#00b386' && settings.out === 'otbon', 'init: 이름은 package.json 에서, 설정 파일 생성');
  assert(['css/tokens.css', 'native/index.js', 'native/index.d.ts', 'dart/otbon_theme.dart', 'design/DESIGN.md'].every((f) => existsSync(join(project, 'otbon/dist', f))), 'init: 웹·RN·Dart 토큰과 DESIGN.md 빌드');
  assert(readFileSync(join(project, 'otbon/dist/css/tokens.css'), 'utf8').includes('#00b386'), 'init: 브랜드 색이 CSS에 들어감');
  const md = readFileSync(join(project, 'DESIGN.md'), 'utf8');
  assert(md.includes('shop-app 디자인 시스템') && md.includes('#00b386'), 'init: 프로젝트 루트에 이 브랜드의 DESIGN.md');
  assert(out.includes("import themes from './otbon/dist/native'") && !out.includes('tokens.css'), 'init: RN 프로젝트에는 RN 사용법만 안내');
  assert(JSON.parse(readFileSync(join(project, 'package.json'), 'utf8')).scripts['otbon:build'] === 'otbon build', 'init: package.json 에 otbon:build 스크립트');
  assert(fails(project, 'init', ...brandArgs)?.includes('이미 있다'), 'init: 설정 파일이 있으면 --force 없이 덮어쓰지 않음');

  settings.brandColor = '#ff6f0f';
  settings.designMd = 'docs/DESIGN.md';
  writeFileSync(join(project, 'otbon.config.json'), JSON.stringify(settings));
  mkdirSync(join(project, 'src'));
  run(join(project, 'src'), 'build');
  assert(readFileSync(join(project, 'otbon/dist/css/tokens.css'), 'utf8').includes('#ff6f0f'), 'build: 하위 폴더에서도 설정을 찾아 다시 빌드');
  assert(existsSync(join(project, 'docs/DESIGN.md')), 'build: designMd 경로를 따름');

  settings.shape = 'oval';
  writeFileSync(join(project, 'otbon.config.json'), JSON.stringify(settings));
  assert(fails(project, 'build')?.includes('shape'), 'build: 잘못된 설정은 오류');

  const flutter = mkdtempSync(join(tmpdir(), 'otbon-init-'));
  writeFileSync(join(flutter, 'pubspec.yaml'), 'name: shop_app\ndependencies:\n  flutter:\n    sdk: flutter\n');
  const fOut = run(flutter, 'init', ...brandArgs);
  const fSettings = JSON.parse(readFileSync(join(flutter, 'otbon.config.json'), 'utf8'));
  const dartTheme = readFileSync(join(flutter, 'lib/otbon_theme.dart'), 'utf8');
  assert(fSettings.name === 'shop-app' && fSettings.dartTheme === 'lib/otbon_theme.dart', 'init: Flutter 프로젝트는 pubspec 이름, Dart 테마를 lib/ 아래에');
  assert(dartTheme.includes("import 'package:otbon_flutter/otbon_flutter.dart';") && dartTheme.includes('0xFF00B386') && fOut.includes("import 'otbon_theme.dart';"), 'init: Flutter 테마 파일과 사용법');
  rmSync(flutter, { recursive: true, force: true });

  const web = mkdtempSync(join(tmpdir(), 'otbon-init-'));
  writeFileSync(join(web, 'package.json'), JSON.stringify({ name: 'landing', dependencies: { next: '16.0.0' } }));
  const webOut = run(web, 'init', 'client-b', ...brandArgs, '--out', 'src/otbon', '--design-md', 'none');
  assert(webOut.includes("import './otbon/dist/css/tokens.css'") && !existsSync(join(web, 'DESIGN.md')), 'init: 웹 사용법, --out, --design-md none');
  rmSync(web, { recursive: true, force: true });

  const font = mkdtempSync(join(tmpdir(), 'otbon-init-'));
  writeFileSync(join(font, 'package.json'), JSON.stringify({ name: 'portfolio' }));
  run(font, 'init', ...brandArgs, '--font', 'IBM Plex Sans KR');
  const fontMd = readFileSync(join(font, 'DESIGN.md'), 'utf8');
  assert(fontMd.includes('fontFamily: "IBM Plex Sans KR"') && !fontMd.includes('fontFamily: Pretendard') && fontMd.includes('글꼴은 IBM Plex Sans KR 하나'), 'init --font: DESIGN.md 글자에도 브랜드 글꼴');
  rmSync(font, { recursive: true, force: true });
} finally {
  rmSync(project, { recursive: true, force: true });
}
