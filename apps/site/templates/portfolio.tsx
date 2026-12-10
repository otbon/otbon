'use client';

import { useState } from 'react';
import { Avatar, Button, Card, CardBody, CardMedia, CardMeta, CardTitle, Tabs, TextButton, Timeline } from '@otbon/react';
import { ArrowUpRight, EnvelopeSimple } from '@phosphor-icons/react';
import styles from './portfolio.module.css';

// 작업 이미지 자리(실제 캡처로 바꿔 쓴다)
const shot = (hue: number) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"><rect width="16" height="9" fill="hsl(${hue} 35% 90%)"/><rect x="3" y="2" width="10" height="7" rx=".6" fill="hsl(${hue} 30% 98%)"/><rect x="4" y="3" width="4" height=".7" rx=".35" fill="hsl(${hue} 40% 70%)"/><rect x="4" y="4.3" width="8" height=".5" rx=".25" fill="hsl(${hue} 15% 85%)"/><rect x="4" y="5.2" width="6" height=".5" rx=".25" fill="hsl(${hue} 15% 85%)"/></svg>`)}`;

type Kind = 'web' | 'app' | 'brand';
const WORKS: { id: string; title: string; kind: Kind; client: string; year: string; hue: number }[] = [
  { id: '1', title: '동네 꽃집 주문 사이트', kind: 'web', client: '꽃다발상회', year: '2026', hue: 340 },
  { id: '2', title: '헬스장 출석 앱', kind: 'app', client: '바른몸짐', year: '2026', hue: 150 },
  { id: '3', title: '카페 브랜드 리뉴얼', kind: 'brand', client: '오후세시', year: '2025', hue: 30 },
  { id: '4', title: '학원 수강 신청 관리', kind: 'web', client: '새봄학원', year: '2025', hue: 210 },
  { id: '5', title: '반려동물 산책 기록 앱', kind: 'app', client: '개인 작업', year: '2025', hue: 260 },
  { id: '6', title: '전시 안내 페이지', kind: 'web', client: '작은미술관', year: '2024', hue: 60 },
];
const KIND_LABEL: Record<Kind, string> = { web: '웹', app: '앱', brand: '브랜딩' };

/** 포트폴리오: 소개 → 작업(종류별 탭) → 경력 → 연락 */
export default function Portfolio() {
  const [kind, setKind] = useState<'all' | Kind>('all');
  const works = kind === 'all' ? WORKS : WORKS.filter((w) => w.kind === kind);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.inner}>
          <span className={styles.name}>한지우</span>
          <TextButton variant="neutral" href="#contact">
            연락하기
          </TextButton>
        </div>
      </header>

      <main>
        <section className={`${styles.inner} ${styles.intro}`}>
          <Avatar name="한지우" size="xl" isDecorative />
          <h1 className={styles.title}>작은 가게의 첫 웹사이트와 앱을 만들어요</h1>
          <p className={styles.lead}>프론트엔드 개발자예요. 기획부터 배포까지 혼자 맡아, 사장님이 직접 고칠 수 있는 화면을 남겨요.</p>
          <div className={styles.introActions}>
            <Button iconStart={<EnvelopeSimple />}>작업 문의</Button>
            <Button variant="outline" iconEnd={<ArrowUpRight />}>
              GitHub
            </Button>
          </div>
        </section>

        <section className={`${styles.inner} ${styles.section}`} aria-labelledby="works-title">
          <h2 id="works-title" className={styles.sectionTitle}>
            작업
          </h2>
          <Tabs
            accessibilityLabel="작업 종류"
            variant="scrollable"
            selectedId={kind}
            onChange={(id) => setKind(id as 'all' | Kind)}
            items={[
              { id: 'all', label: '전체', count: WORKS.length },
              ...(Object.keys(KIND_LABEL) as Kind[]).map((k) => ({ id: k, label: KIND_LABEL[k], count: WORKS.filter((w) => w.kind === k).length })),
            ]}
          />
          <ul className={styles.grid}>
            {works.map((w) => (
              <Card key={w.id} as="li" href="#">
                <CardMedia src={shot(w.hue)} alt="" aspectRatio="16 / 9" />
                <CardBody>
                  <CardMeta>
                    {KIND_LABEL[w.kind]} · {w.client} · {w.year}
                  </CardMeta>
                  <CardTitle level={3}>{w.title}</CardTitle>
                </CardBody>
              </Card>
            ))}
          </ul>
        </section>

        <section className={`${styles.narrow} ${styles.section}`} aria-labelledby="career-title">
          <h2 id="career-title" className={styles.sectionTitle}>
            경력
          </h2>
          <Timeline
            label="경력"
            items={[
              { id: '3', title: '프리랜서 개발', description: '작은 가게·학원·스튜디오의 웹과 앱 14건', time: '2024년 3월 ~ 지금' },
              { id: '2', title: '커머스 스타트업 프론트엔드', description: '주문·정산 관리자 화면', time: '2021년 7월 ~ 2024년 2월' },
              { id: '1', title: '웹 에이전시', time: '2019년 1월 ~ 2021년 6월' },
            ]}
          />
        </section>

        <section id="contact" className={`${styles.narrow} ${styles.section} ${styles.contact}`} aria-labelledby="contact-title">
          <h2 id="contact-title" className={styles.sectionTitle}>
            같이 만들어요
          </h2>
          <p className={styles.lead}>만들고 싶은 것과 원하는 일정을 알려 주세요. 이틀 안에 답장해요.</p>
          <Button size="lg" iconStart={<EnvelopeSimple />}>
            jiwoo@example.com
          </Button>
        </section>
      </main>
    </div>
  );
}
