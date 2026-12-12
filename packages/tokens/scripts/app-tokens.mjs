// 레시피 토큰(recipe.*)은 웹(@otbon/recipes)만 쓴다(ADR-0015). 앱(RN·Flutter)과 DESIGN.md 출력에서는 뺀다.
export const appTokens = (flat) => Object.fromEntries(Object.entries(flat).filter(([k]) => !k.startsWith('recipe.')));
export const appModes = (resolved) => Object.fromEntries(Object.entries(resolved).map(([m, flat]) => [m, appTokens(flat)]));
