import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const line: string =
  "'Fake it till you make it,' so half-sedated I nodded when the dentist asked 'this one?' and lost a perfectly healthy molar.";

// Gate check: exactly one line of 1-140 characters, or fail loudly
// instead of writing an entry that would be rejected anyway.
if (line.length < 1 || line.length > 140 || /[\r\n]/.test(line)) {
  throw new Error(
    `entry line must be a single line of 1-140 chars, got ${line.length}`,
  );
}

const scriptDir: string = dirname(fileURLToPath(import.meta.url));
const configured: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputDir: string = isAbsolute(configured)
  ? configured
  : resolve(scriptDir, configured);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
