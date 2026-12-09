import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox, CheckboxGroup, Radio, RadioGroup, Select, Switch, TextArea, TextField } from '../src';
import { expectNoA11yViolations } from './axe';

describe('TextField', () => {
  it('라벨로 찾을 수 있고 입력하면 onChange', async () => {
    const onChange = vi.fn();
    render(<TextField label="이메일" type="email" onChange={onChange} />);
    const input = screen.getByRole('textbox', { name: '이메일' });
    expect(input.getAttribute('type')).toBe('email');
    await userEvent.type(input, 'a@b');
    expect(onChange).toHaveBeenLastCalledWith('a@b');
  });

  it('도움말은 설명으로 연결되고, 오류가 있으면 오류 문구가 대신한다', () => {
    const { rerender } = render(<TextField label="닉네임" description="2~10자" />);
    expect(screen.getByRole('textbox', { name: '닉네임' }).getAttribute('aria-describedby')).toBeTruthy();
    expect(screen.getByText('2~10자')).toBeTruthy();
    rerender(<TextField label="닉네임" description="2~10자" errorMessage="이미 쓰는 닉네임이에요" />);
    const input = screen.getByRole('textbox');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    const describedBy = input.getAttribute('aria-describedby')!.split(' ');
    const texts = describedBy.map((id) => document.getElementById(id)?.textContent);
    expect(texts.join(' ')).toContain('이미 쓰는 닉네임이에요');
  });

  it('필수면 required, 라벨에 * 표시', () => {
    render(<TextField label="이름" isRequired />);
    const input = screen.getByRole('textbox', { name: /이름/ });
    expect(input.hasAttribute('required') || input.getAttribute('aria-required') === 'true').toBe(true);
  });

  it('지우기 버튼은 값을 비운다', async () => {
    render(<TextField label="검색" variant="search" isClearable defaultValue="포토카드" />);
    await userEvent.click(screen.getByRole('textbox'));
    await userEvent.click(screen.getByRole('button', { name: '지우기' }));
    expect((screen.getByRole('textbox') as HTMLInputElement).value).toBe('');
  });

  it('비밀번호 보기 버튼', async () => {
    render(<TextField label="비밀번호" type="password" />);
    const toggle = screen.getByRole('button', { name: '비밀번호 보기' });
    expect(screen.getByLabelText('비밀번호').getAttribute('type')).toBe('password');
    await userEvent.click(toggle);
    expect(screen.getByLabelText('비밀번호').getAttribute('type')).toBe('text');
  });

  it('글자 수를 보인다', async () => {
    render(<TextField label="제목" maxLength={20} defaultValue="안녕" />);
    expect(screen.getByText('2/20')).toBeTruthy();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        <TextField label="이메일" description="로그인에 써요" />
        <TextField label="닉네임" errorMessage="이미 쓰는 닉네임이에요" isRequired />
        <TextField label="검색" isLabelHidden variant="search" />
        <TextArea label="소개" maxLength={100} />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('TextArea', () => {
  it('여러 줄 입력, 글자 수가 넘어도 지우지 않는다', async () => {
    render(<TextArea label="후기" maxLength={3} />);
    const box = screen.getByRole('textbox', { name: '후기' });
    expect(box.tagName).toBe('TEXTAREA');
    await userEvent.type(box, '가나다라');
    expect((box as HTMLTextAreaElement).value).toBe('가나다라');
    expect(screen.getByText('4/3').hasAttribute('data-over')).toBe(true);
  });
});

describe('Checkbox', () => {
  it('라벨을 눌러도 켜진다', async () => {
    const onChange = vi.fn();
    render(<Checkbox onChange={onChange}>약관에 동의</Checkbox>);
    await userEvent.click(screen.getByText('약관에 동의'));
    expect(onChange).toHaveBeenCalledWith(true);
    expect((screen.getByRole('checkbox', { name: '약관에 동의' }) as HTMLInputElement).checked).toBe(true);
  });

  it('일부 선택', () => {
    render(<Checkbox isIndeterminate>전체 선택</Checkbox>);
    expect((screen.getByRole('checkbox') as HTMLInputElement).indeterminate).toBe(true);
  });

  it('묶음: 값 배열', async () => {
    function Group() {
      const [v, setV] = useState<string[]>([]);
      return (
        <>
          <CheckboxGroup label="관심사" value={v} onChange={setV}>
            <Checkbox value="album">앨범</Checkbox>
            <Checkbox value="photo">포토카드</Checkbox>
          </CheckboxGroup>
          <output>{v.join(',')}</output>
        </>
      );
    }
    render(<Group />);
    const group = screen.getByRole('group', { name: '관심사' });
    await userEvent.click(within(group).getByText('포토카드'));
    expect(screen.getByRole('status').textContent).toBe('photo');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        <Checkbox description="마케팅 문자를 받아요">혜택 알림</Checkbox>
        <Checkbox isDisabled defaultSelected>비활성</Checkbox>
        <CheckboxGroup label="관심사" errorMessage="하나 이상 골라 주세요">
          <Checkbox value="a">앨범</Checkbox>
        </CheckboxGroup>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('RadioGroup', () => {
  it('하나만 고르고 방향키로 옮긴다', async () => {
    const onChange = vi.fn();
    render(
      <RadioGroup label="배송 방법" onChange={onChange}>
        <Radio value="normal">일반 배송</Radio>
        <Radio value="fast">빠른 배송</Radio>
      </RadioGroup>,
    );
    await userEvent.click(screen.getByText('일반 배송'));
    expect(onChange).toHaveBeenLastCalledWith('normal');
    await userEvent.keyboard('{ArrowDown}');
    expect(onChange).toHaveBeenLastCalledWith('fast');
    expect((screen.getByRole('radio', { name: '빠른 배송' }) as HTMLInputElement).checked).toBe(true);
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <RadioGroup label="배송 방법" defaultValue="normal" description="주문 뒤에도 바꿀 수 있어요">
        <Radio value="normal" description="2~3일, 무료">일반 배송</Radio>
        <Radio value="fast">빠른 배송</Radio>
      </RadioGroup>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('Switch', () => {
  it('켜고 끈다', async () => {
    const onChange = vi.fn();
    render(<Switch onChange={onChange}>알림 받기</Switch>);
    const sw = screen.getByRole('switch', { name: '알림 받기' });
    await userEvent.click(sw);
    expect(onChange).toHaveBeenCalledWith(true);
    expect((sw as HTMLInputElement).checked).toBe(true);
  });

  it('처리 중이면 바뀌지 않는다', async () => {
    const onChange = vi.fn();
    render(<Switch isPending defaultSelected onChange={onChange}>알림 받기</Switch>);
    await userEvent.click(screen.getByRole('switch'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        <Switch description="새 댓글을 알려 드려요">알림</Switch>
        <Switch size="lg" isDisabled>야간 알림</Switch>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('Select', () => {
  const options = [
    { value: 'seoul', label: '서울' },
    { value: 'busan', label: '부산' },
    { value: 'jeju', label: '제주', isDisabled: true },
  ];

  it('열고 고르면 닫히고 값이 바뀐다', async () => {
    const onChange = vi.fn();
    render(<Select label="지역" options={options} onChange={onChange} />);
    const trigger = screen.getByRole('button', { name: /지역/ });
    expect(trigger.textContent).toContain('선택해 주세요');
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole('option', { name: '부산' }));
    expect(onChange).toHaveBeenCalledWith('busan');
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(trigger.textContent).toContain('부산');
  });

  it('선택 안 함', async () => {
    const onChange = vi.fn();
    render(<Select label="지역" options={options} defaultValue="seoul" allowEmpty onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: /지역/ }));
    await userEvent.click(await screen.findByRole('option', { name: '선택 안 함' }));
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Select label="지역" options={options} description="배송지 기준" />);
    await expectNoA11yViolations(container);
  });
});
