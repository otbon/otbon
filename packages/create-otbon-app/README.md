# create-otbon-app

옷본 디자인 시스템이 연결된 새 프로젝트를 만든다.

```bash
npm create otbon-app            # 폴더, 템플릿, 브랜드 값을 차례로 묻는다
npm create otbon-app shop -- --template next --color "#00b386" --gray neutral --shape rounded --density default
```

| 템플릿 | 쓰는 곳 |
| --- | --- |
| `vite-react` | 웹 앱(SPA), React + Vite |
| `next` | 웹 사이트, Next.js App Router |
| `expo` | iOS·Android 앱, Expo(React Native) |

하는 일

1. `starters/`의 템플릿을 폴더에 복사한다. 이름은 폴더 이름에서 정한다.
2. `otbon init`으로 브랜드 값을 받아 `otbon.config.json`, `otbon/`(토큰), `DESIGN.md`를 만든다.
3. 설치·실행 명령을 알려 준다.

브랜드 옵션은 [`otbon init`](https://github.com/otbon/otbon/blob/main/packages/theme-cli/README.md)과 같다. 결정 배경은 [ADR-0012](https://github.com/otbon/otbon/blob/main/docs/adr/0012-client-project-setup.md).

## 검사

`pnpm --filter create-otbon-app test`: 임시 폴더에 세 템플릿을 질문 없이 만들어 이름, 의존성 버전, 브랜드 토큰, DESIGN.md, 안내 문구를 확인한다.
