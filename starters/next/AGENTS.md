# 이 프로젝트에서 화면을 만들 때

- 디자인 규칙은 `DESIGN.md`를 따른다. 색·글자·간격·모서리 값과 컴포넌트 쓰임새가 모두 거기 있다.
- 화면 요소는 `@otbon/react` 컴포넌트를 먼저 쓴다. 없는 것만 직접 만든다.
- 직접 만드는 스타일은 CSS 변수(`var(--ob-…)`)만 쓴다. 색 hex, px 값을 직접 적지 않는다.
- 브랜드 값은 `otbon.config.json`에만 있다. `otbon/` 폴더와 `DESIGN.md`는 `npm run otbon:build`가 만드는 파일이라 직접 고치지 않는다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
