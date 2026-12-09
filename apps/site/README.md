# site

옷본 문서 사이트. Next.js 정적 사이트이고, 화면은 옷본 컴포넌트와 토큰으로만 그린다([ADR-0013](../../docs/adr/0013-docs-site.md)).

```bash
pnpm site                         # 저장소 루트에서. 옷본 패키지를 빌드하고 http://localhost:3100
pnpm --filter @otbon/site build   # out/ 에 정적 파일
```

## 글은 어디서 오나

| 사이트 | 원본 |
| --- | --- |
| 시작하기 | `apps/site/content/*.md` |
| 기초 | `@otbon/tokens` 빌드 결과(`packages/tokens/dist/json`) |
| 컴포넌트 | `docs/specs/*.md` + 미리보기 `apps/site/demos/*.tsx` |

- 스펙을 고치면 다시 빌드하는 것만으로 사이트가 맞춰진다. 저장소 상대 링크는 사이트 주소로, 사이트에 없는 파일은 GitHub 링크로 바뀐다.
- 스펙의 '플랫폼별 구현'·'남은 질문' 절은 만드는 사람용이라 사이트에서 뺀다(`lib/content.ts`). 결정 기록은 싣지 않는다(ADR-0013).
- 사이트가 직접 하는 말은 해요체로 쓴다.
- 컴포넌트 미리보기의 '코드'는 `demos/<이름>.tsx` 파일을 그대로 보여 준다. 예시를 바꾸려면 그 파일만 고친다.
- 새 컴포넌트를 더하면: 스펙을 `docs/specs/README.md` 표에 넣고, `demos/<이름>.tsx`를 만들고, `demos/index.tsx`에 등록한다.
- 테마 전환은 `tokens/brands`의 테마를 `[data-theme]` 범위 CSS로 만든 `app/themes.css`(빌드할 때 생성)를 쓴다.
