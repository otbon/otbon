'use client';

// 저작권 걱정 없는 그러데이션 배경
const photo = (a: string, b: string) => ({ background: `linear-gradient(135deg, ${a}, ${b})` });

export default function Demo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 220px))', gap: 'var(--ob-space-lg)' }}>
      <div style={{ ...photo('#ffd6a5', '#bde0fe'), height: 180, borderRadius: 'var(--ob-radius-card)', display: 'flex', alignItems: 'flex-end', padding: 'var(--ob-space-md)' }}>
        <div data-recipe="glass" style={{ borderRadius: 'var(--ob-radius-control)', padding: 'var(--ob-space-sm) var(--ob-space-md)' }}>
          동네 빵집 리뉴얼
        </div>
      </div>
      <div style={{ ...photo('#1d3557', '#457b9d'), height: 180, borderRadius: 'var(--ob-radius-card)', display: 'flex', alignItems: 'flex-end', padding: 'var(--ob-space-md)' }}>
        <div data-recipe="glass" data-recipe-tone="dark" style={{ borderRadius: 'var(--ob-radius-control)', padding: 'var(--ob-space-sm) var(--ob-space-md)' }}>
          야간 사진전
        </div>
      </div>
    </div>
  );
}
