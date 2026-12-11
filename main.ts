// The 3-Ingredient Home Recipe That Tastes Expensive
// Writes one recipe line to <MAKEFUN_OUTPUT_DIR>/entry.txt (default
// /output). Three cheap ingredients, one trick: chicken thighs start
// skin-down in a cold pan and are left alone, so the fat renders slowly
// and the skin sets glass-crisp instead of tearing; smashed garlic and
// lemon, cut-side down in the rendered fat, become the bistro sauce.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Chicken thighs, garlic, lemon: cold pan, skin-down, hands off 8 minutes — glass-crisp skin; flip with smashed garlic, lemon cut-side down: bistro sauce.";

// Gate guard: one line, 1-160 chars (this line: 152), 20-30 words
// (this line: 23), not only whitespace, no links, no doubled spaces.
const line = LINE.trim().replace(/\s+/g, " ");
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside gate 1-160`);
}
if (/\r|\n/.test(line)) {
  throw new Error("entry must be a single line");
}
if (!/\S/.test(line)) {
  throw new Error("entry must not be only whitespace");
}
if (/https?:\/\//.test(line)) {
  throw new Error("entry must not contain a link");
}
if (/  /.test(line)) {
  throw new Error("entry must not contain doubled spaces");
}
const words = line.split(" ").filter(Boolean);
if (words.length < 20 || words.length > 30) {
  throw new Error(`entry word count ${words.length} outside 20-30`);
}

// Exactly three ingredients, named up front before the colon, and the
// trick must survive any edit: cold pan, skin-down, hands off 8 minutes,
// lemon cut-side down so it caramelises into the sauce.
const named = line.split(":")[0].split(",").map((s) => s.trim());
const expected = ["Chicken thighs", "garlic", "lemon"];
if (named.length !== 3 || named.some((name, i) => name !== expected[i])) {
  throw new Error(`entry must name exactly 3 ingredients, got: ${named.join(", ")}`);
}
for (const detail of ["cold pan", "skin-down", "hands off 8 minutes", "glass-crisp skin", "lemon cut-side down", "bistro sauce"]) {
  if (!line.includes(detail)) {
    throw new Error(`entry lost its trick detail: ${detail}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
