import { CheckIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import styles from './Stepper.module.css';

export interface StepperStep {
  label: string;
  /** 세로일 때 아래 설명 */
  description?: string;
}

export interface StepperProps {
  steps: StepperStep[];
  /** 지금 단계(0부터). 앞 단계는 완료, 뒤 단계는 예정. steps.length면 모두 완료 */
  currentIndex: number;
  orientation?: 'horizontal' | 'vertical';
  /** 스크린리더 이름. 기본 '진행 단계' */
  label?: string;
  className?: string;
}

/** 여러 단계 중 어디쯤인지 보이는 표시(가입, 주문, 신청). 누를 수 없다. docs/specs/stepper.md */
export function Stepper({ steps, currentIndex, orientation = 'horizontal', label = '진행 단계', className }: StepperProps) {
  return (
    <ol className={cx(styles.root, className)} aria-label={label} data-orientation={orientation}>
      {steps.map((step, i) => {
        const state = i < currentIndex ? 'done' : i === currentIndex ? 'current' : 'todo';
        return (
          <li key={i} className={styles.step} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
            <span className={styles.marker}>
              <span className={styles.indicator} aria-hidden="true">
                {state === 'done' ? <CheckIcon /> : i + 1}
              </span>
              {i < steps.length - 1 && <span className={styles.connector} data-done={i < currentIndex || undefined} aria-hidden="true" />}
            </span>
            <span className={styles.text}>
              <span className={styles.label}>
                {step.label}
                {state === 'done' && <span className={styles.hidden}>, 완료</span>}
              </span>
              {orientation === 'vertical' && step.description && <span className={styles.description}>{step.description}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
