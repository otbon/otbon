# 브랜드 테마

브랜드가 바꾸는 값은 다섯 개뿐이다: 브랜드 색, 회색 온도, 글꼴, 모서리 모양, 밀도. 나머지(간격, 글자 크기 체계, 상태 색, 움직임)는 모든 테마가 같이 쓴다.

## 설정 파일

고객 프로젝트의 `otbon.config.json`.

```json
{
  "name": "shop-app",
  "brandColor": "#00b386",
  "grayTemperature": "neutral",
  "font": [],
  "shape": "rounded",
  "density": "default",
  "onAccent": "auto",
  "contrast": "perceptual",
  "out": "otbon",
  "designMd": "DESIGN.md"
}
```

| 값 | 고를 수 있는 것 | 바뀌는 곳 |
| --- | --- | --- |
| `brandColor` | 6자리 hex | 주요 버튼 배경, 링크·강조 글자, 선택 표시 |
| `grayTemperature` | `cool` 푸른 회색 · `neutral` 중립 · `warm` 따뜻한 회색 | 글자·테두리·면의 회색 전부 |
| `font` | 글꼴 이름 목록. 비우면 Pretendard | 모든 글자. 영문 전용 글꼴이면 한글은 Pretendard로 이어진다 |
| `shape` | `sharp` 각진 · `rounded` 둥근 · `pill` 알약형 | 버튼·입력 칸·카드·시트의 모서리 |
| `density` | `compact` · `default` · `comfortable` | 버튼·입력 칸 높이 (md 버튼 36 · 40 · 44) |
| `onAccent` | `auto` · `white` · `dark` | 브랜드 색 위 글자 색 |
| `contrast` | `perceptual` · `wcag2` | 버튼 글자 검사 기준. 공공기관·접근성 인증 프로젝트는 `wcag2` |
| `out` | 폴더 이름 (기본 `otbon`) | 토큰을 만들 곳 |
| `designMd` | 경로, 또는 `false` | DESIGN.md를 둘 곳 |

## 색을 맞추는 방식

1. **입력 색 고정**: 입력한 색을 밝기가 가장 가까운 단계(50~950)에 그대로 넣고, 나머지 단계를 그 주변으로 만든다.
2. **버튼 배경은 브랜드 색 그대로**: 라이트·다크 모두 입력한 색이다. 어떤 옵션으로도 바뀌지 않는다([ADR-0008](../../../docs/adr/0008-brand-color-contrast.md)).
3. **버튼 글자**: 기본(`perceptual`)은 배경이 어두우면 흰 글자, 밝으면 어두운 글자다. 주황·파랑·분홍은 흰 글자, 노랑·민트·초록은 어두운 글자가 나온다.
4. **바탕 위 브랜드 글자·테두리**: 기준(글자 4.5:1, 테두리 3:1)을 넘는 단계 중 브랜드 색에 가장 가까운 단계를 고른다. 노랑처럼 밝은 색은 링크·강조 글자가 같은 계열의 진한 단계가 된다.
5. **무채색·노랑 보정**: 검정·회색 브랜드는 다른 색을 섞지 않는다. 노랑은 어두운 단계로 갈수록 주황 쪽으로 돌려 탁한 올리브색이 되지 않게 한다.

## 예시 테마

이 사이트 위쪽의 팔레트 단추로 바꿔 볼 수 있다. 바꾸면 컴포넌트 미리보기와 기초 문서의 색 견본이 모두 그 테마로 바뀐다.

| 테마 | 브랜드 색 | 회색 | 모양 | 밀도 |
| --- | --- | --- | --- | --- |
| 기본 | `#3088ff` | cool | rounded | default |
| 금융 예시 | `#2457c5` | cool | sharp | default |
| 커머스 예시 | `#ff5a1f` | neutral | pill | compact |
| 라이프스타일 예시 | `#5b8c51` | warm | rounded | comfortable |

## 검사

`otbon build`는 만들 때마다 브랜드 색과 바탕·글자 조합의 대비를 검사한다. 기준에 못 미치는 조합이 있으면 파일은 만들고 실패로 알린다. 그때는 `onAccent`나 `contrast`를 바꾸거나, 브랜드 색을 한 단계 조정한다.
