import type { ReactNode } from 'react';
import { githubUrl } from '@/lib/content';
import { Pager } from './Pager';
import { Toc } from './Toc';

/** 문서 한 장의 틀: 머리(분류·제목·소개) → 본문 → 원본 링크 → 이전·다음 */
export function DocPage({
  eyebrow,
  title,
  lead,
  meta,
  toc = [],
  href,
  source,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  meta?: ReactNode;
  toc?: { id: string; text: string }[];
  href: string;
  source?: string;
  children?: ReactNode;
}) {
  return (
    <>
      <main className="main" id="content">
        <article className="article">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="page-title">{title}</h1>
          {lead && <div className="lead">{lead}</div>}
          {meta && <div className="meta">{meta}</div>}
          {children}
          {source && (
            <p className="source">
              원본: <a href={githubUrl(source)}>{source}</a>
            </p>
          )}
          <Pager href={href} />
        </article>
      </main>
      <Toc items={toc} />
    </>
  );
}
