import postcss from 'postcss';
import type { Plugin } from 'vite';

// 상태 점검표용: [data-hovered] 같은 React Aria 상태 속성 규칙을 복제해
// 감싼 상자의 클래스(.sb-force-hovered 등)만으로도 그 상태가 그려지게 한다. 문서 사이트에만 쓴다.
const STATES = ['hovered', 'pressed', 'focus-visible'];

export function forceStates(): Plugin {
  return {
    name: 'otbon-force-states',
    enforce: 'pre',
    transform(code, id) {
      if (!/@otbon\/react\/dist\/otbon\.css|packages\/react\/dist\/otbon\.css/.test(id)) return;
      const root = postcss.parse(code);
      root.walkRules((rule) => {
        const extra: string[] = [];
        for (const sel of rule.selectors) {
          for (const s of STATES) {
            const attr = `[data-${s}]`;
            if (sel.includes(attr)) extra.push(`.sb-force-${s} ${sel.split(attr).join('')}`);
          }
        }
        if (extra.length) rule.selectors = [...rule.selectors, ...extra];
      });
      return { code: root.toString(), map: null };
    },
  };
}
