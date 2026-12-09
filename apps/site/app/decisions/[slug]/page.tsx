import type { Metadata } from 'next';
import { Badge } from '@otbon/react';
import { DocPage } from '@/components/DocPage';
import { headings, Md } from '@/components/Markdown';
import { getAdrs } from '@/lib/content';

export const dynamicParams = false;
export const generateStaticParams = () => getAdrs().map((a) => ({ slug: a.slug }));
const find = (slug: string) => getAdrs().find((a) => a.slug === slug)!;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = find((await params).slug);
  return { title: `ADR-${a.number} ${a.title}` };
}

export default async function Decision({ params }: { params: Promise<{ slug: string }> }) {
  const a = find((await params).slug);
  return (
    <DocPage
      eyebrow={`ADR-${a.number}`}
      title={a.title}
      meta={
        <>
          <Badge tone={a.status === '확정' ? 'success' : 'neutral'}>{a.status}</Badge>
          <Badge>{a.date}</Badge>
        </>
      }
      toc={headings(a.body)}
      href={`/decisions/${a.slug}/`}
      source={a.source}
    >
      <div className="section">
        {a.intro && <Md source={a.source}>{a.intro}</Md>}
        <Md source={a.source}>{a.body}</Md>
      </div>
    </DocPage>
  );
}
