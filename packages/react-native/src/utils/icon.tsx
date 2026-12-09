import { cloneElement, isValidElement, type ReactNode } from 'react';

/**
 * 쓰는 쪽이 넘긴 아이콘(Phosphor RN·@otbon/icons처럼 size·color props를 받는 요소)에 크기와 색을 넣는다.
 * 쓰는 쪽이 이미 준 값은 그대로 둔다. 웹의 currentColor·1em에 해당한다.
 */
export function withIcon(node: ReactNode, size: number, color: string): ReactNode {
  if (!isValidElement<{ size?: number; color?: string }>(node)) return node;
  return cloneElement(node, { size: node.props.size ?? size, color: node.props.color ?? color });
}
