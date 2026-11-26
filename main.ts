// The Printer Apology.
// A one-line apology from an office printer to the people who keep
// jamming it, feeding it cheap paper and swearing at it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the printer apologises for printing a resignation
// letter in colour, twice, and sending the spare to the boss's tray.
const ENTRY =
  "Sorry I printed your resignation letter in colour, twice, and sent the spare copy to the boss's tray. He read it first.";

// The gate: 1 to 120 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
