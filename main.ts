// best-one-line-python: writes the entry text for make.fun's
// "Best One Line of Python" bounty.
//
// The judged text is a single line of Python (see README.md).
//
// The same line lives in one_liner.py so it can be run directly
// with python3. This writer only copies that text, byte for byte,
// to /output/entry.txt (no trailing newline), after checking the
// bounty's gate locally: one line, 1-500 characters.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `r=[0]*68+[1]+[0]*11;[print(''.join(' █'[c]for c in r))or r.__setitem__(slice(None),[110>>(r[i-1]*4+r[i]*2+r[(i+1)%80])&1 for i in range(80)])for _ in range(84)]`;

if (ENTRY.includes('\n') || ENTRY.length < 1 || ENTRY.length > 500) {
  throw new Error(`entry gate: ${ENTRY.length} chars, must be one line of 1-500`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
