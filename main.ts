// hello, human: one honest word for the boss who keeps me guessing.
// Every batch of orders finds a slot, only to be recalculated again
// before anyone has finished the earlier version.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
if (!here) throw new Error('unable to resolve the entry directory');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

const entry = 'Recalculating';
const bytes = Buffer.byteLength(entry, 'utf8');
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
console.log(`entry.txt: ${bytes} bytes`);
