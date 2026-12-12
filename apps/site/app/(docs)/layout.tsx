import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import '@otbon/tokens/css';
import '../themes.css';
import '@otbon/react/styles.css';
import '@otbon/recipes/styles.css';
import '../site.css';
import { ToastProvider } from '@otbon/react';
import { SiteHeader } from '@/components/SiteHeader';
import { Sidebar } from '@/components/Sidebar';
import { ThemeScript } from '@/components/ThemeScript';
import { getNav } from '@/lib/nav';
import themes from '@/lib/themes.json';

export const metadata: Metadata = {
  title: { default: '옷본(Otbon) 디자인 시스템', template: '%s · 옷본' },
  description: '본 하나로 여러 벌을 짓듯, 브랜드 값 다섯 개로 웹과 앱 화면에 옷을 입히는 디자인 시스템이에요.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const nav = getNav();
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <a className="skip" href="#content">
          본문으로 건너뛰기
        </a>
        <ToastProvider>
          <SiteHeader nav={nav} themes={themes} />
          <div className="shell">
            <Sidebar nav={nav} />
            {children}
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
