import type { ReactNode } from 'react';
import { Dialog, Heading } from 'react-aria-components/Dialog';
import { Modal, ModalOverlay } from 'react-aria-components/Modal';
import { IconButton } from '../IconButton/IconButton';
import { XIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import { isDev } from '../utils/env';
import styles from './Drawer.module.css';

export interface DrawerProps {
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  title?: string;
  /** title이 없을 때 스크린리더 이름 */
  accessibilityLabel?: string;
  /** start: 왼쪽(메뉴·탐색). end: 오른쪽(필터·상세) */
  placement?: 'start' | 'end';
  /** md 320, lg 480(넓은 웹의 필터·편집) */
  size?: 'md' | 'lg';
  /** 아래 고정 영역(적용·초기화 버튼) */
  footer?: ReactNode;
  /** 닫기 ✕. 기본 true */
  showClose?: boolean;
  isDismissable?: boolean;
  children?: ReactNode;
  className?: string;
}

/** 화면 옆에서 밀려 나오는 판(전체 메뉴, 필터). 아래에서 올라오면 BottomSheet. docs/specs/drawer.md */
export function Drawer({ isOpen, onOpenChange, title, accessibilityLabel, placement = 'start', size = 'md', footer, showClose = true, isDismissable = true, children, className }: DrawerProps) {
  if (isDev() && !title && !accessibilityLabel) console.warn('[otbon] Drawer: title이 없으면 accessibilityLabel이 필요합니다.');
  const overlayProps = isOpen === undefined ? {} : { isOpen, onOpenChange };
  return (
    <ModalOverlay {...overlayProps} isDismissable={isDismissable} className={styles.overlay}>
      <Modal className={cx(styles.panel, className)} data-placement={placement} data-size={size}>
        <Dialog className={styles.dialog} aria-label={title ? undefined : accessibilityLabel}>
          {({ close }) => (
            <>
              {(title || showClose) && (
                <div className={styles.header}>
                  {title && (
                    <Heading slot="title" className={styles.title}>
                      {title}
                    </Heading>
                  )}
                  {showClose && (
                    <span className={styles.close}>
                      <IconButton icon={<XIcon />} accessibilityLabel="닫기" onPress={close} />
                    </span>
                  )}
                </div>
              )}
              <div className={styles.body}>{children}</div>
              {footer && <div className={styles.footer}>{footer}</div>}
            </>
          )}
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}
