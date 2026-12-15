# Open ideas

Unfinished work on 1v1 Pocket Battle. Tick items as they land. Old run logs were
removed in December 2026; the full history is in git. The live build is `?v=76`,
with STAB and the real type chart on the ten-hit bar.

## Files

```
index.html            the page and its three screens
css/styles.css        all styles
js/sprites.js         inline fallback art and POCKET_ART_BOX
js/game.js            game logic and the roster data
manifest.webmanifest  web app manifest and icons
assets/               icons, favicon and sprite cuts
tools/                fixed-foe batch, three-seed field, cliff report, art boxes
docs/                 this file, IDEAS.md and reference tables
screenshots/          check images, not part of the game, ignored by git
```

## Live build (`?v=76`)

- 12 Pokémon. One foe is picked at random from the other 11. Gengar's kit stays as it
  is: type, ATK, moves, ability, item, art. His aim is the tuning lever.
- Ten-hit bar values stay: HP 550 with Sitrus Berry, 555 with Leftovers. Best moves
  are 60 base DMG before multipliers. STAB is ×1.5, so a neutral same-type hit is 90
  DMG: 7 hits, 4 hits at ×2 and 14 at ×0.5, item counted.
- Real Gen 6+ type chart replaces the old chain, the flat +5 weakness bonus and the
  -10 Metal cut: ×2 weakness, ×0.5 resistance, ×1.5 same-type bonus (STAB). Full
  chart in `docs/reference/pokemondb-types.md`; our names are Colorless = Normal,
  Lightning = Electric, Darkness = Dark, Metal = Steel. 0× immunities are off for
  now, so Psychic on Darkness is neutral (the batch still clicks the strongest move).
- One ability and one held item per body. Ability numbers stay flat after the
  multipliers: Blaze, Torrent and Overgrow add 10 to their own type under 30% HP;
  Heatproof takes 10 off Fire; Analytic adds 4 when moving second; Flash Fire is in
  the table with no holder. Items: Leftovers heals 5 each turn; Sitrus Berry heals
  50 once under half HP.
- Squirtle's special Watermageddon unlocks under 25% of the foe's HP, strikes first,
  and leaves the foe on 1 HP (it finishes a foe already on 1 HP). The foe fires it
  the same way, from its own bar.
- Damage roll is 0.92 to 1.08. The AI prefers a ×2 move 70% of the time when it has
  one. The batch always clicks the strongest move and the special when it is ready.

### Roster

| Body | Type | HP | ATK | Ability | Item | Best move |
|---|---|---|---|---|---|---|
| Charmander | Fire | 550 | 29 | Blaze | Sitrus Berry | Flame Burst 50, 87.3% |
| Squirtle | Water | 555 | 24 | Torrent | Leftovers | Aqua Tail 52, 98.7% |
| Machop | Fighting | 550 | 30 | Analytic* | Sitrus Berry | Cross Chop 50, 82.8% |
| Mew | Psychic | 550 | 27 | Analytic* | Sitrus Berry | Psychic 51, 95.3% |
| Pikachu | Lightning | 550 | 28 | Analytic* | Sitrus Berry | Thunderbolt 50, 85.6% |
| Bulbasaur | Grass | 550 | 28 | Overgrow | Sitrus Berry | Razor Leaf 50, 89.4% |
| Tyranitar | Darkness | 555 | 30 | Heatproof* | Leftovers | Crunch 49, 92.7% |
| Steelix | Metal | 555 | 48 | Heatproof* | Leftovers | Iron Tail 52, 100% |
| Vulpix | Fire | 550 | 29 | Blaze | Sitrus Berry | Fire Spin 50, 86.5% |
| Oddish | Grass | 550 | 28 | Overgrow | Sitrus Berry | Razor Leaf 50, 90.5% |
| Psyduck | Water | 555 | 24 | Torrent | Leftovers | Aqua Tail 52, 95.2% |
| Gengar | Darkness | 550 | 28 | Analytic* | Sitrus Berry | Dark Pulse 50, 91.5% |

*Stand-in ability. See "Smaller open points".

### Field at three seeds, last shipped pass (`?v=76`)

132 battles against each foe per seed (1452 per body per seed).

| You pick | 987654 | 20261210 | 424242 |
|---|---|---|---|
| Charmander | 48.6 | 50.1 | 47.7 |
| Squirtle | 48.6 | 48.2 | 49.7 |
| Machop | 49.4 | 48.1 | 48.4 |
| Mew | 50.3 | 48.1 | 48.3 |
| Pikachu | 48.3 | 49.2 | 45.7 |
| Bulbasaur | 45.5 | 44.9 | 45.9 |
| Tyranitar | 48.8 | 48.7 | 46.0 |
| Steelix | 45.9 | 46.2 | 45.7 |
| Vulpix | 47.7 | 46.3 | 47.2 |
| Oddish | 47.6 | 46.8 | 49.2 |
| Psyduck | 48.4 | 47.2 | 46.6 |
| Gengar | 46.8 | 48.5 | 47.1 |
| Spread | 4.8 | 5.2 | 4.0 |
| Mean | 48.0 | 47.7 | 47.3 |

- Gate seeds are 987654 and 20261210: both sit under the 6.9 gate (4.8 and 5.2,
  against 4.0 and 6.2 for `?v=75`; 20261210 is 1.0 narrower). Seed 424242 reads 4.0
  against 5.5. The three-seed mean spread is 4.7 against 5.2. All 36 logs read
  `done: 1452`, `heads: 726`, `badFoe: 0`.
- The pass: STAB ×1.5 and the real 2× / 0.5× chart; the flat +5 weakness bonus and
  -10 Metal cut are gone. Steelix ATK 24 -> 48, because Metal moves are resisted by
  Fire, Water and Lightning, and his Metal type takes 2× from Fire and Fighting.
  All twelve aims are retuned. Gengar's kit is unchanged: type, ATK, moves, ability,
  item, art. Only his aim moves (Dark Pulse 99% -> 91.5%); his bar stays 550.
- Pair Pikachu vs Squirtle, pooled over three seeds: 99.2% (786/792), against 66.7%
  at `?v=75`. Lightning STAB on Water is 3×, so that pair is now a near lock.
  Pairs over 20 points from even: 38 of 66, against 20 before; many are 100/0
  (Charmander/Bulbasaur, Squirtle/Charmander, Machop/Gengar, Mew/Machop).

## Balance status

- No open balance step. The three-seed spreads are 4.8 / 5.2 / 4.0 (mean 4.7),
  under the 6.9 gate at both gate seeds.
- Read three seeds before calling a 0.3-point change real: one seed carries about
  1.3 points of width here. Use `node tools/three-seed-field.cjs`. One cell carries
  about 4 points of noise at 132 battles per foe.
- The field is tight, but the type pairs are steep on this bar: 2× with STAB is 3×
  neutral, and 0.5× with STAB is 0.75× neutral. Aim and stat tuning balance the
  average; they do not even the pairs. Another pass on pairs needs more types,
  changes to the chart scope, or a new mechanic, not more aim.

## Open: mechanics list, in order

Order: critical hits, then status and stat stages. A passive number (item, defence)
can go earlier if a body needs a lever now.

- [x] Same-type attack bonus (STAB, 1.5×) and the real 2× / 0.5× type chart on the
      ten-hit bar. Shipped `?v=76`: Steelix ATK 48, all aims retuned, Gengar's kit
      unchanged. Spreads 4.8 / 5.2 / 4.0 (mean 4.7), both gate seeds under 6.9.
- [ ] Critical hits (5% to 6%, 1.5×). Drama, not balance: it pulls every rate toward
      50%. The batch must count crits.
- [ ] Status (burn 5 a turn, paralysis skips a turn, sleep one turn) and stat stages
      (+10% ATK move). Gate: ten-hit bar (met).

Other levers, no fixed order:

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
- [ ] Defence stat (one number, cuts every incoming hit). A second knob besides ATK
      and HP; try it on this bar.
- [ ] Speed stat and fixed turn order. It replaces the coin flip, which is in the
      brief, so it needs the user's yes first.
- [ ] Healing move (25 HP once, or drain half the damage). At five hits it turned a
      five-hit body into a six-hit body; measure it on the ten-hit bar.
- [ ] 0× immunities. Left out of this pass because the batch always clicks the
      strongest move; Psychic on Darkness would need a harness rule first.

Rules for the list:

- [ ] The batch always clicks the strongest move and the special. A mechanic that
      punishes a bad choice reads as free; one that needs a choice reads as unused.
      Each new choice needs a harness rule before its rate means anything.
- [ ] One mechanic per pass, three seeds, 132 battles against each foe, full field
      every time. A field run costs about 11 minutes per seed on two cores.
- [ ] Do not bring back without a new reason: one-use saves (Sturdy, Focus Band), No
      Guard, a second flat type cut at five hits, the 600 HP, 400 base HP and cushion
      HP runs, or the real 2× chart at five hits. Each was measured and broke pairs
      or the field.

## Smaller open points

- [ ] Steelix is TEMP. Decide his evolution line (Onix first?) and whether the
      roster keeps a Metal Pokémon.
- [ ] The old defence rule is gone with the real chart. If a second Metal Pokémon
      arrives, the type chart already covers it.
- [ ] The AI never switches and never holds a move back. Its choices are the
      weakness step, a knockout and the strongest move.
- [ ] Real phone check was not done. Only desktop sizes and a 360x640 viewport were
      tested.
- [ ] Six abilities are stand-ins: Mew (Synchronize), Pikachu (Static), Machop (Guts)
      and Gengar (Cursed Body) carry Analytic; Tyranitar (Sand Stream) and Steelix
      (Sturdy) carry Heatproof. The real ones need status, move disable, weather or
      a one-use save.

## Tools

```
npm install jsdom                             once, from the repo root
python3 -m http.server 3000                   in another terminal, from the repo root
node tools/fixed-foe-batch.cjs all 132 20261210
node tools/three-seed-field.cjs               full field, 132 per foe, three seeds
node tools/three-seed-field.cjs 66 20261210   one seed, 66 per foe
node tools/cliff-report.cjs                   hit counts and cliffs (--all for 132 lines)
node tools/cliff-report.cjs --place           current bars at 90 neutral STAB DMG
node tools/art-box.cjs --write                write sprite boxes after a drawing change
```

- Batch arguments: a list of ids or `all`, battles per foe, seed (default
  20261210). The batch is seeded, so repeat runs match exactly. A different seed
  moves every number; compare runs only at the same seed.
- Half the games against each foe go first and half second. The batch loads
  `index.html` and `js/game.js` as they are. At 132 per foe each run should read
  `done: 1452`, `heads: 726`, `badFoe: 0`.
- Roster check: both tools read `tools/roster.cjs` and compare it with the cards the
  page serves. On a mismatch they stop with exit code 1. A new Pokémon goes there too,
  in picker order.
- A full three-seed run takes about 15 minutes on two cores. Start it in the
  background. Do not line up runs with different foe counts or sample sizes.
- Read a pair from one side only, or pool both sides. Never add the two percentages:
  they come from separate runs with their own rolls.
- Art: after a drawing in `js/sprites.js` changes, run `node tools/art-box.cjs
  --write`. Sprite cuts use `tools/cut-sprites.py`.

## Deployment

- Every step is one commit: the code, the `?v=` bump in `index.html` (3 places) when
  `js/*.js` or `css/styles.css` changes, the note here, then push. A doc-only step
  skips the bump.
- A mechanic step is one commit of its own. Keep the old numbers in the comment.
- If a mechanic fails, revert that one commit. The `?v=` bump makes the browser take
  the old file.

## Recently shipped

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
