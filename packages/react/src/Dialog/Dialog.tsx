import { useId, useState, type ReactNode } from 'react';
import { Dialog as AriaDialog, Heading } from 'react-aria-components/Dialog';
import { Modal, ModalOverlay } from 'react-aria-components/Modal';
import { Button } from '../Button/Button';
import styles from './Dialog.module.css';

export interface DialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  /** alert: 확인 하나 · confirm: 취소+확인 · danger: 취소+위험 버튼 */
  variant?: 'alert' | 'confirm' | 'danger';
  /** 질문이나 결과("글을 삭제할까요?") */
  title: string;
  /** 무엇이 일어나는지 */
  description?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Promise를 돌려주면 끝날 때까지 확인 버튼이 처리 중이고 창은 닫히지 않는다 */
  onConfirm?: () => void | Promise<unknown>;
  onCancel?: () => void;
  /** 뒤를 누르면 닫힘. 기본: danger와 내용(입력)이 있는 창은 닫히지 않는다 */
  isDismissable?: boolean;
  /** 본문 아래 내용(입력창 하나 등). 있으면 넓은 창을 쓸 수 있다 */
  children?: ReactNode;
  size?: 'md' | 'lg';
}

/** 화면을 멈추고 결정을 받는 창. docs/specs/dialog.md */
export function Dialog({
  isOpen,
  onOpenChange,
  variant = 'confirm',
  title,
  description,
  confirmLabel = '확인',
  cancelLabel = '취소',
  onConfirm,
  onCancel,
  isDismissable,
  children,
  size = 'md',
}: DialogProps) {
  const [isPending, setPending] = useState(false);
  const descriptionId = useId();
  const dismissable = isDismissable ?? (variant !== 'danger' && !children);

  const confirm = async () => {
    const result = onConfirm?.();
    if (result instanceof Promise) {
      setPending(true);
      try {
        await result;
        onOpenChange(false);
      } finally {
        setPending(false);
      }
    } else {
      onOpenChange(false);
    }
  };
  const cancel = () => {
    onCancel?.();
    onOpenChange(false);
  };

  return (
    <ModalOverlay
      isOpen={isOpen}
      onOpenChange={(open) => !isPending && onOpenChange(open)}
      isDismissable={dismissable && !isPending}
      isKeyboardDismissDisabled={isPending}
      className={styles.overlay}
    >
      <Modal className={styles.modal} data-size={size}>
        <AriaDialog role="alertdialog" aria-describedby={description ? descriptionId : undefined} className={styles.dialog}>
          <div className={styles.header}>
            <Heading slot="title" className={styles.title}>
              {title}
            </Heading>
          </div>
          {(description || children) && (
            <div className={styles.body}>
              {description && <p id={descriptionId} className={styles.description}>{description}</p>}
              {children && <div className={styles.content}>{children}</div>}
            </div>
          )}
          <div className={styles.footer}>
            {variant !== 'alert' && (
              /* 위험한 창은 처음 포커스가 취소에 간다 */
              <Button variant="secondary" size="lg" onPress={cancel} isDisabled={isPending} autoFocus={variant === 'danger'}>
                {cancelLabel}
              </Button>
            )}
            <Button variant={variant === 'danger' ? 'danger' : 'primary'} size="lg" onPress={confirm} isPending={isPending} autoFocus={variant !== 'danger' && !children}>
              {confirmLabel}
            </Button>
          </div>
        </AriaDialog>
      </Modal>
    </ModalOverlay>
  );
}
