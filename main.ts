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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
