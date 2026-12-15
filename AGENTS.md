# AGENTS.md — 옷본 저장소 작업 규칙

AI 코딩 에이전트(Claude Code, Codex, Cursor 등)가 이 저장소에서 작업할 때 지키는 규칙입니다.

1. 원본은 `tokens/**/*.tokens.json`(W3C DTCG 2025.10 형식)이다. 생성된 출력 파일을 직접 고치지 않는다.
2. 컴포넌트·화면 코드는 의미(semantic) 토큰만 참조한다. 색(#hex, rgb), px 값을 직접 쓰지 않는다.
3. 새 컴포넌트는 `docs/specs/`에 스펙을 먼저 쓰고 구현한다. props 이름은 웹·RN·Flutter가 같다.
4. 중요한 결정은 `docs/adr/`에 ADR로 남긴다. 기존 ADR은 고치지 않고 새 ADR로 대체한다.
5. 문서와 주석은 한국어로 쓴다. 코드 식별자는 영어.
6. 패키지 매니저는 pnpm이다.
7. 토큰을 고친 뒤에는 `pnpm build && pnpm test`로 대비 검사(ADR-0008)를 통과하는지 확인한다. `tokens/primitive/color.tokens.json`과 `tokens/brands/<이름>/*.tokens.json`은 생성 파일이므로 `pnpm tokens:generate`로만 바꾼다. 테마는 `pnpm otbon theme create`로 만들고 `config.json`만 고친다.
8. 커밋 메시지는 아래 형식을 지킨다. `scripts/check-commit-msg.mjs`가 CI에서 검사하고, 원하면 커밋할 때(commit-msg 훅)도 검사한다.

## 커밋 메시지

```
종류(범위): 한국어 요약
```

- **종류**: `feat`(기능), `fix`(버그), `docs`(문서·ADR·스펙), `refactor`, `perf`, `test`, `style`(동작이 같은 모양 정리), `build`, `ci`, `chore`(배포 준비·설정), `revert`
- **범위**(선택): 바뀐 곳. 패키지 `tokens` `react` `rn` `flutter` `cli` `recipes` `lint-config` `create`, 앱 `site` `docs-app` `native` `screens`, 문서 `adr` `specs` `research` `patterns`. 여러 곳이면 쉼표(`feat(react,rn,flutter): …`)
- **요약**: 한 줄, 100자 안. 무엇을 왜 바꿨는지. 마침표를 찍지 않는다
- 배포 준비 커밋은 `chore(release): 0.6.0 배포 준비`
- 레퍼런스로 잰 서비스 이름은 메시지에 쓰지 않는다. 근거는 `docs/research`와 ADR에 남긴다
- 커밋 메시지에 도구나 작성자 표시(Co-Authored-By 등)를 붙이지 않는다

커밋할 때도 검사하려면(저장소를 새로 받았을 때 한 번):

```bash
printf '#!/bin/sh\nexec node scripts/check-commit-msg.mjs "$1"\n' > .git/hooks/commit-msg && chmod +x .git/hooks/commit-msg
```

