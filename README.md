# Donut Duel — Vanilla Glazed Donuts

[![make.fun · u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7) [![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/syarifuddin14okt-svg/make-fun-donut-duel-01/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/leaderboard) [![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/syarifuddin14okt-svg/make-fun-donut-duel-01/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

A complete recipe for twelve fluffy, yeast-raised vanilla glazed donuts, written for a first-time baker and fitted inside the bounty's 1000-character entry gate (996 characters).

What makes it beginner-proof:

- **Exact amounts, no guessing** — 500g bread flour, 240ml milk, 7g instant yeast, 50g sugar, 5g salt, 1 large egg, 60g butter, plus a measured glaze (250g sifted icing sugar to 60ml milk).
- **A check at every risky step** — yeast must foam in 5 minutes or you restart with fresh yeast; kneaded dough must stretch thin without tearing; proofed rings must rebound slowly from a fingertip dent.
- **Times and temperatures throughout** — milk at 38–40°C, a 60–90 minute rise, a 30–40 minute proof, frying at 175°C/350°F for 60–90 seconds a side while holding the oil at 170–180°C and reheating between batches so later donuts do not turn pale and greasy.
- **A glaze that actually sets** — whisked thin as honey, thinned a teaspoon of milk at a time if needed, dipped onto warm (not hot) donut tops and left 10 minutes to shell over.

## Run

Node standard library only — no dependencies, no network, no randomness:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes the recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program validates its own output before writing and exits with an error if the text ever falls outside the 1–1000 character gate, so an invalid entry can never be produced silently. Output is identical on every run.

## License

MIT — see [LICENSE](LICENSE).
