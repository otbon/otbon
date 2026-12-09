import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
// 이 프로젝트의 브랜드 토큰. otbon.config.json 을 고치고 npm run otbon:build 로 다시 만든다.
import '../otbon/dist/css/tokens.css';
import '@otbon/react/styles.css';
import './global.css';
import { ToastProvider } from '@otbon/react';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </StrictMode>,
);
