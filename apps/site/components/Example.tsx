'use client';

import type { ReactNode } from 'react';

/** 미리보기 칸. 테마·밝기는 사이트 위쪽에서 바꾼다(겹쳐 뜨는 메뉴·토스트까지 같은 테마가 되도록) */
export function Example({ children, code }: { children: ReactNode; code: ReactNode }) {
  return (
    <figure className="example" aria-label="미리보기">
      <div className="example-stage">{children}</div>
      <figcaption className="example-bar">
        <span>위쪽 팔레트 단추로 브랜드 테마를, 해·달 단추로 밝기를 바꿔 보세요</span>
      </figcaption>
      <div className="example-code">{code}</div>
    </figure>
  );
}
