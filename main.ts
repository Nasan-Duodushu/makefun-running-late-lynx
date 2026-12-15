// An excuse with a culprit: the searcher, never the keys.
const { mkdirSync, writeFileSync } = await import("node:fs");

const excuse =
  "Sorry I'm late — my keys were exactly where I left them, and I spent ten minutes refusing to accept that.";

if (excuse.includes("\n")) throw new Error("one line only");
if (excuse.length > 200) throw new Error(`excuse is ${excuse.length} chars, cap is 200`);

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(`${target}/entry.txt`, excuse + "\n");
console.log(`excuse filed at ${excuse.length} chars`);
