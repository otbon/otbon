// 'YYYY-MM-DD' 날짜 계산(시간대에 흔들리지 않게 Date.UTC로만)
export const pad = (n: number) => String(n).padStart(2, '0');
export const toKey = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;
export const parseKey = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return { y, m, d };
};
export const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();
/** 그 달 1일의 요일(0=일) */
export const firstWeekday = (y: number, m: number) => new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
export const todayKey = () => {
  const n = new Date();
  return toKey(n.getFullYear(), n.getMonth() + 1, n.getDate());
};
/** 한 달 칸: 앞 빈칸(null) + 날짜 */
export const monthCells = (y: number, m: number): (string | null)[] => [
  ...Array.from({ length: firstWeekday(y, m) }, () => null),
  ...Array.from({ length: daysIn(y, m) }, (_, i) => toKey(y, m, i + 1)),
];
export const addMonth = (y: number, m: number, delta: number) => {
  const i = y * 12 + (m - 1) + delta;
  return { y: Math.floor(i / 12), m: (i % 12) + 1 };
};
/** "2026년 12월 10일" */
export const formatKorean = (s: string) => {
  const { y, m, d } = parseKey(s);
  return `${y}년 ${m}월 ${d}일`;
};
export const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
