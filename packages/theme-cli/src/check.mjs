// 브랜드 하나를 임시 폴더에 빌드하고 WCAG AA 대비 검사를 돌린다.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildBrand } from './brand.mjs';

/** @returns {{ ok: boolean, failures: string[], report: object }} */
export function checkBrand(config, rootUrl) {
  const tokensPkg = fileURLToPath(new URL('packages/tokens/', rootUrl));
  const tmp = mkdtempSync(join(tmpdir(), 'otbon-check-'));
  try {
    const brandDir = join(tmp, 'brand');
    mkdirSync(brandDir);
    const { files, report } = buildBrand(config, rootUrl);
    for (const [f, json] of Object.entries(files)) writeFileSync(join(brandDir, f), JSON.stringify(json));
    const env = { ...process.env, OTBON_BRAND_DIR: brandDir, OTBON_DIST: join(tmp, 'dist') + '/' };
    execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: tokensPkg, env, stdio: 'pipe' });
    try {
      execFileSync(process.execPath, ['scripts/contrast.mjs'], { cwd: tokensPkg, env, stdio: 'pipe' });
      return { ok: true, failures: [], report };
    } catch (e) {
      const failures = e.stdout.toString().split('\n').filter((l) => l.includes('✗')).map((l) => l.trim());
      return { ok: false, failures, report };
    }
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

/** 사람이 읽을 요약 */
export function describe(config, report) {
  const L = report.light.summary;
  const button = L.accent === report.anchorStep ? `입력 색 그대로(${L.accent})` : `${L.accent}단계 (입력 색은 ${report.anchorStep}단계)`;
  const lines = [
    `브랜드 색 ${config.brandColor} → 색 단계 ${report.anchorStep}에 고정${report.achromatic ? ' (무채색)' : ''}`,
    `버튼 배경: ${button}, 버튼 글자: ${L.onAccent === 'white' ? '흰색' : '어두운색'}`,
    `바탕 위 브랜드 글자: 라이트 ${L.fgAccent}, 다크 ${report.dark.summary.fgAccent}`,
  ];
  const notes = [...report.light.notes.map((n) => `라이트 ${n}`), ...report.dark.notes.map((n) => `다크 ${n}`)];
  if (notes.length) lines.push('자동 조정:', ...notes.map((n) => `  · ${n}`));
  return lines.join('\n');
}
