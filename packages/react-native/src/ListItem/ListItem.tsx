import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useOtbon } from '../theme';
import { withIcon } from '../utils/icon';
import { Press } from '../utils/Press';

export interface ListItemProps {
  title: string;
  description?: string;
  /** 아이콘(24)·Avatar(md)·썸네일(48) */
  start?: ReactNode;
  /** 끝 요소 하나: 값 글자, Badge, 시간. 문자열이면 회색 값 글자 */
  end?: ReactNode;
  /** 있으면 누를 수 있는 줄 */
  onPress?: () => void;
  /** 다른 화면으로 이동하면 오른쪽 꺾쇠 */
  hasChevron?: boolean;
  isSelected?: boolean;
  isDisabled?: boolean;
  descriptionLines?: number;
}

/** 목록 한 줄. 누름 면은 줄 끝까지. docs/specs/list-item.md */
export function ListItem({ title, description, start, end, onPress, hasChevron, isSelected, isDisabled, descriptionLines = 2 }: ListItemProps) {
  const { t, text } = useOtbon();
  const li = t.listItem;
  const content = (pressed: boolean) => (
    <>
      {pressed && <View pointerEvents="none" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: t.color.state.pressed }} />}
      {start && <View>{withIcon(start, t.size.icon.lg, isDisabled ? t.color.fg.disabled : t.color.fg.secondary)}</View>}
      <View style={{ flex: 1, gap: t.space['2xs'] }}>
        <Text style={[text(li.titleType, isSelected ? String(t.fontWeight.semibold) : undefined), { color: isDisabled ? t.color.fg.disabled : li.color.title }]}>{title}</Text>
        {description && (
          <Text numberOfLines={descriptionLines} style={[text(li.descriptionType), { color: isDisabled ? t.color.fg.disabled : li.color.description }]}>
            {description}
          </Text>
        )}
      </View>
      {typeof end === 'string' ? <Text style={[text(t.type.bodySm), { color: t.color.fg.tertiary }]}>{end}</Text> : end ? <View>{end}</View> : null}
      {hasChevron && (
        <Svg viewBox="0 0 256 256" width={t.size.icon.md} height={t.size.icon.md} fill={t.color.fg.tertiary}>
          <Path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
        </Svg>
      )}
    </>
  );
  const row = { minHeight: li.minHeight, paddingHorizontal: li.paddingX, paddingVertical: li.paddingY, flexDirection: 'row', alignItems: 'center', gap: li.gap, backgroundColor: isSelected ? li.color.bgSelected : 'transparent' } as const;
  if (!onPress) return <View style={row}>{content(false)}</View>;
  return (
    <Press role={hasChevron ? 'link' : 'button'} aria-selected={isSelected} aria-disabled={isDisabled || undefined} disabled={isDisabled} onPress={onPress} style={({ focusVisible }) => [row, focusVisible ? { outlineWidth: t.focusRing.width, outlineOffset: -t.focusRing.width, outlineColor: t.color.border.focus, outlineStyle: 'solid' } : null]}>
      {({ pressed }) => content(pressed && !isDisabled)}
    </Press>
  );
}

/** ListItem 묶음 */
export function List({ children, accessibilityLabel }: { children: ReactNode; accessibilityLabel?: string }) {
  return (
    <View role="list" aria-label={accessibilityLabel}>
      {children}
    </View>
  );
}
