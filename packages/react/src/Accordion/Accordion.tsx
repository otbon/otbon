import type { ReactNode } from 'react';
import { Button, Disclosure, DisclosureGroup, DisclosurePanel, Heading } from 'react-aria-components/DisclosureGroup';
import { CaretDownIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import styles from './Accordion.module.css';

export interface AccordionItem {
  id: string;
  title: string;
  /** 제목 아래 작은 글자(날짜, 요약) */
  description?: string;
  content: ReactNode;
  isDisabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** 여러 개를 함께 펼칠 수 있다. 기본은 하나만 */
  allowsMultipleExpanded?: boolean;
  expandedKeys?: string[];
  defaultExpandedKeys?: string[];
  onExpandedChange?: (keys: string[]) => void;
  /** inline: 사이에 줄(자주 묻는 질문). separated: 항목마다 테두리 상자 */
  variant?: 'inline' | 'separated';
  /** 제목의 제목 수준(h2~h6). 기본 h3 */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  className?: string;
}

/** 제목을 누르면 내용이 펼쳐지는 목록(자주 묻는 질문, 약관). docs/specs/accordion.md */
export function Accordion({
  items,
  allowsMultipleExpanded,
  expandedKeys,
  defaultExpandedKeys,
  onExpandedChange,
  variant = 'inline',
  headingLevel = 3,
  className,
}: AccordionProps) {
  return (
    <DisclosureGroup
      allowsMultipleExpanded={allowsMultipleExpanded}
      expandedKeys={expandedKeys}
      defaultExpandedKeys={defaultExpandedKeys}
      onExpandedChange={onExpandedChange ? (keys) => onExpandedChange([...keys].map(String)) : undefined}
      className={cx(styles.root, className)}
      data-variant={variant}
    >
      {items.map((item) => (
        <Disclosure key={item.id} id={item.id} isDisabled={item.isDisabled} className={styles.item}>
          <Heading level={headingLevel} className={styles.heading}>
            <Button slot="trigger" className={styles.trigger}>
              <span className={styles.text}>
                <span className={styles.title}>{item.title}</span>
                {item.description && <span className={styles.description}>{item.description}</span>}
              </span>
              <span className={styles.icon} aria-hidden="true">
                <CaretDownIcon />
              </span>
            </Button>
          </Heading>
          <DisclosurePanel className={styles.panel}>
            <div className={styles.content}>{item.content}</div>
          </DisclosurePanel>
        </Disclosure>
      ))}
    </DisclosureGroup>
  );
}
