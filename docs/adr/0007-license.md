# ADR-0007: 라이선스는 MIT로 한다

- 상태: 확정
- 날짜: 2026-12-08

## 상황

저장소와 npm 패키지를 공개하므로 라이선스가 필요하다(ADR-0006). 라이선스가 없으면 공개되어 있어도 남이 쓸 수 없다.
옷본은 외주 납품물에도 들어가므로, 고객이 부담 없이 쓸 수 있어야 한다. 옷본이 의존하는 것들의 라이선스는 다음과 같다.

| 의존 | 라이선스 | 옷본 패키지에 포함 여부 |
| --- | --- | --- |
| React Aria Components | Apache-2.0 | 의존성으로만 설치 (포함 안 함) |
| Phosphor Icons | MIT | SVG를 변환해 @otbon/icons에 포함 |
| Tabler Icons (보조) | MIT | 일부를 @otbon/icons에 포함할 수 있음 |
| Pretendard | SIL OFL 1.1 | 포함 안 함 (ADR-0005) |

## 결정

- 옷본의 코드·토큰·문서는 **MIT 라이선스**로 공개한다. 저장소 루트에 `LICENSE`를 두고, 각 패키지의 `package.json`에 `"license": "MIT"`를 적는다.
- @otbon/icons에는 Phosphor(와 쓴 경우 Tabler)의 MIT 라이선스 원문을 `THIRD_PARTY_LICENSES`로 함께 넣는다.
- 저작권 표기: `Copyright (c) 2026 Yunji Choi (https://github.com/yunjichoi9151)`. 영문 실명(이름-성 순)과 GitHub 주소를 함께 적는다.

## 검토한 대안

- **Apache-2.0**: 특허 허여 조항이 있어 큰 회사들이 선호한다. 하지만 변경 사항 표시·NOTICE 파일 같은 의무가 늘어나고, 개인 디자인 시스템에는 특허 쟁점이 거의 없다.
- **비공개(라이선스 없음)**: ADR-0006의 공개 결정과 맞지 않는다.
- 참고: Radix, Base UI, Phosphor 같은 비슷한 성격의 프로젝트도 MIT를 쓴다.

## 결과

- 외주 고객은 옷본이 들어간 결과물을 자유롭게 쓰고 고칠 수 있다. 라이선스 문구만 남기면 된다(번들된 JS에는 보통 자동으로 남는다).
- **외주 계약 시 주의**: 옷본은 외주 전부터 있던 개인 자산이다. 계약서에 "결과물에 포함된 옷본은 MIT 라이선스로 제공되며 저작권은 이전되지 않는다"는 취지를 넣어, 고객에게 저작권이 넘어가는 것으로 오해되지 않게 한다. (법률 자문이 아니며, 계약서 문구는 필요하면 전문가에게 확인한다.)
- 다른 사람이 옷본을 가져다 자기 이름으로 다시 배포할 수도 있다. MIT에서는 막을 수 없고, 그래도 괜찮다고 본다.

## 고친 것 (2026-12-13)

- `@otbon/icons`는 만들지 않았다(ADR-0004 덧붙임). 대신 Phosphor 경로를 옮겨 쓴 패키지마다 고지를 넣는다: `@otbon/react`·`@otbon/react-native`(컴포넌트 안 작은 아이콘), `otbon_flutter`(`OtbonPhosphor` 전체). 세 패키지 모두 `THIRD_PARTY_LICENSES`에 Phosphor MIT 원문이 있다.
- `otbon_flutter`는 Pretendard 글꼴 파일도 넣으므로 OFL 전문과 고지를 함께 둔다(ADR-0005 덧붙임).
