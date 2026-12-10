"use client";

import {
  Accordion,
  Badge,
  Button,
  Card,
  CardBody,
  TextButton,
} from "@otbon/react";
import { ChartLineUp, Package, Storefront } from "@phosphor-icons/react";
import styles from "./landing.module.css";

const features = [
  {
    icon: <Package />,
    title: "주문을 한곳에서",
    body: "스마트스토어, 자사몰, 인스타그램 주문을 한 화면에 모아 봐요.",
  },
  {
    icon: <Storefront />,
    title: "재고는 저절로",
    body: "팔리면 바로 줄고, 다섯 개 아래로 떨어지면 알려 드려요.",
  },
  {
    icon: <ChartLineUp />,
    title: "매출은 한눈에",
    body: "오늘·이번 주·이번 달 매출과 많이 팔린 상품을 바로 보여 줘요.",
  },
];

const faq = [
  {
    id: "price",
    title: "요금은 얼마예요?",
    content: "한 달 주문 100건까지는 무료예요. 그 뒤로는 월 19,000원이에요.",
  },
  {
    id: "move",
    title: "쓰던 엑셀을 옮길 수 있나요?",
    content: "상품·재고 엑셀 파일을 올리면 그대로 가져와요.",
  },
  {
    id: "stop",
    title: "그만 쓰고 싶으면요?",
    content: "설정에서 언제든 끊을 수 있고, 남은 기간만큼 돌려 드려요.",
  },
];

/** 랜딩: 머리글 → 첫 화면 → 기능 셋 → 숫자 → 자주 묻는 질문 → 마지막 권유 → 바닥글 */
export default function Landing() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.inner}>
          <a className={styles.logo} href="#">
            모아 스토어
          </a>
          <nav className={styles.nav} aria-label="주 메뉴">
            <a href="#features">기능</a>
            <a href="#faq">자주 묻는 질문</a>
          </nav>
          <div className={styles.actions}>
            <TextButton variant="neutral" href="#">
              로그인
            </TextButton>
            <Button size="sm">무료로 시작</Button>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.inner}>
            <div className={styles.heroText}>
              <Badge tone="accent">작은 가게를 위한 주문 관리</Badge>
              <h1 className={styles.title}>
                흩어진 주문을
                <br />한 화면에서
              </h1>
              <p className={styles.lead}>
                판매 채널이 늘어도 할 일은 그대로예요. 주문 확인부터 송장
                입력까지 모아 스토어 하나로 끝내요.
              </p>
              <div className={styles.heroActions}>
                <Button size="lg">무료로 시작</Button>
                <Button size="lg" variant="outline">
                  둘러보기
                </Button>
              </div>
              <p className={styles.note}>카드 등록 없이 바로 써 볼 수 있어요</p>
            </div>
            <div
              className={styles.shot}
              role="img"
              aria-label="모아 스토어 주문 화면"
            >
              <div className={styles.shotBar} />
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={styles.shotRow}>
                  <span />
                  <span />
                  <span />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="features"
          className={styles.section}
          aria-labelledby="features-title"
        >
          <div className={styles.inner}>
            <h2 id="features-title" className={styles.sectionTitle}>
              가게 일이 가벼워져요
            </h2>
            <ul className={styles.features}>
              {features.map((f) => (
                <Card key={f.title} as="li" variant="filled" padding="lg">
                  <CardBody>
                    <span className={styles.featureIcon} aria-hidden="true">
                      {f.icon}
                    </span>
                    <h3 className={styles.featureTitle}>{f.title}</h3>
                    <p className={styles.featureBody}>{f.body}</p>
                  </CardBody>
                </Card>
              ))}
            </ul>
          </div>
        </section>

        <section
          className={styles.section}
          aria-label="숫자로 보는 모아 스토어"
        >
          <div className={styles.inner}>
            <dl className={styles.stats}>
              <div>
                <dt>연결할 수 있는 판매 채널</dt>
                <dd>12개</dd>
              </div>
              <div>
                <dt>주문 한 건 처리 시간</dt>
                <dd>10초</dd>
              </div>
              <div>
                <dt>무료로 쓰는 주문</dt>
                <dd>월 100건</dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          id="faq"
          className={styles.section}
          aria-labelledby="faq-title"
        >
          <div className={styles.narrow}>
            <h2 id="faq-title" className={styles.sectionTitle}>
              자주 묻는 질문
            </h2>
            <Accordion items={faq} headingLevel={3} />
          </div>
        </section>

        <section className={styles.cta}>
          <div className={styles.inner}>
            <h2 className={styles.ctaTitle}>
              오늘 들어온 주문부터 모아 볼까요?
            </h2>
            <Button size="lg">무료로 시작</Button>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.inner}>
          <span>모아 스토어</span>
          <span>문의 help@moa.example</span>
        </div>
      </footer>
    </div>
  );
}
