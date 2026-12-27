// What an empty coffee cup would text you at 3 PM.
//
// The mug has been empty since noon and has stopped being polite.
// It texts like a neglected partner: timestamps itself, inventories
// what is left inside it (memories and a brown ring), and ends with
// a threat no desk mug should make — it will text the kettle.
//
// Deterministic, standard library only, no network. The program
// validates the message against the gate (UTF-8 text, 1-160
// characters, not only white space) before writing it, so a bad
// edit fails loudly here instead of silently at the scorer.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  "3:00 PM. It's your mug. Empty since noon, holding only memories and a brown ring. Refill me, or I start texting the kettle.";

const characters = [...TEXT].length; // code points, as the gate counts
if (characters < 1 || characters > 160) {
  throw new Error(`entry is ${characters} characters, outside the 1-160 gate`);
}
if (!TEXT.trim()) throw new Error('entry must not be only white space');
if (TEXT.includes('\n')) throw new Error('entry must be one text message');
if (!TEXT.includes('mug')) throw new Error('entry must be mug-voiced');

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT + '\n');
console.log(`wrote entry.txt (${characters} characters)`);
