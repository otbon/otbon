// 사이트 메뉴. 시작하기 · 기초 · 컴포넌트 · 결정 기록 (ADR-0013)
import { getAdrs, getSpecs, SPEC_GROUPS } from './content';

export interface NavLink {
  href: string;
  label: string;
}
export interface NavGroup {
  title?: string;
  links: NavLink[];
}
export interface NavSection {
  key: string;
  label: string;
  href: string;
  groups: NavGroup[];
}

export const FOUNDATIONS = [
  { slug: 'color', label: '색' },
  { slug: 'typography', label: '글자' },
  { slug: 'spacing', label: '간격과 배치' },
  { slug: 'shape', label: '모양' },
  { slug: 'elevation', label: '높이' },
  { slug: 'motion', label: '움직임' },
] as const;

export function getNav(): NavSection[] {
  const specs = getSpecs();
  return [
    {
      key: 'start',
      label: '시작하기',
      href: '/start/',
      groups: [
        {
          links: [
            { href: '/start/', label: '옷본 쓰기' },
            { href: '/theme/', label: '브랜드 테마' },
            { href: '/ai/', label: 'DESIGN.md와 AI 도구' },
          ],
        },
      ],
    },
    {
      key: 'foundations',
      label: '기초',
      href: '/foundations/color/',
      groups: [{ links: FOUNDATIONS.map((f) => ({ href: `/foundations/${f.slug}/`, label: f.label })) }],
    },
    {
      key: 'components',
      label: '컴포넌트',
      href: '/components/',
      groups: [
        { links: [{ href: '/components/', label: '개요' }] },
        ...SPEC_GROUPS.map((g) => ({ title: g, links: specs.filter((s) => s.group === g).map((s) => ({ href: `/components/${s.slug}/`, label: s.name })) })),
      ],
    },
    {
      key: 'decisions',
      label: '결정 기록',
      href: '/decisions/',
      groups: [{ links: [{ href: '/decisions/', label: '개요' }, ...getAdrs().map((a) => ({ href: `/decisions/${a.slug}/`, label: `${a.number} ${a.title}` }))] }],
    },
  ];
}
