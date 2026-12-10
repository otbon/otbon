import type { ReactNode } from 'react';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import '@otbon/tokens/css';
import '../themes.css';
import '@otbon/react/styles.css';
import './view.css';
import { ToastProvider } from '@otbon/react';
import { ThemeScript } from '@/components/ThemeScript';
import { ThemeSync } from '@/components/ThemeSync';

/** 화면 템플릿만 그리는 틀(사이트 머리글·메뉴 없음). 문서 쪽 미리보기 iframe이 이 주소를 연다 */
export default function ViewLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeSync />
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
