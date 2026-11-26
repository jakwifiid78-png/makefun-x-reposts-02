// Entry program for the make.fun bounty "makefun-x-reposts-02"
// (Get the most reposts and likes on make.fun's newest X posts).
//
// The entry itself is a set of posts on X, listed in POSTS.json at the root of
// this repository. All this program does is hand that list to the grader: it
// copies POSTS.json, byte for byte, from the repository directory into the
// output directory. It prints nothing on success.
//
// Outside the grader's container the two directories are named by the
// MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR environment variables:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(botDir, 'POSTS.json');
const targetPath = join(outputDir, 'POSTS.json');

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch {
  console.error(`could not read ${sourcePath}`);
  process.exit(1);
}

// The list is handed over exactly as written; this only refuses a file that
// could never be an entry, so a broken list fails here instead of silently.
let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch {
  console.error('POSTS.json is not valid JSON');
  process.exit(1);
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.some((p) => typeof p !== 'string')) {
  console.error('POSTS.json must be {"posts": ["https://x.com/<handle>/status/<id>", ...]}');
  process.exit(1);
}
if (posts.length > 15) {
  console.error(`POSTS.json names ${posts.length} posts; at most 15 are allowed`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, raw);
