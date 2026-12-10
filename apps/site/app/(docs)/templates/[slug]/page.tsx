import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Code } from '@/components/Code';
import { DocPage } from '@/components/DocPage';
import { TemplateFrame } from '@/components/TemplateFrame';
import { getPatterns } from '@/lib/content';
import { getTemplate, TEMPLATES } from '@/templates';

export const dynamicParams = false;
export const generateStaticParams = () => TEMPLATES.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: `${getTemplate((await params).slug)?.name} 템플릿` };
}

const read = (file: string) => readFileSync(join(process.cwd(), 'templates', file), 'utf8');

export default async function TemplatePage({ params }: { params: Promise<{ slug: string }> }) {
  const t = getTemplate((await params).slug)!;
  const tsx = read(`${t.slug}.tsx`);
  const css = read(`${t.slug}.module.css`);
  const used = [...(/import \{([^}]+)\} from '@otbon\/react';/.exec(tsx)?.[1] ?? '').split(',')].map((s) => s.trim()).filter((n) => /^[A-Z]/.test(n));
  const patterns = getPatterns().filter((p) => t.patterns.includes(p.slug));
  const setup = [`npm install @otbon/react @phosphor-icons/react`, ``, `# 두 파일을 화면 폴더에 복사해요`, `${t.slug}.tsx`, `${t.slug}.module.css`].join('\n');

  return (
    <DocPage
      eyebrow="템플릿"
      title={t.name}
      lead={<p>{t.description}</p>}
      toc={[
        { id: 'preview', text: '미리보기' },
        { id: 'parts', text: '쓰는 컴포넌트' },
        { id: 'setup', text: '내 프로젝트에 넣기' },
        { id: 'code', text: '코드' },
      ]}
      href={`/templates/${t.slug}/`}
      source={`apps/site/templates/${t.slug}.tsx`}
    >
      <section className="section" aria-labelledby="preview">
        <h2 id="preview">미리보기</h2>
        <TemplateFrame slug={t.slug} name={t.name} initial={t.view} />
      </section>
      <section className="section" aria-labelledby="parts">
        <h2 id="parts">쓰는 컴포넌트</h2>
        <p>
          {used.map((n, i) => (
            <span key={n}>
              {i > 0 && ', '}
              {n}
            </span>
          ))}
        </p>
        {patterns.length > 0 && (
          <p>
            따르는 패턴:{' '}
            {patterns.map((p, i) => (
              <span key={p.slug}>
                {i > 0 && ', '}
                <Link href={`/patterns/${p.slug}/`}>{p.name}</Link>
              </span>
            ))}
          </p>
        )}
      </section>
      <section className="section" aria-labelledby="setup">
        <h2 id="setup">내 프로젝트에 넣기</h2>
        <p>옷본을 연결한 프로젝트(시작 템플릿이나 otbon init)에 두 파일을 복사해요. 글, 데이터, 그림 자리만 바꾸면 돼요.</p>
        <Code code={setup} lang="bash" />
      </section>
      <section className="section" aria-labelledby="code">
        <h2 id="code">코드</h2>
        <h3>{t.slug}.tsx</h3>
        <Code code={tsx} />
        <h3>{t.slug}.module.css</h3>
        <Code code={css} lang="css" />
      </section>
    </DocPage>
  );
}
