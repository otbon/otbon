#!/usr/bin/env node
// npx otbon … 을 @otbon/cli 로 넘긴다(ADR-0006: scope 없는 짧은 이름)
import { main } from '@otbon/cli/cli';

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
