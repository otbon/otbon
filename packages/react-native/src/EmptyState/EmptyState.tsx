import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { useOtbon } from '../theme';
import { withIcon } from '../utils/icon';

export interface EmptyStateProps {
  icon?: ReactNode;
  image?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

/** 보여 줄 내용이 없을 때. docs/specs/empty-state.md */
export function EmptyState({ icon, image, title, description, action }: EmptyStateProps) {
  const { t, text } = useOtbon();
  const e = t.emptyState;
  return (
    <View style={{ alignItems: 'center', alignSelf: 'center', maxWidth: e.maxWidth, paddingVertical: e.paddingY, paddingHorizontal: t.space.lg }}>
      {image ?? (icon && <View style={{ marginBottom: t.space.md }}>{withIcon(icon, e.icon, e.color.icon)}</View>)}
      <Text role="heading" style={[text(e.titleType), { color: e.color.title, textAlign: 'center' }]}>
        {title}
      </Text>
      {description && <Text style={[text(e.bodyType), { color: e.color.body, textAlign: 'center', marginTop: e.gap }]}>{description}</Text>}
      {action && <View style={{ marginTop: t.space.lg }}>{action}</View>}
    </View>
  );
}
