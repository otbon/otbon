import type { ReactElement, ReactNode } from 'react';
import { Heading } from 'react-aria-components/Dialog';
import { Dialog, DialogTrigger, Popover as AriaPopover } from 'react-aria-components/Popover';
import { IconButton } from '../IconButton/IconButton';
import { XIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import { readPx } from '../utils/tokens';
import styles from './Popover.module.css';

export interface PopoverProps {
  /** 여는 버튼 하나(Button, IconButton, TextButton) */
  trigger: ReactElement;
  title?: string;
  description?: ReactNode;
  /** 제목·설명 아래 자유 내용 */
  children?: ReactNode;
  /** 맨 아래 행동(TextButton·Button) */
  actions?: ReactNode;
  /** 닫기 ✕. 기본은 없음(바깥을 누르거나 Esc로 닫힌다) */
  hasCloseButton?: boolean;
  /** 제목이 없을 때 스크린리더 이름 */
  label?: string;
  placement?: 'bottom' | 'top' | 'bottom start' | 'bottom end' | 'top start' | 'top end';
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  className?: string;
}

/** 버튼 옆에 뜨는 작은 설명 창(용어 설명, 짧은 안내와 행동 하나). 고르는 목록은 Menu. docs/specs/popover.md */
export function Popover({ trigger, title, description, children, actions, hasCloseButton, label, placement = 'bottom', isOpen, defaultOpen, onOpenChange, className }: PopoverProps) {
  return (
    <DialogTrigger isOpen={isOpen} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger}
      <AriaPopover placement={placement} offset={readPx('--ob-popover-offset', 8)} containerPadding={readPx('--ob-space-lg', 16)} className={cx(styles.popover, className)}>
        <Dialog className={styles.dialog} aria-label={title ? undefined : label}>
          {({ close }) => (
            <>
              {(title || hasCloseButton) && (
                <div className={styles.header}>
                  {title && (
                    <Heading slot="title" className={styles.title}>
                      {title}
                    </Heading>
                  )}
                  {hasCloseButton && (
                    <span className={styles.close}>
                      <IconButton icon={<XIcon />} accessibilityLabel="닫기" size="sm" onPress={close} />
                    </span>
                  )}
                </div>
              )}
              {description && <div className={styles.description}>{description}</div>}
              {children}
              {actions && <div className={styles.actions}>{actions}</div>}
            </>
          )}
        </Dialog>
      </AriaPopover>
    </DialogTrigger>
  );
}
