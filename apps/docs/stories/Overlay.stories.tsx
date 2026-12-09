import { DotsThree, Heart, PencilSimple, ShareNetwork, Trash, Bell, Gear } from '@phosphor-icons/react';
import { useState } from 'react';
import { BottomSheet, Button, Checkbox, CheckboxGroup, IconButton, List, ListItem, Menu, Tooltip } from '@otbon/react';
import preview from '../.storybook/preview';

const meta = preview.meta({ title: '겹침/모음', parameters: { controls: { disable: true } } });

export const TooltipStory = meta.story({
  name: 'Tooltip',
  render: () => (
    <>
      <p className="sb-note">마우스를 올리면 0.2초 뒤, Tab으로 포커스하면 바로 뜬다. 하나가 뜬 뒤 옆 버튼으로 옮기면 바로 바뀐다.</p>
      <div className="sb-row">
        <Tooltip content="찜하기">
          <IconButton icon={<Heart />} accessibilityLabel="찜하기" />
        </Tooltip>
        <Tooltip content="알림">
          <IconButton icon={<Bell />} accessibilityLabel="알림" />
        </Tooltip>
        <Tooltip content="설정" placement="bottom">
          <IconButton icon={<Gear />} accessibilityLabel="설정" />
        </Tooltip>
        <Tooltip content="한 줄을 넘는 설명은 최대 280px에서 줄을 바꾼다. 긴 안내는 Tooltip 대신 화면 안 도움말로">
          <Button variant="secondary">긴 설명</Button>
        </Tooltip>
      </div>
    </>
  ),
});

const postItems = [
  { id: 'edit', label: '수정', icon: <PencilSimple /> },
  { id: 'share', label: '공유', icon: <ShareNetwork /> },
  { id: 'danger', items: [{ id: 'delete', label: '삭제', icon: <Trash />, isDanger: true }] },
];

function ViewMenu() {
  const [keys, setKeys] = useState(new Set(['grid']));
  return (
    <Menu
      trigger={<Button variant="secondary">보기 방식</Button>}
      label="보기 방식"
      title="보기 방식"
      selectionMode="single"
      selectedKeys={keys}
      onSelectionChange={setKeys}
      items={[
        { id: 'grid', label: '바둑판' },
        { id: 'list', label: '목록' },
        { id: 'map', label: '지도', isDisabled: true },
      ]}
    />
  );
}

export const MenuStory = meta.story({
  name: 'Menu',
  render: () => (
    <>
      <p className="sb-note">600px보다 좁은 화면(툴바의 뷰포트를 모바일로)에서는 같은 메뉴가 BottomSheet로 열린다.</p>
      <div className="sb-row">
        <Menu trigger={<IconButton icon={<DotsThree weight="bold" />} accessibilityLabel="더 보기" />} label="글 메뉴" items={postItems} onAction={() => {}} />
        <ViewMenu />
        <Menu
          trigger={<Button variant="secondary">정렬</Button>}
          label="정렬"
          placement="bottom end"
          items={[
            { id: 'a', title: '기본', items: [{ id: 'new', label: '최신순' }, { id: 'pop', label: '인기순' }] },
            { id: 'b', title: '가격', items: [{ id: 'low', label: '낮은 가격순', end: '⌘L' }, { id: 'high', label: '높은 가격순', end: '⌘H' }] },
          ]}
        />
      </div>
    </>
  ),
});

function SheetDemo({ label, ...props }: Partial<React.ComponentProps<typeof BottomSheet>> & { label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onPress={() => setOpen(true)}>{label}</Button>
      <BottomSheet isOpen={open} onOpenChange={setOpen} {...props} />
    </>
  );
}

export const BottomSheetStory = meta.story({
  name: 'BottomSheet',
  render: () => (
    <>
      <p className="sb-note">손잡이·제목 줄을 아래로 끌면(1/3 이상 또는 빠르게) 닫힌다. 손잡이를 누르거나 뒤를 눌러도 닫힌다.</p>
      <div className="sb-row">
        <SheetDemo label="선택지 목록" title="정렬">
          <List>
            {['최신순', '인기순', '낮은 가격순', '높은 가격순'].map((t) => (
              <ListItem key={t} title={t} onPress={() => {}} />
            ))}
          </List>
        </SheetDemo>
        <SheetDemo
          label="필터 + 하단 버튼"
          title="필터"
          showClose
          isDismissable={false}
          footer={
            <>
              <Button variant="secondary" size="lg">초기화</Button>
              <Button size="lg">적용</Button>
            </>
          }
        >
          <CheckboxGroup label="상태">
            <Checkbox value="new">새 상품</Checkbox>
            <Checkbox value="used">중고</Checkbox>
            <Checkbox value="sale">할인 중</Checkbox>
          </CheckboxGroup>
        </SheetDemo>
        <SheetDemo label="긴 내용(full)" title="이용 약관" height="full">
          {Array.from({ length: 30 }, (_, i) => (
            <p key={i}>{i + 1}. 굿즈 거래와 정보 공유에 관한 조항이 이어진다.</p>
          ))}
        </SheetDemo>
      </div>
    </>
  ),
});
