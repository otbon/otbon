import Link from 'next/link';
import { getNav } from '@/lib/nav';

/** 같은 묶음(시작하기·기초·컴포넌트) 안의 이전·다음 문서. 이전은 늘 왼쪽, 다음은 늘 오른쪽 */
export function Pager({ href }: { href: string }) {
  const section = getNav().find((s) => s.groups.some((g) => g.links.some((l) => l.href === href)));
  const links = section?.groups.flatMap((g) => g.links) ?? [];
  const i = links.findIndex((l) => l.href === href);
  const prev = links[i - 1];
  const next = links[i + 1];
  if (!prev && !next) return null;
  return (
    <nav className="pager" aria-label="이전·다음 문서">
      {prev && (
        <Link className="pager-prev" href={prev.href}>
          <small>이전</small>
          {prev.label}
        </Link>
      )}
      {next && (
        <Link className="pager-next" href={next.href}>
          <small>다음</small>
          {next.label}
        </Link>
      )}
    </nav>
  );
}
