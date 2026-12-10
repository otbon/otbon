// 시작 템플릿 목록과 위치. 배포된 패키지는 패키지 안의 templates/, 저장소에서는 저장소의 starters/.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const TEMPLATES = {
  'vite-react': { label: 'React + Vite', hint: '웹 앱(SPA)', dev: 'dev' },
  next: { label: 'Next.js', hint: '웹 사이트·서버 렌더링', dev: 'dev' },
  expo: { label: 'Expo', hint: 'iOS·Android 앱(React Native)', dev: 'start' },
  flutter: { label: 'Flutter', hint: 'iOS·Android 앱(Flutter, otbon_flutter)', dev: null },
};

/** 템플릿에 넣지 않는 것: 설치·빌드 결과와 init이 다시 만드는 파일 */
export const SKIP = new Set([
  'node_modules', 'dist', '.next', '.expo', '.turbo', 'tsconfig.tsbuildinfo', '.DS_Store', 'otbon', 'DESIGN.md', 'next-env.d.ts', 'otbon.config.json',
  // Flutter: 빌드 결과, init이 만드는 테마, flutter create가 만드는 플랫폼 폴더
  '.dart_tool', 'build', '.metadata', 'pubspec.lock', 'otbon_theme.dart', 'ios', 'android', 'web', 'macos', 'linux', 'windows', 'test',
]);

const inPkg = fileURLToPath(new URL('../templates/', import.meta.url));
const inRepo = fileURLToPath(new URL('../../../starters/', import.meta.url));

export function templatesDir() {
  return existsSync(inPkg) ? inPkg : inRepo;
}
