// @otbon/tokens 패키지와 원본 토큰 위치. 저장소 안에서도, 고객 프로젝트(node_modules)에서도 같은 방식으로 찾는다.
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);

/** @otbon/tokens 패키지 폴더(빌드·대비 검사 스크립트가 있는 곳) */
export function tokensPackageDir() {
  return dirname(require.resolve('@otbon/tokens/package.json'));
}

/** 원본 토큰 폴더 URL(primitive·semantic·component가 있는 곳, 끝에 /) */
export function sourceUrl() {
  if (process.env.OTBON_SOURCE) return pathToFileURL(process.env.OTBON_SOURCE.replace(/\/?$/, '/'));
  const pkg = tokensPackageDir();
  const inPkg = join(pkg, 'tokens');
  if (existsSync(join(inPkg, 'semantic'))) return pathToFileURL(inPkg + '/');
  return pathToFileURL(join(pkg, '../../tokens') + '/');
}
