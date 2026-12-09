import { useEffect, useState } from 'react';

/**
 * 화면 키보드가 화면 아래를 가린 높이(px). 키보드가 없거나 알 수 없으면 0.
 * 모바일 브라우저는 키보드가 올라와도 position: fixed 의 아래 기준을 옮기지 않으므로 visualViewport로 잰다.
 */
export function useKeyboardInset() {
  const [inset, setInset] = useState(0);
  useEffect(() => {
    const vv = typeof window === 'undefined' ? undefined : window.visualViewport;
    if (!vv) return;
    const update = () => {
      // 손가락으로 확대한 상태에서는 보이는 영역이 줄어도 키보드가 아니다
      if (Math.abs(vv.scale - 1) > 0.01) return setInset(0);
      setInset(Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)));
    };
    update();
    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);
    return () => {
      vv.removeEventListener('resize', update);
      vv.removeEventListener('scroll', update);
    };
  }, []);
  return inset;
}
