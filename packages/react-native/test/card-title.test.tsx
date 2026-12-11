import { StyleSheet } from 'react-native';
import { screen } from '@testing-library/react-native';
import { Card, CardBody, CardMeta, CardTitle } from '../src';
import { renderOb } from './setup';

const style = (name: string) => StyleSheet.flatten(screen.getByText(name).props.style);

describe('Card 글자(웹과 같다)', () => {
  it('plain은 본문 14·regular, isStrong은 semibold, 상자 카드는 제목 16, 메타 13', async () => {
    await renderOb(
      <>
        <Card>
          <CardBody>
            <CardTitle>상품</CardTitle>
            <CardMeta>메타</CardMeta>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <CardTitle isStrong>게시물</CardTitle>
          </CardBody>
        </Card>
        <Card variant="outline">
          <CardBody>
            <CardTitle>상자</CardTitle>
          </CardBody>
        </Card>
      </>,
    );
    expect(style('상품').fontSize).toBe(14);
    expect(style('게시물').fontSize).toBe(14);
    expect(style('게시물').fontFamily).not.toBe(style('상품').fontFamily);
    expect(style('상자').fontSize).toBe(16);
    expect(style('메타').fontSize).toBe(13);
  });
});
