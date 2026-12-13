# ADR-0003: 웹 컴포넌트의 동작·접근성은 React Aria Components 위에 만든다

- 상태: 확정
- 날짜: 2026-12-08

## 상황

@otbon/react는 모양을 CSS Modules + CSS 변수로 직접 입히고, 포커스·키보드·스크린리더 같은 동작은 헤드리스 라이브러리에 맡기기로 했다(계획서 '기술 선택').
1차 컴포넌트 26개 중 Dialog, BottomSheet, Menu, Select, Tooltip, Tabs, Toast처럼 직접 만들면 접근성 버그가 나기 쉬운 것이 많고,
2차에는 DatePicker, Slider, SegmentedControl이 있다. 또 웹과 React Native의 props 이름을 같게 맞추기로 했다(ADR-0002, docs/specs).

## 결정

**React Aria Components**(`react-aria-components`, Adobe, Apache-2.0)를 쓴다.

1. **props 이름이 React Native와 맞는다.** 버튼 이벤트가 `onPress`, 상태가 `isDisabled`·`isPending`이다. RN의 `Pressable`과 같은 계열이라 @otbon/react와 @otbon/react-native가 같은 props 이름을 쓰기 쉽다.
2. **상태가 data 속성으로 나와 CSS Modules와 바로 맞는다.** `[data-pressed]`, `[data-hovered]`, `[data-focus-visible]`, `[data-disabled]`가 ADR-0002의 `-pressed`, `-hover`, `focus`, `-disabled` 토큰과 1:1로 대응한다. 터치 기기에서는 hover가 붙지 않아 모바일 웹에서 hover 색이 남는 문제가 없다.
3. **접근성과 국제화가 가장 깊다.** 마우스·터치·키보드·보조기기 입력을 같은 press/hover/focus로 정리하고, 날짜·숫자의 지역 형식을 지원한다. 2차의 DatePicker까지 같은 라이브러리로 해결된다.
4. **유지 보수 주체가 분명하다.** Adobe가 자사 디자인 시스템(Spectrum 2)을 이 위에서 만들고 있어 장기 지원 근거가 있다.

`react-aria-components/Button`처럼 하위 경로로 가져와 필요한 것만 번들에 넣는다.

## 검토한 대안

- **Radix Primitives**: API가 단순하고 생태계가 크다(shadcn/ui의 기반). 다만 DatePicker가 없고, 운영 회사가 바뀐 뒤(WorkOS) 업데이트 속도를 걱정하는 이야기가 커뮤니티에 있었다. props는 `onClick`·`disabled` 등 웹 관례라 RN과 맞추려면 한 겹 더 감싸야 한다.
- **Base UI** (MUI, Radix·Floating UI 제작자들): 2025년 12월 v1이 나왔고 매달 릴리스가 나온다. Radix와 비슷한 쉬운 API에 MUI 팀이 유지한다. 가장 강한 차선책이다. RN과의 props 정렬, 국제화 깊이에서 React Aria에 밀린다.
- **Ark UI** (Chakra 팀, Zag.js 상태 기계): React·Vue·Solid·Svelte를 같은 API로 지원한다. 외주에서 Vue를 자주 쓰게 되면 다시 볼 만하다. 지금은 React만 쓰므로 장점이 크지 않다.
- **직접 구현**: 26개 컴포넌트의 접근성을 혼자 검증할 여유가 없다.

## 결과

- 장점: 접근성을 직접 짜지 않아도 되고, 웹·RN의 props 이름을 같게 유지하기 쉽다.
- 감수할 것: 다른 후보보다 API가 장황하고(`isDisabled`, render props), 번들이 비교적 크다. 하위 경로 import로 줄인다.
- React Aria는 웹 전용이다. React Native 쪽 동작(Pressable, 접근성 props, BottomSheet 등)은 Phase 5에서 따로 정한다.
- 다시 볼 조건: 외주에서 Vue 등 다른 프레임워크 요구가 잦아질 때(→ Ark UI), 또는 React Aria의 번들 크기가 실제 문제가 될 때(→ Base UI).
