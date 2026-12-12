// changeset version 뒤에 돈다. otbon_flutter(pub.dev)의 버전을 npm @otbon/* 와 같게 맞추고 변경 기록을 옮겨 적는다(ADR-0006).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const version = JSON.parse(readFileSync('packages/theme-cli/package.json', 'utf8')).version;
const pubspec = 'packages/flutter/pubspec.yaml';
writeFileSync(pubspec, readFileSync(pubspec, 'utf8').replace(/^version: .*$/m, `version: ${version}`));

// 이 버전의 웹·RN 변경 기록에서 항목만 가져온다(의존성 갱신 줄은 뺀다)
function section(file) {
  if (!existsSync(file)) return [];
  const md = readFileSync(file, 'utf8');
  const start = md.indexOf(`## ${version}\n`);
  if (start < 0) return [];
  const rest = md.slice(start + `## ${version}\n`.length);
  const end = rest.search(/^## /m);
  return (end < 0 ? rest : rest.slice(0, end))
    .split('\n')
    .filter((l) => /^- /.test(l) && !l.includes('Updated dependencies'))
    .map((l) => l.replace(/^- [0-9a-f]{7}: /, '- '));
}
// Flutter에만 해당하는 변경은 packages/flutter/NEXT.md에 '- '로 적어 두면 이번 버전에 넣고 비운다
const next = 'packages/flutter/NEXT.md';
const own = existsSync(next) ? readFileSync(next, 'utf8').split('\n').filter((l) => /^- /.test(l)) : [];
const items = [...new Set([...own, ...section('packages/react/CHANGELOG.md'), ...section('packages/react-native/CHANGELOG.md'), ...section('packages/tokens/CHANGELOG.md')])];

const log = 'packages/flutter/CHANGELOG.md';
const NEXT_HEAD = '<!-- Flutter에만 해당하는 다음 버전 변경. 한 줄에 하나씩 "- "로 시작한다. 배포 준비(pnpm version-packages) 때 CHANGELOG로 옮기고 비운다 -->\n';
const head = '# otbon_flutter\n\n버전 번호는 npm의 `@otbon/*`와 같다. 웹·React Native와 같은 스펙의 변경이 함께 들어간다.\n';
const prev = existsSync(log) ? readFileSync(log, 'utf8').replace(head, '') : '';
if (!prev.includes(`## ${version}\n`)) {
  if (own.length) writeFileSync(next, NEXT_HEAD);
  writeFileSync(log, `${head}\n## ${version}\n\n${items.length ? items.join('\n') : '- 웹·React Native 패키지와 버전 번호를 맞췄다'}\n${prev ? `\n${prev.trimStart()}` : ''}`);
}
console.log(`otbon_flutter ${version}`);
