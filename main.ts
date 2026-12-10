// Letter to Your Future Self: One Crypto Lesson
// make.fun — u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc
// Writes one short letter to /output/entry.txt (override with MAKEFUN_OUTPUT_DIR).
// Node 22, stdlib only. No network, no randomness: the same letter every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter = [
  "Dear future me,",
  "",
  "Remember the night you sold at 2 a.m. because the chart scared you, then watched it climb back by morning without you. You did not lose money that night. You lost sleep, and the nerve to hold the plan on the sticky note stuck to your monitor — the one you wrote when you were calm.",
  "",
  "Next time the red candles come, close the app. Read the plan, not the price. Fear at 2 a.m. is a terrible editor.",
  "",
  "Keep the plan. — Me",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter + "\n", "utf8");
console.log(`Wrote ${letter.length} characters to ${join(outDir, "entry.txt")}`);
