// 시험용 브랜드 색 여러 개와 저장소의 테마(tokens/brands/)를 빌드해 대비 검사를 돌린다.
// 확인하는 것: 버튼 배경은 언제나 입력 색 그대로, 글자 색은 기대한 쪽, 검사 결과는 기대한 대로(expect: fail 은 실패해야 함).
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { checkBrand } from '../src/check.mjs';

const root = new URL('../../../', import.meta.url);
const fixtures = JSON.parse(readFileSync(new URL('./fixtures.json', import.meta.url)));
const repoBrands = readdirSync(new URL('tokens/brands/', root))
  .filter((n) => existsSync(new URL(`tokens/brands/${n}/config.json`, root)))
  .map((n) => JSON.parse(readFileSync(new URL(`tokens/brands/${n}/config.json`, root))));

// 사람 눈으로 봤을 때 맞는 글자 색 (ADR-0008 비교표)
const EXPECTED_ON = {
  'fixture-orange': 'white', 'fixture-pink': 'white', 'fixture-lavender': 'white', 'fixture-purple': 'white',
  'fixture-green': 'dark', 'fixture-mint': 'dark', 'fixture-yellow': 'dark',
  default: 'white', 'example-commerce': 'white', 'fixture-strict-blue': 'dark',
};

let failed = 0;
const bad = (msg) => { failed++; console.log('    ✗ ' + msg); };
for (const config of [...repoBrands, ...fixtures]) {
  const { expect = 'pass', ...cfg } = config;
  const { ok, failures, report } = checkBrand(cfg, root);
  const L = report.light.summary;
  const D = report.dark.summary;
  const pass = ok === (expect === 'pass');
  console.log(`${pass ? '✓' : '✗'} ${cfg.name.padEnd(28)} ${cfg.brandColor}  단계 ${report.anchorStep}, 글자 ${L.onAccent === 'white' ? '흰색' : '어두운색'} (WCAG ${L.wcag}), 기준 ${L.contrast}${expect === 'fail' ? ', 실패 기대' : ''}`);
  if (!pass) { failed++; (ok ? ['검사가 실패해야 하는데 통과했다'] : failures).forEach((f) => console.log('    ' + f)); }
  if (L.accent !== report.anchorStep || D.accent !== report.anchorStep) bad(`버튼 배경이 입력 색(${report.anchorStep})이 아니다: 라이트 ${L.accent}, 다크 ${D.accent}`);
  if (EXPECTED_ON[cfg.name] && EXPECTED_ON[cfg.name] !== L.onAccent) bad(`글자 색 ${L.onAccent}, 기대 ${EXPECTED_ON[cfg.name]}`);
  if (expect === 'fail' && !report.light.notes.some((n) => n.startsWith('bg.accent:'))) bad('실패 이유와 선택지 메모가 없다');
}
if (failed) {
  console.error(`\n${failed}개 문제`);
  process.exit(1);
}
console.log(`\n브랜드 ${repoBrands.length + fixtures.length}개: 버튼 배경은 모두 입력 색 그대로, 검사 결과는 기대한 대로`);
