import { ProgressBar } from 'react-aria-components/ProgressBar';
import { cx } from '../utils/cx';
import styles from './Spinner.module.css';

export interface SpinnerProps {
  /** sm 16 · md 24 · lg 40 */
  size?: 'sm' | 'md' | 'lg';
  /** 'current'면 둘레 글자 색을 따른다(버튼 안) */
  color?: 'default' | 'current';
  /** 스크린리더가 읽는 이름 */
  accessibilityLabel?: string;
  className?: string;
}

/** 끝을 알 수 없는 짧은 기다림. docs/specs/spinner.md */
export function Spinner({ size = 'md', color = 'default', accessibilityLabel = '불러오는 중', className }: SpinnerProps) {
  return (
    <ProgressBar isIndeterminate aria-label={accessibilityLabel} className={cx(styles.root, className)} data-size={size} data-color={color}>
      <svg className={styles.svg} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle className={styles.track} cx="12" cy="12" r="10.5" strokeWidth="3" />
        <path className={styles.arc} d="M12 1.5A10.5 10.5 0 1 1 1.5 12" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </ProgressBar>
  );
}
