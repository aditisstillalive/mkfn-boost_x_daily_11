// Entry program for make.fun's boost-x-daily-20261213-2000 ("Boost make.fun's newest posts on X").
// The entry is up to 4 quote posts on X from @postduluaja; this program checks that POSTS.json names them in the
// form the house reads, then copies it to the output folder. Node 22, standard library only.
//
// Fails (exit 1) on: a missing or unparsable POSTS.json, a list that is not {"posts": [...]}, 0 or more than 4
// items, an item that is not an x.com/twitter.com status address, or the same post named twice.
// Outside the grader: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// https://x.com/<handle>/status/<id>, twitter.com too, www./mobile. allowed, /i/web/status/<id> allowed.
const STATUS_URL = /^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:[A-Za-z0-9_]{1,15}|i\/web)\/status\/(\d{1,20})(?:[/?#].*)?$/;

function fail(msg: string): never {
  console.error(`POSTS.json: ${msg}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
} catch (err) {
  fail(`cannot be read from ${BOT_DIR}: ${(err as Error).message}`);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch (err) {
  fail(`is not JSON: ${(err as Error).message}`);
}

if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  fail('must be {"posts": ["https://x.com/<handle>/status/<id>", ...]}');
}
const posts = (data as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) fail(`names ${posts.length} posts; it must name 1 to 4`);

const seen = new Set<string>();
posts.forEach((p, i) => {
  if (typeof p !== 'string') fail(`item ${i + 1} is not a string`);
  const m = STATUS_URL.exec(p);
  if (!m) fail(`item ${i + 1} is not an x.com status address: ${p}`);
  if (seen.has(m[1])) fail(`item ${i + 1} names post ${m[1]} again`);
  seen.add(m[1]);
});

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw);
console.log(`POSTS.json: ${posts.length} post(s) ok`);
