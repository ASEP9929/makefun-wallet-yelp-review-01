import { mkdirSync, writeFileSync } from "node:fs";

// Final revision: trim under the 199-character gate with room to spare,
// keep the two named charges, and land the fond-but-fed-up sting —
// she swears she won't return, yet she's still in his back pocket.
const entry =
  "★★☆☆☆ His wallet here: I paid $47 for a glow-in-the-dark toilet seat at 2:13 a.m. and 8 months of a meditation app he snores through. Would not be carried again, yet here I sit in his back pocket.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log([...entry].length);
