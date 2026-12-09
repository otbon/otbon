import type { ReactNode } from 'react';
import { Button } from 'react-aria-components/Button';
import { Link } from 'react-aria-components/Link';
import { Badge } from '../Badge/Badge';
import styles from './TabBar.module.css';

export interface TabBarItem {
  id: string;
  /** 한 단어(2~4글자). 언제나 보인다 */
  label: string;
  /** 선 아이콘(Phosphor regular) */
  icon: ReactNode;
  /** 선택됐을 때 채운 아이콘(fill). 없으면 icon */
  iconSelected?: ReactNode;
  /** 새 소식 개수 */
  badge?: number;
  /** 주면 링크(웹 라우팅) */
  href?: string;
}

export interface TabBarProps {
  /** 3~5개 */
  items: TabBarItem[];
  selectedId: string;
  onChange?: (id: string) => void;
  /** 이미 선택된 탭을 다시 눌렀을 때(첫 화면으로·맨 위로) */
  onReselect?: (id: string) => void;
  /** 랜드마크 이름 */
  accessibilityLabel?: string;
}

/** 앱 맨 아래의 주 메뉴. 웹은 링크 목록 + aria-current. docs/specs/tab-bar.md */
export function TabBar({ items, selectedId, onChange, onReselect, accessibilityLabel = '주 메뉴' }: TabBarProps) {
  return (
    <nav className={styles.root} aria-label={accessibilityLabel}>
      <ul className={styles.list}>
        {items.map((item) => {
          const selected = item.id === selectedId;
          const press = () => (selected ? onReselect?.(item.id) : onChange?.(item.id));
          const name = item.badge ? `${item.label}, 새 소식 ${item.badge}개` : item.label;
          const content = (
            <>
              <span className={styles.icon} aria-hidden="true">
                {selected ? (item.iconSelected ?? item.icon) : item.icon}
                {!!item.badge && (
                  <span className={styles.badge}>
                    <Badge variant="count" count={item.badge} isOutlined />
                  </span>
                )}
              </span>
              <span className={styles.label} aria-hidden="true">
                {item.label}
              </span>
            </>
          );
          const common = { className: styles.item, 'aria-label': name, 'aria-current': selected ? ('page' as const) : undefined, 'data-selected': selected || undefined };
          return (
            <li key={item.id}>
              {item.href ? (
                <Link {...common} href={item.href} onPress={press}>
                  {content}
                </Link>
              ) : (
                <Button {...common} onPress={press}>
                  {content}
                </Button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
