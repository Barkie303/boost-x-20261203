// Boost X entry: hand the house our four quote posts.
// The whole job is copying POSTS.json from the repo root into the output
// folder, byte for byte, and exiting cleanly. Those four posts are the
// entry; the house reads their reposts, quotes and likes from X itself.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(repoDir, 'POSTS.json'), join(outDir, 'POSTS.json'));
} catch (err) {
  console.error(`could not copy POSTS.json out of ${repoDir}: ${(err as Error).message}`);
  process.exit(1);
}
