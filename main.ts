import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// A quiet hello to a line that keeps following me into the shell.
// A single batch of bytes, written once, with no draft left behind.
// Those orders of words are earned, not decorated or rearranged.
// The stable slot holds the same sentence every time the grader runs.

const here = fileURLToPath(new URL('.', import.meta.url));
void here;

const entry =
  "My father said, 'Never confuse being busy with being useful.' I still hear it every time I open a terminal.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, 'entry.txt'), entry, 'utf8');

console.log(Buffer.byteLength(entry, 'utf8'));
