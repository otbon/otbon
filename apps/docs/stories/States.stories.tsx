import type { ReactNode } from 'react';
import { Heart } from '@phosphor-icons/react';
import { Button, Card, CardBody, CardMedia, CardTitle, Checkbox, IconButton, List, ListItem, Radio, RadioGroup, Select, Switch, Tag, TagGroup, TextButton, TextField } from '@otbon/react';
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

// 입력 묶음: 입력창은 포커스가 안쪽에 있으므로 focus-within으로 고정한다
const INPUT_STATES = [
  ['default', '기본'],
  ['hovered', 'hover'],
  ['pressed', '누름'],
  ['focus', '포커스'],
  ['selected', '선택'],
  ['invalid', '오류'],
  ['disabled', '비활성'],
] as const;
type IState = (typeof INPUT_STATES)[number][0];
const wrap = (s: IState, node: ReactNode) => {
  const cls = s === 'hovered' ? 'sb-force-hovered' : s === 'pressed' ? 'sb-force-pressed' : s === 'focus' ? 'sb-force-focus-within sb-force-focus-visible' : '';
  return cls ? <div className={cls}>{node}</div> : node;
};
const INPUT_ROWS: Array<[string, (s: IState) => ReactNode]> = [
  ['TextField', (s) => (['pressed', 'selected'].includes(s) ? NA : wrap(s, <div style={{ width: 220 }}><TextField label="이메일" isLabelHidden placeholder="example@mail.com" isInvalid={s === 'invalid'} isDisabled={s === 'disabled'} /></div>))],
  ['TextField search', (s) => (['pressed', 'selected', 'invalid'].includes(s) ? NA : wrap(s, <div style={{ width: 220 }}><TextField label="검색" isLabelHidden variant="search" placeholder="굿즈 이름으로 찾기" isDisabled={s === 'disabled'} /></div>))],
  ['Select', (s) => (s === 'selected' ? NA : wrap(s, <div style={{ width: 220 }}><Select label="지역" isLabelHidden options={[{ value: 'a', label: '서울' }]} isInvalid={s === 'invalid'} isDisabled={s === 'disabled'} /></div>))],
  ['Checkbox', (s) => wrap(s, <Checkbox isSelected={s === 'selected' ? true : undefined} defaultSelected={false} isInvalid={s === 'invalid'} isDisabled={s === 'disabled'}>동의</Checkbox>)],
  ['Radio', (s) => (s === 'invalid' ? NA : wrap(s, <RadioGroup label="배송" value={s === 'selected' ? 'a' : null} isDisabled={s === 'disabled'}><Radio value="a">택배</Radio></RadioGroup>))],
  ['Switch', (s) => (s === 'invalid' ? NA : wrap(s, <div style={{ width: 160 }}><Switch isSelected={s === 'selected'} isDisabled={s === 'disabled'}>알림</Switch></div>))],
];

export const Inputs = meta.story({
  name: '입력',
  render: () => (
    <table className="sb-table">
      <thead>
        <tr>
          <th />
          {INPUT_STATES.map(([, label]) => (
            <th key={label} scope="col">{label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {INPUT_ROWS.map(([name, render]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            {INPUT_STATES.map(([s]) => (
              <td key={s}>{render(s)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
});

// 표시 묶음
const DISPLAY_ROWS: Array<[string, (s: State) => ReactNode]> = [
  ['Tag', (s) => (s === 'pending' ? NA : force(s, <TagGroup label="종류" selectionMode="single" selectedKeys={s === 'selected' ? ['a'] : []}><Tag id="a" isDisabled={s === 'disabled'}>포토카드</Tag></TagGroup>))],
  ['Tag 선택+누름', (s) => (s !== 'pressed' ? NA : force(s, <TagGroup label="종류" selectionMode="single" selectedKeys={['a']}><Tag id="a">포토카드</Tag></TagGroup>))],
  ['ListItem', (s) => (s === 'pending' ? NA : force(s, <div style={{ width: 200, border: '1px dashed var(--ob-color-border-default)' }}><List aria-label="설정"><ListItem title="알림 설정" href="#" isSelected={s === 'selected'} isDisabled={s === 'disabled'} /></List></div>))],
  ['Card', (s) => (['pending', 'selected', 'disabled'].includes(s) ? NA : force(s, <div style={{ width: 120 }}><Card href="#"><CardMedia src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E" /><CardBody><CardTitle>시즌 포토카드</CardTitle></CardBody></Card></div>))],
];

export const Display = meta.story({
  name: '표시',
  render: () => (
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
        {DISPLAY_ROWS.map(([name, render]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            {STATES.map(([s]) => (
              <td key={s}>{render(s)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
});
