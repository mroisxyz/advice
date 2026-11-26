import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// thinking_revised: say hello to a rubber band, the least exciting thing in any drawer.
// The review still ships as one batch, with one file and nothing else to configure.

const REVIEW = 'Rubber band: holds nothing, snaps unexpectedly, and somehow always ends up in the drawer you needed.';

// thinking_revised on the orders: exact bytes, no trailing newline, one log line.
// MAKEFUN_OUTPUT_DIR may be absolute or relative; relative paths use this slot.

const here = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outPath = resolve(here, outputDir);

mkdirSync(outPath, { recursive: true });

const data = new TextEncoder().encode(REVIEW);
writeFileSync(resolve(outPath, 'entry.txt'), data);

console.log(`entry.txt: ${data.byteLength} bytes`);
