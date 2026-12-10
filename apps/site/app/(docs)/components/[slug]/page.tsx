import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import { Badge } from '@otbon/react';
import { Code } from '@/components/Code';
import { DocPage } from '@/components/DocPage';
import { Example } from '@/components/Example';
import { headings, Md } from '@/components/Markdown';
import { DemoView } from '@/demos';
import { getSpec, getSpecs, REPO } from '@/lib/content';

export const dynamicParams = false;
export const generateStaticParams = () => getSpecs().map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: getSpec((await params).slug)?.name };
}

/** Flutter 패키지(otbon_flutter)의 위젯·함수 이름: Button → OtbonButton, Dialog → showOtbonDialog */
const flutterNames = () => {
  const src = readdirSync(join(REPO, 'packages/flutter/lib/src'), { recursive: true })
    .filter((f) => String(f).endsWith('.dart') && !String(f).endsWith('.g.dart'))
    .map((f) => readFileSync(join(REPO, 'packages/flutter/lib/src', String(f)), 'utf8'))
    .join('\n');
  return new Set([...src.matchAll(/^(?:class|Future<[^>]*>|void) (Otbon\w+|showOtbon\w+)/gm)].map((m) => m[1]));
};

/** React Native 패키지가 내보내는 이름 */
const nativeExports = () =>
  new Set([...readFileSync(join(REPO, 'packages/react-native/src/index.ts'), 'utf8').matchAll(/export \{([^}]+)\}/g)].flatMap((m) => m[1].split(',').map((s) => s.trim())));

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const spec = getSpec((await params).slug)!;
  const source = readFileSync(join(process.cwd(), 'demos', `${spec.slug}.tsx`), 'utf8').replace(/^'use client';\n\n/, '');
  const webNames = [...(/import \{([^}]+)\} from '@otbon\/react';/.exec(source)?.[1] ?? spec.name).split(',')].map((s) => s.trim()).filter((n) => n && n !== 'toast' && /^[A-Z]/.test(n));
  const rn = nativeExports();
  const nativeNames = webNames.filter((n) => rn.has(n));
  const fl = flutterNames();
  const flutter = webNames.map((n) => (fl.has(`Otbon${n}`) ? `Otbon${n}` : fl.has(`showOtbon${n}`) ? `showOtbon${n}` : null)).filter(Boolean);
  const usage = [
    `// 웹`,
    `import { ${webNames.join(', ')} } from '@otbon/react';`,
    ...(nativeNames.length ? [``, `// React Native`, `import { ${nativeNames.join(', ')} } from '@otbon/react-native';`] : []),
    ...(flutter.length ? [``, `// Flutter (pub.dev otbon_flutter): ${flutter.join(', ')}`, `import 'package:otbon_flutter/otbon_flutter.dart';`] : []),
  ].join('\n');

  return (
    <DocPage
      eyebrow={spec.group}
      title={spec.name}
      lead={<Md source={spec.source}>{spec.intro}</Md>}
      meta={
        <>
          <Badge>{spec.status === '초안' ? '스펙 초안' : spec.status}</Badge>
          <Badge tone="accent">웹</Badge>
          {nativeNames.length > 0 && <Badge tone="accent">React Native</Badge>}
          {flutter.length > 0 && <Badge tone="accent">Flutter</Badge>}
        </>
      }
      toc={[{ id: 'example', text: '미리보기' }, { id: 'import', text: '불러오기' }, ...headings(spec.body)]}
      href={`/components/${spec.slug}/`}
      source={spec.source}
    >
      <section className="section" aria-labelledby="example">
        <h2 id="example">미리보기</h2>
        <Example code={<Code code={source} />}>
          <DemoView slug={spec.slug} />
        </Example>
      </section>
      <section className="section" aria-labelledby="import">
        <h2 id="import">불러오기</h2>
        <Code code={usage} />
      </section>
      <div className="section">
        <Md source={spec.source}>{spec.body}</Md>
      </div>
    </DocPage>
  );
}
