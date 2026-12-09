'use client';

import { DotsThree, PencilSimple, ShareNetwork, Trash } from '@phosphor-icons/react';
import { useState } from 'react';
import { Button, IconButton, Menu, toast } from '@otbon/react';

export default function Demo() {
  const [view, setView] = useState(new Set(['grid']));
  return (
    <>
      <Menu
        trigger={<IconButton icon={<DotsThree weight="bold" />} accessibilityLabel="더 보기" variant="outline" />}
        label="글 메뉴"
        onAction={(id) => toast.show({ message: `${id} 눌렀어요` })}
        items={[
          { id: '수정', label: '수정', icon: <PencilSimple /> },
          { id: '공유', label: '공유', icon: <ShareNetwork /> },
          { id: 'danger', items: [{ id: '삭제', label: '삭제', icon: <Trash />, isDanger: true }] },
        ]}
      />
      <Menu
        trigger={<Button variant="secondary">보기 방식</Button>}
        label="보기 방식"
        title="보기 방식"
        selectionMode="single"
        selectedKeys={view}
        onSelectionChange={setView}
        items={[
          { id: 'grid', label: '바둑판' },
          { id: 'list', label: '목록' },
          { id: 'map', label: '지도', isDisabled: true },
        ]}
      />
    </>
  );
}
