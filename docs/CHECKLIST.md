# Open ideas

Unfinished work on 1v1 Pocket Battle. Tick items as they land. Old run logs were
removed in December 2026; the full history is in git. The live build is `?v=75`,
the ten-hit field.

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

## Live build (`?v=75`)

- 12 Pokémon. One foe is picked at random from the other 11. Gengar's kit stays as it
  is: type, ATK, moves, ability, item, art.
- Ten-hit field. HP 550 with Sitrus Berry, 555 with Leftovers. One plain hit is 60
  DMG and the held item is counted, so every body reads 10 hits.
- Type chain (arrow reads "is weak to"): Fire -> Water -> Lightning -> Fighting ->
  Psychic -> Darkness -> Grass -> Fire. Also Metal -> Fire and Dragon -> Colorless
  (no Dragon body yet).
- Weakness hit is +5. Tuned pairs in `WEAK_BONUS_FOR`: Lightning on Water 2,
  Darkness on Psychic 3; Fire on Metal, Water on Fire, Fighting on Darkness and
  Psychic on Fighting are 5. Extra weaknesses (`EXTRA_WEAK_TO`): Metal and Darkness
  also take Fighting (+5 each).
- One defence: Metal moves do 10 less to Lightning (`RESIST_FROM = { Lightning:
  ['Metal'] }`).
- One ability and one held item per body. Abilities: Blaze, Torrent and Overgrow add
  10 to their own type under 30% HP; Heatproof takes 10 off Fire; Analytic adds 4
  when moving second; Flash Fire is in the table with no holder. Items: Leftovers
  heals 5 each turn; Sitrus Berry heals 50 once under half HP.
- Squirtle's special Watermageddon unlocks under 25% of the foe's HP, strikes first,
  and leaves the foe on 1 HP (it finishes a foe already on 1 HP). The foe fires it
  the same way, from its own bar.
- Damage roll is 0.92 to 1.08. The batch always clicks the strongest move and the
  special when it is ready.

### Roster

| Body | Type | HP | ATK | Ability | Item | Best move |
|---|---|---|---|---|---|---|
| Charmander | Fire | 550 | 29 | Blaze | Sitrus Berry | Flame Burst 50, 96.8% |
| Squirtle | Water | 555 | 24 | Torrent | Leftovers | Aqua Tail 52, 93.6% |
| Machop | Fighting | 550 | 30 | Analytic* | Sitrus Berry | Cross Chop 50, 93.2% |
| Mew | Psychic | 550 | 27 | Analytic* | Sitrus Berry | Psychic 51, 97.5% |
| Pikachu | Lightning | 550 | 28 | Analytic* | Sitrus Berry | Thunderbolt 50, 96.1% |
| Bulbasaur | Grass | 550 | 28 | Overgrow | Sitrus Berry | Razor Leaf 50, 94.7% |
| Tyranitar | Darkness | 555 | 30 | Heatproof* | Leftovers | Crunch 49, 97.8% |
| Steelix | Metal | 555 | 24 | Heatproof* | Leftovers | Iron Tail 52, 100% |
| Vulpix | Fire | 550 | 29 | Blaze | Sitrus Berry | Fire Spin 50, 96.7% |
| Oddish | Grass | 550 | 28 | Overgrow | Sitrus Berry | Razor Leaf 50, 94.3% |
| Psyduck | Water | 555 | 24 | Torrent | Leftovers | Aqua Tail 52, 93.4% |
| Gengar | Darkness | 550 | 28 | Analytic* | Sitrus Berry | Dark Pulse 50, 99% |

*Stand-in ability. See "Smaller open points".

### Field at three seeds, last shipped pass (`?v=75`)

132 battles against each foe per seed (1452 per body per seed).

| You pick | 987654 | 20261210 | 424242 |
|---|---|---|---|
| Charmander | 47.3 | 49.3 | 46.3 |
| Squirtle | 47.7 | 43.9 | 46.1 |
| Machop | 48.3 | 47.9 | 48.6 |
| Mew | 46.7 | 45.6 | 47.3 |
| Pikachu | 47.5 | 50.1 | 47.7 |
| Bulbasaur | 47.5 | 48.4 | 47.0 |
| Tyranitar | 45.2 | 45.2 | 44.7 |
| Steelix | 47.3 | 47.2 | 46.2 |
| Vulpix | 46.6 | 47.5 | 46.9 |
| Oddish | 47.5 | 46.1 | 50.2 |
| Psyduck | 49.2 | 47.2 | 46.3 |
| Gengar | 49.0 | 46.5 | 47.7 |
| Spread | 4.0 | 6.2 | 5.5 |
| Mean | 47.5 | 47.1 | 47.1 |

- Gate seeds are 987654 and 20261210: both sit under the 6.9 gate (4.0 and 6.2,
  against 6.4 and 5.7 for `?v=74`; 20261210 is 0.5 wider, still under). Seed 424242
  reads 5.5 against 6.9. The three-seed mean spread is 5.2 against 6.3.
- The pass: every bar doubled, Sitrus Berry 25 -> 50, Leftovers stays 5. The four
  best moves that sat at 58 or 59 DMG go to 60 (Flame Burst 49 -> 50, Fire Spin
  49 -> 50, Psychic 50 -> 51, Iron Tail 50 -> 52). The special leaves 1 HP. The
  general weakness bonus goes 10 -> 5; the tuned pairs stay 2 to 5. All twelve aims
  are retuned. Gengar's kit is unchanged: type, ATK, moves, ability, item, art. Only
  his bar doubles to 550; Dark Pulse keeps its 99% aim.
- Pair Pikachu vs Squirtle, pooled over three seeds: 66.7% (528/792), against 56.8%
  before; seeds read 65.5%, 69.7% and 64.8%. Mew beats Machop 83.8% pooled
  (against 90.7%). Pairs over 20 points from even: 20 of 66; the widest is Pikachu
  vs Steelix at 96.6 / 3.4.

## Balance status

- No open balance step. The three-seed spreads are 4.0 / 6.2 / 5.5 (mean 5.2),
  under the 6.9 gate at both gate seeds.
- Read three seeds before calling a 0.3-point change real: one seed carries about
  1.3 points of width here. Use `node tools/three-seed-field.cjs`. One cell carries
  about 4 points of noise at 132 battles per foe.
- Aim is the steep lever on the ten-hit bar: a 1% cut moves a body by about two
  points, and no body can sit below ten hits at 60 DMG on the top of its band. The
  weakness bonus is 5 (tuned pairs 2 to 5); +10 was a whole hit and made type pairs
  read 264 of 264 in the earlier pass.

## Open: mechanics list, in order

Order: STAB and the real type chart on this bar, then critical hits, then status
and stat stages. A passive number (item, defence) can go earlier if a body needs a
lever now.

- [x] Ten-hit bar (double every HP bar, keep damage per hit, scale the heals).
      Shipped `?v=75`: bars 550/555, Berry 50, general weakness +5, special leaves
      1 HP, aims retuned. Spreads 4.0 / 6.2 / 5.5 (mean 5.2). Gengar's kit unchanged.
- [ ] Same-type attack bonus (STAB, 1.5x) and the real 2x / 0.5x type chart, on that
      bar. At five hits 2x of 59 is 118, a three-hit kill, so it broke that field.
      Keep both gate seeds under the 6.9 spread gate.
- [ ] Critical hits (5% to 6%, 1.5x). Drama, not balance: it pulls every rate toward
      50%. Only after STAB, and the batch must count crits.
- [ ] Status (burn 5 a turn, paralysis skips a turn, sleep one turn) and stat stages
      (+10% ATK move). Gate: ten-hit bar (met).

Other levers, no fixed order:

- [ ] Damage roll band. Now 0.92 to 1.08. Try 0.88 to 1.12 and 0.95 to 1.05. One
      constant, one field run per band.
- [ ] Type-boost held item (+5 to one type, in place of the Berry). One item.
- [ ] Second ability per body, one of two picked at battle start. Measure both
      variants; it adds per-battle variance.
- [ ] Multi-hit move (2 or 3 hits that add up to one hit's damage). The weakness
      bonus applies once per move, never per hit.
- [ ] Defence stat (one number, cuts every incoming hit). A second knob besides ATK
      and HP; try it on this bar.
- [ ] Speed stat and fixed turn order. It replaces the coin flip, which is in the
      brief, so it needs the user's yes first.
- [ ] Healing move (25 HP once, or drain half the damage). At five hits it turned a
      five-hit body into a six-hit body; measure it on the ten-hit bar.

Rules for the list:

- [ ] The batch always clicks the strongest move and the special. A mechanic that
      punishes a bad choice reads as free; one that needs a choice reads as unused.
      Each new choice needs a harness rule before its rate means anything.
- [ ] One mechanic per pass, three seeds, 132 battles against each foe, full field
      every time. A field run costs about 11 minutes per seed on two cores.
- [ ] Do not bring back without a new reason: one-use saves (Sturdy, Focus Band), No
      Guard, a second flat type cut at five hits, the 600 HP, 400 base HP and cushion
      HP runs, or the real 2x chart at five hits. Each was measured and broke pairs
      or the field.

## Smaller open points

- [ ] Steelix is TEMP. Decide his evolution line (Onix first?) and whether the
      roster keeps a Metal Pokémon.
- [ ] The defence rule is on for one relation only (Metal on Lightning, -10). If a
      second Metal Pokémon arrives, the rule needs a real home.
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
npm install jsdom                          once, from the repo root
python3 -m http.server 3000                in another terminal, from the repo root
node tools/fixed-foe-batch.cjs all 132 20261210
node tools/three-seed-field.cjs            full field, 132 per foe, three seeds
node tools/three-seed-field.cjs 66 20261210 one seed, 66 per foe
node tools/cliff-report.cjs                hit counts and cliffs (--all for 132 lines)
node tools/cliff-report.cjs --place        the 10-hit HP bands and their tops
node tools/art-box.cjs --write             write sprite boxes after a drawing change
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
