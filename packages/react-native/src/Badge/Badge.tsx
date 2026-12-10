import { Text, View } from 'react-native';
import { useOtbon } from '../theme';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

export interface BadgeProps {
  /** label: 연한 면 + 글자 · count: 빨간 숫자 · dot: 점 */
  variant?: 'label' | 'count' | 'dot';
  tone?: BadgeTone;
  count?: number;
  max?: number;
  children?: string;
  /** 아이콘·Avatar 위에 붙일 때 바탕색 테두리 */
  isOutlined?: boolean;
}

/** 상태·분류·새 소식 수. 완전히 둥글고 굵게(토스). docs/specs/badge.md */
export function Badge({ variant = 'label', tone = 'neutral', count, max = 99, children, isOutlined }: BadgeProps) {
  const { t, text } = useOtbon();
  const b = t.badge;
  const ring = isOutlined ? { borderWidth: t.borderWidth['2'], borderColor: t.color.bg.surface } : null;
  if (variant === 'dot') return <View style={[{ width: b.dot, height: b.dot, borderRadius: b.dot, backgroundColor: b.count.bg }, ring]} />;
  if (variant === 'count') {
    if (!count) return null;
    const label = count > max ? `${max}+` : String(count);
    return (
      <View style={[{ minWidth: b.height, height: b.height, paddingHorizontal: label.length > 1 ? b.paddingX : 0, borderRadius: t.radius.full, backgroundColor: b.count.bg, alignItems: 'center', justifyContent: 'center' }, ring]}>
        <Text style={[text(b.type, String(b.count.fontWeight)), { color: b.count.fg }]}>{label}</Text>
      </View>
    );
  }
  const colors: Record<BadgeTone, { bg: string; fg: string }> = {
    neutral: b.neutral,
    accent: b.accent,
    success: { bg: t.color.bg.successSubtle, fg: t.color.fg.success },
    warning: { bg: t.color.bg.warningSubtle, fg: t.color.fg.warning },
    danger: { bg: t.color.bg.dangerSubtle, fg: t.color.fg.danger },
    info: { bg: t.color.bg.infoSubtle, fg: t.color.fg.info },
  };
  const c = colors[tone];
  return (
    <View style={{ alignSelf: 'flex-start', height: b.height, paddingHorizontal: b.paddingX, borderRadius: b.radius, backgroundColor: c.bg, justifyContent: 'center' }}>
      <Text style={[text(b.type, String(b.fontWeight)), { color: c.fg }]}>{children}</Text>
    </View>
  );
}
