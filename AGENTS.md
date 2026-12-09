# AGENTS.md — 옷본 저장소 작업 규칙

AI 코딩 에이전트(Claude Code, Codex, Cursor 등)가 이 저장소에서 작업할 때 지키는 규칙입니다.

1. 원본은 `tokens/**/*.tokens.json`(W3C DTCG 2025.10 형식)이다. 생성된 출력 파일을 직접 고치지 않는다.
2. 컴포넌트·화면 코드는 의미(semantic) 토큰만 참조한다. 색(#hex, rgb), px 값을 직접 쓰지 않는다.
3. 새 컴포넌트는 `docs/specs/`에 스펙을 먼저 쓰고 구현한다. props 이름은 웹·RN·Flutter가 같다.
4. 중요한 결정은 `docs/adr/`에 ADR로 남긴다. 기존 ADR은 고치지 않고 새 ADR로 대체한다.
5. 문서와 주석은 한국어로 쓴다. 코드 식별자는 영어.
6. 패키지 매니저는 pnpm이다.
7. 토큰을 고친 뒤에는 `pnpm build && pnpm test`로 대비 검사(ADR-0008)를 통과하는지 확인한다. `tokens/primitive/color.tokens.json`과 `tokens/brands/<이름>/*.tokens.json`은 생성 파일이므로 `pnpm tokens:generate`로만 바꾼다. 테마는 `pnpm otbon theme create`로 만들고 `config.json`만 고친다.
