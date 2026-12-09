declare const process: { env: { NODE_ENV?: string } } | undefined;

/** 개발 환경 경고용. 번들러가 process.env.NODE_ENV를 바꿔 넣지 않는 환경에서도 깨지지 않게 한다 */
export function isDev(): boolean {
  return typeof process !== 'undefined' && process.env.NODE_ENV !== 'production';
}
