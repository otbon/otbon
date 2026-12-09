# starters

새 프로젝트용 시작 템플릿. 옷본 연결, 브랜드 토큰, 글꼴(Pretendard), 라이트·다크, 첫 화면 예시가 들어 있다.
고객 프로젝트에서는 `npm create otbon-app`으로 복사해 쓴다([create-otbon-app](../packages/create-otbon-app)).

| 템플릿 | 쓰는 곳 | 컴포넌트 | 실행 |
| --- | --- | --- | --- |
| `vite-react` | 웹 앱(SPA) | `@otbon/react` | `pnpm starter:vite` |
| `next` | 웹 사이트, 서버 렌더링 (App Router) | `@otbon/react` | `pnpm starter:next` |
| `expo` | iOS·Android 앱 | `@otbon/react-native` | `pnpm starter:expo` |

저장소 안의 템플릿은 `@otbon/react`의 빌드 결과(`dist`)를 읽는다. 위 명령은 옷본 패키지를 먼저 빌드하고 템플릿을 띄운다(빌드가 오래되면 새 컴포넌트를 못 찾는다).

공통 구조

- `otbon.config.json`: 브랜드 값. `dev`·`build`(Expo는 `start`) 전에 `otbon build`가 `otbon/`과 `DESIGN.md`를 다시 만든다.
- `AGENTS.md`: 코딩 에이전트에게 `DESIGN.md`와 옷본 컴포넌트를 쓰라고 알려 주는 짧은 규칙.
- `_gitignore`: 복사할 때 `.gitignore`로 바뀐다 (npm 배포가 `.gitignore`를 빼기 때문).
- 저장소 안에서는 의존성이 `workspace:*`이고, `create-otbon-app`이 복사할 때 배포 버전으로 바꾼다.
- 저장소에서는 `otbon/`과 `DESIGN.md`를 커밋하지 않는다. 고객 프로젝트에서는 커밋한다(ADR-0012).

Flutter 템플릿은 Phase 7에서 추가한다.
