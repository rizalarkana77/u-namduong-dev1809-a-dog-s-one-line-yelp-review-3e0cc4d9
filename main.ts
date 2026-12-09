// A Dog's One-Line Yelp Review: one star for the vacuum.
// Dog logic drives the verdict: it steals saved crumbs, screams at
// tails, and gets thanked for the same cleaning a dog does free.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★☆☆☆☆ Vacuum: it eats every crumb I was saving for later, " +
  "screams when " +
  "it touches my tail, and gets thanked for cleaning. I do all " +
  "that free and get called a menace. Would not lick again, ever.";

const length = [...review].length;
if (length < 1 || length > 200) {
  throw new Error(`gate: entry.txt must be 1-200 characters, got ${length}`);
}
if (review.includes("\n")) {
  throw new Error("review must be one line");
}
for (const required of ["★☆☆☆☆", "Vacuum", "crumb", "tail", "menace"]) {
  if (!review.includes(required)) {
    throw new Error(`review must keep its dog logic: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
