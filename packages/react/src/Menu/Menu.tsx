import type { ReactElement, ReactNode } from 'react';
import { Header, Menu as AriaMenu, MenuItem, MenuSection, MenuTrigger, Popover, type Selection } from 'react-aria-components/Menu';
import { BottomSheet } from '../BottomSheet/BottomSheet';
import { CheckIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import { useMediaQuery } from '../utils/useMediaQuery';
import styles from './Menu.module.css';

export type MenuKey = string;

export interface MenuItemData {
  id: MenuKey;
  label: string;
  icon?: ReactNode;
  /** 끝 글자(단축키, 값) */
  end?: string;
  /** 삭제·탈퇴처럼 되돌리기 어려운 행동. 맨 아래 묶음에 두고, 실행 전 Dialog로 확인한다 */
  isDanger?: boolean;
  isDisabled?: boolean;
}

export interface MenuSectionData {
  id: string;
  /** 묶음 제목. 없으면 구분선만 */
  title?: string;
  items: MenuItemData[];
}

export interface MenuProps {
  /** 여는 버튼(IconButton, Button 등) */
  trigger: ReactElement;
  /** 메뉴 이름(스크린리더). 좁은 화면 시트의 제목이 없으면 이 이름을 쓴다 */
  label: string;
  /** 좁은 화면 시트의 머리 제목 */
  title?: string;
  items: Array<MenuItemData | MenuSectionData>;
  onAction?: (id: MenuKey) => void;
  /** single·multiple: 고른 항목 끝에 ✓ */
  selectionMode?: 'none' | 'single' | 'multiple';
  selectedKeys?: Iterable<MenuKey>;
  onSelectionChange?: (keys: Set<MenuKey>) => void;
  placement?: 'bottom start' | 'bottom end' | 'top start' | 'top end';
  /** 이 너비보다 좁으면 BottomSheet로 연다. 기본 600 */
  sheetBelow?: number;
}

const isSection = (x: MenuItemData | MenuSectionData): x is MenuSectionData => 'items' in x;

function Item({ item }: { item: MenuItemData }) {
  return (
    <MenuItem id={item.id} textValue={item.label} isDisabled={item.isDisabled} className={styles.item} data-danger={item.isDanger || undefined}>
      {({ isSelected, selectionMode }) => (
        <>
          {item.icon && (
            <span className={styles.icon} aria-hidden="true">
              {item.icon}
            </span>
          )}
          <span className={styles.label}>{item.label}</span>
          {item.end && <span className={styles.end}>{item.end}</span>}
          {selectionMode !== 'none' && (
            <span className={styles.check} aria-hidden="true">
              {isSelected && <CheckIcon />}
            </span>
          )}
        </>
      )}
    </MenuItem>
  );
}

/** 버튼을 누르면 열리는 행동 목록. 좁은 화면에서는 BottomSheet. docs/specs/menu.md */
export function Menu({ trigger, label, title, items, onAction, selectionMode = 'none', selectedKeys, onSelectionChange, placement = 'bottom start', sheetBelow = 600 }: MenuProps) {
  const isNarrow = useMediaQuery(`(max-width: ${sheetBelow - 1}px)`);
  const menu = (
    <AriaMenu
      aria-label={label}
      className={cx(styles.menu, isNarrow && styles.sheetMenu)}
      onAction={(k) => onAction?.(String(k))}
      selectionMode={selectionMode}
      selectedKeys={selectedKeys}
      onSelectionChange={onSelectionChange ? (keys: Selection) => onSelectionChange(new Set(keys === 'all' ? [] : [...keys].map(String))) : undefined}
    >
      {items.map((x) =>
        isSection(x) ? (
          <MenuSection key={x.id} id={x.id} className={styles.section} aria-label={x.title}>
            {x.title && <Header className={styles.sectionTitle}>{x.title}</Header>}
            {x.items.map((i) => (
              <Item key={i.id} item={i} />
            ))}
          </MenuSection>
        ) : (
          <Item key={x.id} item={x} />
        ),
      )}
    </AriaMenu>
  );
  return (
    <MenuTrigger>
      {trigger}
      {isNarrow ? (
        <BottomSheet title={title} accessibilityLabel={label}>
          {menu}
        </BottomSheet>
      ) : (
        <Popover placement={placement} className={styles.popover}>
          {menu}
        </Popover>
      )}
    </MenuTrigger>
  );
}
