import { Children, useState, type ReactElement } from 'react';
import { Image, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useOtbon } from '../theme';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps {
  src?: string;
  /** 첫 글자와 대체 글("김옷본 프로필 사진")에 쓴다 */
  name?: string;
  size?: AvatarSize;
  shape?: 'circle' | 'square';
  /** 바로 옆에 이름이 글자로 있으면 장식으로 숨긴다 */
  isDecorative?: boolean;
}

/** 사람·가게 얼굴. 이미지 → 첫 글자 → 사람 아이콘 순으로 보인다. docs/specs/avatar.md */
export function Avatar({ src, name, size = 'md', shape = 'circle', isDecorative }: AvatarProps) {
  const { t, text } = useOtbon();
  const [failed, setFailed] = useState(false);
  const px = t.avatar.size[size];
  const type = size === 'xs' || size === 'sm' ? t.type.labelSm : size === 'lg' ? t.type.titleSm : size === 'xl' ? t.type.titleLg : t.type.labelMd;
  const a11y = isDecorative ? { importantForAccessibility: 'no-hide-descendants' as const, accessibilityElementsHidden: true } : { role: 'img' as const, 'aria-label': name ? `${name} 프로필 사진` : '프로필 사진' };
  return (
    <View {...a11y} style={{ width: px, height: px, borderRadius: shape === 'circle' ? px / 2 : t.radius.thumbnail, backgroundColor: t.avatar.color.bg, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', borderWidth: t.borderWidth['1'], borderColor: t.avatar.color.border }}>
      {src && !failed ? (
        <Image source={{ uri: src }} style={{ width: '100%', height: '100%' }} onError={() => setFailed(true)} />
      ) : name ? (
        <Text style={[text(type, String(t.fontWeight.semibold)), { color: t.avatar.color.fg }]}>{name.trim().charAt(0)}</Text>
      ) : (
        <Svg viewBox="0 0 256 256" width={px * 0.6} height={px * 0.6} fill={t.avatar.color.fg}>
          <Path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" />
        </Svg>
      )}
    </View>
  );
}

export interface AvatarGroupProps {
  children: ReactElement<AvatarProps>[];
  max?: number;
  size?: Exclude<AvatarSize, 'xl'>;
  /** 묶음 전체 이름("참여자 8명") */
  accessibilityLabel: string;
}

/** 겹친 Avatar 묶음. 넘치면 "+n". 각 Avatar는 장식, 묶음 이름만 읽는다 */
export function AvatarGroup({ children, max = 4, size = 'sm', accessibilityLabel }: AvatarGroupProps) {
  const { t, text } = useOtbon();
  const px = t.avatar.size[size];
  const items = Children.toArray(children) as ReactElement<AvatarProps>[];
  const shown = items.slice(0, max);
  const rest = items.length - shown.length;
  const ring = { borderWidth: t.borderWidth['2'], borderColor: t.avatar.color.ring, borderRadius: px };
  return (
    <View role="img" aria-label={accessibilityLabel} style={{ flexDirection: 'row' }}>
      {shown.map((a, i) => (
        <View key={i} style={[ring, { marginLeft: i === 0 ? 0 : -px / 4 }]} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          <Avatar {...a.props} size={size} isDecorative />
        </View>
      ))}
      {rest > 0 && (
        <View style={[ring, { marginLeft: -px / 4 }]}>
          <View style={{ width: px, height: px, borderRadius: px, backgroundColor: t.avatar.color.bg, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={[text(t.type.labelSm), { color: t.avatar.color.fg }]}>+{rest}</Text>
          </View>
        </View>
      )}
    </View>
  );
}
