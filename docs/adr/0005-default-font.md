# ADR-0005: 기본 글꼴은 Pretendard로 한다

- 상태: 확정
- 날짜: 2026-12-08

## 상황

브랜드 값 다섯 개 중 하나가 글꼴이다(계획서 '테마 교체 구조'). 기본 테마의 글꼴이 필요하고, 고객사가 브랜드 글꼴을 쓸 때 어떻게 바꿔 끼울지도 정해야 한다.
Phase 0 비교에서 27곳 중 13곳이 Pretendard를 썼다(정부용 Pretendard GOV 1곳 별도). 나머지는 대부분 자체 브랜드 글꼴이다.

## 결정

### 1. 기본 글꼴

**Pretendard 1.3.9**(SIL OFL 1.1)를 기본 글꼴로 한다.

- 한글·라틴·숫자를 한 글꼴로 맞춘다. 라틴은 Inter, 한글은 본고딕(Source Han Sans) 기반이다.
- 쓰는 굵기는 ADR-0002의 `font-weight` 네 가지(400, 500, 600, 700)뿐이다.
- 자간은 기본 0으로 둔다. Pretendard는 별도 자간 조정 없이 읽히도록 설계되었다. 큰 제목에만 Phase 1에서 화면을 보고 음수 자간을 검토한다.
- 공공기관 외주는 Pretendard GOV, 일본어가 필요하면 Pretendard JP로 바꾼다(같은 제작자의 공식 파생).

### 2. 플랫폼별로 넣는 방법

| 플랫폼 | 방법 | 이유 |
| --- | --- | --- |
| 웹 | 가변 다이나믹 서브셋(`Pretendard Variable`)을 `pretendard` npm 패키지로 자체 호스팅 | 페이지에 쓰인 글자 조각만 내려받아 가볍다. 외부 CDN에 의존하지 않아 외주 납품 후에도 안전하다 |
| React Native(Expo) | 정적 글꼴 4개(Regular, Medium, SemiBold, Bold)를 `expo-font` config plugin으로 넣는다 | Expo는 가변 글꼴이 모든 플랫폼에서 지원되지는 않는다고 안내한다. 구형 Android까지 안정적으로 쓰려면 정적 글꼴이 안전하다 |
| Flutter | 같은 정적 글꼴 4개를 `pubspec.yaml`의 fonts에 굵기별로 등록 | Flutter 표준 방식 |

- 앱에서는 한글 2,350자만 담은 서브셋을 쓰지 않는다. 사용자가 쓴 글(후기, 게시글)에는 드문 글자가 나올 수 있다.
- 옷본 패키지 안에 글꼴 파일을 넣어 재배포하지 않는다. 시작 템플릿(starters)이 공식 배포 파일을 설치·연결한다. OFL상 'Pretendard'는 예약된 글꼴 이름이라, 직접 수정하거나 다시 만든 파일에는 그 이름을 쓸 수 없기 때문이다.

### 3. 글꼴 토큰과 대체 순서

```
font.family.sans = "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui,
                   Roboto, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif
font.family.mono = ui-monospace, SFMono-Regular, Menlo, Consolas, monospace
```

- 숫자가 세로로 줄 맞아야 하는 곳(금액, 표, 카운터, 타이머)은 고정폭 숫자(`font-variant-numeric: tabular-nums`)를 켠다. 컴포넌트 스펙에서 지정한다. Pretendard에서 실제로 동작하는지 Phase 1에서 확인한다.

### 4. 브랜드 글꼴로 바꿀 때

- 테마의 `font.family.sans` 맨 앞에 브랜드 글꼴을 넣고, Pretendard를 그 뒤에 남긴다.
- 브랜드 글꼴이 **라틴 전용**이면 영문·숫자만 브랜드 글꼴로 나오고 한글은 Pretendard로 이어진다. 의도된 동작이다.
- 브랜드 글꼴의 라이선스(웹 임베딩, 앱 임베딩 허용 여부)는 고객사가 확인하고 파일을 제공하는 것을 외주 계약 조건으로 한다.

## 검토한 대안

- **SUIT**(OFL): UI 본문용으로 만들어 완성도가 높고 가볍다. 하지만 사용 사례와 생태계(파생 버전, 서브셋 배포)가 Pretendard보다 작다. 테마 프리셋 후보로 남긴다.
- **Wanted Sans**(OFL): 개성 있는 기하학적 형태. 원티드 브랜드의 인상이 강해 중립 기본값으로는 맞지 않는다.
- **Noto Sans KR**: 안정적이지만 무겁고, 한글·라틴의 어울림이 Pretendard보다 약하다. 대체 글꼴 목록에만 둔다.
- **시스템 글꼴만 쓰기**: 파일이 필요 없지만 iOS(Apple SD Gothic Neo)·Android(Noto/Roboto)·Windows(맑은 고딕)마다 모양과 글자 폭이 달라져 웹·앱 일관성이 깨진다.

## 결과

- 웹·RN·Flutter가 같은 글꼴로 같은 줄바꿈·글자 폭을 갖는다.
- 감수할 것: 앱 용량이 늘어난다(정적 글꼴 4개). 대신 서브셋을 쓰지 않아 깨지는 글자가 없다.
- 다시 볼 조건: Expo·RN의 가변 글꼴 지원이 최소 지원 Android 버전까지 안정되면, 앱도 가변 글꼴 1개로 바꾼다.

## 덧붙임 (2026-12-13)

- Flutter는 ADR-0014에서 Pretendard 정적 글꼴 4개를 `otbon_flutter` 패키지에 넣기로 바꿨다. 위 '옷본 패키지 안에 글꼴 파일을 넣어 재배포하지 않는다'는 웹(`pretendard` npm 패키지로 자체 호스팅)과 React Native(앱이 `expo-font`로 넣음)에만 해당한다.
- 바꾸지 않은 원본 글꼴을 라이선스와 함께 소프트웨어에 넣어 배포하는 것은 OFL 1.1이 허용한다. 예약된 이름('Pretendard')의 제한은 글꼴 파일을 고쳤을 때만 걸린다. 그래서 파일을 고치지 않고, OFL 전문(`fonts/OFL.txt`)과 고지(`THIRD_PARTY_LICENSES`)를 함께 넣는다.
