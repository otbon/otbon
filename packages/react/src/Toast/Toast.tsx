import type { ReactNode } from 'react';
import { Button, Text, UNSTABLE_Toast as AriaToast, UNSTABLE_ToastContent as ToastContent, UNSTABLE_ToastQueue as ToastQueue, UNSTABLE_ToastRegion as ToastRegion } from 'react-aria-components/Toast';
import { WarningIcon } from '../icons/internal';
import styles from './Toast.module.css';

// React Aria의 Toast는 아직 불안정(UNSTABLE) API다. 여기서 한 겹 감싸 바뀌어도 옷본 API는 그대로 둔다.

export interface ToastOptions {
  message: string;
  /** success·error 또는 아이콘 요소. 색은 글자와 같다 */
  icon?: 'success' | 'error' | ReactNode;
  /** 행동 하나("실행 취소", "보기") */
  action?: { label: string; onPress: () => void };
  /** ms. 기본 4000, 행동이 있으면 6000 */
  duration?: number;
}

interface ToastContentValue extends ToastOptions {
  tone: 'status' | 'alert';
}

const queue = new ToastQueue<ToastContentValue>({ maxVisibleToasts: 1 });

function readMs(name: string, fallback: number) {
  if (typeof document === 'undefined') return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const n = parseFloat(v);
  return Number.isFinite(n) ? (v.endsWith('ms') ? n : n * 1000) : fallback;
}

/** Toast 띄우기. 앱 최상단에 ToastProvider가 있어야 한다 */
export const toast = {
  show(options: ToastOptions): string {
    // 한 번에 하나: 새 Toast가 오면 이전 것은 바로 사라진다
    queue.clear();
    const duration = options.duration ?? (options.action ? readMs('--ob-toast-duration-action', 6000) : readMs('--ob-toast-duration', 4000));
    return queue.add({ ...options, tone: options.icon === 'error' ? 'alert' : 'status' }, { timeout: duration });
  },
  dismiss(key?: string) {
    if (key) queue.close(key);
    else queue.clear();
  },
};

/** CheckCircle (fill) */
function SuccessIcon() {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" />
    </svg>
  );
}

/** 앱 최상단에 한 번 둔다. 화면 아래 가운데에 Toast가 뜬다 */
export function ToastProvider({ children }: { children?: ReactNode }) {
  return (
    <>
      {children}
      <ToastRegion queue={queue} className={styles.region} aria-label="알림">
        {({ toast: t }) => {
          const { message, icon, action, tone } = t.content;
          const iconNode = icon === 'success' ? <SuccessIcon /> : icon === 'error' ? <WarningIcon /> : icon;
          return (
            <AriaToast toast={t} className={styles.toast} data-tone={tone}>
              {iconNode && <span className={styles.icon} aria-hidden="true">{iconNode}</span>}
              <ToastContent className={styles.content}>
                <Text slot="title">{message}</Text>
              </ToastContent>
              {action && (
                <Button
                  className={styles.action}
                  onPress={() => {
                    action.onPress();
                    queue.close(t.key);
                  }}
                >
                  {action.label}
                </Button>
              )}
            </AriaToast>
          );
        }}
      </ToastRegion>
    </>
  );
}
