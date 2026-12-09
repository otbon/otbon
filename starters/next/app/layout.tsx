import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
// 이 프로젝트의 브랜드 토큰. otbon.config.json 을 고치고 npm run otbon:build 로 다시 만든다.
import '../otbon/dist/css/tokens.css';
import '@otbon/react/styles.css';
import './global.css';
import { Providers } from './providers';

export const metadata: Metadata = { title: 'my-app' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
