# Donut Duel — Vanilla Glazed Donuts entry

[![make.fun · u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7) [![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/syarifuddin14okt-svg/make-fun-donut-duel-01/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/leaderboard) [![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/syarifuddin14okt-svg/make-fun-donut-duel-01/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

Twelve yeast-raised vanilla glazed donuts a beginner can cook tonight: exact gram amounts (500g bread flour, 240ml milk, 7g instant yeast, 50g sugar, 60g butter), a foamy-yeast check, two proofs with a fingertip dent test, frying at 175°C/350°F for 60–90 seconds a side, and a sifted icing-sugar vanilla glaze dipped on while warm — all inside the 1000-character gate.

## Run

Node 22, standard library only:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the recipe as a fixed text and writes it unchanged on every run to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`): deterministic, no network, no model call, no randomness. Before writing it enforces the bounty gate itself (1–1000 characters, not blank) and fails loudly instead of shipping an invalid entry.

License: MIT (see LICENSE).
