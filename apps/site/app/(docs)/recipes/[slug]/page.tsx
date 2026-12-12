import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import { Badge } from '@otbon/react';
import { Code } from '@/components/Code';
import { DocPage } from '@/components/DocPage';
import { Example } from '@/components/Example';
import { headings, Md } from '@/components/Markdown';
import { RecipeDemoView } from '@/demos/recipes';
import { getRecipe, getRecipes } from '@/lib/content';

export const dynamicParams = false;
export const generateStaticParams = () => getRecipes().map((r) => ({ slug: r.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: getRecipe((await params).slug)?.name };
}

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const r = getRecipe((await params).slug)!;
  const source = readFileSync(join(process.cwd(), 'demos', 'recipes', `${r.slug}.tsx`), 'utf8').replace(/^'use client';\n\n/, '');
  return (
    <DocPage
      eyebrow="레시피"
      title={r.name}
      lead={<Md source={r.source}>{r.intro}</Md>}
      meta={<Badge tone="accent">웹</Badge>}
      toc={[{ id: 'example', text: '미리보기' }, ...headings(r.body)]}
      href={`/recipes/${r.slug}/`}
      source={r.source}
    >
      <section className="section" aria-labelledby="example">
        <h2 id="example">미리보기</h2>
        <Example code={<Code code={source} />}>
          <RecipeDemoView slug={r.slug} />
        </Example>
      </section>
      <div className="section">
        <Md source={r.source}>{r.body}</Md>
      </div>
    </DocPage>
  );
}
