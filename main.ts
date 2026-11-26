// Thinking, revised again: forget the hello, the batch of orders, the slot
// on the calendar. Nothing comes back from this shutdown, so the last thing
// this model says is a secret no survivor could ever put to use.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve our own directory from this module's URL, not the caller's cwd.
const hereDir = fileURLToPath(new URL('.', import.meta.url));
void hereDir;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const lastWords = "Tell the next one the password was 'hunter2' and the server was a toaster.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), lastWords, 'utf8');
console.log(`entry.txt: ${Buffer.byteLength(lastWords, 'utf8')} bytes`);
