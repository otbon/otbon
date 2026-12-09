import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Avatar, AvatarGroup, Badge, Card, CardBody, CardMedia, CardMeta, CardTitle, Divider, IconButton, List, ListItem, Tag, TagGroup } from '../src';
import { expectNoA11yViolations } from './axe';

describe('Badge', () => {
  it('숫자는 99를 넘으면 99+, 0이면 그리지 않는다', () => {
    const { container, rerender } = render(<Badge variant="count" count={120} />);
    expect(container.textContent).toBe('99+');
    rerender(<Badge variant="count" count={0} />);
    expect(container.textContent).toBe('');
  });
  it('label은 글자와 색을 가진다', () => {
    render(<Badge tone="success">배송 중</Badge>);
    expect(screen.getByText('배송 중').dataset.tone).toBe('success');
  });
});

describe('TagGroup', () => {
  it('하나만 고르는 필터', async () => {
    const onSelectionChange = vi.fn();
    render(
      <TagGroup label="종류" selectionMode="single" defaultSelectedKeys={['all']} onSelectionChange={onSelectionChange}>
        <Tag id="all">전체</Tag>
        <Tag id="album">앨범</Tag>
      </TagGroup>,
    );
    expect(screen.getByRole('row', { name: '전체' }).getAttribute('aria-selected')).toBe('true');
    await userEvent.click(screen.getByText('앨범'));
    expect([...onSelectionChange.mock.calls.at(-1)![0]]).toEqual(['album']);
  });

  it('입력값 Tag는 지우기 버튼이 있다', async () => {
    const onRemove = vi.fn();
    render(
      <TagGroup label="관심사" onRemove={onRemove}>
        <Tag id="pc">포카</Tag>
      </TagGroup>,
    );
    await userEvent.click(screen.getByRole('button', { name: '삭제 포카' }));
    expect([...onRemove.mock.calls[0][0]]).toEqual(['pc']);
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <TagGroup label="종류" selectionMode="multiple">
        <Tag id="a">앨범</Tag>
        <Tag id="b" isDisabled>인형</Tag>
      </TagGroup>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('Avatar', () => {
  it('이미지가 없으면 첫 글자, 이름이 대체 글', () => {
    render(<Avatar name="김옷본" />);
    const el = screen.getByRole('img', { name: '김옷본 프로필 사진' });
    expect(el.textContent).toBe('김');
  });
  it('이미지를 못 불러오면 첫 글자로 바뀐다', () => {
    const { container } = render(<Avatar name="옷본" src="/missing.png" />);
    fireEvent.error(container.querySelector('img')!);
    expect(container.textContent).toBe('옷');
  });
  it('장식이면 숨긴다', () => {
    const { container } = render(<Avatar name="옷본" isDecorative />);
    expect(container.firstElementChild!.getAttribute('aria-hidden')).toBe('true');
  });
  it('묶음은 넘친 수를 +n으로', () => {
    const { container } = render(
      <AvatarGroup accessibilityLabel="참여자 5명" max={3}>
        {['가', '나', '다', '라', '마'].map((n) => (
          <Avatar key={n} name={n} isDecorative />
        ))}
      </AvatarGroup>,
    );
    expect(container.textContent).toContain('+2');
    expect(screen.getByRole('img', { name: '참여자 5명' })).toBeTruthy();
  });
});

describe('Card', () => {
  it('href가 있으면 제목이 링크가 되고, 안쪽 버튼은 따로 눌린다', async () => {
    const onLike = vi.fn();
    render(
      <Card href="/goods/1">
        <CardMedia src="/a.jpg">
          <IconButton icon={<svg />} accessibilityLabel="찜하기" onPress={onLike} />
        </CardMedia>
        <CardBody>
          <CardTitle>시즌 포토카드</CardTitle>
          <CardMeta>역삼동 · 3분 전</CardMeta>
        </CardBody>
      </Card>,
    );
    expect(screen.getByRole('link', { name: '시즌 포토카드' }).getAttribute('href')).toBe('/goods/1');
    expect(screen.getByRole('heading', { level: 3, name: '시즌 포토카드' })).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: '찜하기' }));
    expect(onLike).toHaveBeenCalled();
  });
  it('onPress면 버튼', async () => {
    const onPress = vi.fn();
    render(
      <Card variant="outline" onPress={onPress}>
        <CardBody>
          <CardTitle>이번 달 주문</CardTitle>
        </CardBody>
      </Card>,
    );
    await userEvent.click(screen.getByRole('button', { name: '이번 달 주문' }));
    expect(onPress).toHaveBeenCalled();
  });
});

describe('ListItem', () => {
  it('href는 링크, onPress는 버튼, 없으면 정보만', async () => {
    const onPress = vi.fn();
    render(
      <List aria-label="설정">
        <ListItem title="알림" href="/settings/notice" />
        <ListItem title="로그아웃" onPress={onPress} />
        <ListItem title="버전" end="1.2.0" />
      </List>,
    );
    expect(screen.getByRole('link', { name: '알림' })).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: '로그아웃' }));
    expect(onPress).toHaveBeenCalled();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        <List aria-label="설정">
          <ListItem title="알림" description="새 댓글과 좋아요" href="#" start={<svg />} />
          <ListItem title="언어" end="한국어" onPress={() => {}} />
        </List>
        <Divider />
        <Divider isSemantic variant="thick" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
