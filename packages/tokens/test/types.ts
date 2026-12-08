// 생성된 타입이 쓸 만한지 확인하는 컴파일 검사 (실행하지 않는다)
import vars from '../dist/js/index.js';
import { light, dark, type OtbonNativeTokens } from '../dist/native/index.js';

const bg: string = vars.color.bg.surface;
const pad: string = vars.button.size.md.paddingX;
const size: number = light.type.bodyMd.fontSize;
const weight: string = dark.type.titleLg.fontWeight;
const height: number = light.size.control.lg;
const shadow: string = light.elevation['2'];
const theme: OtbonNativeTokens = dark;
// @ts-expect-error 없는 토큰은 오류가 나야 한다
vars.color.bg.nope;

export { bg, pad, size, weight, height, shadow, theme };
