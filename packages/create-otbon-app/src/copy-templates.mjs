// 배포 직전(prepack): 저장소의 starters/ 를 패키지 안 templates/ 로 복사한다.
import { cpSync, rmSync } from 'node:fs';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SKIP, TEMPLATES } from './templates.mjs';

const from = fileURLToPath(new URL('../../../starters/', import.meta.url));
const to = fileURLToPath(new URL('../templates/', import.meta.url));
rmSync(to, { recursive: true, force: true });
for (const name of Object.keys(TEMPLATES)) {
  cpSync(from + name, to + name, { recursive: true, filter: (src) => !SKIP.has(basename(src)) });
}
