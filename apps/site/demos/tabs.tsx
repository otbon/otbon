'use client';

import { TabPanel, Tabs } from '@otbon/react';

export default function Demo() {
  return (
    <div style={{ width: '100%', maxWidth: 375, background: 'var(--ob-color-bg-surface)' }}>
      <Tabs items={[{ id: 'info', label: '정보' }, { id: 'review', label: '리뷰', count: 128 }, { id: 'qna', label: '문의' }]} accessibilityLabel="상품">
        <TabPanel id="info">
          <p style={{ margin: 0, padding: 'var(--ob-space-lg)' }}>상품 정보</p>
        </TabPanel>
        <TabPanel id="review">
          <p style={{ margin: 0, padding: 'var(--ob-space-lg)' }}>리뷰 128개</p>
        </TabPanel>
        <TabPanel id="qna">
          <p style={{ margin: 0, padding: 'var(--ob-space-lg)' }}>문의</p>
        </TabPanel>
      </Tabs>
    </div>
  );
}
