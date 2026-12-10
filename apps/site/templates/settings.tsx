'use client';

import { useState } from 'react';
import { Avatar, Dialog, List, ListItem, SegmentedControl, Switch, TextButton, toast, TopBar } from '@otbon/react';
import { CaretRight } from '@phosphor-icons/react';
import styles from './settings.module.css';

const chevron = <CaretRight aria-hidden="true" className={styles.chevron} />;

/** 설정: 프로필 → 알림(바로 반영되는 Switch) → 화면 → 계정 → 로그아웃·탈퇴 */
export default function Settings() {
  const [leaving, setLeaving] = useState(false);
  const [logout, setLogout] = useState(false);

  return (
    <div className={styles.page}>
      <TopBar title="설정" start="back" onBack={() => history.back()} />
      <main className={styles.main}>
        <List aria-label="내 정보">
          <ListItem start={<Avatar name="최윤지" size="lg" isDecorative />} title="최윤지" description="yunji@moa.example" end={chevron} href="#" />
        </List>

        <section className={styles.group} aria-labelledby="s-notify">
          <h2 id="s-notify" className={styles.groupTitle}>
            알림
          </h2>
          <div className={styles.switches}>
            <Switch defaultSelected description="출발·도착할 때 알려 드려요" size="lg">
              배송 소식
            </Switch>
            <Switch defaultSelected size="lg">
              찜한 상품 가격 내림
            </Switch>
            <Switch description="할인·이벤트 소식이에요. 언제든 끌 수 있어요" size="lg">
              혜택 알림
            </Switch>
          </div>
        </section>

        <section className={styles.group} aria-labelledby="s-screen">
          <h2 id="s-screen" className={styles.groupTitle}>
            화면
          </h2>
          <div className={styles.row}>
            <SegmentedControl
              label="밝기"
              defaultValue="system"
              items={[
                { id: 'system', label: '기기 설정' },
                { id: 'light', label: '밝게' },
                { id: 'dark', label: '어둡게' },
              ]}
            />
          </div>
          <List aria-label="화면 설정">
            <ListItem title="언어" end={<span className={styles.value}>한국어 {chevron}</span>} href="#" />
          </List>
        </section>

        <section className={styles.group} aria-labelledby="s-account">
          <h2 id="s-account" className={styles.groupTitle}>
            계정
          </h2>
          <List aria-label="계정">
            <ListItem title="비밀번호 바꾸기" end={chevron} href="#" />
            <ListItem title="연결된 계정" end={<span className={styles.value}>카카오 {chevron}</span>} href="#" />
            <ListItem title="결제 수단" end={chevron} href="#" />
          </List>
        </section>

        <section className={styles.group} aria-labelledby="s-info">
          <h2 id="s-info" className={styles.groupTitle}>
            정보
          </h2>
          <List aria-label="정보">
            <ListItem title="이용약관" end={chevron} href="#" />
            <ListItem title="개인정보 처리방침" end={chevron} href="#" />
            <ListItem title="앱 버전" end={<span className={styles.value}>2.4.0</span>} />
          </List>
        </section>

        <div className={styles.footer}>
          <TextButton variant="neutral" onPress={() => setLogout(true)}>
            로그아웃
          </TextButton>
          <TextButton variant="neutral" size="sm" onPress={() => setLeaving(true)}>
            탈퇴하기
          </TextButton>
        </div>
      </main>

      <Dialog
        isOpen={logout}
        onOpenChange={setLogout}
        title="로그아웃할까요?"
        confirmLabel="로그아웃"
        onConfirm={() => {
          toast.show({ message: '로그아웃했어요' });
        }}
      />
      <Dialog
        isOpen={leaving}
        onOpenChange={setLeaving}
        variant="danger"
        title="정말 탈퇴할까요?"
        description="포인트 3,200P와 주문 내역이 모두 사라지고, 되돌릴 수 없어요."
        confirmLabel="탈퇴"
      />
    </div>
  );
}
