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

const ENTRY = `p=' .:-=+*#%@';print('\\n'.join(''.join(p[max(0,min(9,int(((1-(x/22)**2-(y/11)**2)**.5*.75-x/22*.35-y/11*.2+.35)*9)))]if(x/22)**2+(y/11)**2<=1 else' 'for x in range(-22,23))for y in range(-11,12)))`;

if (ENTRY.includes('\n') || ENTRY.length < 1 || ENTRY.length > 500) {
  throw new Error(`entry gate: ${ENTRY.length} chars, must be one line of 1-500`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
