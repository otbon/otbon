'use client';

import { Desktop, List as ListIcon, Moon, Palette, Sun } from '@phosphor-icons/react';
import { BottomSheet, IconButton, Menu } from '@otbon/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { NavSection } from '@/lib/nav';
import { NavGroups } from './Sidebar';

const THEME_LABELS: Record<string, string> = { default: '기본', 'example-finance': '금융 예시', 'example-commerce': '커머스 예시', 'example-lifestyle': '라이프스타일 예시' };
type Mode = 'system' | 'light' | 'dark';

const store = {
  get: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* 저장할 수 없는 환경이면 이번 화면에서만 바꾼다 */
    }
  },
};

const resolve = (m: Mode) => (m === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : m);

export function SiteHeader({ nav, themes }: { nav: NavSection[]; themes: { name: string }[] }) {
  const path = usePathname();
  const [theme, setTheme] = useState('default');
  const [mode, setMode] = useState<Mode>('system');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme ?? 'default');
    setMode((document.documentElement.dataset.modePref as Mode) ?? 'system');
  }, []);
  useEffect(() => {
    const d = document.documentElement;
    d.dataset.mode = resolve(mode);
    d.dataset.modePref = mode;
    if (mode !== 'system') return;
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const on = () => (d.dataset.mode = resolve('system'));
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [mode]);
  useEffect(() => setMenuOpen(false), [path]);

  const current = nav.find((s) => s.groups.some((g) => g.links.some((l) => l.href === path))) ?? nav.find((s) => path.startsWith(s.href.split('/').slice(0, 2).join('/') + '/'));

  return (
    <header className="header">
      <span className="menu-button">
        <IconButton icon={<ListIcon />} accessibilityLabel="메뉴" variant="ghost" onPress={() => setMenuOpen(true)} />
      </span>
      <Link href="/" className="logo">
        옷본 <small>Otbon</small>
      </Link>
      <nav className="topnav" aria-label="주 메뉴">
        {nav.map((s) => (
          <Link key={s.key} href={s.href} aria-current={current?.key === s.key ? 'true' : undefined}>
            {s.label}
          </Link>
        ))}
      </nav>
      <div className="header-end">
        <Menu
          label="브랜드 테마"
          title="브랜드 테마"
          placement="bottom end"
          trigger={<IconButton icon={<Palette />} accessibilityLabel="브랜드 테마 바꾸기" variant="ghost" />}
          selectionMode="single"
          selectedKeys={[theme]}
          onSelectionChange={(keys) => {
            const next = [...keys][0];
            if (!next) return;
            setTheme(next);
            document.documentElement.dataset.theme = next;
            store.set('ob-theme', next);
          }}
          items={themes.map((t) => ({ id: t.name, label: THEME_LABELS[t.name] ?? t.name }))}
        />
        <Menu
          label="밝기"
          title="밝기"
          placement="bottom end"
          trigger={<IconButton icon={mode === 'dark' ? <Moon /> : mode === 'light' ? <Sun /> : <Desktop />} accessibilityLabel="밝기 바꾸기" variant="ghost" />}
          selectionMode="single"
          selectedKeys={[mode]}
          onSelectionChange={(keys) => {
            const next = [...keys][0] as Mode | undefined;
            if (!next) return;
            setMode(next);
            store.set('ob-mode', next);
          }}
          items={[
            { id: 'system', label: '기기 설정 따르기', icon: <Desktop /> },
            { id: 'light', label: '라이트', icon: <Sun /> },
            { id: 'dark', label: '다크', icon: <Moon /> },
          ]}
        />
      </div>
      <BottomSheet isOpen={menuOpen} onOpenChange={setMenuOpen} title="메뉴" height="full">
        {nav.map((s) => (
          <section key={s.key} className="sheetnav-section">
            <h2>{s.label}</h2>
            <NavGroups groups={s.groups} path={path} />
          </section>
        ))}
      </BottomSheet>
    </header>
  );
}
