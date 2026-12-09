import axe from 'axe-core';

/** 접근성 위반이 없어야 한다. 색 대비는 jsdom이 그리지 않으므로 토큰 대비 검사(@otbon/tokens)에 맡긴다 */
export async function expectNoA11yViolations(container: Element) {
  const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
  const messages = result.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.html).join(', ')})`);
  if (messages.length) throw new Error(`접근성 위반\n${messages.join('\n')}`);
}
