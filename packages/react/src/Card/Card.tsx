import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';
import { Button } from 'react-aria-components/Button';
import { Link } from 'react-aria-components/Link';
import { cx } from '../utils/cx';
import styles from './Card.module.css';

interface CardAction {
  href?: string;
  onPress?: () => void;
}
const CardContext = createContext<CardAction>({});

export interface CardProps {
  /** plain(기본): 상자 없음 · outline · elevated · filled */
  variant?: 'plain' | 'outline' | 'elevated' | 'filled';
  /** 있으면 카드 전체가 링크(CardTitle이 링크가 되어 카드 전체로 넓어진다) */
  href?: string;
  /** 있으면 카드 전체가 버튼 */
  onPress?: () => void;
  padding?: 'none' | 'md' | 'lg';
  /** 목록 안이면 'li' */
  as?: 'article' | 'li' | 'div';
  children: ReactNode;
  className?: string;
}

/** 관련 내용을 한 덩어리로 묶는 틀. 안쪽은 CardMedia·CardBody·CardTitle로 채운다. docs/specs/card.md */
export function Card({ variant = 'plain', href, onPress, padding = 'lg', as: Tag = 'article', children, className }: CardProps) {
  return (
    <CardContext.Provider value={{ href, onPress }}>
      <Tag className={cx(styles.root, className)} data-variant={variant} data-padding={padding}>
        {children}
      </Tag>
    </CardContext.Provider>
  );
}

export interface CardMediaProps {
  src: string;
  /** 정보가 있는 이미지만. 제목과 같은 내용이면 비운다 */
  alt?: string;
  /** '1 / 1'(기본), '4 / 3', '16 / 9', '3 / 4' */
  aspectRatio?: '1 / 1' | '4 / 3' | '16 / 9' | '3 / 4';
  children?: ReactNode;
}

/** 카드 위 이미지. 비율을 고정해 불러오는 동안 자리가 밀리지 않는다 */
export function CardMedia({ src, alt = '', aspectRatio = '1 / 1', children }: CardMediaProps) {
  return (
    <div className={styles.media} style={{ '--_ratio': aspectRatio } as CSSProperties}>
      <img src={src} alt={alt} loading="lazy" />
      {children}
    </div>
  );
}

export function CardBody({ children }: { children: ReactNode }) {
  return <div className={styles.body}>{children}</div>;
}

export interface CardTitleProps {
  children: ReactNode;
  /** 제목 요소 단계. 목록 화면의 구조에 맞춘다 */
  level?: 2 | 3 | 4;
}

/** 카드 제목. 카드에 href·onPress가 있으면 링크·버튼이 되어 카드 전체를 덮는다 */
export function CardTitle({ children, level = 3 }: CardTitleProps) {
  const { href, onPress } = useContext(CardContext);
  const H = `h${level}` as const;
  let content: ReactNode = children;
  if (href !== undefined) {
    content = (
      <Link href={href} onPress={onPress} className={styles.action}>
        {children}
      </Link>
    );
  } else if (onPress) {
    content = (
      <Button onPress={onPress} className={styles.action}>
        {children}
      </Button>
    );
  }
  return <H className={styles.title}>{content}</H>;
}

/** 가격 아래 위치·시간 같은 작은 회색 글자 */
export function CardMeta({ children }: { children: ReactNode }) {
  return <p className={styles.meta}>{children}</p>;
}
