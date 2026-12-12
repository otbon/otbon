// 레시피 문서의 미리보기. 파일 소스가 그대로 '코드'에 보인다(ADR-0015).
'use client';

import type { ComponentType } from 'react';
import BlurHeader from './blur-header';
import Bounce from './bounce';
import Glass from './glass';
import HeroTitle from './hero-title';
import Lift from './lift';
import TextRoll from './text-roll';
import Zoom from './zoom';

const DEMOS: Record<string, ComponentType> = {
  'blur-header': BlurHeader,
  'lift': Lift,
  'zoom': Zoom,
  'hero-title': HeroTitle,
  'text-roll': TextRoll,
  'bounce': Bounce,
  'glass': Glass,
};

export function RecipeDemoView({ slug }: { slug: string }) {
  const Demo = DEMOS[slug];
  return Demo ? <Demo /> : null;
}
