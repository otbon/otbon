import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { useOtbon } from '../theme';

export interface TimelineItem {
  id: string;
  title: string;
  description?: ReactNode;
  time?: string;
}

export interface TimelineProps {
  items: TimelineItem[];
  /** newest: 최근이 위. oldest: 처음이 위 */
  order?: 'newest' | 'oldest';
  label?: string;
}

/** 시간 순서로 일어난 일의 기록(배송 조회, 처리 내역). docs/specs/timeline.md */
export function Timeline({ items, order = 'newest', label }: TimelineProps) {
  const { t, text } = useOtbon();
  const tl = t.timeline;
  const latest = order === 'newest' ? 0 : items.length - 1;
  const lh = tl.titleType.lineHeight;
  return (
    <View role="list" aria-label={label}>
      {items.map((item, i) => {
        const isLatest = i === latest;
        const last = i === items.length - 1;
        const name = `${item.title}${isLatest ? ', 최근' : ''}${typeof item.description === 'string' ? `, ${item.description}` : ''}${item.time ? `, ${item.time}` : ''}`;
        return (
          <View key={item.id} role="listitem" accessible aria-label={name} style={{ flexDirection: 'row', gap: tl.gap }}>
            <View style={{ width: tl.dot, alignItems: 'center', paddingTop: (lh - tl.dot) / 2 }}>
              <View style={{ width: tl.dot, height: tl.dot, borderRadius: tl.dot / 2, backgroundColor: isLatest ? tl.color.dotActive : tl.color.dot }} />
              {!last && <View style={{ flex: 1, width: tl.line, marginTop: t.space.xs, backgroundColor: tl.color.line }} />}
            </View>
            <View style={{ flex: 1, gap: t.space['2xs'], paddingBottom: last ? 0 : tl.itemGap }}>
              <Text style={[text(tl.titleType, isLatest ? String(t.fontWeight.semibold) : undefined), { color: isLatest ? tl.color.title : tl.color.titlePast }]}>{item.title}</Text>
              {typeof item.description === 'string' ? <Text style={[text(tl.descriptionType), { color: tl.color.description }]}>{item.description}</Text> : item.description}
              {!!item.time && <Text style={[text(tl.timeType), { color: tl.color.time, fontVariant: ['tabular-nums'] }]}>{item.time}</Text>}
            </View>
          </View>
        );
      })}
    </View>
  );
}
