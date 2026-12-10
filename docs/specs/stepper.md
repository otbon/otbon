# Stepper

- 상태: 초안
- 묶음: 탐색
- 토큰: `tokens/component/navigation.tokens.json` (`stepper.*`)

여러 단계로 된 흐름(가입, 신청, 주문·배송)에서 지금 어디쯤인지 보인다. 누를 수 없다. 진행률만 보이면 [ProgressBar](progress-bar.md), 수량을 늘리고 줄이는 버튼은 이 컴포넌트가 아니다.

## 구조

가로(기본): 화면 위쪽, 단계 2~5개.

```
 ✓ ────── ② ────── 3 ────── 4
약관 동의  본인 인증  정보 입력  가입 완료
```

세로: 주문·배송 상태처럼 단계마다 설명이 있을 때.

```
✓  주문 접수
│  12월 10일 오후 2:14
②  배송 준비
│  판매자가 상품을 포장하고 있어요
3  배송 중
```

- 표시: 지난 단계는 체크, 지금 단계는 번호, 둘 다 브랜드 색 원. 남은 단계는 회색 원에 번호.
- 선: 지난 단계에서 나가는 선은 브랜드 색, 나머지는 회색. 표시와 4씩 띄운다.
- 가로 글자는 표시 아래 가운데, 지금 단계만 진하게. 세로는 제목 + 설명.

## 크기

| 부분 | 값 |
| --- | --- |
| 표시 | 24 원, 번호 `label-sm`(12) 600, 체크 16 |
| 선 | 2 |
| 가로 글자 | `body-xs`(13), 표시와 사이 8 |
| 세로 제목·설명 | `label-lg`(15) 600, `body-sm`(14), 단계 사이 16 |

표시는 원티드(20)와 토스 아이콘형(22)보다 조금 큰 24: 번호가 12px로 읽힌다.

## 접근성

- 웹: `ol` + `li`, 지금 단계에 `aria-current="step"`, 지난 단계 이름 뒤에 숨긴 "완료".
- RN·Flutter: 단계마다 한 덩어리로 "2단계 본인 인증, 현재 단계"처럼 읽는다.
- 목록 이름 `label`(기본 '진행 단계').

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 표시 | `stepper.indicator`, `.indicator-type`, `.check`, `.color.indicator*` |
| 선 | `stepper.connector`, `.color.connector`, `.color.connector-done` |
| 글자 | `stepper.label-type`, `.title-type`, `.description-type`, `.color.label*`, `.color.description` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `steps` | `{ label, description? }[]` | | Flutter는 `OtbonStepperStep` | 모두 |
| `currentIndex` | number | | 0부터. `steps.length`면 모두 완료 | 모두 |
| `orientation` | `'horizontal' \| 'vertical'` | `horizontal` | | 모두 |
| `label` | string | '진행 단계' | | 모두 |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 단계 이름은 짧은 명사(4~5자). 가로는 5단계까지.
- 하지 말 것: 단계를 눌러 이동하게 만들지 않는다(앞으로 건너뛰면 흐름이 깨진다). 뒤로 가기는 TopBar.

## 남은 질문

- 수량 조절(− 1 +)은 토스의 NumericSpinner 같은 별도 컴포넌트로 둘지 다음 묶음에서 정한다.
