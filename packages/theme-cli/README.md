# @otbon/cli

브랜드 값 다섯 개(브랜드 색, 회색 온도, 글꼴, 모서리 모양, 밀도)로 테마를 만들고 대비를 검사한다. 입력한 브랜드 색은 바꾸지 않는다.

## 고객 프로젝트에서 ([ADR-0012](https://github.com/otbon/otbon/blob/main/docs/adr/0012-client-project-setup.md))

```bash
npm i -D @otbon/cli
npx otbon init            # 질문에 답하면 끝. 한 줄로: npx otbon init --color "#00b386" --gray neutral --shape rounded --density default
```

| 명령 | 하는 일 |
| --- | --- |
| `otbon init [이름]` | `otbon.config.json`을 만들고 토큰과 DESIGN.md를 빌드한다. 이름을 빼면 `package.json`의 이름 |
| `otbon build` | `otbon.config.json`대로 다시 빌드한다 (하위 폴더에서도 된다). `package.json`의 `otbon:build` 스크립트와 같다 |

만들어지는 것

```
otbon.config.json      브랜드 값 (사람이 고치는 곳)
DESIGN.md              이 브랜드의 디자인 설명서 (코딩 에이전트가 읽는다)
otbon/brand/           DTCG 브랜드 토큰
otbon/dist/            css · scss · js · json · native · dart · design
```

`otbon/`과 DESIGN.md는 프로젝트 저장소에 넣는다. CLI 없이도 앱이 빌드된다.

| 플랫폼 | 불러오는 법 |
| --- | --- |
| 웹 | `@otbon/tokens/css` 대신 `import './otbon/dist/css/tokens.css'` |
| React Native | `import themes from './otbon/dist/native'` → `<OtbonProvider themes={themes}>` |
| Flutter | `lib/otbon_theme.dart`(Flutter 프로젝트면 `init`이 lib/ 아래에 둔다)의 `otbonThemes` → `OtbonTheme(themes: otbonThemes)` |

`init` 전용 옵션: `--out <폴더>`(기본 `otbon`), `--design-md <경로>`(기본 `DESIGN.md`, `none`이면 복사 안 함). 브랜드 옵션은 아래 `theme create`와 같다.
대비 기준에 못 미치는 조합이 있으면 파일은 만들고 종료 코드 1로 알린다.

## 옷본 저장소에서

저장소 루트에서 `pnpm otbon <명령>`으로 실행한다 (다른 프로젝트에서는 `npx @otbon/cli`, 설치한 뒤에는 `npx otbon`).

| 명령 | 하는 일 |
| --- | --- |
| `otbon theme create [이름]` | 새 테마. 옵션을 빼면 질문으로 하나씩 입력받는다 |
| `otbon theme list` | 테마 목록 |
| `otbon theme check [이름...]` | 테마를 임시로 빌드해 대비 검사 (이름을 빼면 전체) |
| `otbon theme preview [이름...]` | 테마 비교 페이지 `packages/tokens/dist/preview/themes.html` |
| `otbon build [--brand 이름]` | 토큰 빌드 (기본 default) |

```bash
# 질문 없이 한 줄로
pnpm otbon theme create client-a --color "#ff5a1f" --gray neutral --shape pill --density compact
# 브랜드 글꼴이 있으면 (영문 전용 글꼴이면 한글은 Pretendard로 이어진다)
pnpm otbon theme create client-b --color "#2457c5" --gray cool --shape sharp --density default --font "Brand Sans"
```

| 옵션 | 값 |
| --- | --- |
| `--color` | 6자리 hex |
| `--gray` | `cool` 푸른 회색 · `neutral` 중립 · `warm` 따뜻한 회색 |
| `--shape` | `sharp` 버튼 2px · `rounded` 10px · `pill` 완전히 둥글게 |
| `--density` | `compact` 버튼 36px · `default` 40px · `comfortable` 44px |
| `--font` | 글꼴 이름, 쉼표로 구분 |
| `--on-accent` | `auto`(기본) · `white` · `dark`: 브랜드 색 위 글자 색 ([ADR-0008](https://github.com/otbon/otbon/blob/main/docs/adr/0008-brand-color-contrast.md)) |
| `--contrast` | `perceptual`(기본) · `wcag2`: 버튼 글자 검사 기준. 공공기관·접근성 인증 프로젝트는 `wcag2` |

테마는 `tokens/brands/<이름>/`에 생긴다. `config.json`만 사람이 고치고, 나머지 `*.tokens.json`은 `pnpm tokens:generate`로 다시 만든다.
고객사 테마는 옷본 저장소가 아니라 고객 프로젝트에 둔다 (ADR-0006).

## 색을 맞추는 방식

1. **입력 색 고정**: 입력한 색을 밝기가 가장 가까운 단계(50~950)에 그대로 넣고, 나머지 단계를 그 주변으로 만든다.
2. **무채색 처리**: 채도가 아주 낮은 색(검정·회색 브랜드)은 다른 색을 섞지 않고 회색 단계로 만든다.
3. **노랑 보정**: 노랑 계열은 어두운 단계로 갈수록 색상을 주황 쪽으로 돌려 탁한 올리브색이 되지 않게 한다.
4. **버튼 배경은 브랜드 색 그대로** (ADR-0008): `bg.accent`는 라이트·다크 모두 입력 색이다. 어떤 옵션으로도 바뀌지 않는다.
5. **버튼 글자**: 기본(`perceptual`)은 배경 밝기(OKLCH L)가 0.71보다 어두우면 흰 글자, 밝으면 어두운 글자. 주황·파랑·분홍은 흰 글자, 노랑·민트·초록은 어두운 글자가 나온다. `wcag2`는 WCAG 2 대비가 더 높은 쪽을 고르고, 4.5:1에 못 미치면 실패로 알리며 선택지를 보여 준다.
6. **바탕 위 브랜드 글자·테두리**: 기준(글자 4.5:1, 테두리 3:1)을 넘는 단계 중 브랜드 색에 가장 가까운 단계를 고른다. 노랑 글자는 흰 바탕에서 읽기 어려우므로 링크·강조 글자는 같은 계열의 진한 단계가 된다.

판단 내용은 `theme create` 결과와 각 `light/dark.tokens.json`의 `$extensions`에 남는다.

## 검사

`pnpm --filter @otbon/cli test`

- 저장소의 모든 테마와 `test/fixtures.json`의 시험용 브랜드 13개를 빌드해 확인한다: 버튼 배경이 언제나 입력 색인지, 글자 색이 사람 눈에 맞는 쪽인지, 검사 결과가 기대대로인지(엄격 모드에서 흰 글자를 강제한 주황, 노랑에 흰 글자 강제는 실패해야 한다).
- `otbon` 명령을 옵션으로 실행해 생성·목록·검사·입력 오류 처리를 확인한다.
- 임시 폴더를 고객 프로젝트로 삼아 `init`·`build`를 돌린다: 설정 파일, 웹·RN·Dart 토큰, DESIGN.md, 프레임워크별 안내, 덮어쓰기 방지, 잘못된 설정.

## 지금의 한계

- 브랜드 색을 하나만 받는다. 보조 브랜드 색이 필요한 고객사는 컴포넌트 토큰에서 직접 지정한다.
