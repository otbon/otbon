import type { ReactNode, Ref } from 'react';
import { SwitchButton, SwitchField } from 'react-aria-components/Switch';
import { Text } from 'react-aria-components/Text';
import { Spinner } from '../Spinner/Spinner';
import { cx } from '../utils/cx';
import styles from './Switch.module.css';

export interface SwitchProps {
  /** 라벨(필수). 왼쪽에 두고 스위치는 오른쪽 끝 */
  children: ReactNode;
  description?: ReactNode;
  isSelected?: boolean;
  defaultSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  isDisabled?: boolean;
  /** 서버에 저장하는 중: 손잡이는 이미 옮기고, 손잡이 안에 스피너 */
  isPending?: boolean;
  /** md 40×24 · lg 52×32(모바일 설정 목록) */
  size?: 'md' | 'lg';
  name?: string;
  className?: string;
  ref?: Ref<HTMLDivElement>;
}

/** 바로 적용되는 켜기·끄기. docs/specs/switch.md */
export function Switch({ children, description, isPending, size = 'md', className, ref, ...props }: SwitchProps) {
  return (
    <SwitchField {...props} isReadOnly={isPending} ref={ref} className={cx(styles.field, className)}>
      <SwitchButton className={styles.button} data-size={size} data-pending={isPending || undefined} aria-busy={isPending || undefined}>
        <span className={styles.label}>{children}</span>
        <span className={styles.track} aria-hidden="true">
          <span className={styles.thumb}>{isPending && <Spinner size="sm" color="current" accessibilityLabel="저장 중" className={styles.spinner} />}</span>
        </span>
      </SwitchButton>
      {description && (
        <Text slot="description" className={styles.description}>
          {description}
        </Text>
      )}
    </SwitchField>
  );
}
