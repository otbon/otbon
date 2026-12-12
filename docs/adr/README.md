# ADR (Architecture Decision Record, 결정 기록)

중요한 결정 하나를 짧은 문서 하나로 남긴다. "왜 이렇게 했지?"에 대한 답을 남겨, 같은 고민을 반복하지 않기 위함이다.

## 무엇을 ADR로 쓰는가

아래 중 하나에 해당하면 ADR로 남긴다.

1. 되돌리기 비싼 결정 (예: 토큰 이름, 패키지 이름, 라이선스)
2. 여러 패키지나 플랫폼에 영향을 주는 결정 (예: 헤드리스 라이브러리, 아이콘 세트, 글꼴)
3. 대안을 놓고 실제로 고민한 결정 (예: 시스템 이름, React Aria vs Radix)

컴포넌트 하나의 세부 동작이나 색 값 조정은 ADR이 아니라 `docs/specs/`와 커밋 메시지로 남긴다.

## 규칙

- 파일 이름: `NNNN-짧은-제목.md` (번호는 4자리, 순서대로)
- 새 ADR은 `0000-template.md`를 복사해서 쓴다.
- 확정된 ADR은 고치지 않는다. 결정을 바꾸려면 새 ADR을 쓰고 "ADR-NNNN을 대체함"이라고 적는다. 기존 ADR의 상태는 "대체됨 (ADR-MMMM)"으로만 바꾼다.
- 상태: 제안 → 확정 / 기각 / 대체됨

## 목록

| 번호 | 제목 | 상태 |
| --- | --- | --- |
| [0001](0001-system-name-otbon.md) | 시스템 이름을 옷본(Otbon)으로 한다 | 확정 |
| [0002](0002-token-naming.md) | 토큰 이름 규칙 | 확정 |
| [0003](0003-web-headless-library.md) | 웹 헤드리스 라이브러리: React Aria Components | 확정 |
| [0004](0004-icon-set.md) | 아이콘 원본: Phosphor Icons | 확정 |
| [0005](0005-default-font.md) | 기본 글꼴: Pretendard | 확정 |
| [0006](0006-packages-and-visibility.md) | 패키지 이름과 공개 범위 | 확정 |
| [0007](0007-license.md) | 라이선스: MIT | 확정 |
| [0008](0008-brand-color-contrast.md) | 브랜드 색 위 글자와 대비 검사 기준 | 확정 |
| [0009](0009-ui-text-and-shape-metrics.md) | 화면 글자와 모양의 기본값을 국내 서비스 실측에 맞춘다 | 확정 |
| [0010](0010-layout-and-responsive.md) | 화면 배치와 반응형 기준 | 확정 |
| [0011](0011-react-native-stack.md) | React Native: Expo SDK 58, StyleSheet + 토큰 | 확정 |
| [0012](0012-client-project-setup.md) | 고객 프로젝트: `otbon init`으로 브랜드 토큰과 DESIGN.md 만들기 | 확정 |
| [0013](0013-docs-site.md) | 문서 사이트: Next.js 정적 사이트, 옷본 컴포넌트로 그림 | 확정 |
| [0014](0014-flutter-stack.md) | Flutter: 위젯 계층 위에 직접 그리기, 타입이 있는 토큰 객체 | 확정 |
| [0015](0015-recipe-layer.md) | 골라 쓰는 표현은 레시피 층(`@otbon/recipes`)으로 따로 | 확정 |
