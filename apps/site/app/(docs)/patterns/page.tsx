import type { Metadata } from 'next';
import Link from 'next/link';
import { DocPage } from '@/components/DocPage';
import { headings, Md } from '@/components/Markdown';
import { getPatternCommon, getPatterns } from '@/lib/content';

export const metadata: Metadata = { title: '패턴' };

const SOURCE = 'docs/patterns/README.md';

export default function Patterns() {
  const patterns = getPatterns();
  const common = getPatternCommon();
  return (
    <DocPage
      eyebrow="패턴"
      title="패턴"
      lead={<p>컴포넌트 여러 개를 엮어 자주 만나는 화면을 짜는 방법이에요. 컴포넌트 스펙이 부품의 모양이라면, 패턴은 화면의 흐름이에요.</p>}
      toc={[{ id: 'list', text: '패턴 목록' }, ...headings(common)]}
      href="/patterns/"
      source={SOURCE}
    >
      <section className="section" aria-labelledby="list">
        <h2 id="list">패턴 목록</h2>
        <ul className="grid">
          {patterns.map((p) => (
            <li key={p.slug}>
              <Link className="tile" href={`/patterns/${p.slug}/`}>
                <strong>{p.name}</strong>
                <span>{p.when}</span>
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
