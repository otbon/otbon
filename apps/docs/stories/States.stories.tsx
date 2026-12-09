import type { ReactNode } from 'react';
import { Heart } from '@phosphor-icons/react';
import { Button, IconButton, TextButton } from '@otbon/react';
import preview from '../.storybook/preview';

// 컴포넌트×상태 점검표. hover·누름·포커스는 감싼 상자의 클래스로 고정해 그린다(.storybook/force-states.ts).
const STATES = [
  ['default', '기본'],
  ['hovered', 'hover'],
  ['pressed', '누름'],
  ['focus-visible', '키보드 포커스'],
  ['selected', '선택'],
  ['disabled', '비활성'],
  ['pending', '처리 중'],
] as const;
type State = (typeof STATES)[number][0];

const NA = <span className="sb-na">—</span>;
const force = (s: State, node: ReactNode) => (['hovered', 'pressed', 'focus-visible'].includes(s) ? <div className={`sb-force-${s}`}>{node}</div> : node);

const ROWS: Array<[string, (s: State) => ReactNode]> = [
  ...(['primary', 'secondary', 'outline', 'ghost', 'danger'] as const).map(
    (v) => [`Button ${v}`, (s: State) => (s === 'selected' ? NA : force(s, <Button variant={v} isDisabled={s === 'disabled'} isPending={s === 'pending'}>저장하기</Button>))] as [string, (s: State) => ReactNode],
  ),
  ['IconButton 토글', (s) => (s === 'pending' ? NA : force(s, <IconButton icon={<Heart />} selectedIcon={<Heart weight="fill" />} accessibilityLabel="찜하기" isSelected={s === 'selected'} onChange={() => {}} isDisabled={s === 'disabled'} />))],
  ['IconButton outline', (s) => (s === 'selected' ? NA : force(s, <IconButton variant="outline" icon={<Heart />} accessibilityLabel="찜하기" isDisabled={s === 'disabled'} isPending={s === 'pending'} />))],
  ['TextButton', (s) => (['selected', 'pending'].includes(s) ? NA : force(s, <TextButton isDisabled={s === 'disabled'}>비밀번호 찾기</TextButton>))],
  ['TextButton neutral', (s) => (['selected', 'pending'].includes(s) ? NA : force(s, <TextButton variant="neutral" isDisabled={s === 'disabled'}>더보기</TextButton>))],
];

const meta = preview.meta({ title: '점검/상태 점검표', parameters: { controls: { disable: true } } });

export const Actions = meta.story({
  name: '행동',
  render: () => (
    <>
      <p className="sb-note">상태를 고정해 그린 점검표. 실제 hover는 마우스 기기에서만 나온다. 기준: docs/specs/README.md '상태를 그리는 법'</p>
      <table className="sb-table">
        <thead>
          <tr>
            <th />
            {STATES.map(([, label]) => (
              <th key={label} scope="col">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([name, render]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {STATES.map(([s]) => (
                <td key={s}>{render(s)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  ),
});
