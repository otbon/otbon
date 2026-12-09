import { MagnifyingGlass } from '@phosphor-icons/react';
import { TextArea, TextField } from '@otbon/react';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: '입력/TextField',
  component: TextField,
  args: { label: '이메일', placeholder: 'example@mail.com', size: 'md', variant: 'outline' },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    variant: { control: 'inline-radio', options: ['outline', 'search'] },
    type: { control: 'select', options: ['text', 'email', 'password', 'tel', 'number', 'url', 'search'] },
  },
  render: (args) => (
    <div style={{ maxWidth: 360 }}>
      <TextField {...args} />
    </div>
  ),
});

export const Default = meta.story({ name: '기본' });

export const Usage = meta.story({
  name: '쓰임',
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 360 }}>
      <TextField label="이메일" type="email" placeholder="example@mail.com" description="로그인할 때 써요" isRequired />
      <TextField label="비밀번호" type="password" size="lg" />
      <TextField label="닉네임" defaultValue="옷본" errorMessage="이미 쓰는 닉네임이에요" maxLength={10} />
      <TextField label="가격" iconEnd="원" inputMode="numeric" defaultValue="12,000" />
      <TextField label="검색" isLabelHidden variant="search" iconStart={<MagnifyingGlass />} placeholder="굿즈 이름으로 찾기" isClearable defaultValue="포토카드" />
      <TextField label="아이디" defaultValue="otbon" isReadOnly description="바꿀 수 없어요" />
      <TextField label="추천인 코드" isDisabled placeholder="없음" />
      <TextArea label="소개" placeholder="좋아하는 것을 적어 주세요" maxLength={100} description="다른 사람에게 보여요" />
    </div>
  ),
});
