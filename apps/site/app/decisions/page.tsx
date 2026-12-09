import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge } from '@otbon/react';
import { DocPage } from '@/components/DocPage';
import { getAdrs } from '@/lib/content';

export const metadata: Metadata = { title: '결정 기록' };

export default function Decisions() {
  const adrs = getAdrs();
  return (
    <DocPage
      eyebrow="결정 기록"
      title="결정 기록(ADR)"
      lead={<p>되돌리기 비싸거나, 여러 패키지에 걸치거나, 대안을 놓고 실제로 고민한 결정을 한 장씩 남긴다. &ldquo;왜 이렇게 했지?&rdquo;의 답이다.</p>}
      href="/decisions/"
      source="docs/adr/README.md"
    >
      <ul className="grid">
        {adrs.map((a) => (
          <li key={a.slug}>
            <Link className="tile" href={`/decisions/${a.slug}/`}>
              <span>ADR-{a.number} · {a.date}</span>
              <strong>{a.title}</strong>
              {a.status !== '확정' && (
                <span>
                  <Badge>{a.status}</Badge>
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </DocPage>
  );
}
