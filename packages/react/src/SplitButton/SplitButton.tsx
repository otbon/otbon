import { Button, type ButtonSize } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { CaretDownIcon } from '../icons/internal';
import { Menu, type MenuItemData, type MenuKey, type MenuSectionData } from '../Menu/Menu';
import { cx } from '../utils/cx';
import styles from './SplitButton.module.css';

export interface SplitButtonProps {
  /** 기본 행동의 글자("저장") */
  label: string;
  onPress?: () => void;
  /** ▾로 여는 다른 행동들("다른 이름으로 저장", "임시 저장") */
  items: Array<MenuItemData | MenuSectionData>;
  onAction?: (id: MenuKey) => void;
  /** ▾ 버튼과 메뉴의 이름. 기본 '다른 행동' */
  menuLabel?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: Exclude<ButtonSize, 'xl'>;
  isDisabled?: boolean;
  className?: string;
}

/** 기본 행동 하나와, 비슷한 다른 행동을 ▾ 메뉴로 묶은 버튼. docs/specs/split-button.md */
export function SplitButton({ label, onPress, items, onAction, menuLabel = '다른 행동', variant = 'primary', size = 'md', isDisabled, className }: SplitButtonProps) {
  return (
    <div role="group" aria-label={label} className={cx(styles.root, className)} data-size={size}>
      <Button variant={variant} size={size} onPress={onPress} isDisabled={isDisabled}>
        {label}
      </Button>
      <Menu label={menuLabel} items={items} onAction={onAction} trigger={<IconButton icon={<CaretDownIcon />} accessibilityLabel={menuLabel} variant={variant} size={size} isDisabled={isDisabled} />} />
    </div>
  );
}
