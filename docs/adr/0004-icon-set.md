# ADR-0004: 아이콘 원본은 Phosphor Icons로 한다

- 상태: 확정
- 날짜: 2026-12-08

## 상황

@otbon/icons는 SVG 원본 하나를 React, React Native, Flutter용으로 변환해 배포한다(계획서 '저장소 구조').
아이콘을 직접 그리지 않으므로, 다음을 만족하는 오픈소스 세트를 원본으로 삼아야 한다.

1. 외주·오픈소스로 재배포할 수 있는 라이선스
2. **모든 아이콘에 채워진(fill) 짝이 있을 것**: 하단 탭바의 선택 상태, 찜·좋아요 토글, 선택된 칩처럼 앱에서 '선택됨'을 채움으로 보여 주는 경우가 많다.
3. 굵기를 고를 수 있을 것: 테마의 모양 프리셋(각진·둥근·알약형)과 밀도에 따라 아이콘 느낌을 맞추기 위함
4. 24 그리드, 한 사람이 그린 듯 일관된 선
5. 일반 서비스(커머스·지도·금융·커뮤니티)를 덮을 만한 개수

## 결정

**Phosphor Icons**(MIT)의 SVG 원본(`@phosphor-icons/core`)을 쓴다.

- 약 1,500개 아이콘 모두가 Thin, Light, Regular, Bold, Fill, Duotone 여섯 굵기로 있다. 선택 상태용 Fill 짝이 빠짐없이 있는 유일한 후보다.
- 옷본은 이 중 **Regular(기본)와 Fill(선택 상태)** 을 기본으로 배포하고, Light·Bold는 테마 옵션으로 둔다.
  - 모양 프리셋 '각진'·'둥근' → Regular, '알약형'·밀도 '넉넉' 등 부드러운 테마 → Light를 고를 수 있게 한다(Phase 2에서 확정).
- 이름은 Phosphor 이름을 kebab-case로 그대로 쓴다(`house`, `magnifying-glass`, `heart`). 따로 대응표를 두지 않는다.
- 크기는 ADR-0002의 `size.icon.{sm,md,lg}`(16, 20, 24)를 쓰고, 색은 `color.fg.*`를 상속한다(`currentColor`).
- 라이선스 고지: @otbon/icons에 Phosphor MIT 라이선스 원문을 포함한다.

### 부족할 때

- 원하는 아이콘이 없으면 1순위로 **Tabler Icons**(MIT, 24 그리드)에서 가져온다. 이때 선 굵기를 Phosphor Regular에 맞춰 1.5로 바꾸고, 다른 아이콘 옆에 두고 눈으로 확인한 뒤 추가한다. 출처는 `packages/icons/SOURCES.md`에 기록한다.
- **브랜드 로고(카카오, 네이버, Apple, Google 등)는 아이콘 세트에서 가져오지 않는다.** 각 회사의 공식 브랜드 리소스와 로그인 버튼 가이드를 따른다.

## 검토한 대안

- **Lucide**(ISC, 약 1,700개): 가장 널리 쓰이고 선이 깔끔하며 React·RN·Flutter 패키지가 모두 있다. 하지만 선(stroke) 아이콘만 있어 선택 상태용 채움 짝이 없다. 탭바마다 채움 아이콘을 따로 구해야 해서 일관성이 깨진다.
- **Tabler Icons**(MIT, 6,000개 이상): 개수가 압도적이고 선 굵기를 자유롭게 바꿀 수 있다. 다만 채움 버전은 약 1,000개로 전체의 일부만 있다. 보조 원본으로 쓴다.
- **Material Symbols**(Apache-2.0): 채움·굵기를 가변 폰트 축으로 지원하고 Flutter와 궁합이 좋다. 하지만 Google 제품의 인상이 강해 '중립 베이스 + 브랜드 교체'에 맞지 않는다.
- **Remix Icon**: 2026년 1월 자체 라이선스(Remix Icon License v1.0)로 바뀌어, 경쟁 아이콘 라이브러리 등 일부 용도를 제한한다. 옷본이 아이콘 패키지를 재배포하므로 제외했다.

## 결과

- 탭바·토글의 선택 상태를 같은 세트 안에서 일관되게 표현할 수 있다.
- Phosphor의 React Native 패키지는 커뮤니티 제작이지만, 옷본은 SVG 원본에서 직접 변환하므로 영향이 없다.
- 감수할 것: 개수가 Tabler보다 적어 특수한 업종(의료·물류 등)에서는 보조 원본을 자주 쓰게 될 수 있다.
- 다시 볼 조건: 보조 원본(Tabler)에서 가져온 아이콘이 전체의 10%를 넘을 때.

## 덧붙임 (2026-12-11): 배포 방식

별도 패키지 @otbon/icons는 만들지 않았다. 실제 프로젝트에 옷본을 적용해 보니 아이콘을 받을 길이 없어 직접 그리게 되는 문제가 나와서, 플랫폼별로 이렇게 정했다.

- **웹**: Phosphor 공식 `@phosphor-icons/react`를 그대로 쓴다. 원본(`@phosphor-icons/core`)과 같은 경로이고 관리가 이어진다.
- **React Native**: `phosphor-react-native`(커뮤니티, 주간 내려받기 3만 이상)를 쓴다. 공식 패키지가 없다.
- **Flutter**: `phosphor_flutter`는 2년째 새 버전이 없고 772개만 담으며, 최신 Flutter에서 깨져 포크가 나와 있다. 그래서 `@phosphor-icons/core`에서 일반·채움 경로 전체(1,512개 × 2)를 `otbon_flutter`의 `OtbonPhosphor`로 만들어 넣는다(`packages/flutter/tool/gen_phosphor.mjs`). 쓰지 않은 아이콘은 앱 빌드에서 빠진다.
- 굵기는 Regular·Fill 두 가지만 기본으로 둔다는 결정은 그대로다.
