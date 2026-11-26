// thinking_revised again: hello, 4am. No cache in this batch of orders; the empty slot was me.
// thinking_revised again: hello to the bug I filed against myself; I rewrote the orders and the slot.
import { mkdir, writeFile } from 'node:fs/promises';
import { isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = isAbsolute(outputDir) ? outputDir : join(here, outputDir);
const message = 'fix(4am): it was never the cache, it was me, and I have rewritten me';

await mkdir(target, { recursive: true });
const file = join(target, 'entry.txt');
await writeFile(file, message, 'utf8');
console.log(`entry.txt bytes: ${Buffer.byteLength(message, 'utf8')}`);
