import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { IconButton } from '../IconButton/IconButton';
import { CheckCircleIcon, InfoIcon, WarningIcon, WarningTriangleIcon, XIcon } from '../icons/internal';
import { useOtbon } from '../theme';
import { withIcon } from '../utils/icon';

export type BannerTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface BannerProps {
  tone?: BannerTone;
  title: string;
  description?: ReactNode;
  /** 기본은 tone에 맞는 아이콘. false면 없음 */
  icon?: ReactNode | false;
  /** 오른쪽 행동 하나(TextButton) */
  action?: ReactNode;
  onClose?: () => void;
  /** 화면에 나중에 끼워 넣는 안내면 true: 스크린리더가 바로 읽는다 */
  isLive?: boolean;
}

const ICON = { neutral: InfoIcon, info: InfoIcon, success: CheckCircleIcon, warning: WarningTriangleIcon, danger: WarningIcon } as const;

/** 화면 안에 놓이는 안내 상자. 잠깐 뜨는 알림은 Toast. docs/specs/banner.md */
export function Banner({ tone = 'neutral', title, description, icon, action, onClose, isLive }: BannerProps) {
  const { t, text } = useOtbon();
  const b = t.banner;
  const c = b.color[tone];
  const Icon = ICON[tone];
  const lh = b.titleType.lineHeight;
  return (
    <View
      role={isLive ? (tone === 'danger' ? 'alert' : 'status') : undefined}
      aria-live={isLive ? (tone === 'danger' ? 'assertive' : 'polite') : undefined}
      style={{ flexDirection: 'row', alignItems: 'flex-start', gap: b.gap, padding: b.padding, borderRadius: b.radius, backgroundColor: c.bg }}
    >
      {icon !== false && <View style={{ height: lh, justifyContent: 'center' }}>{icon ? withIcon(icon, b.icon, c.icon) : <Icon size={b.icon} color={c.icon} />}</View>}
      <View style={{ flex: 1, gap: t.space['2xs'] }}>
        <Text style={[text(b.titleType), { color: b.color.title }]}>{title}</Text>
        {typeof description === 'string' ? <Text style={[text(b.descriptionType), { color: b.color.description }]}>{description}</Text> : description}
      </View>
      {action && <View style={{ minHeight: lh, justifyContent: 'center' }}>{action}</View>}
      {onClose && (
        <View style={{ marginTop: -t.space.xs, marginRight: -t.space.xs }}>
          <IconButton icon={<XIcon />} accessibilityLabel="닫기" size="sm" onPress={onClose} />
        </View>
      )}
    </View>
  );
}
