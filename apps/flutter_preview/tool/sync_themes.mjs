// 예시 브랜드 테마(기본·금융·커머스·라이프스타일)를 Dart로 만들어 lib/themes/ 에 넣는다.
// @otbon/tokens 빌드를 브랜드마다 임시 폴더로 돌리고, 나온 otbon_theme.dart의 변수 이름만 바꾼다.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
let tokensDir;
try {
  tokensDir = dirname(require.resolve('@otbon/tokens/package.json'));
} catch {
  console.error('@otbon/tokens를 찾지 못했다. 저장소 루트에서 pnpm install을 먼저 실행한다.');
  process.exit(1);
}
const brands = { default: 'defaultThemes', 'example-finance': 'financeThemes', 'example-commerce': 'commerceThemes', 'example-lifestyle': 'lifestyleThemes' };

for (const [brand, name] of Object.entries(brands)) {
  const dist = mkdtempSync(join(tmpdir(), `otbon-${brand}-`));
  const r = spawnSync(process.execPath, [join(tokensDir, 'scripts/build.mjs')], { env: { ...process.env, OTBON_BRAND: brand, OTBON_DIST: `${dist}/` }, encoding: 'utf8' });
  if (r.status !== 0) {
    process.stderr.write(r.stderr);
    process.exit(r.status ?? 1);
  }
  const dart = readFileSync(join(dist, 'dart/otbon_theme.dart'), 'utf8').replace(/\botbonThemes\b/g, name);
  writeFileSync(new URL(`../lib/themes/${brand.replace('example-', '')}.g.dart`, import.meta.url), dart);
  rmSync(dist, { recursive: true, force: true });
}
console.log('lib/themes 갱신');
