'use client';

import { useEffect, useRef, useState } from 'react';
import { SegmentedControl, TextButton } from '@otbon/react';

const WIDTH = { mobile: 390, tablet: 768, desktop: 1280 } as const;
const HEIGHT = { mobile: 780, tablet: 900, desktop: 900 } as const;
type View = keyof typeof WIDTH;

/** 템플릿 미리보기: 화면 너비를 바꿔 볼 수 있는 iframe. 칸보다 넓으면 줄여 보여 준다 */
export function TemplateFrame({ slug, name, initial }: { slug: string; name: string; initial: View }) {
  const [view, setView] = useState<View>(initial);
  const [room, setRoom] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const src = `/preview/${slug}/`;

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setRoom(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scale = room ? Math.min(1, room / WIDTH[view]) : 1;
  return (
    <figure className="template-frame" data-view={view}>
      <div className="template-bar">
        <SegmentedControl
          label="화면 너비"
          size="sm"
          isFitContent
          value={view}
          onChange={(v) => setView(v as View)}
          items={[
            { id: 'mobile', label: '휴대폰' },
            { id: 'tablet', label: '태블릿' },
            { id: 'desktop', label: '데스크톱' },
          ]}
        />
        <TextButton size="sm" href={src} isExternal>
          새 창으로 보기
        </TextButton>
      </div>
      <div className="template-stage">
        <div ref={stage} className="template-room">
          <div className="template-scaled" style={{ width: WIDTH[view] * scale, height: HEIGHT[view] * scale }}>
            <iframe title={`${name} 템플릿 미리보기`} src={src} style={{ width: WIDTH[view], height: HEIGHT[view], transform: `scale(${scale})` }} />
          </div>
        </div>
      </div>
    </figure>
  );
}
