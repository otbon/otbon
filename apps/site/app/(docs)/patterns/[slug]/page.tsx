import type { Metadata } from 'next';
import { DocPage } from '@/components/DocPage';
import { headings, Md } from '@/components/Markdown';
import { getPattern, getPatterns } from '@/lib/content';

export const dynamicParams = false;
export const generateStaticParams = () => getPatterns().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: getPattern((await params).slug)?.name };
}

export default async function PatternPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPattern((await params).slug)!;
  return (
    <DocPage eyebrow="패턴" title={p.name} lead={<Md source={p.source}>{p.intro}</Md>} toc={headings(p.body)} href={`/patterns/${p.slug}/`} source={p.source}>
      {p.uses && (
        <div className="section">
          <Md source={p.source}>{`**쓰는 컴포넌트**: ${p.uses}`}</Md>
        </div>
      )}
      <div className="section">
        <Md source={p.source}>{p.body}</Md>
      </div>
    </DocPage>
  );
}
