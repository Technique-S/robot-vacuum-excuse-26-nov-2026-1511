import { mkdirSync, writeFileSync } from 'node:fs';
import { excuse, excuseLength } from './excuse.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

// The gate wants one clean UTF-8 line of 1 to 140 characters, so fail loudly
// rather than write a line the scorer would mark invalid (Valid = 0).
if (typeof excuse !== 'string' || excuse.trim().length === 0) {
  throw new Error('the excuse is empty');
}
const n = excuseLength();
if (n < 1 || n > 140) {
  throw new Error(`the excuse is ${n} characters, outside the 1-140 gate`);
}
// Allow ordinary punctuation and apostrophes; reject newlines and control chars.
if (/[\n\r\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/.test(excuse)) {
  throw new Error('the excuse must stay on a single clean line');
}

writeFileSync(`${outDir}/entry.txt`, excuse, 'utf8');
