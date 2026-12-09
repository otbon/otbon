import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme, type TextStyle } from 'react-native';
import defaultThemes from '@otbon/tokens/native';

export type OtbonTokens = typeof defaultThemes.light;
export type OtbonThemes = { light: OtbonTokens; dark: OtbonTokens };
export type OtbonMode = 'light' | 'dark';

/** 글꼴 굵기별 이름. RN은 fontWeight로 정적 글꼴 파일을 고르지 못하는 플랫폼이 있어 굵기마다 이름을 준다(ADR-0005) */
export type OtbonFonts = Partial<Record<'400' | '500' | '600' | '700', string>>;

const DEFAULT_FONTS: Required<OtbonFonts> = {
  '400': 'Pretendard-Regular',
  '500': 'Pretendard-Medium',
  '600': 'Pretendard-SemiBold',
  '700': 'Pretendard-Bold',
};

type TypeToken = { fontSize: number; lineHeight: number; fontWeight: string; letterSpacing: number };

interface OtbonContextValue {
  /** 지금 밝기의 토큰 */
  t: OtbonTokens;
  mode: OtbonMode;
  /** 글자 토큰을 Text 스타일로. weight를 주면 굵기만 바꾼다 */
  text: (type: TypeToken, weight?: string) => TextStyle;
}

const OtbonContext = createContext<OtbonContextValue | null>(null);

export interface OtbonProviderProps {
  /** 테마 CLI가 만든 native 토큰(브랜드). 없으면 기본 테마 */
  themes?: OtbonThemes;
  /** 기본은 기기 설정 */
  mode?: OtbonMode | 'system';
  /** 앱에서 불러온 글꼴 이름. 없으면 Pretendard 정적 글꼴 이름을 쓴다 */
  fonts?: OtbonFonts;
  children?: ReactNode;
}

/** 앱 최상단에 한 번 둔다. 밝기와 토큰을 컴포넌트에 내려준다. docs/adr/0011 */
export function OtbonProvider({ themes = defaultThemes as OtbonThemes, mode = 'system', fonts, children }: OtbonProviderProps) {
  const system = useColorScheme();
  const resolved: OtbonMode = mode === 'system' ? (system === 'dark' ? 'dark' : 'light') : mode;
  const value = useMemo<OtbonContextValue>(() => {
    const families = { ...DEFAULT_FONTS, ...fonts };
    return {
      t: themes[resolved],
      mode: resolved,
      text: (type, weight) => {
        const w = (weight ?? type.fontWeight) as keyof typeof families;
        return {
          fontFamily: families[w] ?? families['400'],
          fontSize: type.fontSize,
          lineHeight: type.lineHeight,
          letterSpacing: type.letterSpacing,
        };
      },
    };
  }, [themes, resolved, fonts]);
  return <OtbonContext.Provider value={value}>{children}</OtbonContext.Provider>;
}

export function useOtbon(): OtbonContextValue {
  const v = useContext(OtbonContext);
  if (!v) throw new Error('[otbon] 앱 최상단에 <OtbonProvider>가 필요합니다.');
  return v;
}
