import Link from 'next/link';
import type { ReactNode } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { rewriteHref } from '@/lib/content';

/** 제목 글자로 만든 앵커 id (한글 그대로) */
export const headingId = (text: string) =>
  text
    .replace(/`/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');

const textOf = (node: ReactNode): string =>
  typeof node === 'string' || typeof node === 'number'
    ? String(node)
    : Array.isArray(node)
      ? node.map(textOf).join('')
      : node && typeof node === 'object' && 'props' in node
        ? textOf((node.props as { children?: ReactNode }).children)
        : '';

/** 저장소 마크다운을 그린다. source는 링크를 고치는 기준 파일(저장소 기준 경로) */
export function Md({ children, source }: { children: string; source: string }) {
  return (
    <div className="md">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          a({ href = '', children: c }) {
            const to = rewriteHref(href, source);
            return to.startsWith('/') ? <Link href={to}>{c}</Link> : <a href={to}>{c}</a>;
          },
          h2: ({ children: c }) => <h2 id={headingId(textOf(c))}>{c}</h2>,
          h3: ({ children: c }) => <h3 id={headingId(textOf(c))}>{c}</h3>,
          table: ({ children: c }) => (
            <div className="table-wrap">
              <table>{c}</table>
            </div>
          ),
        }}
      >
        {children}
      </Markdown>
    </div>
  );
}

/** 본문의 '## ' 제목들(목차) */
export const headings = (md: string) =>
  [...md.matchAll(/^## (.+)$/gm)].map((m) => {
    const text = m[1].replace(/`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').trim();
    return { id: headingId(text), text };
  });
