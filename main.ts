// SPDX-License-Identifier: MIT
// Midnight Honey-Butter Crunch Toast — a deterministic toast recipe writer.
// Writes one short recipe (one slice of bread, four pantry ingredients)
// to /output/entry.txt, exactly as the competition gate requires.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Honey-Butter Crunch Toast

One thick slice of white bread, 1 tablespoon salted butter, 1 teaspoon honey, a pinch of cinnamon, a few flakes of sea salt. Butter the bread, then lay it butter-side down in a hot dry pan. Fry 2 minutes until deep gold and crackling. Flip, toast 1 minute more. Slide onto a plate, drizzle the honey in zigzags, dust with cinnamon, finish with sea salt. Shattering buttery crunch, warm honey melting into the crumb, cinnamon heat, a salty sparkle on the finish. One pan, three minutes, no toaster — midnight comfort that tastes like a bakery at 2 a.m.`;

// The gate accepts UTF-8 text of 1 to 600 characters; refuse to write
// anything outside it rather than emit an invalid entry.
if (RECIPE.length < 1 || RECIPE.length > 600) {
  throw new Error(`recipe is ${RECIPE.length} characters, outside the 1-600 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} characters)`);
