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
          웹(@otbon/react), React Native(@otbon/react-native), Flutter(otbon_flutter)가 같은 스펙을 따라요. 컴포넌트마다 언제 쓰는지, 어떤 모양과 상태가 있는지, 어떻게 접근성을 지키는지 정리했어요.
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
