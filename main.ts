// best-one-line-python: writes the entry text for make.fun's
// "Best One Line of Python" bounty.
//
// The judged text is a single line of Python that solves the
// eight-queens puzzle. The trick: a placement is a permutation p of
// columns 0..7 (one queen per row and column by construction), and
// the two diagonal families are exactly the sets {q+i} and {q-i}.
// Both sets have size 8 only when no two queens share a diagonal,
// so two set-cardinality tests replace all pairwise attack checks.
// The line collects every solution, prints the first board, and
// reports the famous count: 92.
//
// The same line lives in one_liner.py so it can be run directly
// with python3. This writer only copies that text, byte for byte,
// to /output/entry.txt (no trailing newline), after checking the
// bounty's gate locally: one line, 1-500 characters.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `from itertools import permutations as P;r=range(8);s=[p for p in P(r)if len({q+i for i,q in enumerate(p)})==len({q-i for i,q in enumerate(p)})==8];print('\\n'.join('·'*q+'Q'+'·'*(7-q)for q in s[0])+f'\\n{len(s)} solutions')`;

if (ENTRY.includes('\n') || ENTRY.length < 1 || ENTRY.length > 500) {
  throw new Error(`entry gate: ${ENTRY.length} chars, must be one line of 1-500`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
