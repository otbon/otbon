import { useState } from 'react';

/** value가 있으면 그것을, 없으면 안에서 상태를 들고 있는다(React Aria의 제어·비제어 방식과 같다) */
export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void): [T, (v: T) => void] {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  return [
    controlled ? value : inner,
    (v: T) => {
      if (!controlled) setInner(v);
      onChange?.(v);
    },
  ];
}
