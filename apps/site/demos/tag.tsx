'use client';

import { Tag, TagGroup } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ob-space-xl)', width: '100%', maxWidth: 420 }}>
      <TagGroup label="종류" selectionMode="single" defaultSelectedKeys={['all']} disallowEmptySelection>
        {['전체', '앨범', '포토카드', '시즌그리팅', '인형'].map((t, i) => (
          <Tag key={t} id={i === 0 ? 'all' : t}>
            {t}
          </Tag>
        ))}
      </TagGroup>
      <TagGroup label="관심사" isLabelVisible onRemove={() => {}}>
        <Tag id="a">포카</Tag>
        <Tag id="b">앨범</Tag>
      </TagGroup>
    </div>
  );
}
