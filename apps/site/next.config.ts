import type { NextConfig } from 'next';

// 정적 사이트로 낸다(out/). 어느 정적 호스팅에도 올릴 수 있다.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
