import { BookmarkSimple, Heart, MagnifyingGlass, X } from '@phosphor-icons/react';
import { IconButton } from '@otbon/react';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: '행동/IconButton',
  component: IconButton,
  args: { icon: <MagnifyingGlass />, accessibilityLabel: '검색', variant: 'ghost', size: 'md' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'outline', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'xl'] },
    icon: { control: false },
  },
});

export const Default = meta.story({ name: '기본' });

export const VariantsAndSizes = meta.story({
  name: '변형과 크기',
  render: () => (
    <>
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <div className="sb-row" key={size}>
          <span className="sb-label">{size}</span>
          {(['primary', 'secondary', 'outline', 'ghost', 'danger'] as const).map((variant) => (
            <IconButton key={variant} size={size} variant={variant} icon={<X />} accessibilityLabel="닫기" />
          ))}
          <IconButton size={size} icon={<X />} accessibilityLabel="닫기" isPending />
        </div>
      ))}
    </>
  ),
});

export const Toggle = meta.story({
  name: '토글',
  render: () => (
    <div className="sb-row">
      <IconButton icon={<Heart />} selectedIcon={<Heart weight="fill" />} accessibilityLabel="찜하기" defaultSelected={false} />
      <IconButton icon={<Heart />} selectedIcon={<Heart weight="fill" />} accessibilityLabel="찜하기" defaultSelected />
      <IconButton icon={<BookmarkSimple />} selectedIcon={<BookmarkSimple weight="fill" />} accessibilityLabel="저장하기" variant="outline" defaultSelected />
    </div>
  ),
});
