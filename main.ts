import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const RECIPE = "Madam Moiselle at home: 10ml alcohol, top 2 drops each orange, mandarin, bergamot, orange blossom; heart 2 Turkish rose, 2 jasmine, 1 ylang ylang, 1 mimosa; base 1 each patchouli, white musk, vanilla, vetiver, tonka, opoponax. Macerate 4 weeks, filter, patch-test. Do not ingest.";

const requested = process.env.MAKEFUN_OUTPUT_DIR;
const outDir =
  requested !== undefined && requested !== "" && isAbsolute(requested)
    ? requested
    : "/tmp/makefun-output-perfume";

const chars = Array.from(RECIPE);
if (chars.length < 1 || chars.length > 280) {
  throw new Error("Recipe must be 1 to 280 characters.");
}
for (const ch of chars) {
  const n = ch.codePointAt(0) as number;
  if ((n < 32 && n !== 10) || n === 127) {
    throw new Error("Recipe holds a control character.");
  }
}
if (RECIPE.trim().length === 0) {
  throw new Error("Recipe must not be only whitespace.");
}
if (RECIPE !== RECIPE.trim()) {
  throw new Error("Recipe must not have leading or trailing whitespace.");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, RECIPE, "utf8");
chmodSync(target, 0o644);
