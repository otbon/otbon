import type { Metadata } from 'next';
import Link from 'next/link';
import { DocPage } from '@/components/DocPage';
import { TEMPLATES } from '@/templates';

export const metadata: Metadata = { title: '화면 템플릿' };

export default function Templates() {
  return (
    <DocPage
      eyebrow="템플릿"
      title="화면 템플릿"
      lead={<p>옷본 컴포넌트와 토큰만으로 짠 화면이에요. 코드를 내 프로젝트에 복사해서 글과 데이터만 바꿔 쓰면 돼요. 테마를 바꾸면 템플릿도 같이 바뀌어요.</p>}
      toc={[{ id: 'list', text: '템플릿 목록' }]}
      href="/templates/"
      source="apps/site/templates/index.tsx"
    >
      <section className="section" aria-labelledby="list">
        <h2 id="list">템플릿 목록</h2>
        <ul className="grid">
          {TEMPLATES.map((t) => (
            <li key={t.slug}>
              <Link className="tile" href={`/templates/${t.slug}/`}>
                <strong>{t.name}</strong>
                <span>{t.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </DocPage>
  );
}
