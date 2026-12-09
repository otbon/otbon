import type { ReactElement } from 'react';
import { Tooltip as AriaTooltip, TooltipTrigger } from 'react-aria-components/Tooltip';
import { readMs, readPx } from '../utils/tokens';
import styles from './Tooltip.module.css';

export interface TooltipProps {
  /** 짧은 설명 한두 줄. 아이콘 버튼이면 accessibilityLabel과 같은 말 */
  content: string;
  placement?: 'top' | 'bottom' | 'start' | 'end';
  /** ms. 기본 tooltip.delay(200) */
  delay?: number;
  isDisabled?: boolean;
  /** 포커스할 수 있는 옷본 버튼(IconButton, Button 등) 하나 */
  children: ReactElement;
}

/** 마우스를 올리거나 키보드로 포커스하면 뜨는 짧은 설명. docs/specs/tooltip.md */
export function Tooltip({ content, placement = 'top', delay, isDisabled, children }: TooltipProps) {
  return (
    <TooltipTrigger delay={delay ?? readMs('--ob-tooltip-delay', 200)} closeDelay={readMs('--ob-tooltip-close-delay', 250)} isDisabled={isDisabled}>
      {children}
      <AriaTooltip placement={placement} offset={readPx('--ob-tooltip-offset', 4)} className={styles.root}>
        {content}
      </AriaTooltip>
    </TooltipTrigger>
  );
}
