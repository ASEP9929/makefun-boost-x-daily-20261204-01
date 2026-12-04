// Entry runner for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261204-0800), Node 22, standard library only.
//
// The entry itself is the posts on X: up to four quote posts from one public
// account, each quoting a different new post of @makefunai, each carrying
// make.fun and the entrant's play code in its own words, with a like on each
// answered make.fun post. Their addresses live in POSTS.json at this repo's
// root; the house reads that file from the repository and the posts from X.
//
// All this program does is copy POSTS.json into the output directory and exit
// 0. It makes no network calls, reads no secrets, and writes the same bytes
// on every run, so running it twice produces identical output.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
