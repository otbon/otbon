// good.css 는 통과하고 bad.css 는 모든 줄이 걸리는지 확인한다.
import stylelint from 'stylelint';
import config from '../stylelint.js';

const lint = async (file) => (await stylelint.lint({ files: new URL(file, import.meta.url).pathname, config })).results[0];
const good = await lint('./good.css');
const bad = await lint('./bad.css');
const goodErrors = good.warnings.map((w) => `${w.line}: ${w.text}`);
const badLines = new Set(bad.warnings.map((w) => w.line));

let ok = true;
if (goodErrors.length) { ok = false; console.error('good.css 에서 오류가 나면 안 된다:\n  ' + goodErrors.join('\n  ')); }
for (let line = 2; line <= 10; line++) if (!badLines.has(line)) { ok = false; console.error(`bad.css ${line}번째 줄이 걸리지 않았다`); }
console.log(`good.css 오류 ${goodErrors.length}개, bad.css 걸린 줄 ${badLines.size}개/9개`);
if (!ok) process.exit(1);
console.log('lint-config 규칙 검사 통과');
