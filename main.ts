// Sell Sunscreen to a Vampire — make.fun entry program.
//
// Writes the one-line sales pitch to /output/entry.txt.
// The pitch: a vampire's only remaining vulnerability is the most
// mundane thing there is — a sunburn — so the sunscreen is not a
// beauty product, it is the one shield an immortal actually needs,
// and buying it buys back the day itself.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Dead for four centuries, and the only thing that can still hurt you is a sunburn \u2014 SPF 50 sunscreen, vampire: buy the bottle and take back the day.";

// Self-validation: the judged line must name both the product
// (sunscreen) and the buyer (vampire), stay one 147-char line,
// and end on the call to buy — fail loudly instead of writing
// a truncated or mistargeted entry.
if (!ENTRY.includes("sunscreen") || !ENTRY.includes("vampire")) {
  throw new Error("entry must name both sunscreen and vampire");
}
if (ENTRY.length !== 147 || ENTRY.includes("\n") || !ENTRY.endsWith("day.")) {
  throw new Error(`entry must be one 147-char line ending in "day.", got ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
