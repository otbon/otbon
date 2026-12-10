import { useState, type ReactNode } from 'react';
import { Button } from 'react-aria-components/Button';
import { Link } from 'react-aria-components/Link';
import { CaretDownIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import styles from './SideNav.module.css';

export interface SideNavItem {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  /** 한 단계 아래 항목. 있으면 펼치는 묶음이 된다 */
  items?: SideNavItem[];
}

export interface SideNavSection {
  id: string;
  /** 묶음 제목. 없으면 사이만 띄운다 */
  title?: string;
  items: SideNavItem[];
}

export interface SideNavProps {
  /** 내비게이션 이름(스크린리더). 기본 '메뉴' */
  label?: string;
  sections: SideNavSection[];
  /** 지금 쪽의 id */
  currentId?: string;
  /** 링크 대신 앱 안 이동 */
  onNavigate?: (id: string) => void;
  className?: string;
}

const contains = (item: SideNavItem, id?: string): boolean => !!id && (item.id === id || !!item.items?.some((c) => contains(c, id)));

/** 넓은 웹 화면 왼쪽의 메뉴(관리 화면, 문서). 좁은 화면과 앱은 Drawer·TabBar. docs/specs/side-nav.md */
export function SideNav({ label = '메뉴', sections, currentId, onNavigate, className }: SideNavProps) {
  // 지금 쪽이 든 묶음은 처음부터 펼친다
  const [open, setOpen] = useState<Set<string>>(
    () => new Set(sections.flatMap((s) => s.items).filter((i) => i.items && contains(i, currentId)).map((i) => i.id)),
  );
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const link = (item: SideNavItem, nested: boolean) => (
    <Link
      href={item.href}
      onPress={onNavigate ? () => onNavigate(item.id) : undefined}
      className={styles.item}
      data-nested={nested || undefined}
      aria-current={item.id === currentId ? 'page' : undefined}
      data-current={item.id === currentId || undefined}
    >
      {item.icon && (
        <span className={styles.icon} aria-hidden="true">
          {item.icon}
        </span>
      )}
      <span className={styles.label}>{item.label}</span>
    </Link>
  );

  return (
    <nav aria-label={label} className={cx(styles.root, className)}>
      {sections.map((section) => (
        <div key={section.id} className={styles.section}>
          {section.title && (
            <h2 className={styles.title} id={`sidenav-${section.id}`}>
              {section.title}
            </h2>
          )}
          <ul className={styles.list} aria-labelledby={section.title ? `sidenav-${section.id}` : undefined}>
            {section.items.map((item) =>
              item.items ? (
                <li key={item.id}>
                  <Button className={styles.item} aria-expanded={open.has(item.id)} onPress={() => toggle(item.id)} data-group-current={contains(item, currentId) || undefined}>
                    {item.icon && (
                      <span className={styles.icon} aria-hidden="true">
                        {item.icon}
                      </span>
                    )}
                    <span className={styles.label}>{item.label}</span>
                    <span className={styles.chevron} data-open={open.has(item.id) || undefined} aria-hidden="true">
                      <CaretDownIcon />
                    </span>
                  </Button>
                  {open.has(item.id) && (
                    <ul className={styles.list}>
                      {item.items.map((child) => (
                        <li key={child.id}>{link(child, true)}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={item.id}>{link(item, false)}</li>
              ),
            )}
          </ul>
        </div>
      ))}
    </nav>
  );
}
