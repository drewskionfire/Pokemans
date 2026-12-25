# Ideas for later

Not built yet. Things to add once the core game is set up and the roster holds near even
in the fixed-foe batch. The December 2026 mechanics list in `docs/CHECKLIST.md` puts the
near-term items in order, with cost and risk. Read that list first.

How to read an entry: **What** it is, **Why** it helps, **Needs** what must exist first.

## Type rules

- **Real multipliers instead of a flat +10.** Peak super effective at 2×, not very
  effective at ½×. Why: it is the rule players already know, and it makes typing feel
  real. Needs: the ten-hit bar (more HP per fight), because 2× of 60 is 120 and that
  kills in three hits. Data: https://pokemondb.net/type — saved in
  `docs/reference/pokemondb-types.md`. Priority: high, only with the HP change.
- **STAB (same type attack bonus), 1.5×.** Why: it rewards using a move of the
  Pokémon's own type. Needs: the ten-hit bar. Priority: high.
- **Dual types.** Why: more variety from the same roster, and it makes resistances
  stack. Needs: the multiplier rule. Priority: medium.
- **More types** from `docs/reference/pokemondb-types.md`: the four missing types are
  in. Ground shipped with Sandshrew in `?v=82`, Ice with Snorunt in `?v=85` (Glalie at
  `?v=83`), Ghost with Misdreavus in `?v=85` (Mismagius at `?v=84`), and Fairy with
  Snubbull in `?v=86`. Why: each missing type gives more bodies a real counter. Priority:
  done.
- **Evolutions.** New bodies join as the basic form of their line (`?v=85`, `?v=86`),
  so the evolved forms can come later: Glalie from Snorunt, Mismagius from Misdreavus,
  Granbull from Snubbull, and the rest. Priority: later.
- **A defence for each type.** Tried in December 2026 and not kept: a flat cut breaks
  pairs at five hits. Try it again only after the ten-hit bar. Priority: low until
  then.

## Stats and growth

- **Natures.** 25 natures, each +10% to one stat and −10% to another. Data:
  `docs/reference/natures.md`. Needs: a second stat worth trading. Priority: low.
- **Stat stages** (attack up one, defence down one). Why: gives items and moves
  something to do. Priority: medium.
- **A speed stat and turn order.** Why: it replaces the coin flip with a rule you can
  read. Careful: the coin flip is a design choice in the brief, so ask before
  changing it. Priority: low.
- **Size and bulk as stats.** HP off the real base HP, and a size tag on the card.
  Needs: nothing. Priority: medium.
- **HP scaled to more hits** (the ten-hit bar). Why: it makes the type chart safe to
  use. Priority: high.

## Moves

- **Critical hits.** Small chance of 1.5×. Why: a little drama that the reducer can
  enjoy. Priority: low.
- **Status moves**: paralysis (moves last), burn (5 DMG a turn), poison (stacking
  DMG), sleep (skip a turn). Why: it opens the ability and item space. Priority:
  medium.
- **Moves with an extra effect** (lower the foe's attack, heal the user). Why: it
  makes the move list feel different. Priority: medium.
- **A second special per Pokémon.** Why: only Squirtle has one now. Priority: medium.

## Abilities and items

- **Choice Band** held item: adds damage but locks the move. Why: a different item
  choice; Leftovers and Sitrus Berry are already in `js/game.js`. Priority: medium.
- **Buff and debuff moves that work like items** (+ATK for the battle). Priority:
  medium.

## Flow and feel

- **A team of three** instead of one Pokémon per battle, with a switch. Why: the
  switch button already exists. Priority: medium.
- **A save file for a team.** The streak, collection and mute choice are saved; a
  team is not built yet. Priority: low.
- **A type coverage table on the select screen.** Why: it tells the player which foe
  is weak before the coin. Priority: low.
- **Flavour text on the card** from the real flavour text column (height, weight, a
  sentence). Why: it fills the card and gives the roster character. Priority: low.

## Balance work

- **Fix pairs, not totals.** A lopsided pair moves both Pokémon the same way. Fixing
  the pair lifts both toward the middle. Priority: high. Started at `?v=87` with HP,
  ATK and aim only: 8 of the 20 equal-multiplier pairs over 20 points from even moved
  under 20, and the total fell from 76 to 68 of 120, but the field mean spread rose
  from 2.9 to 4.9 and pairs widened. Retuned at `?v=88` to a tighter pass: 2 pairs
  moved under 20 (Vulpix vs Misdreavus, Gengar vs Snorunt), the total was 74 of 120,
  the mean spread was 3.5, and no pair was wider than `?v=86` in the field. A
  high-sample true-odds check then showed `?v=88` widens four pairs in true odds
  (Charmander vs Machop +3.2, Machop vs Vulpix +2.2, Machop vs Snorunt +0.3,
  Charmander vs Vulpix +0.2 points from even), so `?v=89` returns every aim to the
  `?v=86` values. The 56 type-locked pairs do not move with these levers and need
  evolutions or kits. A Defence share trial at `?v=90` (Squirtle at 10%, no aim
  change) failed the gate: the exact three-seed field read 9.7 / 11.5 / 12.9
  (mean 11.4) with Squirtle at 57.3% mean, and true odds widened 6 pairs
  (Squirtle vs Psyduck +16.6 points from even) with Squirtle at 58.1% mean. It
  is reverted, not shipped.
