import { useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { Button } from 'react-aria-components/Button';
import { Dialog, Heading } from 'react-aria-components/Dialog';
import { Modal, ModalOverlay } from 'react-aria-components/Modal';
import { IconButton } from '../IconButton/IconButton';
import { XIcon } from '../icons/internal';
import { isDev } from '../utils/env';
import styles from './BottomSheet.module.css';

export interface BottomSheetProps {
  /** 없으면 MenuTrigger·DialogTrigger 같은 감싸는 트리거의 상태를 따른다 */
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  /** 머리 제목. 없으면 accessibilityLabel 필수 */
  title?: string;
  accessibilityLabel?: string;
  /** auto: 내용만큼(최대 90%) · full: 처음부터 90% */
  height?: 'auto' | 'full';
  /** 하단 고정 영역(필터 '적용' 등) */
  footer?: ReactNode;
  /** 뒤 누르기·아래로 끌기로 닫기. 입력 중인 내용이 있으면 false */
  isDismissable?: boolean;
  /** 머리 오른쪽 ✕ */
  showClose?: boolean;
  children?: ReactNode;
  className?: string;
}

/** 닫히는 거리: 시트 높이의 1/3, 또는 빠르게(0.5px/ms 이상) 내리면 */
const CLOSE_RATIO = 1 / 3;
const CLOSE_VELOCITY = 0.5;

/** 화면 아래에서 올라오는 면. docs/specs/bottom-sheet.md */
export function BottomSheet({ isOpen, onOpenChange, title, accessibilityLabel, height = 'auto', footer, isDismissable = true, showClose = false, children, className }: BottomSheetProps) {
  if (isDev() && !title && !accessibilityLabel) console.warn('[otbon] BottomSheet: title이 없으면 accessibilityLabel이 필요합니다.');
  const sheetRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; t: number; dy: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const moved = useRef(false);

  const setOffset = (px: number) => sheetRef.current?.style.setProperty('--_drag', `${px}px`);
  const onPointerDown = (e: ReactPointerEvent) => {
    if (!isDismissable || e.button !== 0) return;
    drag.current = { y: e.clientY, t: e.timeStamp, dy: 0 };
    moved.current = false;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    d.dy = Math.max(0, e.clientY - d.y);
    if (d.dy > 4 && !moved.current) {
      moved.current = true;
      setDragging(true);
    }
    setOffset(d.dy);
  };
  const onPointerUp = (e: ReactPointerEvent, close: () => void) => {
    const d = drag.current;
    drag.current = null;
    setDragging(false);
    if (!d) return;
    const h = sheetRef.current?.offsetHeight ?? 1;
    const v = d.dy / Math.max(1, e.timeStamp - d.t);
    setOffset(0);
    if (d.dy > h * CLOSE_RATIO || (d.dy > 24 && v > CLOSE_VELOCITY)) close();
  };

  const overlayProps = isOpen === undefined ? {} : { isOpen, onOpenChange };
  return (
    <ModalOverlay {...overlayProps} isDismissable={isDismissable} className={styles.overlay}>
      <Modal ref={sheetRef} className={[styles.sheet, className].filter(Boolean).join(' ')} data-height={height} data-dragging={dragging || undefined}>
        <Dialog className={styles.dialog} aria-label={title ? undefined : accessibilityLabel}>
          {({ close }) => {
            const dragProps = {
              onPointerDown,
              onPointerMove,
              onPointerUp: (e: ReactPointerEvent) => onPointerUp(e, close),
              onPointerCancel: (e: ReactPointerEvent) => onPointerUp(e, () => {}),
            };
            return (
              <>
                {isDismissable && (
                  // 끌어서 닫는 손잡이. 스크린리더·키보드에는 "닫기" 버튼으로 보인다(✕가 있으면 탭 순서에서는 뺀다)
                  <Button className={styles.grab} aria-label="닫기" excludeFromTabOrder={showClose} onPress={() => !moved.current && close()} {...dragProps} />
                )}
                {title && (
                  <div className={styles.header} data-close={showClose || undefined} {...(isDismissable ? dragProps : {})}>
                    <Heading slot="title" className={styles.title}>
                      {title}
                    </Heading>
                    {showClose && (
                      <span className={styles.close}>
                        <IconButton icon={<XIcon />} accessibilityLabel="닫기" size="sm" onPress={close} />
                      </span>
                    )}
                  </div>
                )}
                <div className={styles.body}>{children}</div>
                {footer && <div className={styles.footer}>{footer}</div>}
              </>
            );
          }}
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}
