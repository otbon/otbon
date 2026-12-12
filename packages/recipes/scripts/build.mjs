// src/*.css를 이름 순서대로 이어 dist/recipes.css 하나로 낸다
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const src = new URL('../src/', import.meta.url);
const files = readdirSync(src).filter((f) => f.endsWith('.css')).sort();
const body = files.map((f) => `/* ${f} */\n${readFileSync(new URL(f, src), 'utf8').trim()}\n`).join('\n');
mkdirSync(new URL('../dist/', import.meta.url), { recursive: true });
writeFileSync(new URL('../dist/recipes.css', import.meta.url), `/* @otbon/recipes. 옷본 토큰(CSS 변수)을 먼저 불러온 뒤 쓴다. */\n\n${body}`);
console.log(`@otbon/recipes: ${files.length}개 → dist/recipes.css`);
