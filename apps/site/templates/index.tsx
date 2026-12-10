// 화면 템플릿 목록. 사이트의 /templates/ 와 /preview/<slug>/ 가 이 순서로 그린다
import type { ComponentType } from 'react';
import AppShell from './app-shell';
import Dashboard from './dashboard';
import Landing from './landing';
import Login from './login';
import Portfolio from './portfolio';
import Settings from './settings';

export interface TemplateInfo {
  slug: string;
  name: string;
  description: string;
  /** 미리보기 처음 너비 */
  view: 'mobile' | 'desktop';
  /** 이 템플릿이 따르는 패턴 */
  patterns: string[];
  Component: ComponentType;
}

export const TEMPLATES: TemplateInfo[] = [
  { slug: 'landing', name: '랜딩', description: '서비스를 소개하고 가입으로 이끄는 첫 페이지예요.', view: 'desktop', patterns: [], Component: Landing },
  { slug: 'login', name: '로그인', description: '간편 로그인과 이메일 로그인을 한 화면에 둬요.', view: 'mobile', patterns: ['auth', 'form'], Component: Login },
  { slug: 'dashboard', name: '대시보드', description: '왼쪽 메뉴, 요약 숫자, 그래프, 최근 주문 표로 된 관리 화면이에요.', view: 'desktop', patterns: ['list-detail', 'search-filter'], Component: Dashboard },
  { slug: 'app-shell', name: '앱 기본 틀', description: '위 TopBar, 스크롤되는 내용, 아래 TabBar로 된 앱의 뼈대예요.', view: 'mobile', patterns: ['states', 'list-detail'], Component: AppShell },
  { slug: 'settings', name: '설정', description: '프로필, 알림 스위치, 화면, 계정, 로그아웃과 탈퇴를 묶었어요.', view: 'mobile', patterns: ['form'], Component: Settings },
  { slug: 'portfolio', name: '포트폴리오', description: '소개, 종류별 작업, 경력, 연락처를 한 페이지에 담아요.', view: 'desktop', patterns: [], Component: Portfolio },
];

export const getTemplate = (slug: string) => TEMPLATES.find((t) => t.slug === slug);
