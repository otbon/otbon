// 시험용 브랜드 색 여러 개와 저장소의 테마(tokens/brands/)를 빌드해, 모두 WCAG AA 대비 검사를 통과하는지 확인한다.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { checkBrand } from '../src/check.mjs';

const root = new URL('../../../', import.meta.url);
const fixtures = JSON.parse(readFileSync(new URL('./fixtures.json', import.meta.url)));
const repoBrands = readdirSync(new URL('tokens/brands/', root))
  .filter((n) => existsSync(new URL(`tokens/brands/${n}/config.json`, root)))
  .map((n) => JSON.parse(readFileSync(new URL(`tokens/brands/${n}/config.json`, root))));

let failed = 0;
for (const config of [...repoBrands, ...fixtures]) {
  const { ok, failures, report } = checkBrand(config, root);
  const L = report.light.summary;
  const button = L.accent === report.anchorStep ? '그대로' : `${L.accent}로 조정`;
  console.log(`${ok ? '✓' : '✗'} ${config.name.padEnd(20)} ${config.brandColor}  고정 ${report.anchorStep}, 버튼 ${button}, 글자 ${L.onAccent === 'white' ? '흰색' : '어두운색'}${report.achromatic ? ', 무채색' : ''}`);
  if (!ok) { failed++; failures.forEach((f) => console.log('    ' + f)); }
}
if (failed) {
  console.error(`\n${failed}개 브랜드가 대비 검사를 통과하지 못했다.`);
  process.exit(1);
}
console.log(`\n브랜드 ${repoBrands.length + fixtures.length}개 모두 WCAG AA 통과`);
