// @otbon/tokens 빌드 결과(기본 테마)로 lib/src/tokens/ 의 Dart 파일을 만든다(ADR-0014).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const tokensDir = dirname(require.resolve('@otbon/tokens/package.json'));
const { formatDartTypes, formatDartTheme } = await import(pathToFileURL(join(tokensDir, 'scripts/format-dart.mjs')).href);
const resolved = Object.fromEntries(['light', 'dark'].map((m) => [m, JSON.parse(readFileSync(join(tokensDir, 'dist/json', `${m}.json`), 'utf8'))]));

const out = new URL('../lib/src/tokens/', import.meta.url);
mkdirSync(out, { recursive: true });
mkdirSync(new URL('../test/fixtures/', import.meta.url), { recursive: true });
writeFileSync(new URL('otbon_tokens.g.dart', out), formatDartTypes(resolved.light));
writeFileSync(new URL('default_theme.g.dart', out), formatDartTheme(resolved, { name: 'otbonDefaultThemes', library: 'internal' }));
// 고객 프로젝트가 받는 형태(package:otbon_flutter를 가져오는 파일)도 컴파일되는지 테스트에서 확인한다
writeFileSync(new URL('../test/fixtures/client_theme.g.dart', import.meta.url), formatDartTheme(resolved, { brand: 'default (고객 프로젝트 형태)' }));
console.log('lib/src/tokens 갱신');
