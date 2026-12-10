import { Fragment } from 'react';
import { Linking, Pressable, Text, View } from 'react-native';
import { CaretRightIcon } from '../icons/internal';
import { useOtbon } from '../theme';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  /** 앱 안 이동 */
  onPress?: () => void;
}

export interface BreadcrumbProps {
  /** 맨 위부터 지금 화면까지. 마지막이 지금 화면 */
  items: BreadcrumbItem[];
  label?: string;
}

/** 지금 화면이 어디 아래에 있는지. 앱에서는 드물다(TopBar 뒤로 가기가 먼저). docs/specs/breadcrumb.md */
export function Breadcrumb({ items, label = '현재 위치' }: BreadcrumbProps) {
  const { t, text } = useOtbon();
  const b = t.breadcrumb;
  const type = text(b.type);
  return (
    <View role="navigation" aria-label={label} style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: b.gap }}>
      {items.map((item, i) => {
        const current = i === items.length - 1;
        return (
          <Fragment key={i}>
            {current ? (
              <Text aria-current="page" style={[type, { color: b.color.current, fontWeight: String(t.fontWeight.medium) as never }]}>
                {item.label}
              </Text>
            ) : (
              <Pressable
                role="link"
                aria-label={item.label}
                // 글자 줄이 낮아서 위아래로 누르는 자리를 44까지 넓힌다
                hitSlop={{ top: (t.size.touchMin - b.type.lineHeight) / 2, bottom: (t.size.touchMin - b.type.lineHeight) / 2, left: 4, right: 4 }}
                onPress={() => (item.onPress ? item.onPress() : item.href ? Linking.openURL(item.href) : undefined)}
              >
                {({ pressed }) => <Text style={[type, { color: b.color.link, opacity: pressed ? t.opacity['64'] : 1 }]}>{item.label}</Text>}
              </Pressable>
            )}
            {!current && (
              <View aria-hidden>
                <CaretRightIcon size={b.separator} color={b.color.separator} />
              </View>
            )}
          </Fragment>
        );
      })}
    </View>
  );
}
