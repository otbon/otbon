import type { Metadata } from 'next';
import { DocPage } from '@/components/DocPage';
import { headings, Md } from '@/components/Markdown';
import { getPage } from '@/lib/content';

const GUIDES = ['start', 'theme', 'ai'];
export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((guide) => ({ guide }));

export async function generateMetadata({ params }: { params: Promise<{ guide: string }> }): Promise<Metadata> {
  return { title: getPage((await params).guide).title };
}

export default async function Guide({ params }: { params: Promise<{ guide: string }> }) {
  const page = getPage((await params).guide);
  return (
    <DocPage eyebrow="시작하기" title={page.title} lead={<Md source={page.source}>{page.intro}</Md>} toc={headings(page.body)} href={`/${page.slug}/`} source={page.source}>
      <div className="section">
        <Md source={page.source}>{page.body}</Md>
      </div>
    </DocPage>
  );
}
