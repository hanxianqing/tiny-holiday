import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Second-Chance Monday, for Monday 2026-12-14: one quit thing gets a 10-minute comeback.
// The charm is the list: three abandoned things everyone recognises, then a tiny doable act.
const LINE =
  "Second-Chance Monday: give one thing you quit — the plant, the novel, the gym bag — a 10-minute comeback today.";

// Gate: the holiday must be 1-140 characters of real text.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`tiny holiday must be 1-140 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
