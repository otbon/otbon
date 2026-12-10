'use client';

import { useState, type FormEvent } from 'react';
import { Button, TextButton, TextField } from '@otbon/react';
import styles from './login.module.css';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function check(email: string, password: string) {
  return {
    email: !email ? '이메일을 입력해 주세요' : !EMAIL.test(email) ? '이메일 형식이 아니에요. @를 넣어 주세요' : '',
    password: !password ? '비밀번호를 입력해 주세요' : '',
  };
}

/** 로그인: 간편 로그인 → 이메일 로그인. 검사는 칸을 벗어날 때와 제출할 때(폼 패턴) */
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState('');
  const errors = check(email, password);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setTouched({ email: true, password: true });
    setFailed('');
    if (errors.email || errors.password) {
      document.querySelector<HTMLInputElement>(`input[name="${errors.email ? 'email' : 'password'}"]`)?.focus();
      return;
    }
    setPending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setPending(false);
    setFailed('이메일 또는 비밀번호가 맞지 않아요');
  }

  return (
    <main className={styles.page}>
      <div className={styles.column}>
        <a className={styles.logo} href="#">
          모아 스토어
        </a>
        <h1 className={styles.title}>
          쉽게 가입하고
          <br />
          바로 시작해요
        </h1>

        <div className={styles.social}>
          {/* 간편 로그인 버튼은 각 회사가 정한 색·로고·문구를 따른다. 높이·모서리만 옷본 xl */}
          <button type="button" className={`${styles.brand} ${styles.kakao}`}>
            카카오로 시작하기
          </button>
          <button type="button" className={`${styles.brand} ${styles.apple}`}>
            Apple로 계속하기
          </button>
        </div>

        <p className={styles.or}>또는 이메일로</p>

        <form className={styles.form} noValidate onSubmit={submit}>
          <TextField
            name="email"
            label="이메일"
            type="email"
            autoComplete="email"
            size="lg"
            value={email}
            onChange={setEmail}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            errorMessage={touched.email ? errors.email : undefined}
          />
          <TextField
            name="password"
            label="비밀번호"
            type="password"
            autoComplete="current-password"
            size="lg"
            value={password}
            onChange={setPassword}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            errorMessage={touched.password ? errors.password : failed || undefined}
          />
          <Button type="submit" size="xl" isFullWidth isPending={pending}>
            로그인
          </Button>
        </form>

        <div className={styles.links}>
          <TextButton variant="neutral" size="sm" href="#">
            비밀번호 찾기
          </TextButton>
          <span aria-hidden="true">·</span>
          <TextButton variant="neutral" size="sm" href="#">
            이메일로 가입
          </TextButton>
        </div>
      </div>
    </main>
  );
}
