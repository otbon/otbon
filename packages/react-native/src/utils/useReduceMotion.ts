import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/** 기기의 '동작 줄이기' 설정. enabled가 false면 구독하지 않는다 */
export function useReduceMotion(enabled = true) {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled?.().then((r) => alive && setReduce(r));
    const sub = AccessibilityInfo.addEventListener?.('reduceMotionChanged', setReduce);
    return () => {
      alive = false;
      sub?.remove();
    };
  }, [enabled]);
  return reduce;
}
