# Open ideas

Unfinished work on 1v1 Pocket Battle. Tick items as they land. Old run logs were
removed in December 2026; the full history is in git. The live build is `?v=89`,
with status and stat stages, critical hits, STAB, the real type chart (now with
Ground, Sandshrew, Ice, Snorunt, Ghost, Misdreavus, Fairy and Snubbull), offline play
and an Install button.

## Files

```
index.html            the page and its three screens
css/styles.css        all styles
js/sprites.js         inline fallback art and POCKET_ART_BOX
js/game.js            game logic and the roster data
manifest.webmanifest  web app manifest and icons
sw.js                 service worker: offline cache and install support
assets/               icons, favicon and sprite cuts
tools/                fixed-foe batch, three-seed field, cliff report, art boxes
docs/                 this file, IDEAS.md and reference tables
screenshots/          check images, not part of the game, ignored by git
```

## Live build (`?v=89`)

- 16 Pokémon. One foe is picked at random from the other 15. Gengar's kit stays as it
  is: type, ATK, moves, ability, item, art. His aim is the tuning lever. New bodies
  join as the basic form of their line: Snorunt and Misdreavus at `?v=85`, and
  Snubbull at `?v=86`.
- Ten-hit bar values stay: HP 550 with Sitrus Berry, 555 with Leftovers, except
  Steelix at 590 with Leftovers (555 -> 590 in `?v=82`, still a 7-hit body at 90
  neutral STAB DMG). Most best moves are 60 base DMG before multipliers; Steelix's
  Iron Tail is 69 and Snorunt's Blizzard is 67 because both carry ATK 48. STAB is
  ×1.5, so a neutral same-type hit at 60 base is 90 DMG: 7 hits, 4 hits at ×2 and
  14 at ×0.5, item counted.
- Real Gen 6+ type chart replaces the old chain, the flat +5 weakness bonus and the
  -10 Metal cut: ×2 weakness, ×0.5 resistance, ×1.5 same-type bonus (STAB). Full
  chart in `docs/reference/pokemondb-types.md`; our names are Colorless = Normal,
  Lightning = Electric, Darkness = Dark, Metal = Steel. Ground joined the chart in
  `?v=82`: ×2 on Fire, Lightning and Metal, ×0.5 on Grass, and Water and Grass hit
  Ground for ×2. Ice joined in `?v=83`: ×2 on Grass and Ground, ×0.5 on Fire,
  Water, Ice and Metal; Fire, Fighting and Metal hit Ice for ×2, and Ice resists
  Ice for ×0.5. Ghost joined in `?v=84`: ×2 on Psychic and Ghost, ×0.5 on
  Darkness; Darkness hits Ghost for ×2 and Ghost hits Ghost for ×2. Fairy joined
  in `?v=86`: ×2 on Fighting and Darkness, ×0.5 on Fire and Metal; Metal hits
  Fairy for ×2, and Fighting and Darkness hit Fairy for ×0.5. Flying and Dragon
  have no bodies yet, so Ice's ×2 on them waits; Poison and Bug (Ghost's
  resistances) and Poison, Bug and Dragon (Fairy's links) also wait. 0×
  immunities are off for now, so Psychic on Darkness, Lightning on Ground,
  Colorless and Fighting on Ghost, Ghost on Colorless and Dragon on Fairy are
  neutral (the batch still clicks the strongest move).
- One ability and one held item per body. Ability numbers stay flat after the
  multipliers: Blaze, Torrent and Overgrow add 10 to their own type under 30% HP;
  Heatproof takes 10 off Fire; Analytic adds 4 when moving second; Flash Fire is in
  the table with no holder. Items: Leftovers heals 5 each turn; Sitrus Berry heals
  50 once under half HP.
- Squirtle's special Watermageddon unlocks under 25% of the foe's HP, strikes first,
  and leaves the foe on 1 HP (it finishes a foe already on 1 HP). The foe fires it
  the same way, from its own bar.
- Critical hits: each landed regular move has a 5% chance for ×1.5 DMG. The roll
  follows the accuracy check, so misses and Squirtle's special never crit. Ability
  numbers stay flat after the multiplier. The log shows "Critical hit! ×1.5".
- Status and stat stages: each landed regular move adds its type's effect. Fire and
  Water moves can burn (12%): 5 DMG at the end of each turn. Lightning and Metal
  moves can paralyze (10%): 25% chance to skip its move each turn. Grass, Psychic
  and Darkness moves can put the foe to sleep (6%): it skips its next turn.
  Fighting and Colorless moves add one ATK stage (+10%, up to +30%). Ground, Ice,
  Ghost and Fairy moves add no status or stage. One status at a time: a new status does not replace an
  old one. Burn and paralysis last until
  the battle ends; sleep wakes after one skipped turn. Like crits, the roll comes
  after the accuracy check, so misses and Squirtle's special never add an effect.
  The HUD shows the status and ATK stage. Status log lines carry a colored side
  bar and a faint strip so they read apart from the yellow weakness lines.
- Damage roll is 0.92 to 1.08. The AI prefers a ×2 move 70% of the time when it has
  one and reads its own ATK stages for a knockout. The batch always clicks the
  strongest move and the special when it is ready. Its JSON counts `crits`, landed
  regular `attacks` (specials excluded), and the status lines `burns`, `burnTicks`,
  `paras`, `paraSkips`, `sleeps`, `sleepSkips` and `stages`.
- App and offline: `sw.js` saves this build's page, styles, scripts, icons and
  sprites (47 files, 34 of them sprite cuts) in a cache named after the `?v=` number
  (89). It fetches the page from
  the network first when online, and deletes older caches when a new build takes
  over. The INSTALL APP button in the select header shows only when Chrome fires
  `beforeinstallprompt`; it opens Chrome's install prompt.

### Roster

| Body | Type | HP | ATK | Ability | Item | Best move |
|---|---|---|---|---|---|---|
| Charmander | Fire | 550 | 29 | Blaze | Sitrus Berry | Flame Burst 50, 85.7% |
| Squirtle | Water | 555 | 24 | Torrent | Leftovers | Aqua Tail 52, 87.9% |
| Machop | Fighting | 550 | 30 | Analytic* | Sitrus Berry | Cross Chop 50, 83.7% |
| Mew | Psychic | 550 | 27 | Analytic* | Sitrus Berry | Psychic 51, 96.4% |
| Pikachu | Lightning | 550 | 28 | Analytic* | Sitrus Berry | Thunderbolt 50, 89% |
| Bulbasaur | Grass | 550 | 28 | Overgrow | Sitrus Berry | Razor Leaf 50, 90% |
| Tyranitar | Darkness | 555 | 30 | Heatproof* | Leftovers | Crunch 49, 91.8% |
| Steelix | Metal | 590 | 48 | Heatproof* | Leftovers | Iron Tail 52, 86.1% |
| Vulpix | Fire | 550 | 29 | Blaze | Sitrus Berry | Fire Spin 50, 85.9% |
| Oddish | Grass | 550 | 28 | Overgrow | Sitrus Berry | Razor Leaf 50, 90.1% |
| Psyduck | Water | 555 | 24 | Torrent | Leftovers | Aqua Tail 52, 89.8% |
| Gengar | Darkness | 550 | 28 | Analytic* | Sitrus Berry | Dark Pulse 50, 90.4% |
| Sandshrew | Ground | 550 | 29 | Analytic* | Sitrus Berry | Earthquake 50, 99.2% |
| Snorunt | Ice | 550 | 48 | Analytic* | Sitrus Berry | Blizzard 50, 94.3% |
| Misdreavus | Ghost | 550 | 29 | Analytic* | Sitrus Berry | Hex 50, 98% |
| Snubbull | Fairy | 550 | 29 | Analytic* | Sitrus Berry | Play Rough 50, 97% |

*Stand-in ability. See "Smaller open points".

### Field at three seeds, last shipped pass (`?v=89`)

132 battles against each foe per seed (1980 per body per seed).

| You pick | 987654 | 20261210 | 424242 |
|---|---|---|---|
| Charmander | 47.2 | 49.1 | 47.5 |
| Squirtle | 48.2 | 48.8 | 48.8 |
| Machop | 48.6 | 48.4 | 48.6 |
| Mew | 49.8 | 48.2 | 48.5 |
| Pikachu | 48.1 | 47.6 | 49.0 |
| Bulbasaur | 48.2 | 49.4 | 48.8 |
| Tyranitar | 48.3 | 48.8 | 46.5 |
| Steelix | 47.8 | 48.9 | 48.7 |
| Vulpix | 48.4 | 48.8 | 48.3 |
| Oddish | 47.0 | 47.1 | 48.0 |
| Psyduck | 49.6 | 48.3 | 48.6 |
| Gengar | 48.1 | 47.5 | 49.3 |
| Sandshrew | 49.3 | 48.0 | 48.7 |
| Snorunt | 47.5 | 48.4 | 48.9 |
| Misdreavus | 50.7 | 48.7 | 49.2 |
| Snubbull | 49.0 | 48.5 | 48.1 |
| Spread | 3.7 | 2.3 | 2.8 |
| Mean | 48.5 | 48.4 | 48.5 |

- Gate seeds are 987654 and 20261210: both sit under the 6.9 gate (3.7 and 2.3).
  Seed 424242 reads 2.8. The three-seed mean spread is 2.9, the same as `?v=86`.
  All 48 `?v=86` logs read `done: 1980`, `heads: 990`, `badFoe: 0`, and this
  build's exact replay matches all 48 of them.
- The pass: aim revert to `?v=86` as `?v=89`. No HP or ATK value changed and no
  type, move, ability or item changed. Gengar's kit stays type, ATK 28, HP 550,
  moves, ability, item and art, and his aim stays 90.4%. Every best-move aim now
  matches the `?v=86` build. The `?v=87` pair pass (mean spread 4.9, 68 of 120
  pairs over 20) and the `?v=88` retune (mean spread 3.5, 74 of 120) are both
  withdrawn: `?v=87` widened pairs in the field, and `?v=88` widened four pairs
  in true odds (below).
- Pairs over 20 points from even, pooled both sides: 76 of 120, same as `?v=86`
  (equal-multiplier pairs 20 of 64; over 15: 26; over 40: 55, all type-locked;
  one equal-multiplier pair is over 30, Squirtle 17.8% vs Mew 32.2%). No pair
  changed in the field; total deviation 3605.4, same as `?v=86`. The 56
  unequal-multiplier (type-locked) pairs do not move with HP, ATK and aim.
- Aims: Flame Burst 85.7%, Aqua Tail 87.9% (Squirtle) and 89.8% (Psyduck), Cross
  Chop 83.7%, Psychic 96.4%, Thunderbolt 89%, Razor Leaf 90% (Bulbasaur) and 90.1%
  (Oddish), Crunch 91.8%, Iron Tail 86.1%, Fire Spin 85.9%, Dark Pulse 90.4%,
  Earthquake 99.2%, Blizzard 94.3%, Hex 98%, Play Rough 97%.
- Effect count over the field: 20,666 burns (0.22 a battle) with 80,009 burn ticks
  (0.84 a battle), 9,002 paralysis (0.09 a battle) with 9,503 skipped turns (0.10 a
  battle), 18,559 sleeps (0.20 a battle) with 18,436 skipped turns (0.19 a battle),
  and 34,250 ATK stages (0.36 a battle) over 95,040 battles. Crits were 50,367 in
  1,010,994 landed regular attacks (4.98%); per seed 4.92%, 5.03% and 4.99%.
- Pairs over three seeds, pooled both sides: Pikachu vs Sandshrew 1.0% (8/792),
  Pikachu vs Squirtle 99.5% (788/792), Snubbull vs Machop, Gengar and Tyranitar 100%
  (792/792 each), Snubbull vs Steelix and Vulpix 0% (0/792), Snubbull vs Charmander
  0.1% (1/792), Snubbull vs Squirtle 75.0% (594/792), Snubbull vs Snorunt 23.5%
  (186/792) and Snubbull vs Misdreavus 46.5% (368/792). Pairs over 20 points from
  even (over 70% or under 30%): 76 of 120, same as `?v=86`.

### True odds check, high sample (`?v=88`)

Exact game logic, 50,000 battles per side per pair (200,000 games per pair), seed
20261210. The four widened pairs were rerun with 100,000 battles per side
(400,000 games per pair) at seed 424242.

- True odds, `?v=88` against `?v=86`: 26 pairs got narrower (deviation down by more
  than 0.1 points) and 4 pairs got wider:
  - Charmander vs Machop 50.39% -> 53.59%, deviation 0.39 -> 3.59 (+3.20; rerun
    +3.22).
  - Machop vs Vulpix 49.41% -> 47.17% (Vulpix 50.59% -> 52.83%), deviation
    0.59 -> 2.83 (+2.24; rerun +2.26).
  - Machop vs Snorunt 93.75% -> 94.05%, deviation 43.75 -> 44.05 (+0.30; rerun
    +0.29).
  - Charmander vs Vulpix 49.39% -> 50.79%, deviation 0.61 -> 0.79 (+0.18; rerun
    +0.22; the win rate moved 1.40 points across even).
- Net true odds, `?v=86` -> `?v=88`: total deviation 3591.51 -> 3543.93 (-47.58);
  pairs over 20 points from even 76 -> 74; equal-multiplier pairs over 20 from 20
  to 18; equal-multiplier pairs over 15: 25, same; pairs over 40: 55, same. True
  fixed pairs: Pikachu vs Snorunt 20.5 -> 18.5 and Gengar vs Snorunt 21.8 -> 19.1.
  Vulpix vs Misdreavus went 22.9 -> 20.9 and stayed over 20, though it passed
  under 20 in the field sample. Body mean spread 2.55 -> 3.57.
- The field sample hid these widenings: in the three-seed field `?v=88` widened no
  pair. Because `?v=88` widens four pairs in true odds, `?v=89` returns every aim
  to the `?v=86` values; its true odds equal the `?v=86` baseline (total deviation
  3591.5, body mean spread 2.55, 76 pairs over 20).

### Defence trial, not shipped (`?v=90`)

Squirtle was given a Defence share of 10%: each regular hit he takes is cut by
10% after STAB, chart and crit, before the flat ability numbers. His special is
not a regular hit and still leaves the foe on 1 HP. Every other body had Defence
0 (no key), including Gengar, and all kits and aims stayed at `?v=89` values.
The trial failed its gate and was reverted; the live build stays `?v=89`.

- Exact three-seed field (the same 48 seeded runs as the batch; the fast replay
  matched all 48 `?v=86` logs bit-for-bit): spreads 9.7 / 11.5 / 12.9 (mean
  11.4), against the 6.9 gate at both gate seeds and the 2.9 mean cap. Squirtle
  mean 57.3% (56.2 / 57.7 / 57.9), above the 47.4 to 49.5 body band. Total
  deviation 3605.4 -> 3561.9; pairs over 20: 76 -> 73; equal-multiplier pairs
  over 20: 20 -> 17; over 15: 26 -> 23; over 40: 55, same.
- True odds (exact logic, 50,000 battles per side per pair, seed 20261210):
  Squirtle body mean 58.1% (was 49.5), body mean spread 2.55 -> 9.63. Total
  deviation 3591.51 -> 3550.60 (-40.91); pairs over 20: 76 -> 73;
  equal-multiplier pairs over 20: 20 -> 17; over 15: 25 -> 21; over 40: 55,
  same.
- Pairs that narrowed (all Squirtle): three equal-multiplier pairs moved under
  20 points from even in the field and true odds, Squirtle vs Mew 29.7 -> 14.6,
  Squirtle vs Misdreavus 27.3 -> 9.7 and Squirtle vs Snubbull 25.2 -> 7.4;
  Squirtle vs Gengar went 17.9 -> 1.5.
- Pairs that widened: 5 in the field and 6 in true odds, all Squirtle. True
  odds: Squirtle vs Psyduck 71.21 -> 87.76% (dev 21.2 -> 37.8, +16.6),
  Squirtle vs Sandshrew 93.58 -> 97.63% (+4.1), Squirtle vs Steelix 95.84 ->
  98.33% (+2.5), Squirtle vs Tyranitar 39.45 -> 62.49% (dev 10.6 -> 12.5,
  +1.9), Squirtle vs Machop 41.80 -> 58.86% (+0.7), Squirtle vs Snorunt 99.61
  -> 99.94% (+0.3). The field widened 5 pairs: Squirtle vs Psyduck +15.78,
  Squirtle vs Tyranitar +3.66, Squirtle vs Sandshrew +3.66, Squirtle vs Steelix
  +2.27, Squirtle vs Snorunt +0.13.
- No non-Squirtle pair moved in true odds: Defence 0 for every other body is an
  exact no-op.
- Verdict: the share fixed three of Squirtle's equal-multiplier pairs under 20
  but pushed Squirtle to the top of the field and widened five pairs in the
  field and six in true odds. The trial fails the gate and the no-widen check,
  so it is reverted, not shipped. `?v=89` stays live.

## Balance status

- No open balance step. The three-seed spreads are 3.7 / 2.3 / 2.8 (mean 2.9),
  under the 6.9 gate at both gate seeds. The `?v=89` build returns to the `?v=86`
  aims. The `?v=87` and `?v=88` pair passes are withdrawn: `?v=87` raised the mean
  spread to 4.9 and widened pairs in the field, and `?v=88` moved 2 pairs under 20
  in the field but widened 4 pairs in true odds. The remaining lopsided pairs
  need a different lever (below). The first Defence trial (`?v=90`, Squirtle at
  10%) failed the gate and the no-widen check and was reverted (above).
- Read three seeds before calling a 0.3-point change real: one seed carries about
  1.3 points of width here. Use `node tools/three-seed-field.cjs`. One cell carries
  about 4 points of noise at 132 battles per foe.
- The field is tight, but the type pairs are steep on this bar: 2× with STAB is 3×
  neutral, and 0.5× with STAB is 0.75× neutral. Aim and stat tuning balance the
  average; they do not even the pairs. Pairs over 20 points from even, pooled both
  sides: 76 of 120 (equal-multiplier 20 of 64; over 40: 55, all type-locked). The
  `?v=87` and `?v=88` passes showed the limit of aim tuning: `?v=87` fixed 8 pairs
  in the field but raised the mean spread to 4.9 and widened pairs, and `?v=88`
  widened 4 pairs in true odds despite a clean field. The 56 unequal-multiplier
  (type-locked) pairs do not move with HP, ATK and aim; one more hit needs about
  +110 to +130 HP on the loser or ATK near 140 on the winner for a neutral hit,
  and more for a resisted one. 55 of the 56 sit over 40 points from even.
  Evolutions are the next roster lever for pairs.
- Status and stat stages are not luck-neutral: the type effects and the ATK stages
  shift bodies by type, so all aims are retuned to keep the average near the middle.
  Fairy adds another type with no status effect. Oddish is the low body on the
  three-seed mean (47.4) and Misdreavus the high one (49.5); body means sit inside
  47.4 to 49.5, and single cells inside 46.5 to 50.7 across the three seeds.
- Critical hits are luck, not a balance lever: spreads went from 4.8 / 5.2 / 4.0
  (mean 4.7) to 4.9 / 4.7 / 5.3 (mean 5.0), and pairs over 20 points from even from
  38 to 36 of 66.

## Open: mechanics list, in order

The ordered mechanics list is done. Pick from the levers below in any order; a
passive number (item, defence) can go early if a body needs a lever now.

- [x] Same-type attack bonus (STAB, 1.5×) and the real 2× / 0.5× type chart on the
      ten-hit bar. Shipped `?v=76`: Steelix ATK 48, all aims retuned, Gengar's kit
      unchanged. Spreads 4.8 / 5.2 / 4.0 (mean 4.7), both gate seeds under 6.9.
- [x] Critical hits (5%, 1.5×) on landed regular moves. Shipped `?v=77`: no kit,
      stat or aim changed; Gengar's kit unchanged. Spreads 4.9 / 4.7 / 5.3 (mean
      5.0), both gate seeds under 6.9; 29,395 crits in 589,257 landed regular
      attacks (4.99%).
- [x] Status (burn 5 a turn, paralysis skips a turn, sleep one turn) and stat stages
      (+10% ATK move). Shipped `?v=78`: type effects on landed regular moves (Fire/
      Water 12% burn, Lightning/Metal 10% paralysis, Grass/Psychic/Darkness 6%
      sleep, Fighting/Colorless +10% ATK stage up to +30%), all aims retuned,
      Gengar's kit unchanged (aim 91.5% -> 90.5%). Spreads 5.5 / 5.1 / 5.1 (mean
      5.2), both gate seeds under 6.9; 15,522 burns, 6,979 paralysis, 14,139 sleeps,
      24,797 stages over the field.
- [x] Missing type: Ground, with Sandshrew (#27). Shipped `?v=82`: Ground row and
      Water/Grass entries on the chart, Ground moves add no status or stage, 0×
      Lightning on Ground stays off, Steelix HP 555 -> 590, all aims retuned,
      Gengar's kit unchanged (aim 90.5% -> 88.1%). Pikachu's card label and battle
      HUD list Weak: Ground ×2; pair Pikachu vs Sandshrew pooled 2.4% (19/792).
      Spreads 6.0 / 4.8 / 5.6 (mean 5.5), both gate seeds under 6.9; 39 logs read
      done 1584, heads 792, badFoe 0; 43 of 78 pairs over 20 points from even
      (pooled both sides).
- [x] Missing type: Ice, with Glalie (#362). Shipped `?v=83`: Ice hits Grass and
      Ground for ×2 and Fire, Water, Ice and Metal for ×0.5; Fire, Fighting and Metal
      hit Ice for ×2 and Ice resists Ice for ×0.5; Flying and Dragon wait for bodies
      of those types. Ice moves add no status or stage. Glalie: 550 HP, ATK 48,
      Blizzard 99%, all aims retuned, Gengar's kit unchanged (aim 88.1% -> 89.9%).
      Spreads 3.9 / 3.8 / 2.6 (mean 3.4), both gate seeds under 6.9; 42 logs read
      done 1716, heads 858, badFoe 0; 64 of 91 pairs over 20 points from even
      (pooled both sides; 51 of 78 for the existing 13 bodies).
- [x] Missing type: Ghost, with Mismagius (#429). Shipped `?v=84`: Ghost hits
      Psychic and Ghost for ×2 and Darkness for ×0.5; Darkness hits Ghost for ×2 and
      Ghost hits Ghost for ×2; Poison and Bug have no bodies and 0× immunities stay
      off. Ghost moves add no status or stage. Mismagius: 550 HP, ATK 29, Analytic*
      (stand-in for Levitate), Sitrus Berry, Hex 50 at 97.6%; all aims retuned,
      Gengar's kit unchanged (aim 89.9% -> 88.2%). Spreads 2.5 / 3.5 / 2.7 (mean
      2.9), both gate seeds under 6.9; 45 logs read done 1848, heads 924, badFoe 0;
      67 of 105 pairs over 20 points from even (pooled both sides; 59 of 91 for the
      existing 14 bodies, 8 of 14 Mismagius pairs).
- [x] Basic forms for the new bodies. Shipped `?v=85`: Snorunt (#361) replaces Glalie
      (#362) as the Ice body and Misdreavus (#200) replaces Mismagius (#429) as the
      Ghost body; type, HP, ATK, moves, ability, item and aims stay the same. The 12
      other bodies read the same as `?v=84`; the renamed bodies draw fresh rolls.
      Gengar's kit unchanged. Spreads 1.7 / 1.9 / 2.2 (mean 1.9), both gate seeds
      under 6.9; 45 logs read done 1848, heads 924, badFoe 0; 67 of 105 pairs over
      20 points from even.
- [x] Missing type: Fairy, with Snubbull (#209). Shipped `?v=86`: Fairy hits
      Fighting and Darkness for ×2 and Fire and Metal for ×0.5; Metal hits Fairy
      for ×2, and Fighting and Darkness hit Fairy for ×0.5; Poison, Bug and Dragon
      have no bodies and 0× immunities stay off (Dragon on Fairy is neutral). Fairy
      moves add no status or stage. Snubbull is the basic form of its line: 550 HP,
      ATK 29, Analytic* (stand-in for Intimidate), Sitrus Berry, Fake Out 25,
      Headbutt 35, Fairy Wind 35, Play Rough 50 at 97%; all aims retuned, Gengar's
      kit unchanged (aim 88.2% -> 90.4%). Spreads 3.7 / 2.3 / 2.8 (mean 2.9), both
      gate seeds under 6.9; 48 logs read done 1980, heads 990, badFoe 0; 76 of 120
      pairs over 20 points from even (pooled both sides; 68 of 105 for the existing
      15 bodies, 8 of 15 Snubbull pairs).
- [x] Lopsided pairs, first step. Shipped `?v=87`: pair balance with HP, ATK and
      aim only. No HP or ATK value changed; every best-move aim is retuned and
      Gengar's kit is unchanged (aim 90.4%). Spreads 5.5 / 4.3 / 4.8 (mean 4.9),
      both gate seeds under 6.9; 48 logs read done 1980, heads 990, badFoe 0;
      pairs over 20 points from even (pooled both sides): 68 of 120, against 76 of
      120 at `?v=86`; equal-multiplier pairs 12 of 64, against 20 of 64. The 56
      remaining pairs are type-locked and do not move with these levers.
- [x] Lopsided pairs, tighter retune. Shipped `?v=88`: starts from the `?v=86`
      aims and moves five best-move aims only (Charmander, Mew, Steelix, Vulpix
      and Snorunt); no HP or ATK change and Gengar's kit unchanged (aim 90.4%).
      Spreads 4.4 / 3.5 / 2.7 (mean 3.5), both gate seeds under 6.9; no pair
      wider than `?v=86`; pairs over 20 points from even (pooled both sides): 74
      of 120, against 76 of 120 at `?v=86`; equal-multiplier pairs 18 of 64,
      against 20 of 64. Vulpix vs Misdreavus 22.0 -> 19.7 and Gengar vs Snorunt
      22.2 -> 19.4 move under 20. It replaces the `?v=87` pass (68 of 120,
      mean spread 4.9).
- [x] Lopsided pairs, revert to `?v=86` aims. Shipped `?v=89`: the high-sample
      true-odds check found that the `?v=88` aims widen four pairs in true odds
      (Charmander vs Machop +3.2, Machop vs Vulpix +2.2, Machop vs Snorunt +0.3,
      Charmander vs Vulpix +0.2 points from even). `?v=89` returns every best-move
      aim to the `?v=86` values; no HP, ATK, type or move changes; Gengar's kit
      unchanged (aim 90.4%). Field and true odds match `?v=86`: spreads 3.7 / 2.3
      / 2.8 (mean 2.9), both gate seeds under 6.9; 76 of 120 pairs over 20 points
      from even (equal-multiplier 20 of 64).

Other levers, no fixed order:

- [ ] Evolutions. The new bodies are the basic form of their line; evolved forms
      such as Glalie (from Snorunt), Mismagius (from Misdreavus) and Granbull (from
      Snubbull) come later.
- [ ] Story mode. A run of battles in a set order, with short story beats between
      them. Needs a scope first: how many battles, if HP or the team carries over,
      and if choices branch.
- [ ] Damage roll band. Now 0.92 to 1.08. Try 0.88 to 1.12 and 0.95 to 1.05. One
      constant, one field run per band.
- [ ] Type-boost held item (+5 to one type, in place of the Berry). One item.
- [ ] Second ability per body, one of two picked at battle start. Measure both
      variants; it adds per-battle variance.
- [ ] Multi-hit move (2 or 3 hits that add up to one hit's damage). The type
      multiplier applies once per move, never per hit.
- [ ] Defence stat (one number, cuts a share of every incoming regular hit). A
      second knob besides ATK and HP. First trial (`?v=90`, Squirtle at 10%, no
      aim change) failed the gate and widened 5 pairs in the field and 6 in true
      odds; reverted, not shipped. A smaller share or another target body needs
      its own trial.
- [ ] Speed stat and fixed turn order. It replaces the coin flip, which is in the
      brief, so it needs the user's yes first.
- [ ] Healing move (25 HP once, or drain half the damage). At five hits it turned a
      five-hit body into a six-hit body; measure it on the ten-hit bar.
- [ ] 0× immunities. Left out of this pass because the batch always clicks the
      strongest move; Psychic on Darkness and Lightning on Ground would need a
      harness rule first.

Rules for the list:

- [ ] The batch always clicks the strongest move and the special. A mechanic that
      punishes a bad choice reads as free; one that needs a choice reads as unused.
      Each new choice needs a harness rule before its rate means anything.
- [ ] One mechanic per pass, three seeds, 132 battles against each foe, full field
      every time. A field run costs about 15 minutes per seed on two cores.
- [ ] Do not bring back without a new reason: one-use saves (Sturdy, Focus Band), No
      Guard, a second flat type cut at five hits, the 600 HP, 400 base HP and cushion
      HP runs, the real 2× chart at five hits, or HP/ATK steps to flip type-locked
      pairs (one more hit needs about +110 to +130 HP or ATK near 140). Each was
      measured and broke pairs or the field.

## Smaller open points

- [ ] Steelix is TEMP. Decide his evolution line (Onix first?) and whether the
      roster keeps a Metal Pokémon.
- [ ] The old defence rule is gone with the real chart. If a second Metal Pokémon
      arrives, the type chart already covers it.
- [ ] The AI never switches and never holds a move back. Its choices are the
      weakness step, a knockout and the strongest move.
- [x] Real phone check: the user checked the Android phone at `?v=81`; the Install
      button, real app icon and offline play look good.
- [ ] Ten abilities are stand-ins: Mew (Synchronize), Pikachu (Static), Machop
      (Guts), Gengar (Cursed Body), Sandshrew (Sand Veil), Snorunt (Inner Focus),
      Misdreavus (Levitate) and Snubbull (Intimidate) carry Analytic; Tyranitar
      (Sand Stream) and Steelix (Sturdy) carry Heatproof. Status now exists, so
      Synchronize and Guts can use it; Static needs contact, Cursed Body move
      disable, Sand Stream weather, Sand Veil evasion or weather, Inner Focus
      flinching, Levitate a Ground immunity, Intimidate an ATK drop at battle start
      and Sturdy its one-use save.

## Tools

```
npm install jsdom                             once, from the repo root
python3 -m http.server 3000                   in another terminal, from the repo root
node tools/fixed-foe-batch.cjs all 132 20261210
node tools/three-seed-field.cjs               full field, 132 per foe, three seeds
node tools/three-seed-field.cjs 66 20261210   one seed, 66 per foe
node tools/cliff-report.cjs                   hit counts and cliffs (--all for 240 lines)
node tools/cliff-report.cjs --place           current bars at 90 neutral STAB DMG
node tools/art-box.cjs --write                write sprite boxes after a drawing change
```

- Batch arguments: a list of ids or `all`, battles per foe, seed (default
  20261210). The batch is seeded, so repeat runs match exactly. A different seed
  moves every number; compare runs only at the same seed.
- Half the games against each foe go first and half second. The batch loads
  `index.html` and `js/game.js` as they are. At 132 per foe each run should read
  `done: 1980`, `heads: 990`, `badFoe: 0`. The JSON also has `crits` and `attacks`
  (landed regular moves, special and intro lines excluded); the crit rate should sit
  near 5% over a field. The status counters are `burns` and `burnTicks`, `paras` and
  `paraSkips`, `sleeps` and `sleepSkips`, and `stages`.
- Roster check: both tools read `tools/roster.cjs` and compare it with the cards the
  page serves. On a mismatch they stop with exit code 1. A new Pokémon goes there too,
  in picker order.
- A full three-seed run with 16 bodies takes about 50 minutes on four workers. Start
  it in the background. Do not line up runs with different foe counts or sample sizes.
- Read a pair from one side only, or pool both sides. Never add the two percentages:
  they come from separate runs with their own rolls.
- Art: after a drawing in `js/sprites.js` changes, run `node tools/art-box.cjs
  --write`. Sprite cuts use `tools/cut-sprites.py`.

## Deployment

- Every step is one commit: the code, the `?v=` bump in `index.html` (3 places) when
  `js/*.js`, `css/styles.css` or `sprites/` changes, the note here, then push. A
  doc-only step skips the bump. `js/game.js` reads the number from its own script
  URL. It registers `sw.js` with the same `?v=` and adds it to every sprite URL,
  so the worker cache and the page always match. Do not hard-code the number in
  `sw.js`.
- A mechanic step is one commit of its own. Keep the old numbers in the comment.
- If a mechanic fails, revert that one commit. The `?v=` bump makes the browser take
  the old file.

## Recently shipped

- `?v=89`: Aim revert to `?v=86`. A high-sample true-odds check of `?v=88` found
  four pairs wider in true odds (Charmander vs Machop +3.2, Machop vs Vulpix
  +2.2, Machop vs Snorunt +0.3, Charmander vs Vulpix +0.2 points from even), so
  every best-move aim returns to the `?v=86` values: Flame Burst 85.7%, Aqua Tail
  87.9% (Squirtle) and 89.8% (Psyduck), Cross Chop 83.7%, Psychic 96.4%,
  Thunderbolt 89%, Razor Leaf 90% (Bulbasaur) and 90.1% (Oddish), Crunch 91.8%,
  Iron Tail 86.1%, Fire Spin 85.9%, Dark Pulse 90.4%, Earthquake 99.2%, Blizzard
  94.3%, Hex 98%, Play Rough 97%. No HP or ATK value changed; Gengar's kit
  unchanged (aim 90.4%). Field 3.7 / 2.3 / 2.8 (mean 2.9), both gate seeds under
  6.9; 76 of 120 pairs over 20 points from even (equal-multiplier 20 of 64),
  same as `?v=86`. `sw.js` cache has 47 files (34 sprite cuts).
- `?v=88`: Pair balance, tighter retune of `?v=87` with aim only. No HP or ATK
  value changed; the 10 other aims return to `?v=86` values and five move: Flame
  Burst 87.5%, Psychic 95.7%, Iron Tail 86%, Fire Spin 87.2%, Blizzard 93.1%.
  Gengar's kit unchanged (aim 90.4%). Field 4.4 / 3.5 / 2.7 (mean 3.5), both gate
  seeds under 6.9; no pair wider than `?v=86`; 74 of 120 pairs over 20 points from
  even (equal-multiplier 18 of 64), against 76 of 120 (20 of 64) at `?v=86`; two
  pairs move under 20: Vulpix vs Misdreavus 22.0 -> 19.7 and Gengar vs Snorunt
  22.2 -> 19.4. `sw.js` cache has 47 files (34 sprite cuts).
- `?v=87`: Pair balance, first step, with HP, ATK and aim only. No HP or ATK value
  changed; every best-move aim is retuned: Flame Burst 88.1%, Aqua Tail 88.3%
  (Squirtle) and 91.6% (Psyduck), Cross Chop 86%, Psychic 96.3%, Thunderbolt 89.5%,
  Razor Leaf 89.7% (Bulbasaur) and 90.4% (Oddish), Crunch 91%, Iron Tail 83.1%,
  Fire Spin 88.8%, Dark Pulse 90.4% (same), Earthquake 98.1%, Blizzard 93%, Hex
  97.7%, Play Rough 97.9%. Gengar's kit unchanged (aim 90.4%). Field 5.5 / 4.3 /
  4.8 (mean 4.9), both gate seeds under 6.9; 48 logs valid; 68 of 120 pairs over 20
  points from even (equal-multiplier 12 of 64), against 76 of 120 (20 of 64) at
  `?v=86`. The other 56 pairs are type-locked and stay steep. `sw.js` cache has 47
  files (34 sprite cuts).
- `?v=86`: Fairy type and Snubbull (#209), the basic form of its line, and the
  fourth and last missing type. Fairy hits Fighting and Darkness for ×2 and Fire
  and Metal for ×0.5; Metal hits Fairy for ×2, and Fighting and Darkness hit Fairy
  for ×0.5. Poison, Bug and Dragon have no bodies, and 0× immunities stay off, so
  Dragon on Fairy is neutral. Fairy moves add no status or stage. Snubbull: 550 HP,
  ATK 29, Analytic* (stand-in for Intimidate), Sitrus Berry, Fake Out 25 (Colorless,
  priority 1), Headbutt 35, Fairy Wind 35, Play Rough 50 at 97%. All aims retuned;
  Gengar's kit unchanged (aim 88.2% -> 90.4%). Field 3.7 / 2.3 / 2.8 (mean 2.9),
  both gate seeds under 6.9; 48 logs valid; 76 of 120 pairs over 20 points from
  even (68 of 105 for the existing 15 bodies and 8 of 15 Snubbull pairs). `sw.js`
  cache has 47 files (34 sprite cuts).
- `?v=85`: Basic forms for the two new bodies. Snorunt (#361) replaces Glalie (#362)
  as the Ice body, and Misdreavus (#200) replaces Mismagius (#429) as the Ghost
  body, so every added body is the basic form. Type, HP, ATK, moves, ability, item
  and aims stay the same; the 12 other bodies read the same as `?v=84`, and the two
  renamed bodies draw fresh rolls (the batch seeds each pick with the pick name
  length). Gengar's kit unchanged (aim 88.2%). Field 1.7 / 1.9 / 2.2 (mean 1.9), both
  gate seeds under 6.9; 45 logs valid; 67 of 105 pairs over 20 points from even
  (59 of 91 for the existing 14 bodies and 8 of 14 Misdreavus pairs). `sw.js` cache
  has 45 files (32 sprite cuts).
- `?v=84`: Ghost type and Mismagius (#429, replaced by Misdreavus at `?v=85`), the
  third missing type. Ghost hits
  Psychic and Ghost for ×2 and Darkness for ×0.5; Darkness hits Ghost for ×2 and
  Ghost hits Ghost for ×2. Poison and Bug have no bodies, and 0× immunities stay
  off, so Colorless and Fighting on Ghost and Ghost on Colorless are neutral. Ghost
  moves add no status or stage. Mismagius: 550 HP, ATK 29, Analytic* (stand-in for
  Levitate), Sitrus Berry, Shadow Sneak 25, Swift 35, Night Shade 35, Hex 50 at
  97.6%. All aims retuned; Gengar's aim 89.9% -> 88.2%, kit unchanged. Field 2.5 /
  3.5 / 2.7 (mean 2.9), both gate seeds under 6.9; 45 logs valid; 67 of 105 pairs
  over 20 points from even (59 of 91 for the existing 14 bodies and 8 of 14
  Mismagius pairs), against 64 of 91 at `?v=83`. `sw.js` cache has 45 files (32
  sprite cuts).
- `?v=83`: Ice type and Glalie (#362, replaced by Snorunt at `?v=85`), the second
  missing type. Ice hits Grass and
  Ground for ×2 and Fire, Water, Ice and Metal for ×0.5; Fire, Fighting and Metal
  hit Ice for ×2; Ice resists Ice for ×0.5; Flying and Dragon wait for bodies of
  those types. Ice moves add no status or stage. Glalie: 550 HP, ATK 48, Analytic*
  (stand-in for Inner Focus), Sitrus Berry, Blizzard 50 at 99%. ATK 48 matches
  Steelix: at ATK 29 pure Ice read about 42% even near 100% aim. All aims retuned;
  Steelix Iron Tail 100% -> 97.3%, Gengar's aim 88.1% -> 89.9%, kit unchanged.
  Field 3.9 / 3.8 / 2.6 (mean 3.4), both gate seeds under 6.9; 42 logs valid; 64 of
  91 pairs over 20 points from even (51 of 78 for the existing 13 bodies), against
  43 of 78 at `?v=82`. `sw.js` cache has 43 files (30 sprite cuts).
- `?v=82`: Ground type and Sandshrew (#27), the first missing type. Ground hits
  Fire, Lightning and Metal for ×2 and Grass for ×0.5; Water and Grass hit Ground
  for ×2; Lightning on Ground stays ×1 while 0× immunities are off. Pikachu gets
  Weak: Ground ×2 on his card label and battle HUD; pair Pikachu vs Sandshrew
  pooled 2.4% (19/792). Sandshrew: 550 HP, ATK 29, Analytic* (stand-in for Sand
  Veil), Sitrus Berry, Earthquake 50 at 91.4%; Ground moves add no status or stage.
  Steelix HP 555 -> 590 (Iron Tail already 100%). All aims retuned; Gengar's aim
  90.5% -> 88.1%, kit unchanged. Field 6.0 / 4.8 / 5.6 (mean 5.5), both gate seeds
  under 6.9; 39 logs valid; 43 of 78 pairs over 20 points from even (pooled both
  sides), against 37 of 66 at `?v=78`. `sw.js` cache has 41 files (28 sprite cuts).
- `?v=81`: Offline play and Install button. `sw.js` saves the page, CSS, scripts,
  icons and all 26 sprite cuts under the build's `?v=` number, fetches the page
  from the network first when online, and deletes older caches when a new build
  takes over. `js/game.js` sends the build number to the worker (`sw.js?v=81`) and
  puts it on sprite URLs. The INSTALL APP button in the select header shows only
  when Chrome fires `beforeinstallprompt`, and opens Chrome's install prompt. No
  game rules or numbers changed.
- `?v=80`: Service worker `sw.js` with a fetch handler, registered by `js/game.js`.
  Chrome on Android needs it to install the game as an app with its own icon;
  without it, Chrome adds a home-screen shortcut with a white tile and a small
  Chrome badge. No game rules or numbers changed.
- `?v=79`: Status UI check in a browser at phone and desktop sizes. Status tags
  read at 0.60rem and stay on one row; status log lines get a colored side bar
  and a faint strip (paralysis no longer matches the yellow weakness lines).
  Small phones (max-width 380px with max-height 740px) tighten HUD spacing and
  long weakness lines below 340px, so the two HUD cards keep a gap: at 320x568
  a Squirtle pair went from -26 px overlap to +17 px gap and Steelix from -65 px
  to +6 px. No game rules or numbers changed.
- `?v=78`: Status and stat stages on landed regular moves: Fire/Water 12% burn
  (5 DMG a turn), Lightning/Metal 10% paralysis (25% skip each turn), Grass/Psychic/
  Darkness 6% sleep (one turn), Fighting/Colorless +10% ATK stage up to +30%. One
  status at a time. All aims retuned; Gengar's kit unchanged (bar 550, Dark Pulse
  90.5%). Field 5.5 / 5.1 / 5.1 (mean 5.2), against 4.9 / 4.7 / 5.3 (mean 5.0);
  15,522 burns, 6,979 paralysis, 14,139 sleeps, 24,797 stages; 35 of 66 pairs over
  20 points from even.
- `?v=77`: Critical hits: 5% chance for ×1.5 on each landed regular move (not
  misses or Squirtle's special). Bars, stats, moves, kits and aims unchanged;
  Gengar's kit unchanged (bar 550, Dark Pulse 91.5%). Field 4.9 / 4.7 / 5.3
  (mean 5.0), against 4.8 / 5.2 / 4.0 (mean 4.7); 29,395 crits in 589,257 landed
  regular attacks (4.99%); 36 of 66 pairs over 20 points from even.
- `?v=76`: STAB ×1.5 and the real 2× / 0.5× type chart on the ten-hit bar. Flat +5
  weakness and -10 Metal cut removed; Steelix ATK 24 -> 48; all twelve aims
  retuned. Gengar's kit unchanged (bar 550, Dark Pulse 91.5%). Field 4.8 / 5.2 / 4.0
  (mean 4.7), against 4.0 / 6.2 / 5.5 (mean 5.2). 38 of 66 pairs over 20 points
  from even.
- `?v=75`: Ten-hit bar. Bars 550/555, Berry 50, Leftovers 5, special leaves 1 HP,
  general weakness bonus 10 -> 5, four slow best moves to 60 DMG, all twelve aims
  retuned. Gengar's kit unchanged (bar 550, Dark Pulse 99%). Field 4.0 / 6.2 / 5.5
  (mean 5.2), against 6.4 / 5.7 / 6.9 (mean 6.3). Pair Pikachu/Squirtle 66.7% pooled.
- `?v=74`: Darkness on Psychic +5 -> +3, Tyranitar Crunch 97% -> 99%, Gengar Dark
  Pulse 98% -> 99%. Field 6.4 / 5.7 / 6.9 (mean 6.3), against 5.9 / 6.6 / 9.0 (mean
  7.2). At 424242: Mew 42.1 -> 44.4, Tyranitar 43.5 -> 44.1.
- `?v=73`: Psychic on Fighting +5, Cross Chop 90.8%, Razor Leaf 95.3%. Pair
  Mew/Machop 90.7% pooled (was 97.2%). Field 5.9 / 6.6 / 9.0.
- `?v=72`: Water-on-Fire +5 entry moved under `Fire` so it applies (rules fix).
- Icons: custom pixel art for tab, Apple and manifest icons. Tab files are
  `assets/favicon.*`; manifest icons use `?v=2`. No game code changed.
- Earlier in December: 12-body roster with Gengar (kit unchanged), one ability and
  item per body, saved streak/collection/mute, SHARE after a win, sound blips, and
  the Mega Blastoise and Gengar cut art.
