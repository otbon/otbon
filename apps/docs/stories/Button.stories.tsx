import { ArrowRight, Plus } from '@phosphor-icons/react';
import { Button } from '@otbon/react';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: '행동/Button',
  component: Button,
  args: { children: '저장', variant: 'primary', size: 'md' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'outline', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'xl'] },
    onPress: { action: 'onPress' },
  },
});

export const Default = meta.story({ name: '기본' });

export const Variants = meta.story({
  name: '변형',
  render: () => (
    <div className="sb-row">
      <Button variant="primary">저장</Button>
      <Button variant="secondary">임시 저장</Button>
      <Button variant="outline">취소</Button>
      <Button variant="ghost">더 보기</Button>
      <Button variant="danger">탈퇴</Button>
    </div>
  ),
});

export const Sizes = meta.story({
  name: '크기',
  render: () => (
    <>
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <div className="sb-row" key={size}>
          <span className="sb-label">{size}</span>
          <Button size={size}>저장</Button>
          <Button size={size} variant="outline" iconStart={<Plus />}>추가</Button>
          <Button size={size} variant="secondary" iconEnd={<ArrowRight />}>다음</Button>
          <Button size={size} isPending>결제</Button>
        </div>
      ))}
    </>
  ),
});

export const FullWidth = meta.story({
  name: '꽉 찬 너비',
  args: { isFullWidth: true, size: 'xl', children: '결제하기' },
  render: (args) => (
    <div style={{ maxWidth: 375 }}>
      <Button {...args} />
    </div>
  ),
});
