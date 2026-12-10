// Donut Duel entry: one complete, beginner-friendly donut recipe.
//
// Bounty: u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7
// Gate: entry.txt must be 1-1000 characters.
//
// Design notes (written from scratch for this rebuild):
// - A yeast-raised ring is the classic head-to-head donut, so the
//   recipe leads with exact weights rather than cups: 500g flour,
//   240ml milk, one egg and 60g butter give a soft enriched dough
//   near 58% hydration, rich enough to stay tender after frying
//   without turning greasy or collapsing in the oil.
// - Every stage a first-timer can get wrong gets a visible cue
//   instead of a bare instruction: foamy yeast (or restart), a
//   dough that stretches thin without tearing, a fingertip dent
//   that springs back slowly, oil held in a stated temperature
//   band, and glaze the consistency of honey on warm-not-hot
//   donuts so it sets in a shell instead of melting away.
// - Revision 1: the glaze step now says how to rescue a too-thick
//   glaze (milk a teaspoon at a time) instead of only describing
//   the target consistency; funded by tightening step 2's wording.
// - Revision 2: the fry step now tells the cook to let the oil
//   recover between batches, the classic beginner failure that
//   turns later donuts pale and greasy; funded by dropping the
//   title's time estimate (the step times still sum clearly) and
//   tightening steps 2 and 5.
// - Deterministic by construction: fixed text, Node standard
//   library only, no network, no randomness, no model call. The
//   same bytes land in entry.txt on every run, and the program
//   refuses to write anything outside the 1-1000 character gate.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 1000;

// The recipe itself. Lines are kept separate so the structure
// (title, dough, glaze, five numbered steps) stays easy to audit
// against the character budget.
const RECIPE_LINES: readonly string[] = [
  "Vanilla Glazed Donuts (12)",
  "Dough: 500g bread flour, 240ml milk, 7g instant yeast, 50g sugar, 5g salt, 1 large egg, 60g melted cooled butter, 2 tsp vanilla, ¼ tsp nutmeg.",
  "Glaze: 250g sifted icing sugar, 60ml milk, 1 tsp vanilla, pinch salt. Oil to fry.",
  "1. Warm milk 38–40°C/100–105°F, whisk in yeast + 1 tbsp sugar, rest 5 min, foamy; if flat, restart, fresh yeast.",
  "2. Mix flour, rest of sugar, salt, nutmeg; add milk mix, egg, butter, vanilla. Stir shaggy; rest 10 min; knead 8–10 min, smooth, tacky, stretches thin, untorn.",
  "3. Cover; rise 60–90 min, doubled. Roll 1.5cm thick on floured board; cut 8cm rounds, 3cm holes, re-roll scraps once. On floured tray, cover; proof 30–40 min, puffy; dent rebounds slowly.",
  "4. Heat 5cm oil to 175°C/350°F. Fry 2–3 at a time, 60–90 sec/side, deep golden, keep 170–180°C, reheat between batches; holes 30 sec/side. Drain on rack.",
  "5. Whisk glaze thin as honey (thin with milk 1 tsp at a time). Dip warm, not hot, donut tops, drip excess, set 10 min. Eat fresh.",
];

function buildEntry(): string {
  const text = RECIPE_LINES.join("\n").trim();
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry.txt would be ${text.length} characters; gate is 1-${MAX_CHARS}`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry.txt would be blank");
  }
  return text;
}

function main(): void {
  const entry = buildEntry();
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const destination = join(outputDir, "entry.txt");
  writeFileSync(destination, entry, "utf8");
  chmodSync(destination, 0o644);
  console.log(`wrote ${entry.length} characters to ${destination}`);
}

main();
