import { fireEvent, screen } from '@testing-library/react-native';
import { Avatar, AvatarGroup, Badge, Card, CardBody, CardTitle, List, ListItem, Tag, TagGroup } from '../src';
import { renderOb } from './setup';

describe('표시', () => {
  it('Badge count는 넘치면 99+, 0이면 그리지 않는다', async () => {
    await renderOb(<><Badge variant="count" count={128} /><Badge variant="count" count={0} /></>);
    expect(screen.getByText('99+')).toBeTruthy();
    expect(screen.queryByText('0')).toBeNull();
  });
  it('Avatar는 이름으로 읽고, 묶음은 묶음 이름만', async () => {
    await renderOb(<><Avatar name="김옷본" /><AvatarGroup accessibilityLabel="참여자 5명" max={2}>{[<Avatar key="a" name="가" />, <Avatar key="b" name="나" />, <Avatar key="c" name="다" />]}</AvatarGroup></>);
    expect(screen.getByLabelText('김옷본 프로필 사진')).toBeTruthy();
    expect(screen.getByLabelText('참여자 5명')).toBeTruthy();
    expect(screen.getByText('+1')).toBeTruthy();
  });
  it('TagGroup single은 하나만, 지우기 버튼', async () => {
    const onRemove = jest.fn();
    await renderOb(
      <>
        <TagGroup label="정렬" selectionMode="single" defaultSelectedKeys={['a']}>
          <Tag id="a">전체</Tag>
          <Tag id="b">포토카드</Tag>
        </TagGroup>
        <TagGroup label="검색어" onRemove={onRemove}>
          <Tag id="x">포카</Tag>
        </TagGroup>
      </>,
    );
    await fireEvent.press(screen.getByRole('radio', { name: '포토카드' }));
    expect(screen.getByRole('radio', { name: '포토카드' })).toBeChecked();
    expect(screen.getByRole('radio', { name: '전체' })).not.toBeChecked();
    await fireEvent.press(screen.getByRole('button', { name: '삭제' }));
    expect(onRemove).toHaveBeenCalledWith(new Set(['x']));
  });
  it('Card·ListItem 누르기', async () => {
    const onCard = jest.fn();
    const onRow = jest.fn();
    await renderOb(
      <>
        <Card onPress={onCard} accessibilityLabel="응원봉 키링"><CardBody><CardTitle>응원봉 키링</CardTitle></CardBody></Card>
        <List><ListItem title="주문 내역" onPress={onRow} hasChevron /></List>
      </>,
    );
    await fireEvent.press(screen.getByRole('button', { name: '응원봉 키링' }));
    await fireEvent.press(screen.getByRole('link', { name: '주문 내역' }));
    expect(onCard).toHaveBeenCalled();
    expect(onRow).toHaveBeenCalled();
  });
});
