# Phase 0 조사: 국내 서비스 27곳 비교

oh-my-design.kr의 DESIGN.md를 받아 같은 항목을 뽑아 비교하고, 옷본의 기본값을 정한다.
값을 베끼는 것이 아니라 "잘 만든 시스템들의 공통값"을 근거로 삼기 위함이다. 각 디자인과 로고는 해당 회사 소유다.

## 비교 항목

본문 글자 크기, 줄 높이, 글자 단계 수, 간격 기본 단위, 버튼 높이·모서리, 카드 모서리, 회색 단계 수, 그림자 단계 수, 최소 터치 영역

## 대상

| 분야 | 많이 받은 곳 (21) | 균형용 추가 (6) |
| --- | --- | --- |
| 금융 | toss, tossbank, kakaobank, banksalad, naverpay, hyundaicard | upbit |
| 커머스 | 29cm, musinsa, oliveyoung, kurly, ohouse | coupang, kream |
| 플랫폼·생활 | kakao, naver, baemin, karrot | |
| 이동·여행 | socar, yeogiotte, hyundai | yanolja |
| 교육·채용·콘텐츠 | wanted | class101, kyobobook |
| 대기업·공공 | samsung, krds | |


## 산출물

- [`comparison.md`](comparison.md): 요약, 옷본 기본값 제안, 서비스별 값 (완료 2026-12-08)
- `extract.py`, `rows.json`: 값을 뽑는 스크립트와 결과
- 이 결과를 근거로 ADR-0002(토큰 이름 규칙)와 Phase 1 기본값을 정한다.
