'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { NavGroup, NavSection } from '@/lib/nav';

export function NavGroups({ groups, path }: { groups: NavGroup[]; path: string }) {
  return (
    <>
      {groups.map((g, i) => (
        <div key={g.title ?? i} className="navgroup">
          {g.title && <h2>{g.title}</h2>}
          <ul>
            {g.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={l.href === path ? 'page' : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

/** 지금 문서가 속한 묶음의 메뉴(넓은 화면) */
export function Sidebar({ nav }: { nav: NavSection[] }) {
  const path = usePathname();
  const section = nav.find((s) => s.groups.some((g) => g.links.some((l) => l.href === path)));
  if (!section) return null;
  return (
    <aside className="sidebar">
      <nav aria-label={`${section.label} 메뉴`}>
        <NavGroups groups={section.groups} path={path} />
      </nav>
    </aside>
  );
}
