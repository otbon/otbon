// flutter 명령이 있으면 실행하고, 없으면 건너뛴다(Flutter를 설치하지 않은 컴퓨터에서도 저장소 전체 검사가 돌도록).
import { spawnSync } from 'node:child_process';

const has = spawnSync('flutter', ['--version'], { stdio: 'ignore', shell: process.platform === 'win32' }).status === 0;
if (!has) {
  console.log(`flutter 가 없어 'flutter ${process.argv.slice(2).join(' ')}'을 건너뛴다`);
  process.exit(0);
}
const r = spawnSync('flutter', process.argv.slice(2), { stdio: 'inherit', shell: process.platform === 'win32' });
process.exit(r.status ?? 1);
