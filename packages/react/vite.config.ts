import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// 라이브러리 빌드: ES 모듈 하나와 CSS 파일 하나(dist/otbon.css).
// 클래스 이름은 'ob-파일이름-클래스'로 고정해서 쓰는 쪽이 필요하면 덮어쓸 수 있게 한다.
export default defineConfig({
  plugins: [react()],
  css: {
    modules: {
      generateScopedName: (local, filename) => {
        const name = filename.split('/').pop()!.replace(/\.module\.css(\?.*)?$/, '');
        return `ob-${name}-${local}`;
      },
    },
  },
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'otbon',
    },
    rolldownOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^react-aria-components($|\/)/, /^@internationalized\/date($|\/)/],
      // 모든 컴포넌트가 상태·이벤트를 쓰므로 Next.js App Router에서 클라이언트 컴포넌트로 읽히게 한다
      output: { banner: "'use client';" },
    },
    sourcemap: true,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['test/setup.ts'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
});
