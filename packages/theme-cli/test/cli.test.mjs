// otbon 명령을 질문 없이(옵션으로) 실행해 본다. 만든 테마는 끝나면 지운다.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const bin = fileURLToPath(new URL('../bin/otbon.mjs', import.meta.url));
const run = (...args) => execFileSync(process.execPath, [bin, ...args], { cwd: root, stdio: 'pipe' }).toString();
const fails = (...args) => {
  try { run(...args); return null; } catch (e) { return e.stderr.toString() + e.stdout.toString(); }
};
const assert = (cond, msg) => { if (!cond) { console.error('✗ ' + msg); process.exitCode = 1; } else console.log('✓ ' + msg); };

const dir = `${root}tokens/brands/cli-test/`;
try {
  const out = run('theme', 'create', 'cli-test', '--color', '#ff4d8d', '--gray', 'warm', '--shape', 'pill', '--density', 'compact', '--font', 'Brand Sans');
  assert(existsSync(`${dir}config.json`) && existsSync(`${dir}light.tokens.json`), 'theme create: 테마 폴더와 파일 생성');
  assert(out.includes('#ff4d8d'), 'theme create: 결과 요약 출력');
  const brand = JSON.parse(readFileSync(`${dir}brand.tokens.json`));
  assert(brand.font.family.sans.$value[0] === 'Brand Sans' && brand.font.family.sans.$value.includes('Pretendard'), '브랜드 글꼴이 맨 앞, Pretendard가 뒤에 남음');
  assert(brand.color.brand['400'].$value.hex === '#ff4d8d', '입력한 브랜드 색이 단계 안에 그대로 들어감');
  assert(run('theme', 'list').includes('cli-test'), 'theme list: 새 테마가 목록에 보임');
  assert(run('theme', 'check', 'cli-test').includes('✓ cli-test'), 'theme check: 대비 검사 통과');
  assert(fails('theme', 'create', 'cli-test', '--color', '#ff4d8d', '--gray', 'warm', '--shape', 'pill', '--density', 'compact')?.includes('이미 있다'), '같은 이름은 --force 없이 덮어쓰지 않음');
  assert(fails('theme', 'create', 'bad', '--color', 'blue', '--gray', 'warm', '--shape', 'pill', '--density', 'compact')?.includes('brandColor'), '잘못된 색은 오류');
  assert(fails('theme', 'create', 'bad2', '--color', '#123456', '--gray', 'hot', '--shape', 'pill', '--density', 'compact')?.includes('grayTemperature'), '잘못된 회색 온도는 오류');
} finally {
  rmSync(dir, { recursive: true, force: true });
}
