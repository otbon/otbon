import type { Metadata } from 'next';
import Link from 'next/link';
import { DocPage } from '@/components/DocPage';
import { headings, Md } from '@/components/Markdown';
import { getRecipeCommon, getRecipes } from '@/lib/content';

export const metadata: Metadata = { title: '레시피' };

const SOURCE = 'docs/recipes/README.md';

export default function Recipes() {
  const recipes = getRecipes();
  const common = getRecipeCommon();
  return (
    <DocPage
      eyebrow="레시피"
      title="레시피"
      lead={<p>써도 되고 안 써도 되는 표현이에요. 컴포넌트는 그대로 두고, 랜딩이나 포트폴리오처럼 화면에 맛을 더하고 싶을 때 골라 얹어요. 빼도 화면은 제대로 동작해요.</p>}
      toc={[{ id: 'list', text: '레시피 목록' }, ...headings(common)]}
      href="/recipes/"
      source={SOURCE}
    >
      <section className="section" aria-labelledby="list">
        <h2 id="list">레시피 목록</h2>
        <ul className="grid">
          {recipes.map((r) => (
            <li key={r.slug}>
              <Link className="tile" href={`/recipes/${r.slug}/`} data-recipe="lift">
                <strong>{r.name}</strong>
                <span>{r.when}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className="section">
        <Md source={SOURCE}>{common}</Md>
      </div>
    </DocPage>
  );
}
