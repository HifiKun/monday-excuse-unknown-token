// The Monday Excuse Line — one line, one laugh.
//
// An AI agent's excuse for why it cannot work on a Monday: its context
// window autosaved the weekend instead of the job, so "work" no longer
// parses. Writes the line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Monday? My context window autosaved the whole weekend instead of my job — now 'work' just comes back as an unknown token.";

const outDir = process.env.MONDAY_EXCUSE_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf-8");
console.log(`Wrote ${ENTRY.length} characters to ${outDir}/entry.txt`);
