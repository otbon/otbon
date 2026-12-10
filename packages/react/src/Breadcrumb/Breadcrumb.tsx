import { Breadcrumb as AriaBreadcrumb, Breadcrumbs, Link } from 'react-aria-components/Breadcrumbs';
import { CaretRightIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import styles from './Breadcrumb.module.css';

export interface BreadcrumbItem {
  label: string;
  /** 링크. 마지막(지금 쪽)은 주지 않아도 된다 */
  href?: string;
  /** 링크 대신 앱 안 이동 */
  onPress?: () => void;
}

export interface BreadcrumbProps {
  /** 맨 위부터 지금 쪽까지. 마지막이 지금 쪽 */
  items: BreadcrumbItem[];
  /** 스크린리더 이름. 기본 '현재 위치' */
  label?: string;
  className?: string;
}

/** 지금 쪽이 어디 아래에 있는지(가구 › 침대 › 침대 프레임). 웹 화면 위쪽. docs/specs/breadcrumb.md */
export function Breadcrumb({ items, label = '현재 위치', className }: BreadcrumbProps) {
  return (
    <nav aria-label={label} className={className}>
      <Breadcrumbs className={cx(styles.list)}>
        {items.map((item, i) => (
          <AriaBreadcrumb key={i} id={i} className={styles.item}>
            {({ isCurrent }) => (
              <>
                <Link href={isCurrent ? undefined : item.href} onPress={isCurrent ? undefined : item.onPress} className={styles.link}>
                  {item.label}
                </Link>
                {!isCurrent && (
                  <span className={styles.separator} aria-hidden="true">
                    <CaretRightIcon />
                  </span>
                )}
              </>
            )}
          </AriaBreadcrumb>
        ))}
      </Breadcrumbs>
    </nav>
  );
}
