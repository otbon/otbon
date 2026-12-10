import type { ReactNode } from 'react';
import { CheckCircleIcon, InfoIcon, WarningIcon, WarningTriangleIcon, XIcon } from '../icons/internal';
import { IconButton } from '../IconButton/IconButton';
import { cx } from '../utils/cx';
import styles from './Banner.module.css';

export type BannerTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface BannerProps {
  tone?: BannerTone;
  /** 한 줄 요약. 무슨 일인지 */
  title: string;
  /** 어떻게 하면 되는지 */
  description?: ReactNode;
  /** 기본은 tone에 맞는 아이콘. false면 아이콘 없음 */
  icon?: ReactNode | false;
  /** 오른쪽 행동 하나(TextButton) */
  action?: ReactNode;
  /** 있으면 닫기 ✕ */
  onClose?: () => void;
  /**
   * 화면에 나중에 끼워 넣는 안내면 true: 스크린리더가 바로 읽는다(danger는 alert, 나머지는 status).
   * 처음부터 있는 안내는 false(기본). 페이지를 열 때마다 읽히지 않게 한다
   */
  isLive?: boolean;
  className?: string;
}

const ICON = { neutral: InfoIcon, info: InfoIcon, success: CheckCircleIcon, warning: WarningTriangleIcon, danger: WarningIcon } as const;

/** 화면 안에 놓이는 안내 상자. 잠깐 뜨고 사라지는 알림은 Toast. docs/specs/banner.md */
export function Banner({ tone = 'neutral', title, description, icon, action, onClose, isLive, className }: BannerProps) {
  const Icon = ICON[tone];
  const role = isLive ? (tone === 'danger' ? 'alert' : 'status') : undefined;
  return (
    <div className={cx(styles.root, className)} data-tone={tone} role={role}>
      {icon !== false && (
        <span className={styles.icon} aria-hidden>
          {icon ?? <Icon />}
        </span>
      )}
      <div className={styles.body}>
        <p className={styles.title}>{title}</p>
        {description && <div className={styles.description}>{description}</div>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
      {onClose && <IconButton icon={<XIcon />} accessibilityLabel="닫기" size="sm" variant="ghost" onPress={onClose} className={styles.close} />}
    </div>
  );
}
