import Link from 'next/link';
import { Showcase } from '@/components/Showcase';

const TILES = [
  { href: '/start/', title: '시작하기', text: '설치하고 내 브랜드 입히기' },
  { href: '/foundations/color/', title: '기초', text: '색, 글자, 간격, 모양, 높이, 움직임' },
  { href: '/components/', title: '컴포넌트', text: '웹과 앱이 함께 쓰는 26가지' },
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
            옷본은 옷을 지을 때 대는 종이 본이에요. 본 하나로 원단만 바꿔 여러 벌을 짓듯, 브랜드 값 다섯 개만 바꾸면 같은 화면이 그 서비스의 옷을 입어요. 웹에서도, 앱에서도요.
          </p>
          <div className="hero-actions">
            <Link className="cta" href="/start/">
              시작하기
            </Link>
            <Link className="cta cta-secondary" href="/components/">
              컴포넌트 보기
            </Link>
          </div>
          <p className="hero-hint">위쪽 팔레트 단추로 테마를 바꿔 보세요. 견본이 그 브랜드의 옷으로 갈아입어요.</p>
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
