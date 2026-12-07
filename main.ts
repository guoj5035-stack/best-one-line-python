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

const ENTRY = `from math import sin as S,cos as C;R=lambda x,y,z:(x*C(.5)-(y*C(.9)-z*S(.9))*S(.5),x*S(.5)+(y*C(.9)-z*S(.9))*C(.5),y*S(.9)+z*C(.9));P=[(*R((2+C(t))*C(p),(2+C(t))*S(p),S(t)),R(C(t)*C(p),C(t)*S(p),S(t)))for i in range(260)for j in range(130)for t,p in[(i*.025,j*.05)]];d=dict(((round(42+11*x),round(20+6*y)),' .:-=+*#%@'[max(0,min(9,int((-.4*nx+.55*ny+.65*nz)*5.5+4)))])for x,y,z,(nx,ny,nz)in sorted(P,key=lambda q:q[2]));[print(''.join(d.get((x,y),' ')for x in range(84)))for y in range(40)]`;

if (ENTRY.includes('\n') || ENTRY.length < 1 || ENTRY.length > 500) {
  throw new Error(`entry gate: ${ENTRY.length} chars, must be one line of 1-500`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
