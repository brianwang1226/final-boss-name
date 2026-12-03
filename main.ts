import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-60 chars, not only whitespace.
// Brief: one original name for a video game's final boss, 1-3 words.
// Judge (z-ai/glm-5.3-flash, pairwise): (1) original boss name, (2) sounds
// epic aloud, (3) memorable, (4) hints at scale/power/menace, (5) fresh,
// not a blend of familiar fantasy/sci-fi name parts. Top 7 share $2.
const MAX_CHARS = 60;

// Winner-study rounds 3-4: premise fresh - "The Fourth Wall" has 0 hits on
// the live board (1,856 entries, titles read 2026-12-03 08:2x CST) and 0 in
// used-premises.md. The field converged on four saturated templates:
// "The Last X" (Silence 17, Verdict 16, Lullaby 14, Liturgy 11), "The Hollow
// X" (Choir 53, Sun 7, Verdict 4, Crown 3), "The Ninth X" (Silence 27,
// Bell 6) and "Mother of X" (Teeth 4, Static 5, Endings 4). This entry
// breaks all four templates: no Last/Hollow/Ninth/Mother, no adjective-noun
// fantasy blend. Concrete object: the fourth wall itself, the boundary
// between player and game - the boss IS the boundary, and it breaks.
// Countable: "Fourth". Two layers: (1) the wall every player knows,
// (2) the final encounter is the wall itself turning on you. Short, spoken
// aloud it lands like a health-bar title. 15 chars = 25% of the 60 gate;
// the judge says length for its own sake does not count, and a 3-word name
// is the required form, so no padding.
// (Second pass: wording confirmed - "The Fourth Wall" stays as is; no
// padding, no subtitle, no "The Final" prefix - the name is the whole entry.)
const ENTRY = "The Fourth Wall";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
