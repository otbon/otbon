import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import { DocPage } from '@/components/DocPage';
import { FOUNDATIONS } from '@/lib/nav';
import { cssVar, darkOf, format, leaf, tokens, type Token } from '@/lib/tokens';

export const dynamicParams = false;
export const generateStaticParams = () => FOUNDATIONS.map((f) => ({ slug: f.slug }));

type Slug = (typeof FOUNDATIONS)[number]['slug'];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: FOUNDATIONS.find((f) => f.slug === slug)?.label };
}

const v = (path: string) => `var(${cssVar(path)})`;
// 그림자처럼 긴 값은 줄을 바꾸고, 짧은 값은 한 줄로
const valueStyle = (t: Token): CSSProperties => (t.type === 'shadow' ? { minWidth: 220 } : { whiteSpace: 'nowrap' });

// ── 표 ──────────────────────────────────────────────────────────
function Table({ rows, preview, prefix, dark = false }: { rows: Token[]; preview?: (t: Token) => ReactNode; prefix: string; dark?: boolean }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {preview && <th aria-label="견본" />}
            <th>이름</th>
            <th>{dark ? '라이트' : '값'}</th>
            {dark && <th>다크</th>}
            <th>쓰는 곳</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => {
            const d = dark ? darkOf(t.path) : undefined;
            return (
              <tr key={t.path}>
                {preview && <td style={{ width: 1 }}>{preview(t)}</td>}
                <td style={{ whiteSpace: 'nowrap' }}>
                  <code>{leaf(t.path, prefix)}</code>
                  <div style={{ marginTop: 'var(--ob-space-2xs)', fontSize: 'var(--ob-type-caption-font-size)', color: 'var(--ob-color-fg-tertiary)', fontFamily: 'var(--ob-font-family-mono)' }}>{cssVar(t.path)}</div>
                </td>
                <td style={valueStyle(t)}>{format(t)}</td>
                {dark && <td style={valueStyle(t)}>{d ? format(d) : ''}</td>}
                <td style={{ minWidth: 200, color: 'var(--ob-color-fg-secondary)' }}>{t.description ?? (t.ref ? `${t.ref} 값` : '')}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const Swatch = ({ path }: { path: string }) => (
  <span style={{ display: 'block', width: 40, height: 40, borderRadius: 'var(--ob-radius-control)', background: v(path), boxShadow: `inset 0 0 0 1px var(--ob-color-border-subtle)` }} />
);

function Ramp({ name }: { name: string }) {
  const steps = tokens(`color.${name}`);
  return (
    <div style={{ marginBottom: 'var(--ob-space-lg)' }}>
      <h3 style={{ margin: '0 0 var(--ob-space-xs)', fontSize: 'var(--ob-type-label-lg-font-size)', fontWeight: 'var(--ob-font-weight-semibold)' as CSSProperties['fontWeight'] }}>{name}</h3>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`, borderRadius: 'var(--ob-radius-card)', overflow: 'hidden' }}>
        {steps.map((t) => (
          <div key={t.path} title={`${t.path} ${format(t)}`} style={{ height: 48, background: v(t.path) }} />
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`, marginTop: 'var(--ob-space-2xs)', fontSize: 'var(--ob-type-caption-font-size)', color: 'var(--ob-color-fg-tertiary)' }}>
        {steps.map((t) => (
          <span key={t.path} style={{ textAlign: 'center' }}>
            {leaf(t.path, `color.${name}`)}
          </span>
        ))}
      </div>
    </div>
  );
}

function Section({ id, title, children, note }: { id: string; title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section className="section" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {note && <div className="md">{note}</div>}
      {children}
    </section>
  );
}

// ── 페이지별 내용 ─────────────────────────────────────────────
const PAGES: Record<Slug, { title: string; lead: string; sections: { id: string; title: string; note?: ReactNode; body: ReactNode }[] }> = {
  color: {
    title: '색',
    lead: '화면과 컴포넌트는 역할 이름이 붙은 색(배경·글자·테두리)만 써요. 같은 이름도 테마와 밝기에 따라 다른 색을 가리켜요. 견본은 지금 고른 테마의 색이고, 값은 기본 테마 기준이에요.',
    sections: [
      { id: 'bg', title: '배경', body: <Table rows={tokens('color.bg')} prefix="color.bg" dark preview={(t) => <Swatch path={t.path} />} /> },
      { id: 'fg', title: '글자와 아이콘', body: <Table rows={tokens('color.fg')} prefix="color.fg" dark preview={(t) => <Swatch path={t.path} />} /> },
      { id: 'border', title: '테두리', body: <Table rows={tokens('color.border')} prefix="color.border" dark preview={(t) => <Swatch path={t.path} />} /> },
      {
        id: 'state',
        title: '상태 층',
        note: <p>누를 수 있는 요소에 마우스를 올리거나 누르면, 원래 배경 위에 이 반투명 층을 겹쳐요. 그래서 색마다 hover 색을 따로 두지 않아요.</p>,
        body: <Table rows={tokens('color.state')} prefix="color.state" dark preview={(t) => <Swatch path={t.path} />} />,
      },
      {
        id: 'ramps',
        title: '기본 색 단계',
        note: <p>50부터 950까지, 눈에 보이는 밝기가 고르게 달라지도록 나눴어요. brand는 테마의 브랜드 색으로 만든 단계이고, 입력한 색이 그대로 한 단계에 들어 있어요.</p>,
        body: (
          <>
            {['brand', 'gray', 'red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple'].map((n) => (
              <Ramp key={n} name={n} />
            ))}
          </>
        ),
      },
    ],
  },
  typography: {
    title: '글자',
    lead: '글자 스타일은 크기·굵기·줄 높이·자간을 한 묶음으로 써요. 기본 글꼴은 Pretendard이고, 테마에서 브랜드 글꼴을 앞에 둘 수 있어요.',
    sections: [
      {
        id: 'styles',
        title: '글자 스타일',
        body: (
          <Table
            rows={tokens('type')}
            prefix="type"
            preview={(t) => {
              const n = cssVar(t.path);
              return (
                <span style={{ display: 'block', whiteSpace: 'nowrap', fontSize: `var(${n}-font-size)`, fontWeight: `var(${n}-font-weight)` as CSSProperties['fontWeight'], lineHeight: `var(${n}-line-height)`, letterSpacing: `var(${n}-letter-spacing)` }}>
                  옷본 Aa
                </span>
              );
            }}
          />
        ),
      },
      { id: 'family', title: '글꼴', body: <Table rows={tokens('font.family')} prefix="font.family" /> },
      { id: 'weight', title: '굵기', body: <Table rows={tokens('font-weight')} prefix="font-weight" /> },
    ],
  },
  spacing: {
    title: '간격과 배치',
    lead: '간격은 4의 배수를 기본으로, 이름 붙인 단계만 써요. 화면 배치는 기기 폭에 따른 바깥 여백과 최대 너비로 정해요.',
    sections: [
      {
        id: 'space',
        title: '간격',
        body: <Table rows={tokens('space')} prefix="space" preview={(t) => <span style={{ display: 'block', width: v(t.path), height: 16, borderRadius: 2, background: 'var(--ob-color-bg-accent)' }} />} />,
      },
      { id: 'size', title: '크기', note: <p>버튼·입력 칸 높이는 테마의 밀도(compact·default·comfortable)에 따라 달라져요.</p>, body: <Table rows={tokens('size')} prefix="size" /> },
      { id: 'layout', title: '화면 배치', note: <p>모바일·태블릿·데스크톱마다 바깥 여백과 칸 수가 달라요.</p>, body: <Table rows={tokens('layout')} prefix="layout" /> },
    ],
  },
  shape: {
    title: '모양',
    lead: '모서리는 용도 이름(control, card, sheet …)으로 써요. 실제 숫자는 테마의 모양(sharp·rounded·pill)이 정해요.',
    sections: [
      {
        id: 'radius',
        title: '모서리',
        body: (
          <Table
            rows={tokens('radius').filter((t) => !/^radius\.(\d+|full)$/.test(t.path))}
            prefix="radius"
            preview={(t) => <span style={{ display: 'block', width: 48, height: 40, borderRadius: v(t.path), border: '2px solid var(--ob-color-border-strong)' }} />}
          />
        ),
      },
      { id: 'radius-scale', title: '모서리 단계', body: <Table rows={tokens('radius').filter((t) => /^radius\.(\d+|full)$/.test(t.path))} prefix="radius" /> },
      { id: 'border', title: '테두리 두께', body: <Table rows={tokens('border-width')} prefix="border-width" /> },
    ],
  },
  elevation: {
    title: '높이',
    lead: '그림자는 네 단계뿐이에요. 목록과 카드는 그림자보다 테두리와 면 색으로 나누고, 위로 떠오르는 것(메뉴, 토스트, 시트)에만 그림자를 써요.',
    sections: [
      {
        id: 'shadow',
        title: '그림자',
        body: (
          <Table
            rows={tokens('elevation')}
            prefix="elevation"
            preview={(t) => <span style={{ display: 'block', width: 56, height: 40, borderRadius: 'var(--ob-radius-control)', background: 'var(--ob-color-bg-surface-raised)', boxShadow: v(t.path) }} />}
          />
        ),
      },
      { id: 'z', title: '겹침 순서', body: <Table rows={tokens('z')} prefix="z" /> },
      { id: 'opacity', title: '불투명도', body: <Table rows={tokens('opacity')} prefix="opacity" /> },
    ],
  },
  motion: {
    title: '움직임',
    lead: '움직임은 무언가 바뀌었다는 것을 알려 줄 때만 써요. 기기의 ‘동작 줄이기’ 설정이 켜져 있으면 움직이는 대신 서서히 나타나고 사라져요.',
    sections: [
      { id: 'duration', title: '시간', body: <Table rows={tokens('motion.duration')} prefix="motion.duration" /> },
      { id: 'easing', title: '가속', body: <Table rows={tokens('motion.easing')} prefix="motion.easing" /> },
    ],
  },
};

export default async function Foundation({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug as Slug;
  const page = PAGES[slug];
  return (
    <DocPage eyebrow="기초" title={page.title} lead={<p>{page.lead}</p>} toc={page.sections.map((s) => ({ id: s.id, text: s.title }))} href={`/foundations/${slug}/`}>
      {page.sections.map((s) => (
        <Section key={s.id} id={s.id} title={s.title} note={s.note}>
          {s.body}
        </Section>
      ))}
    </DocPage>
  );
}
