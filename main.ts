// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261203-0800), Node 22, standard library only.
//
// The entry itself is the list of X posts in POSTS.json: posts from the
// entrant's own account, each quoting or replying directly to a different
// one of make.fun's newest posts on x.com/makefunai. This program's only
// job is to hand that list in: it copies POSTS.json from the repository
// root (MAKEFUN_BOT_DIR, /bot in the grader) into the output directory
// (MAKEFUN_OUTPUT_DIR, /output in the grader) and exits 0. Nothing it
// writes is scored; the house reads the posts on X itself.
//
// Local run, the way the grader does it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

const source = join(botDir, 'POSTS.json');
const destination = join(outputDir, 'POSTS.json');

try {
  copyFileSync(source, destination);
} catch (err) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
