// Entry for the make.fun boost-posts bounty: copies POSTS.json to the output
// directory so the house can read the four post addresses. Node 22, stdlib only.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const parsed = JSON.parse(readFileSync(source, 'utf8'));
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0 || parsed.posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 post addresses');
  process.exit(1);
}
for (const post of parsed.posts) {
  if (typeof post !== 'string' || !post.startsWith('https://x.com/')) {
    console.error(`not an X post address: ${post}`);
    process.exit(1);
  }
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'POSTS.json'));
console.log(`wrote ${parsed.posts.length} post addresses`);
