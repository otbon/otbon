# @otbon/cli

브랜드 값 다섯 개(브랜드 색, 회색 온도, 글꼴, 모서리 모양, 밀도)로 테마를 만들고, WCAG AA 대비를 자동으로 맞추고 검사한다.

## 명령

저장소 루트에서 `pnpm otbon <명령>`으로 실행한다 (배포 후에는 `npx otbon`).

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
| `--shape` | `sharp` 버튼 2px · `rounded` 8px · `pill` 완전히 둥글게 |
| `--density` | `compact` 버튼 36px · `default` 40px · `comfortable` 44px |
| `--font` | 글꼴 이름, 쉼표로 구분 |
| `--on-accent` | `auto`(기본) · `white` · `dark`: 브랜드 색 위 글자 색 ([ADR-0008](../../docs/adr/0008-brand-color-contrast.md)) |

테마는 `tokens/brands/<이름>/`에 생긴다. `config.json`만 사람이 고치고, 나머지 `*.tokens.json`은 `pnpm tokens:generate`로 다시 만든다.
고객사 테마는 옷본 저장소가 아니라 고객 프로젝트에 둔다 (ADR-0006).

## 색을 맞추는 방식

1. **입력 색 고정**: 입력한 색을 밝기가 가장 가까운 단계(50~950)에 그대로 넣고, 나머지 단계를 그 주변으로 만든다.
2. **무채색 처리**: 채도가 아주 낮은 색(검정·회색 브랜드)은 다른 색을 섞지 않고 회색 단계로 만든다.
3. **노랑 보정**: 노랑 계열은 어두운 단계로 갈수록 색상을 주황 쪽으로 돌려 탁한 올리브색이 되지 않게 한다.
4. **브랜드 색 위 글자** (ADR-0008): 흰 글자를 우선한다. 흰 글자가 기준 미달이면 한 단계 진한 색까지만 시도하고, 그래도 안 되면 입력 색을 그대로 두고 어두운 글자를 쓴다.
5. **바탕 위 브랜드 글자·테두리**: 기준(글자 4.5:1, 테두리 3:1)을 넘는 단계 중 브랜드 색에 가장 가까운 단계를 자동으로 고른다.

자동 조정한 내용은 `theme create` 결과와 각 `light/dark.tokens.json`의 `$extensions`에 남는다.

## 검사

`pnpm --filter @otbon/cli test`

- 저장소의 모든 테마와 `test/fixtures.json`의 시험용 브랜드 색 10개(주황, 초록, 노랑, 보라, 검정, 라벤더, 민트, 분홍, 남색, 흰 글자 강제)를 빌드해 WCAG AA 대비 검사를 통과하는지 확인한다.
- `otbon` 명령을 옵션으로 실행해 생성·목록·검사·입력 오류 처리를 확인한다.

## 지금의 한계

- 테마는 옷본 저장소 안에서만 만들 수 있다. 고객 프로젝트 안에서 만드는 `otbon init`은 Phase 6에서 추가한다.
- 브랜드 색을 하나만 받는다. 보조 브랜드 색이 필요한 고객사는 컴포넌트 토큰에서 직접 지정한다.
