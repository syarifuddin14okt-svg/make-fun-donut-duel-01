// donut-duel-01 — make.fun entry for "Donut Duel: Recipes Go Head to Head"
// (u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7).
//
// Node 22, standard library only. Writes one complete donut recipe to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: no network, no model call, no randomness.
//
// The recipe: yeast-raised vanilla glazed donuts at tested ratios —
// 500g flour to 240ml milk plus an egg (~58% hydration), 7g yeast,
// 50g sugar, 60g butter — proofed twice and fried at 175°C, so a
// beginner gets a pillowy, cooked-through ring, not bread or cake.
//
// Revisions: (1) precision pass — "1 egg" became "1 large egg" and the
// icing sugar is now sifted, paid for by tightening the knead/proof
// wording; (2) the closing line now tells the beginner when to eat
// ("eat within hours") instead of only praising the result; (3) the
// glaze step now gives a consistency cue ("thin as honey"), says to
// dip only the tops, and warns warm-not-hot so the glaze sets instead
// of melting off — funded by tightening the proof/fry wording and
// cutting the closing praise; (4) the knead endpoint is now a
// plain-language windowpane test ("stretches thin without tearing")
// instead of vague "smooth, elastic, tacky", "remaining sugar"
// clarifies the split from step 1, and a flat yeast mix now says to
// restart with fresh yeast. An earlier
// draft also carried parchment-square transfer instructions; they were
// cut because the yeast-foam check, dent test and oil-temperature band
// matter more to a first timer inside the 1000-character gate.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 1000;

const RECIPE = [
  "Vanilla Glazed Donuts (12, ~2 hrs)",
  "Dough: 500g bread flour, 240ml milk, 7g instant yeast, 50g sugar, 5g salt, 1 large egg, 60g melted cooled butter, 2 tsp vanilla, ¼ tsp nutmeg.",
  "Glaze: 250g sifted icing sugar, 60ml milk, 1 tsp vanilla, pinch salt. Frying oil.",
  "1. Warm milk 38–40°C/100–105°F, whisk in yeast + 1 tbsp sugar, rest 5 min till foamy—if flat, restart with fresh yeast.",
  "2. Mix flour, remaining sugar, salt, nutmeg, then milk mix, egg, butter, vanilla; stir shaggy, rest 10 min, knead 8–10 min till smooth, tacky, stretches thin without tearing.",
  "3. Cover; rise 60–90 min, doubled. Roll 1.5cm thick on floured board; cut 8cm rounds, 3cm holes (re-roll scraps once). Cover on floured tray, proof 30–40 min, puffy; dent springs back slowly.",
  "4. Heat 5cm oil to 175°C/350°F; fry 2–3 at a time, 60–90 sec/side, deep golden, holding 170–180°C (holes 30 sec/side). Drain on rack 1 min.",
  "5. Whisk glaze thin as honey; dip tops of warm, not hot, donuts, let excess drip, set 10 min; eat within hours.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = RECIPE.trim();
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(
      `entry text is ${text.length} characters, outside the 1-${LIMIT} gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry text is blank");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  chmodSync(target, 0o644);
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
