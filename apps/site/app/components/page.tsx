import type { Metadata } from 'next';
import Link from 'next/link';
import { DocPage } from '@/components/DocPage';
import { headings, Md } from '@/components/Markdown';
import { getSpecCommon, getSpecs, SPEC_GROUPS } from '@/lib/content';

export const metadata: Metadata = { title: '컴포넌트' };

const firstSentence = (md: string) => md.split('\n')[0].replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/`/g, '');

export default function Components() {
  const specs = getSpecs();
  const common = getSpecCommon();
  return (
    <DocPage
      eyebrow="컴포넌트"
      title="컴포넌트"
      lead={
        <p>
          웹(@otbon/react)·React Native(@otbon/react-native)가 같은 스펙을 따른다. 컴포넌트마다 스펙 한 장이 원본이고, 구현이 스펙과 다르면 구현을 고친다. 값은 국내 서비스를 직접 재서 정했다.
        </p>
      }
      toc={[...SPEC_GROUPS.map((g) => ({ id: `g-${g}`, text: g })), ...headings(common)]}
      href="/components/"
      source="docs/specs/README.md"
    >
      {SPEC_GROUPS.map((g) => (
        <section key={g} className="section" aria-labelledby={`g-${g}`}>
          <h2 id={`g-${g}`}>{g}</h2>
          <ul className="grid">
            {specs
              .filter((s) => s.group === g)
              .map((s) => (
                <li key={s.slug}>
                  <Link className="tile" href={`/components/${s.slug}/`}>
                    <strong>{s.name}</strong>
                    <span>{firstSentence(s.intro)}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
      <div className="section">
        <Md source="docs/specs/README.md">{common}</Md>
      </div>
    </DocPage>
  );
}
