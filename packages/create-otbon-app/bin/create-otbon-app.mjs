#!/usr/bin/env node
import { main } from '../src/create.mjs';

main().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
