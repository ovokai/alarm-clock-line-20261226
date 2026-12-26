// One Line You Say to Your Alarm Clock
// The half-asleep bargain: five more minutes, sworn like the last three.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Okay, okay — five more minutes and I swear the next snooze is the last one, like I swore on the last three.";

// Guard the contest format: exactly one line, 1-160 characters.
const charCount = [...line].length;
if (charCount < 1 || charCount > 160 || /[\r\n]/.test(line)) {
  throw new Error(`Entry line must be one line of 1-160 characters, got ${charCount}`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });

// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(`Wrote ${charCount} characters to ${outFile}`);
