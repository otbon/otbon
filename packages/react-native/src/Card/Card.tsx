import { createContext, useContext, type ReactNode } from 'react';
import { Image, Text, View } from 'react-native';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';

const CardContext = createContext<{ padX: number; isPlain: boolean }>({ padX: 0, isPlain: true });

export interface CardProps {
  /** plain(기본): 상자 없음 · outline · elevated · filled */
  variant?: 'plain' | 'outline' | 'elevated' | 'filled';
  /** 있으면 카드 전체가 버튼(이름은 CardTitle) */
  onPress?: () => void;
  /** 카드 전체를 누를 때 읽을 이름. 없으면 안의 글자를 이어 읽는다 */
  accessibilityLabel?: string;
  padding?: 'none' | 'md' | 'lg';
  children: ReactNode;
}

/** 상품·글 한 덩어리. 기본은 상자 없이 이미지만 둥글게(ADR-0009). docs/specs/card.md */
export function Card({ variant = 'plain', onPress, accessibilityLabel, padding, children }: CardProps) {
  const { t, mode } = useOtbon();
  const c = t.card;
  const box =
    variant === 'outline'
      ? { borderWidth: t.borderWidth['1'], borderColor: c.color.border, backgroundColor: c.color.bg }
      : variant === 'elevated'
        ? { backgroundColor: c.color.bg, boxShadow: c.elevation, ...(mode === 'dark' ? { borderWidth: t.borderWidth['1'], borderColor: c.color.border } : null) }
        : variant === 'filled'
          ? { backgroundColor: t.color.bg.subtle }
          : null;
  const pad = padding ?? (variant === 'plain' ? 'none' : 'md');
  const style = [{ borderRadius: variant === 'plain' ? 0 : c.radius, gap: c.gap, overflow: variant === 'plain' ? 'visible' : 'hidden' } as const, box, pad === 'none' ? null : { paddingBottom: pad === 'lg' ? t.space.xl : c.padding }];
  const ctx = { padX: pad === 'none' ? 0 : pad === 'lg' ? t.space.xl : c.padding, isPlain: variant === 'plain' };
  if (!onPress) return <CardContext.Provider value={ctx}><View style={style}>{children}</View></CardContext.Provider>;
  return (
    <CardContext.Provider value={ctx}>
      <Press role="button" aria-label={accessibilityLabel} onPress={onPress} style={({ focusVisible }) => [style, focusVisible ? { outlineWidth: t.focusRing.width, outlineOffset: t.focusRing.offset, outlineColor: t.color.border.focus, outlineStyle: 'solid' } : null]}>
        {({ pressed }) => <View style={{ gap: c.gap, opacity: pressed ? t.opacity['64'] : 1 }}>{children}</View>}
      </Press>
    </CardContext.Provider>
  );
}

const RATIO = { '1 / 1': 1, '4 / 3': 4 / 3, '16 / 9': 16 / 9, '3 / 4': 3 / 4 } as const;

export interface CardMediaProps {
  src: string;
  alt?: string;
  aspectRatio?: keyof typeof RATIO;
  /** 이미지 위에 겹칠 것(찜 버튼, Badge) */
  children?: ReactNode;
}

export function CardMedia({ src, alt, aspectRatio = '1 / 1', children }: CardMediaProps) {
  const { t } = useOtbon();
  return (
    <View style={{ borderRadius: t.card.mediaRadius, overflow: 'hidden', backgroundColor: t.color.bg.subtle, aspectRatio: RATIO[aspectRatio] }}>
      <Image source={{ uri: src }} alt={alt} accessible={!!alt} aria-label={alt} style={{ width: '100%', height: '100%' }} />
      {children && <View style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}>{children}</View>}
    </View>
  );
}

export function CardBody({ children }: { children: ReactNode }) {
  const { t } = useOtbon();
  const { padX } = useContext(CardContext);
  return <View style={{ gap: t.space.xs, paddingHorizontal: padX }}>{children}</View>;
}

/**
 * 카드 제목. plain 카드는 본문 크기(상품 목록처럼 가격이 굵은 줄), 상자가 있는 카드는 제목 크기.
 * isStrong: plain 카드에서 semibold. 가격 같은 굵은 줄이 없는 글 카드(게시물·공고)에 쓴다
 */
export function CardTitle({ children, numberOfLines = 2, isStrong }: { children: string; numberOfLines?: number; isStrong?: boolean }) {
  const { t, text } = useOtbon();
  const { isPlain } = useContext(CardContext);
  const type = isPlain ? text(t.type.bodySm, isStrong ? String(t.fontWeight.semibold) : undefined) : text(t.type.titleSm);
  return (
    <Text role="heading" numberOfLines={numberOfLines} style={[type, { color: t.color.fg.default }]}>
      {children}
    </Text>
  );
}

export function CardMeta({ children }: { children: ReactNode }) {
  const { t, text } = useOtbon();
  return <Text style={[text(t.type.bodyXs), { color: t.color.fg.tertiary }]}>{children}</Text>;
}
