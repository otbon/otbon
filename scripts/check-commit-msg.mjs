// 커밋 메시지 형식 검사(AGENTS.md '커밋 메시지').
// 규칙을 적기 전 커밋(RULE_START와 그 이전)은 검사하지 않는다.
//   node scripts/check-commit-msg.mjs <메시지 파일>      git commit-msg 훅에서
//   node scripts/check-commit-msg.mjs --range <a>..<b>   CI에서 올라온 커밋들
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const RULE_START = 'd20c41b';

export const TYPES = ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'build', 'ci', 'chore', 'revert'];
const RULE = new RegExp(`^(${TYPES.join('|')})(\\([a-z0-9-]+(,[a-z0-9-]+)*\\))?!?: \\S`);

/** 첫 줄만 본다. git이 만드는 병합·되돌리기 메시지는 통과 */
export function check(message) {
  const subject = message.split('\n').find((l) => l.trim() && !l.startsWith('#'))?.trim() ?? '';
  if (/^(Merge|Revert) /.test(subject)) return null;
  if (!RULE.test(subject)) {
    return `형식이 아니에요: "${subject}"\n  → 종류(범위): 한국어 요약   예) feat(react): QuantityPicker 추가\n  → 종류: ${TYPES.join(', ')}`;
  }
  if ([...subject].length > 100) return `첫 줄이 100자를 넘어요(${[...subject].length}자): "${subject}"`;
  return null;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [flag, arg] = process.argv.slice(2);
  const errors = [];
  if (flag === '--range') {
    const out = execFileSync('git', ['log', '--format=%H%x00%B%x01', arg, `^${RULE_START}`], { encoding: 'utf8' });
    for (const rec of out.split('\x01').map((r) => r.trim()).filter(Boolean)) {
      const [sha, body] = rec.split('\x00');
      const e = check(body);
      if (e) errors.push(`${sha.slice(0, 7)} ${e}`);
    }
  } else if (flag) {
    const e = check(readFileSync(flag, 'utf8'));
    if (e) errors.push(e);
  } else {
    console.error('쓰는 법: check-commit-msg.mjs <메시지 파일> | --range <a>..<b>');
    process.exit(2);
  }
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
  }
}
