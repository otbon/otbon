// 저장소 문서를 읽는다(빌드할 때만). 원본: docs/specs, docs/adr, apps/site/content (ADR-0013)
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, posix, resolve } from 'node:path';

export const REPO = resolve(process.cwd(), '../..');
export const GITHUB = 'https://github.com/otbon/otbon';

const read = (rel: string) => readFileSync(join(REPO, rel), 'utf8');

/** '# 제목' 과 그 아래 '- 키: 값' 줄들, 첫 '## ' 앞의 소개, 나머지 본문으로 나눈다 */
function split(md: string) {
  const lines = md.split('\n');
  const title = (lines.find((l) => l.startsWith('# ')) ?? '# ').slice(2).trim();
  const meta: Record<string, string> = {};
  let i = lines.findIndex((l) => l.startsWith('# ')) + 1;
  while (i < lines.length && (lines[i].trim() === '' || /^- [^:]+: /.test(lines[i]))) {
    const m = /^- ([^:]+): (.*)$/.exec(lines[i]);
    if (m) meta[m[1].trim()] = m[2].trim();
    i++;
  }
  const rest = lines.slice(i).join('\n');
  const h2 = rest.search(/^## /m);
  return { title, meta, intro: (h2 < 0 ? rest : rest.slice(0, h2)).trim(), body: h2 < 0 ? '' : rest.slice(h2).trim() };
}

// ── 컴포넌트 스펙 ──────────────────────────────────────────────
export interface Spec {
  slug: string;
  name: string;
  group: string;
  status: string;
  tokens?: string;
  intro: string;
  body: string;
  source: string;
}

/** docs/specs/README.md 의 표 순서(묶음, 컴포넌트) */
function specOrder() {
  const order: { group: string; slug: string }[] = [];
  for (const line of read('docs/specs/README.md').split('\n')) {
    const m = /^\| ([^|]+) \| (.+) \|$/.exec(line);
    if (!m || m[1].trim() === '묶음' || m[1].startsWith('---')) continue;
    for (const link of m[2].matchAll(/\]\(([\w-]+)\.md\)/g)) order.push({ group: m[1].trim(), slug: link[1] });
  }
  return order;
}

export function getSpecs(): Spec[] {
  return specOrder().map(({ group, slug }) => {
    const source = `docs/specs/${slug}.md`;
    const { title, meta, intro, body } = split(read(source));
    return { slug, name: title, group, status: meta['상태'] ?? '', tokens: meta['토큰']?.replace(/`/g, ''), intro, body, source };
  });
}

export const getSpec = (slug: string) => getSpecs().find((s) => s.slug === slug);

/** 스펙 README의 '공통 규칙' 이후(컴포넌트 목록 페이지 아래에 싣는다) */
export function getSpecCommon() {
  const md = read('docs/specs/README.md');
  const i = md.indexOf('### 여러 스펙에 걸친 결정');
  return i < 0 ? '' : md.slice(i).replace(/^### /gm, '## ').replace(/^#### /gm, '### ');
}

export const SPEC_GROUPS = ['행동', '입력', '표시', '피드백', '겹침', '탐색'];

// ── 결정 기록 ──────────────────────────────────────────────────
export interface Adr {
  slug: string;
  number: string;
  title: string;
  status: string;
  date: string;
  intro: string;
  body: string;
  source: string;
}

export function getAdrs(): Adr[] {
  return readdirSync(join(REPO, 'docs/adr'))
    .filter((f) => /^\d{4}-.+\.md$/.test(f) && !f.startsWith('0000'))
    .sort()
    .map((f) => {
      const source = `docs/adr/${f}`;
      const { title, meta, intro, body } = split(read(source));
      const m = /^ADR-(\d{4}): (.*)$/.exec(title);
      return { slug: f.replace(/\.md$/, ''), number: m?.[1] ?? '', title: (m?.[2] ?? title).replace(/`/g, ''), status: meta['상태'] ?? '', date: meta['날짜'] ?? '', intro, body, source };
    });
}

// ── 안내 글 ────────────────────────────────────────────────────
export interface Page {
  slug: string;
  title: string;
  intro: string;
  body: string;
  source: string;
}

export function getPage(slug: string): Page {
  const source = `apps/site/content/${slug}.md`;
  const { title, intro, body } = split(read(source));
  return { slug, title, intro, body, source };
}

// ── 링크 ───────────────────────────────────────────────────────
const contentSlugs = () => (existsSync(join(REPO, 'apps/site/content')) ? readdirSync(join(REPO, 'apps/site/content')).map((f) => f.replace(/\.md$/, '')) : []);

/** 마크다운 안의 저장소 상대 링크를 사이트 주소(없으면 GitHub)로 바꾼다 */
export function rewriteHref(href: string, sourceFile: string): string {
  if (/^([a-z]+:|#|\/)/i.test(href)) return href;
  const [path, hash] = href.split('#');
  const rel = posix.normalize(posix.join(posix.dirname(sourceFile), path));
  const suffix = hash ? `#${hash}` : '';
  let m: RegExpExecArray | null;
  if ((m = /^docs\/specs\/([\w-]+)\.md$/.exec(rel))) return m[1] === 'README' ? `/components/${suffix}` : `/components/${m[1]}/${suffix}`;
  if ((m = /^docs\/adr\/([\w-]+)\.md$/.exec(rel))) return m[1] === 'README' ? `/decisions/${suffix}` : `/decisions/${m[1]}/${suffix}`;
  if ((m = /^apps\/site\/content\/([\w-]+)\.md$/.exec(rel)) && contentSlugs().includes(m[1])) return `/${m[1]}/${suffix}`;
  const isDir = !/\.[a-z0-9]+$/i.test(rel);
  return `${GITHUB}/${isDir ? 'tree' : 'blob'}/main/${rel}${suffix}`;
}

export const githubUrl = (rel: string) => `${GITHUB}/blob/main/${rel}`;
