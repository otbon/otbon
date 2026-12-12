// 버튼 모양 링크, 새 창 링크, 라우터 연결
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button, Card, CardBody, CardTitle, IconButton, RouterProvider } from '../src';
import { expectNoA11yViolations } from './axe';

const Heart = () => <svg viewBox="0 0 256 256" />;

describe('링크', () => {
  it('Button: href면 같은 모양의 <a>, isExternal이면 새 창과 안내 글자', async () => {
    const { container } = render(
      <>
        <Button href="/signup">가입하기</Button>
        <Button href="https://example.com" isExternal variant="outline">
          공식 사이트
        </Button>
      </>,
    );
    const inside = screen.getByRole('link', { name: '가입하기' });
    expect(inside.getAttribute('href')).toBe('/signup');
    expect(inside.getAttribute('target')).toBeNull();
    expect(inside.getAttribute('data-variant')).toBe('primary');
    const outside = screen.getByRole('link', { name: /공식 사이트\s?\(새 창에서 열림\)/ });
    expect(outside.getAttribute('target')).toBe('_blank');
    expect(outside.getAttribute('rel')).toBe('noopener noreferrer');
    await expectNoA11yViolations(container);
  });

  it('IconButton: href면 아이콘 링크, 새 창이면 이름에 더한다', async () => {
    const { container } = render(
      <>
        <IconButton href="/wishlist" icon={<Heart />} accessibilityLabel="찜 목록" />
        <IconButton href="https://map.example.com" isExternal icon={<Heart />} accessibilityLabel="지도" />
      </>,
    );
    expect(screen.getByRole('link', { name: '찜 목록' }).getAttribute('href')).toBe('/wishlist');
    expect(screen.getByRole('link', { name: '지도 (새 창에서 열림)' }).getAttribute('target')).toBe('_blank');
    await expectNoA11yViolations(container);
  });

  it('Card: isExternal로 새 창, onPress로 클릭을 센다', async () => {
    const onPress = vi.fn();
    render(
      <Card href="https://shop.example.com/item/1" isExternal onPress={onPress} variant="outline">
        <CardBody>
          <CardTitle>포토카드 바인더</CardTitle>
        </CardBody>
      </Card>,
    );
    const link = screen.getByRole('link', { name: /포토카드 바인더\s?\(새 창에서 열림\)/ });
    expect(link.getAttribute('target')).toBe('_blank');
    link.addEventListener('click', (e) => e.preventDefault());
    await userEvent.click(link);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('RouterProvider: 안쪽 링크는 페이지를 다시 불러오지 않고 navigate로 옮긴다', async () => {
    const navigate = vi.fn();
    render(
      <RouterProvider navigate={navigate}>
        <Button href="/search">검색</Button>
        <IconButton href="/wishlist" icon={<Heart />} accessibilityLabel="찜 목록" />
        <Button href="https://example.com" isExternal>
          바깥
        </Button>
      </RouterProvider>,
    );
    await userEvent.click(screen.getByRole('link', { name: '검색' }));
    await userEvent.click(screen.getByRole('link', { name: '찜 목록' }));
    expect(navigate.mock.calls.map((c) => c[0])).toEqual(['/search', '/wishlist']);
    // 새 창 링크는 라우터를 거치지 않는다
    const outside = screen.getByRole('link', { name: /바깥/ });
    outside.addEventListener('click', (e) => e.preventDefault());
    await userEvent.click(outside);
    expect(navigate).toHaveBeenCalledTimes(2);
  });
});

describe('CardTitle 굵기', () => {
  it('plain 카드 제목은 기본 regular, isStrong이면 semibold 표시', () => {
    render(
      <>
        <Card>
          <CardBody>
            <CardTitle>상품</CardTitle>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <CardTitle isStrong>게시물</CardTitle>
          </CardBody>
        </Card>
      </>,
    );
    expect(screen.getByRole('heading', { name: '상품' }).getAttribute('data-strong')).toBeNull();
    expect(screen.getByRole('heading', { name: '게시물' }).getAttribute('data-strong')).toBe('true');
  });

  it('Card: data-recipe를 바깥 상자에 그대로 붙인다(@otbon/recipes)', () => {
    const { container } = render(
      <Card data-recipe="lift zoom" href="/p/1">
        <CardBody>
          <CardTitle>모카빵</CardTitle>
        </CardBody>
      </Card>,
    );
    expect(container.querySelector('article')?.getAttribute('data-recipe')).toBe('lift zoom');
  });
});
