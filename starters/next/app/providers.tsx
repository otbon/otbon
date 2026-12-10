'use client';

import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { RouterProvider, ToastProvider } from '@otbon/react';

// RouterProvider: href가 있는 옷본 컴포넌트(Button·Card·ListItem 등)를 누르면 페이지를 다시 불러오지 않고 Next 라우터로 옮긴다
export function Providers({ children }: { children: ReactNode }) {
  const router = useRouter();
  return (
    <RouterProvider navigate={(href) => router.push(href)}>
      <ToastProvider>{children}</ToastProvider>
    </RouterProvider>
  );
}
