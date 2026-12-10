import type { ReactNode } from 'react';
import { Button } from 'react-aria-components/Button';
import { cx } from '../utils/cx';
import { isDev } from '../utils/env';
import styles from './Fab.module.css';

export interface FabProps {
  icon: ReactNode;
  /** 있으면 아이콘 + 글자로 길게(extended) */
  label?: string;
  /** label이 없을 때 스크린리더 이름(필수) */
  accessibilityLabel?: string;
  onPress?: () => void;
  /** accent: 브랜드 색. neutral: 떠 있는 흰 면(브랜드 색이 화면에 이미 많을 때) */
  variant?: 'accent' | 'neutral';
  /** 화면 오른쪽 아래(기본)·가운데 아래에 붙는다. none이면 놓인 자리에 그대로 */
  placement?: 'bottom-end' | 'bottom-center' | 'none';
  isDisabled?: boolean;
  className?: string;
}

/** 화면의 주된 행동 하나를 떠 있는 버튼으로(글쓰기, 추가). docs/specs/fab.md */
export function Fab({ icon, label, accessibilityLabel, onPress, variant = 'accent', placement = 'bottom-end', isDisabled, className }: FabProps) {
  if (isDev() && !label && !accessibilityLabel) console.warn('[otbon] Fab: label이 없으면 accessibilityLabel이 필요합니다.');
  return (
    <Button
      className={cx(styles.root, className)}
      aria-label={label ? undefined : accessibilityLabel}
      onPress={onPress}
      isDisabled={isDisabled}
      data-variant={variant}
      data-extended={label ? true : undefined}
      data-placement={placement}
    >
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </Button>
  );
}
