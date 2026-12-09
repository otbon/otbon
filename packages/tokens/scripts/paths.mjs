// 토큰 원본(DTCG JSON) 위치. 배포된 패키지는 패키지 안의 tokens/, 저장소에서는 저장소 루트의 tokens/.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const PKG = fileURLToPath(new URL('../', import.meta.url));
const REPO = fileURLToPath(new URL('../../../', import.meta.url));

/** 원본 토큰 폴더(끝에 /). OTBON_SOURCE로 바꿀 수 있다 */
export const SOURCE = process.env.OTBON_SOURCE ?? (existsSync(`${PKG}tokens/semantic`) ? `${PKG}tokens/` : `${REPO}tokens/`);
