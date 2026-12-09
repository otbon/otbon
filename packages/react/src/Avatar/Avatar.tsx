import { useEffect, useState, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Avatar.module.css';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps {
  src?: string;
  /** 첫 글자와 대체 글("김옷본 프로필 사진")에 쓴다 */
  name?: string;
  size?: AvatarSize;
  /** 가게·브랜드 로고는 square */
  shape?: 'circle' | 'square';
  /** 바로 옆에 이름이 글자로 있으면 장식으로 숨긴다 */
  isDecorative?: boolean;
  className?: string;
}

/** 기본 아이콘(Phosphor User, fill) */
function UserIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      <path d="M230.93,220a8,8,0,0,1-6.93,4H32a8,8,0,0,1-6.92-12c15.23-26.33,38.7-45.21,66.09-54.16a72,72,0,1,1,73.66,0c27.39,8.95,50.86,27.83,66.09,54.16A8,8,0,0,1,230.93,220Z" />
    </svg>
  );
}

/** 사람·가게를 나타내는 둥근 이미지. 이미지 → 첫 글자 → 아이콘 순으로 대신한다. docs/specs/avatar.md */
export function Avatar({ src, name, size = 'md', shape = 'circle', isDecorative = false, className }: AvatarProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(src ? 'loading' : 'error');
  useEffect(() => setStatus(src ? 'loading' : 'error'), [src]);

  const initial = name?.trim().charAt(0);
  const label = name ? `${name} 프로필 사진` : '프로필 사진';
  const a11y = isDecorative ? { 'aria-hidden': true as const } : { role: 'img', 'aria-label': label };

  let content: ReactNode;
  if (src && status !== 'error') {
    content = (
      <img
        className={styles.image}
        src={src}
        alt=""
        data-loaded={status === 'loaded' || undefined}
        ref={(el) => {
          // 캐시에서 바로 불러와 onLoad가 붙기 전에 끝난 경우
          if (el?.complete && el.naturalWidth > 0 && status !== 'loaded') setStatus('loaded');
        }}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
      />
    );
  } else if (initial) {
    content = initial;
  } else {
    content = <UserIcon />;
  }

  return (
    <span className={cx(styles.root, className)} data-size={size} data-shape={shape} {...a11y}>
      {content}
    </span>
  );
}

export interface AvatarGroupProps {
  /** 보여 줄 Avatar들. max를 넘으면 "+n" */
  children: ReactNode[];
  max?: number;
  size?: Exclude<AvatarSize, 'xl'>;
  /** 묶음 전체 이름("참여자 8명") */
  accessibilityLabel: string;
  className?: string;
}

/** 겹친 Avatar 묶음. 바탕색 테두리로 서로 구분한다 */
export function AvatarGroup({ children, max = 4, size = 'md', accessibilityLabel, className }: AvatarGroupProps) {
  const shown = children.slice(0, max);
  const rest = children.length - shown.length;
  return (
    <span className={cx(styles.group, className)} data-size={size} role="img" aria-label={accessibilityLabel}>
      {shown}
      {rest > 0 && (
        <span className={cx(styles.root, styles.more)} data-size={size} aria-hidden="true">
          +{rest}
        </span>
      )}
    </span>
  );
}
