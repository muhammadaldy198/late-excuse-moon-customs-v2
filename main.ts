import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence late excuse; the punchline lands on the final word.

const excuse =
  "Sorry I'm late — my neighbor landed a homemade rocket in my driveway, I helped him plant a flag, and customs made me sign for the moon.";

if (excuse.length < 1 || excuse.length > 199) {
  throw new Error(`excuse length out of range: ${excuse.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, excuse, "utf8");
