import postcss from 'postcss';
import type { Plugin } from 'vite';

// 상태 점검표용: [data-hovered] 같은 React Aria 상태 속성 규칙을 복제해
// 감싼 상자의 클래스(.sb-force-hovered 등)만으로도 그 상태가 그려지게 한다. 문서 사이트에만 쓴다.
const STATES = ['hovered', 'pressed', 'focus-visible', 'focus-within'];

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
            // :not(...) 안의 상태는 '그 상태가 아닐 때'라 건드리지 않는다
            const nots: string[] = [];
            const masked = sel.replace(/:not\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, (m) => `\u0000${nots.push(m) - 1}\u0000`);
            if (!masked.includes(attr)) continue;
            // :is([a], [b]) 안에 있으면 그 묶음 전체가 이 상태로 맞는 것으로 보고 묶음을 지운다
            const stripped = masked
              .replace(/:(is|where)\(([^()]*)\)/g, (m, _k, inner) => (inner.includes(attr) ? '' : m))
              .split(attr)
              .join('')
              .replace(/\u0000(\d+)\u0000/g, (_m, i) => nots[Number(i)]);
            extra.push(`.sb-force-${s} ${stripped}`);
          }
        }
        if (extra.length) rule.selectors = [...rule.selectors, ...extra];
      });
      return { code: root.toString(), map: null };
    },
  };
}
