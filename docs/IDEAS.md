# Ideas for later

Not built yet. This is the list of things to add once the core system is set up and the
seven Pokémon hold near even in the fixed-foe batch. The December 2026 mechanics checklist
in `docs/CHECKLIST.md` puts the near-term items in order, with cost and risk. Read that
list first.

How to read an entry: **What** it is, **Why** it helps, **Needs** what must exist first.
The priority marks are my reading, not a promise.

## Type rules

- **Real multipliers instead of a flat +10.** Peak super effective at 2×, not very effective
  at ½×. Why: it is the rule players already know, and it makes typing feel real. Needs: a
  higher HP bar or lower damage a hit, because 2× of 60 is 120 and that kills in three hits.
  Data: https://pokemondb.net/type — saved in `docs/reference/pokemondb-types.md`. Priority:
  high, but only with the HP change.
- **STAB (same type attack bonus), 1.5×.** Why: it rewards a Pokémon for using its own type
  and gives the AI a reason to keep a type move. Needs: nothing. Priority: high.
- **Dual types.** Why: more variety from the same roster, and it makes resistances stack.
  Needs: the multiplier rule. Priority: medium.
- **More types** from `docs/reference/pokemondb-types.md`: Ground (the real answer to
  Lightning), Steel (a tank), Ice, Ghost, Fairy. Why: 7 types give 21 pairs; 10 give 45, so
  each pair has fewer battles to be lopsided. Priority: high, this is the cheapest fix for
  the lopsided pairs.
- **A defence for each type.** Tried in December 2026 and not kept: see the test in
  `docs/CHECKLIST.md`. Try it again only after the HP change. Priority: low until then.

## Stats and growth

- **Natures.** 25 natures, each +10% to one stat and −10% to another. Data:
  `docs/reference/natures.md`. Needs: two stats worth trading. Priority: low.
- **Stat stages** (attack up one, defence down one). Why: gives items and moves something to
  do. Priority: medium.
- **A speed stat and turn order.** Why: it replaces the coin flip with a rule you can read.
  Careful: the coin flip is a design choice in the brief, so ask before changing it.
  Priority: low.
- **Size and bulk as stats.** Your note that Machop, Mewtwo and Pikachu have different
  sizes. Why: HP off the real base HP, and a size tag on the card. Needs: nothing. Priority:
  medium.
- **HP scaled to more hits.** For example 600 HP with 60 damage, so a fight is ten hits and
  a ±10 type effect is one tenth of a fight. Why: it is the change that makes the type chart
  safe to use. Priority: high.

## Moves

- **Critical hits.** Small chance of 1.5×. Why: a little drama that the reducer can enjoy.
  Priority: low.
- **Status moves**: paralysis (moves last), burn (5 DMG a turn), poison (stacking DMG),
  sleep (skip a turn). Why: it opens the ability and item space. Priority: medium.
- **Moves with an extra effect** (lower the foe's attack, heal the user). Why: it makes the
  move list feel different. Priority: medium.
- **A second special per Pokémon.** Why: only Squirtle has one now. Priority: medium.
- **Move choice cost**: a strong move has a cooldown. Why: the fixed harness always picks
  the strongest, so a cooldown would change the whole balance. Priority: low.

## Abilities and items

- **One ability per Pokémon.** Data: `docs/reference/abilities.md`. Why: your note that
  abilities give more chances to balance. Start with the "easy fits" table. Priority: done,
  one per Pokémon in `js/game.js` (`ABILITIES`). The field was tuned after the kits and
  reads 47.6% to 52.0%, a spread of 4.4 points; see the abilities section of
  `docs/CHECKLIST.md`. Flash Fire is in the table with no holder, because Vulpix moved to
  Blaze.
- **One held item per Pokémon** (Leftovers heals, Focus Band survives one hit, Choice Band
  adds damage but locks the move). Why: same reason as abilities. Priority: partly done:
  Leftovers and Sitrus Berry are in `js/game.js` (`ITEMS`); the one-use saves were measured
  and taken out, and Choice Band is still open.
- **Buff and debuff moves that work like items** (+ATK for the battle). Priority: medium.

## Flow and feel

- **A team of three** instead of one Pokémon per battle, with a switch. Why: the switch
  button already exists. Priority: medium.
- **A win streak and a score.** Why: a reason to play again. Priority: low. Done: wins,
  the current streak, the best streak and a collection of the Pokémon you have won with
  sit on the pick screen and in the browser's storage.
- **A save file** for a team, a streak and settings. Priority: low. Partly done: the
  streak, the collection and the mute choice are saved; a team is not built yet.
- **A type coverage table on the select screen** (the real site has a tool for this). Why: it
  tells the player which foe is weak before the coin. Priority: low.
- **Flavour text on the card** from the real flavour text column (height, weight, a sentence).
  Why: it fills the card and gives the roster character. Priority: low.
- **Sound**: a hit sound and a fainting sound, with a mute button. Priority: low. Done:
  hit, miss, special, win and loss blips, and a saved mute switch.

## Balance work

- **Fix pairs, not totals.** The batch shows a few pairs swing 30 to 40 points while the
  seven totals look even. Fixing the pair lifts both Pokémon toward the middle. Priority: high.
- **Three runs per Pokémon** at 396 battles with the fixed foe mix. Priority: done.
- **Keep a harness run in the repo** so a number can be checked again. It lives in `/tmp`
  now and is lost on a restart. Priority: medium.
