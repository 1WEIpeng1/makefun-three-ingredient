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

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
