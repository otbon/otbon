import Link from 'next/link';
import { Showcase } from '@/components/Showcase';

const TILES = [
  { href: '/start/', title: '시작하기', text: '구조, 설치, 브랜드 바꾸기' },
  { href: '/foundations/color/', title: '기초', text: '색, 글자, 간격, 모양, 높이, 움직임' },
  { href: '/components/', title: '컴포넌트', text: '웹·앱 공용 스펙 26개와 미리보기' },
  { href: '/decisions/', title: '결정 기록', text: '왜 이렇게 정했는지' },
];

export default function Home() {
  return (
    <main className="main home" id="content">
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">옷본 · Otbon</p>
          <h1 className="hero-title">
            본은 하나,
            <br />
            옷은 여러 벌.
          </h1>
          <p className="lead">
            웹과 앱이 함께 쓰는 디자인 시스템. 브랜드 색·회색 온도·글꼴·모서리·밀도, 값 다섯 개만 바꾸면 같은 컴포넌트가 그 서비스의 모양이 된다. 값은 국내 서비스를 직접 재서 정했다.
          </p>
          <div className="hero-actions">
            <Link className="cta" href="/start/">
              시작하기
            </Link>
            <Link className="cta cta-secondary" href="/components/">
              컴포넌트 보기
            </Link>
          </div>
          <p className="hero-hint">위쪽 팔레트 단추로 브랜드 테마를 바꿔 보세요. 오른쪽 견본이 바로 바뀐다.</p>
        </div>
        <Showcase />
      </section>
      <ul className="grid home-grid">
        {TILES.map((t) => (
          <li key={t.href}>
            <Link className="tile" href={t.href}>
              <strong>{t.title}</strong>
              <span>{t.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
