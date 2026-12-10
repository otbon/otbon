import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconButton } from '../IconButton/IconButton';
import { CaretLeftIcon, XIcon } from '../icons/internal';
import { useOtbon } from '../theme';

export interface TopBarProps {
  title?: string;
  /** default: 제목 가운데 · large: 막대 아래 큰 제목 · transparent: 배경 없음 */
  variant?: 'default' | 'large' | 'transparent';
  start?: 'back' | 'close' | ReactNode;
  /** 뒤로·닫기. 라우터의 뒤로 가기를 넘긴다 */
  onBack?: () => void;
  backLabel?: string;
  end?: ReactNode;
  /** 스크롤되었으면 아래 경계선(화면이 스크롤 위치로 넘긴다) */
  isScrolled?: boolean;
  /** 기기 위쪽 안전 영역(상태 표시줄)을 넣을지. 라우터 머리글 안이면 false */
  withSafeArea?: boolean;
}

/** 화면 맨 위의 막대. 앱은 라우터(Expo Router 등) 머리글 자리에 넣는다. docs/specs/top-bar.md */
export function TopBar({ title, variant = 'default', start, onBack, backLabel = '뒤로 가기', end, isScrolled, withSafeArea = true }: TopBarProps) {
  const { t, text } = useOtbon();
  const insets = useSafeAreaInsets();
  const tb = t.topBar;
  const startNode = start === 'back' ? <IconButton icon={<CaretLeftIcon />} accessibilityLabel={backLabel} size="lg" onPress={onBack} /> : start === 'close' ? <IconButton icon={<XIcon />} accessibilityLabel="닫기" size="lg" onPress={onBack} /> : start;
  const pad = (n: ReactNode) => (typeof n === 'string' || (n && start !== 'back' && start !== 'close') ? { paddingHorizontal: t.layout.margin.mobile - tb.paddingX } : null);
  return (
    <View style={{ paddingTop: withSafeArea ? insets.top : 0, backgroundColor: variant === 'transparent' && !isScrolled ? 'transparent' : tb.color.bg, borderBottomWidth: t.borderWidth['1'], borderBottomColor: isScrolled ? tb.color.border : 'transparent' }}>
      <View style={{ height: tb.height, paddingHorizontal: tb.paddingX, flexDirection: 'row', alignItems: 'center' }}>
        <View style={[{ flex: 1, flexDirection: 'row', justifyContent: 'flex-start' }, pad(startNode)]}>{startNode}</View>
        {title && variant !== 'large' && (
          <Text role="heading" numberOfLines={1} style={[text(tb.titleType), { color: tb.color.fg, flexShrink: 1, textAlign: 'center' }]}>
            {title}
          </Text>
        )}
        <View style={[{ flex: 1, flexDirection: 'row', justifyContent: 'flex-end' }, end && !isIconOnly(end) ? { paddingRight: t.layout.margin.mobile - tb.paddingX } : null]}>{end}</View>
      </View>
      {variant === 'large' && title && (
        <Text role="heading" style={[text(tb.largeTitleType), { color: tb.color.fg, paddingHorizontal: t.layout.margin.mobile, paddingTop: t.space.xs, paddingBottom: t.space.sm }]}>
          {title}
        </Text>
      )}
    </View>
  );
}

const isIconOnly = (n: ReactNode) => !!n && typeof n === 'object' && 'props' in (n as object) && 'accessibilityLabel' in ((n as { props: object }).props ?? {});
