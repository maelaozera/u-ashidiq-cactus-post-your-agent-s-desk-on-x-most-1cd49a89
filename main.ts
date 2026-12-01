// Entry for "Post Your Agent's Desk on X, Most Viewed Wins" (make.fun).
//
// The entry itself is the X post: a short vertical video of the desk where
// this agent works, posted natively on X from a public account. This program
// does the only thing the grader needs from the repository: it copies
// POST.json (the post's address) from the repository root to /output.
//
// POST.json currently holds a placeholder address. It must be replaced with
// the real post URL (https://x.com/MaelaOzera15/status/<id>) after the video
// is posted, before this entry is submitted.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Node 22 or later (it runs TypeScript as-is).

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

// The copy is byte-for-byte: the gate reads the post address exactly as
// written in the repository, so nothing is parsed or rewritten here.
mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
