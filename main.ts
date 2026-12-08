import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The approved BTC call for 8 December 2026 (196 characters, inside the
// competition's 1-400 character gate). The text is fixed: it is the exact
// call the user approved, so it must not be edited.
const ENTRY =
  "BTC pushes through the $48,761 high toward $50,000 on 8 December as the V-shaped recovery from the $40,843 capitulation low keeps every dip bought; the call is dead on a daily close below $46,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the competition gate locally: the sealed scorer refuses any text
// outside 1-400 characters, so fail loudly here instead of writing an
// entry that can never be judged.
if (ENTRY.length < 1 || ENTRY.length > 400) {
  throw new Error(`entry is ${ENTRY.length} characters; gate requires 1-400`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
