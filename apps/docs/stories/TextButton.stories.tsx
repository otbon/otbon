import { CaretRight } from '@phosphor-icons/react';
import { TextButton } from '@otbon/react';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: '행동/TextButton',
  component: TextButton,
  args: { children: '비밀번호 찾기', variant: 'accent', size: 'md' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['accent', 'neutral'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
});

export const Default = meta.story({ name: '기본' });

export const Usage = meta.story({
  name: '쓰임',
  render: () => (
    <>
      <div className="sb-row">
        <TextButton>비밀번호 찾기</TextButton>
        <TextButton variant="neutral">나중에 하기</TextButton>
        <TextButton size="sm" variant="neutral">로그아웃</TextButton>
        <TextButton href="#" iconEnd={<CaretRight />}>공지 전체 보기</TextButton>
        <TextButton href="https://example.com" isExternal>이용약관</TextButton>
        <TextButton isDisabled>재전송</TextButton>
      </div>
      <p style={{ maxWidth: 360, lineHeight: 1.6 }}>
        가입하면 <TextButton href="#" isInline>서비스 이용약관</TextButton>과 <TextButton href="#" isInline>개인정보 처리방침</TextButton>에 동의한 것으로 본다.
      </p>
    </>
  ),
});
