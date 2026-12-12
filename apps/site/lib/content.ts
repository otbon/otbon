// 저장소 문서를 읽는다(빌드할 때만). 원본: docs/specs, docs/adr, apps/site/content (ADR-0013)
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, posix, resolve } from 'node:path';
import { userText } from '@otbon/tokens/user-text';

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
/** 만드는 사람용 절(플랫폼별 구현 메모, 남은 질문)은 사이트에서 뺀다. 원본 스펙에는 그대로 있다 */
const MAINTAINER_SECTIONS = ['플랫폼별 구현', '남은 질문'];
function forUsers(body: string) {
  return withoutBasis(body)
    .split(/^(?=## )/m)
    .filter((part) => !MAINTAINER_SECTIONS.some((t) => part.startsWith(`## ${t}`)))
    .join('')
    .trim();
}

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
    return { slug, name: title, group, status: meta['상태'] ?? '', tokens: meta['토큰']?.replace(/`/g, ''), intro: withoutBasis(intro), body: forUsers(body), source };
  });
}

export const getSpec = (slug: string) => getSpecs().find((s) => s.slug === slug);

/** 스펙 README의 '공통 규칙' 이후(컴포넌트 목록 페이지 아래에 싣는다) */
export function getSpecCommon() {
  const md = read('docs/specs/README.md');
  const i = md.indexOf('### 여러 스펙에 걸친 결정');
  return i < 0 ? '' : withoutBasis(md.slice(i).replace(/^### /gm, '## ').replace(/^#### /gm, '### '));
}

export const SPEC_GROUPS = ['행동', '입력', '표시', '피드백', '겹침', '탐색'];

/**
 * 값을 정한 근거(참고한 서비스, 조사 문서)를 뺀다. 쓰는 사람에게는 '무엇을 어떻게 쓰는가'만 보인다.
 * 원본 스펙에는 근거가 그대로 남는다.
 */
function withoutBasis(md: string) {
  let inCode = false;
  return md
    .split('\n')
    .flatMap((raw) => {
      let line = raw;
      if (line.startsWith('```')) inCode = !inCode;
      if (inCode || line.startsWith('```')) return [line];
      if (line.startsWith('|'))
        return [
          line
            .split(' | ')
            .map((cell) => userText(cell) || (cell.startsWith('|') ? '|' : cell.endsWith('|') ? '|' : ' '))
            .join(' | '),
        ];
      // 결정 기록은 사이트에 싣지 않으므로 '(ADR-0008)' 같은 꼬리표도 뺀다
      line = line.replace(/\[(ADR-\d{4})\]\([^)]*\)/g, '$1').replace(/\s?\([^()]*\bADR-\d{4}[^()]*\)/g, '');
      const m = /^(\s*(?:[-*]|\d+\.)\s+|\s*)(.*)$/.exec(line)!;
      if (!m[2]) return [line];
      const kept = userText(m[2]);
      return kept ? [m[1] + kept] : [];
    })
    .join('\n');
}

// ── 패턴 ───────────────────────────────────────────────────────
export interface Pattern {
  slug: string;
  name: string;
  /** README 표의 '이럴 때' */
  when: string;
  uses?: string;
  intro: string;
  body: string;
  source: string;
}

/** docs/patterns/README.md 의 표 순서 */
export function getPatterns(): Pattern[] {
  const rows: { slug: string; when: string }[] = [];
  for (const line of read('docs/patterns/README.md').split('\n')) {
    const m = /^\| \[[^\]]+\]\(([\w-]+)\.md\) \| (.+) \|$/.exec(line);
    if (m) rows.push({ slug: m[1], when: m[2].trim() });
  }
  return rows.map(({ slug, when }) => {
    const source = `docs/patterns/${slug}.md`;
    const { title, meta, intro, body } = split(read(source));
    // 패턴은 쓰는 사람을 위해 쓴 글이라 근거를 걸러 내지 않는다
    return { slug, name: title, when, uses: meta['쓰는 컴포넌트'], intro, body, source };
  });
}

export const getPattern = (slug: string) => getPatterns().find((p) => p.slug === slug);

/** 패턴 README의 표 아래(공통 원칙) */
export function getPatternCommon() {
  const md = read('docs/patterns/README.md');
  const i = md.indexOf('## 공통 원칙');
  return i < 0 ? '' : md.slice(i);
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
  if ((m = /^docs\/patterns\/([\w-]+)\.md$/.exec(rel))) return m[1] === 'README' ? `/patterns/${suffix}` : `/patterns/${m[1]}/${suffix}`;
  if ((m = /^apps\/site\/content\/([\w-]+)\.md$/.exec(rel)) && contentSlugs().includes(m[1])) return `/${m[1]}/${suffix}`;
  const isDir = !/\.[a-z0-9]+$/i.test(rel);
  return `${GITHUB}/${isDir ? 'tree' : 'blob'}/main/${rel}${suffix}`;
}

export const githubUrl = (rel: string) => `${GITHUB}/blob/main/${rel}`;

// ── 레시피 ─────────────────────────────────────────────────────
export interface Recipe {
  slug: string;
  name: string;
  /** README 표의 '이럴 때' */
  when: string;
  intro: string;
  body: string;
  source: string;
}

/** docs/recipes/README.md 의 표 순서. 레시피 글에는 값을 정한 근거가 섞여 있어 컴포넌트처럼 걸러 낸다 */
export function getRecipes(): Recipe[] {
  const rows: { slug: string; when: string }[] = [];
  for (const line of read('docs/recipes/README.md').split('\n')) {
    const m = /^\| \[[^\]]+\]\(([\w-]+)\.md\) \| ([^|]+) \|/.exec(line);
    if (m) rows.push({ slug: m[1], when: m[2].trim() });
  }
  return rows.map(({ slug, when }) => {
    const source = `docs/recipes/${slug}.md`;
    const { title, intro, body } = split(read(source));
    return { slug, name: title, when, intro: withoutBasis(intro), body: withoutBasis(body), source };
  });
}

export const getRecipe = (slug: string) => getRecipes().find((r) => r.slug === slug);

/** 레시피 README에서 표를 뺀 설치 안내와 공통 규칙 */
export function getRecipeCommon() {
  const md = read('docs/recipes/README.md');
  const intro = md.slice(md.indexOf('\n') + 1, md.indexOf('\n| 레시피')).trim();
  const i = md.indexOf('## 공통 규칙');
  return withoutBasis(`## 설치\n\n${intro.split('\n\n').slice(1).join('\n\n')}\n\n${i < 0 ? '' : md.slice(i)}`);
}
