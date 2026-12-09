import { View } from 'react-native';
import { useOtbon } from '../theme';

export interface DividerProps {
  /** line 1px · thick 8px 띠(앱의 큰 구역 사이) */
  variant?: 'line' | 'thick';
  orientation?: 'horizontal' | 'vertical';
  /** 왼쪽을 비운다. list-icon·list-avatar는 ListItem 시작 요소 뒤부터 */
  inset?: 'sm' | 'md' | 'lg' | 'list-icon' | 'list-avatar';
}

/** 구분선. 스크린리더에서는 숨긴다. docs/specs/divider.md */
export function Divider({ variant = 'line', orientation = 'horizontal', inset }: DividerProps) {
  const { t } = useOtbon();
  const thick = variant === 'thick';
  const size = thick ? t.divider.thick : t.divider.width;
  const li = t.listItem;
  const left = !inset ? 0 : inset === 'list-icon' ? li.paddingX + t.size.icon.lg + li.gap : inset === 'list-avatar' ? li.paddingX + t.avatar.size.md + li.gap : t.space[inset];
  return (
    <View
      importantForAccessibility="no"
      accessibilityElementsHidden
      style={orientation === 'vertical' ? { width: size, alignSelf: 'stretch', backgroundColor: t.divider.color.default } : { height: size, marginLeft: left, backgroundColor: thick ? t.divider.color.thick : t.divider.color.default }}
    />
  );
}
