// The Midnight Toast Recipe Contest entry.
// Writes one short toast recipe: a single slice of bread plus
// exactly four ordinary pantry ingredients, numbered so the
// count is unmistakable and nothing extra sneaks in.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE_LINES: string[] = [
  "Midnight Chili-Honey Banana Toast",
  "Start: 1 thick slice of sourdough bread.",
  "Only 4 pantry ingredients: 1) 2 tbsp peanut butter, 2) 1/2 ripe banana, 3) 2 tsp honey, 4) 1 tsp chili crisp.",
  "Toast the slice about 2 minutes, until deep golden and crisp at the edges. While hot, spread the peanut butter edge to edge so it softens and shines. Lay on thin banana coins in overlapping rows. Drizzle the honey in ribbons, then dot the chili crisp over the top.",
  "Eat at once: crunchy toast, creamy peanut, jammy banana, floral sweetness, then a slow chili warmth.",
];

const recipe: string = RECIPE_LINES.join("\n") + "\n";

// Gate check, done before writing: the entry must be UTF-8 text of
// 1 to 600 characters (code points, trailing newline included) and
// not only white space. Fail loudly rather than emit a bad entry.
function validateEntry(text: string): void {
  const count: number = [...text].length;
  if (count < 1 || count > 600) {
    throw new Error(`entry.txt must be 1-600 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
  // Round-trip through UTF-8 to prove the text encodes cleanly.
  const roundTripped: string = Buffer.from(text, "utf8").toString("utf8");
  if (roundTripped !== text) {
    throw new Error("entry.txt is not clean UTF-8 text");
  }
  if (!text.endsWith("\n") || text.endsWith("\n\n")) {
    throw new Error("entry.txt must end with exactly one newline");
  }
}

validateEntry(recipe);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
