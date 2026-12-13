# ADR-0011: React Native 컴포넌트는 Expo SDK 58 기준, StyleSheet + 토큰으로 직접 그린다

- 상태: 확정
- 날짜: 2026-12-09

## 상황

Phase 5에서 `@otbon/react-native`을 만든다. 웹(`@otbon/react`, ADR-0003)과 같은 스펙·같은 props 이름을 쓰되, 웹의 React Aria는 쓸 수 없다.
정해야 할 것은 대상 버전, 스타일 방식, 상태(누름·포커스)와 접근성, 움직임·제스처, 겹침(BottomSheet·Toast), 확인 방법이다.

- Expo SDK는 1년에 세 번 나오고, SDK 하나가 React Native 버전 하나를 따른다. 지금 최신은 SDK 58(2026-10-15, React Native 0.88)이다.
- React Native 0.88은 React 19.3을 요구한다. 웹 패키지도 React 19.3이라 저장소 안에서 버전이 갈리지 않는다.
- SDK 55부터 옛 아키텍처(Legacy Architecture)는 없다. New Architecture만 생각하면 된다.

## 결정

1. **대상**: Expo SDK 58 / React Native 0.88 / React 19.3. Expo 없는 React Native 앱에서도 쓸 수 있게 Expo 전용 API는 쓰지 않는다(글꼴만 앱이 `expo-font`로 넣는다, ADR-0005).
2. **스타일**: `StyleSheet` + `@otbon/tokens/native`의 값. NativeWind·styled-components 같은 스타일 라이브러리는 쓰지 않는다.
   - `OtbonProvider`가 밝기(light·dark, 기본은 기기 설정)와 토큰 묶음을 내려준다. 브랜드 테마는 테마 CLI가 만든 native 토큰을 `themes` prop으로 넘긴다.
   - 컴포넌트는 `useOtbon()`으로 토큰을 받아 `StyleSheet`을 만든다(밝기·토큰이 바뀔 때만 다시 만든다).
3. **상태와 접근성**: `Pressable`의 `pressed`로 상태 층(`color.state.*`)을 겹친다. 웹 스펙의 상태 규칙(README '상태를 그리는 법')을 그대로 따른다. hover·키보드 포커스는 React Native Web과 하드웨어 키보드에서만 생긴다.
   - 접근성은 React Native의 `role`·`aria-*` props를 쓴다(`accessibilityRole` 같은 옛 이름 대신). props 이름은 웹과 같다(`onPress`, `isDisabled`, `isPending`, `accessibilityLabel`).
4. **움직임·제스처**: React Native에 들어 있는 `Animated`·`PanResponder`로 시작한다(설치할 것이 없다). 손으로 끄는 움직임이 끊기는 화면이 생기면 그 컴포넌트만 `react-native-reanimated`·`react-native-gesture-handler`로 바꾼다.
5. **겹침**: BottomSheet·Dialog·Toast는 `Modal`과 `Animated`로 직접 만든다. 띄운 시트(`bottom-sheet.inset`)·끌어서 닫기·안전 영역을 옷본 스펙대로 그린다. 안전 영역은 `react-native-safe-area-context`(peer).
6. **아이콘**: `@otbon/icons`의 RN 출력(`react-native-svg`). 컴포넌트 안의 작은 아이콘(✕, ✓, ⌄)은 웹처럼 내부 SVG로 둔다.
7. **확인**: Jest + React Native Testing Library로 동작·접근성 테스트. 화면 확인용 Expo 앱 `apps/native`를 둔다. 같은 앱을 웹으로 내보내(`expo export --platform web`) 화면을 찍어 볼 수 있다. 웹 Storybook처럼 모든 상태를 한 화면에 그리는 점검표 화면을 넣는다.

## 검토한 대안

- **Expo UI(`@expo/ui`)의 네이티브 BottomSheet**: SwiftUI·Jetpack Compose 시트라 기기다운 동작은 좋지만, 모양을 바꿀 수 있는 범위가 좁아(바탕색·여백 정도) 띄운 시트·옷본 모서리를 그릴 수 없다.
- **`@gorhom/bottom-sheet`**: 띄운 시트(`detached`)도 되지만 Reanimated·Gesture Handler가 필요해 설치할 것이 늘고, 시트 하나 때문에 쓰는 쪽 앱의 네이티브 설정이 늘어난다. 2026-12-09 구현 중에 직접 만들기로 바꿨다.
- **NativeWind(Tailwind 문법)**: 웹과 클래스 이름을 맞출 수 있지만, 옷본 웹은 CSS Modules + 토큰이고 Tailwind는 쓰지 않기로 했다. 토큰 값을 그대로 쓰는 `StyleSheet`이 가장 단순하다.
- **React Native Web으로 웹 컴포넌트를 하나로**: 웹 접근성·포커스·폼 동작을 React Aria만큼 맞추기 어렵다. 웹은 웹대로, 앱은 앱대로 두고 스펙·props만 같게 한다.
- **Tamagui·Gluestack 같은 RN 디자인 시스템 위에 얹기**: 그 시스템의 토큰·테마 구조를 따라야 해서 옷본 토큰 구조와 겹친다.

## 결과

- 웹과 같은 props, 같은 토큰으로 앱 화면을 만들 수 있다. 브랜드 테마는 CLI가 만든 native 토큰 하나로 바뀐다.
- 감수할 것: 상태 층·포커스 링·겹침을 직접 그려야 한다. 손으로 끄는 시트의 부드러움은 Reanimated 기반 라이브러리보다 못할 수 있다.
- 다시 볼 조건: Expo SDK 59가 나오면 버전을 올린다(SDK는 1년에 세 번). `@expo/ui`가 모양을 충분히 바꿀 수 있게 되면 BottomSheet를 다시 본다.

## 고친 것 (2026-12-13)

- 6번의 `@otbon/icons`는 만들지 않았다(ADR-0004 덧붙임). 앱에서 쓰는 아이콘은 `phosphor-react-native`를 받아 쓰고, 컴포넌트 안의 작은 아이콘만 내부 SVG로 둔다.
