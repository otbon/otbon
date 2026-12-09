import { Spinner } from '@otbon/react';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: '피드백/Spinner',
  component: Spinner,
  args: { size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
});

export const Default = meta.story({ name: '기본' });

export const Sizes = meta.story({
  name: '크기',
  render: () => (
    <div className="sb-row">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  ),
});
