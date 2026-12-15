# Open ideas

Unfinished work on 1v1 Pocket Battle. Tick items as they land. Old run logs were
removed in December 2026; the full history is in git. The live build is `?v=74`,
the five-hit field.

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

## Live build (`?v=73`)

- 12 Pokémon. One foe is picked at random from the other 11. Gengar's kit stays as it
  is: type, stats, moves, ability, item, art.
- Five-hit field. HP 290 for plain bodies, Squirtle 242, Tyranitar 300, Steelix 320.
- Type chain (arrow reads "is weak to"): Fire -> Water -> Lightning -> Fighting ->
  Psychic -> Darkness -> Grass -> Fire. Also Metal -> Fire and Dragon -> Colorless
  (no Dragon body yet).
- Weakness hit is +10, except the tuned pairs in `WEAK_BONUS_FOR`: Fire on Metal 5,
  Water on Fire 5, Lightning on Water 2, Darkness on Psychic 3, Fighting on Darkness
  5, Psychic on Fighting 5. Extra weaknesses (`EXTRA_WEAK_TO`): Metal and Darkness
  also take Fighting (+10 on Metal, +5 on Darkness).
- One defence: Lightning moves do 10 less to Metal (`RESIST_FROM`).
- One ability and one held item per body. Abilities: Blaze, Torrent and Overgrow add
  10 to their own type under 30% HP; Heatproof takes 10 off Fire; Analytic adds 4
  when moving second; Flash Fire is in the table with no holder. Items: Leftovers
  heals 5 each turn; Sitrus Berry heals 25 once under half HP.
- Squirtle's special Watermageddon unlocks under 25% of the foe's HP, does 1.9x his
  strongest move and strikes first. The foe fires it the same way, from its own bar.
- Damage roll is 0.92 to 1.08. The batch always clicks the strongest move and the
  special when it is ready.

### Roster

| Body | Type | HP | ATK | Ability | Item | Best move |
|---|---|---|---|---|---|---|
| Charmander | Fire | 290 | 29 | Blaze | Sitrus Berry | Flame Burst 49, 99% |
| Squirtle | Water | 242 | 24 | Torrent | Leftovers | Aqua Tail 52, 90.5% |
| Machop | Fighting | 290 | 30 | Analytic* | Sitrus Berry | Cross Chop 50, 90.8% |
| Mew | Psychic | 290 | 27 | Analytic* | Sitrus Berry | Psychic 50, 100% |
| Pikachu | Lightning | 290 | 28 | Analytic* | Sitrus Berry | Thunderbolt 50, 93.5% |
| Bulbasaur | Grass | 290 | 28 | Overgrow | Sitrus Berry | Razor Leaf 50, 95.3% |
| Tyranitar | Darkness | 300 | 30 | Heatproof* | Leftovers | Crunch 49, 99% |
| Steelix | Metal | 320 | 24 | Heatproof* | Leftovers | Iron Tail 50, 96% |
| Vulpix | Fire | 290 | 29 | Blaze | Sitrus Berry | Fire Spin 49, 100% |
| Oddish | Grass | 290 | 28 | Overgrow | Sitrus Berry | Razor Leaf 50, 96% |
| Psyduck | Water | 290 | 24 | Torrent | Leftovers | Aqua Tail 52, 95% |
| Gengar | Darkness | 290 | 28 | Analytic* | Sitrus Berry | Dark Pulse 50, 99% |

*Stand-in ability. See "Smaller open points".

### Field at three seeds, last shipped pass (`?v=74`)

132 battles against each foe, 924 per body.

| You pick | 987654 | 20261210 | 424242 |
|---|---|---|---|
| Charmander | 44.6 | 44.8 | 47.9 |
| Squirtle | 50.5 | 49.8 | 50.8 |
| Machop | 49.7 | 50.5 | 49.2 |
| Mew | 47.5 | 45.5 | 44.4 |
| Pikachu | 45.5 | 45.2 | 46.3 |
| Bulbasaur | 51.0 | 49.3 | 48.0 |
| Tyranitar | 44.6 | 46.8 | 44.1 |
| Steelix | 45.9 | 47.4 | 45.0 |
| Vulpix | 44.6 | 44.8 | 46.6 |
| Oddish | 49.7 | 50.3 | 51.0 |
| Psyduck | 48.1 | 48.0 | 47.0 |
| Gengar | 46.8 | 46.0 | 48.3 |
| Spread | 6.4 | 5.7 | 6.9 |
| Mean | 47.4 | 47.4 | 47.4 |

- Gate seeds are 987654 and 20261210: both sit under the 6.9 gate (6.4 and 5.7,
  against 5.9 and 6.6 for the build before). Seed 424242 reads 6.9 against 9.0. The
  three-seed mean spread is 6.3 against 7.2.
- The pass: Darkness on Psychic +5 -> +3 lifts Mew (44.0 -> 45.5 at 20261210, 42.1 ->
  44.4 at 424242, 45.3 -> 47.5 at 987654). Tyranitar Crunch 97% -> 99% lifts the other
  floor (43.5 -> 44.1 at 424242). Gengar Dark Pulse 98% -> 99% pays for the softer
  hit Gengar lost with the rule change (45.7 -> 46.0 at 20261210).
- Pair Pikachu vs Squirtle, pooled over three seeds: 56.8% (450/792), the same as
  before. Seed 987654 reads 60.2% (159/264). Mew vs Machop is also unchanged at 90.7%
  pooled (359/396).

## Balance status

- No open balance step. The three-seed spreads are 6.4 / 5.7 / 6.9 (mean 6.3), under
  the 6.9 gate at both gate seeds. Seed 424242 reads 6.9, against 9.0 before.
- Read three seeds before calling a 0.3-point change real: one seed carries about
  1.3 points of width here. Use `node tools/three-seed-field.cjs`. One cell carries
  about 4 points of noise at 132 battles per foe.
- Mew levers that are cliffs and were dropped (seed 424242): ATK 28 (42.1 -> 48.8),
  HP 295 (42.1 -> 52.6), Leftovers in place of Sitrus Berry (42.1 -> 35.5). The
  Darkness-on-Psychic bonus is the dial that moves Mew without a cliff.

## Open: mechanics list, in order

Order: ten-hit bar, then STAB and the real type chart on that bar, then critical
hits, then status and stat stages. A passive number (item, defence) can go earlier if
a body needs a lever now.

- [ ] Ten-hit bar (double every HP bar, keep damage per hit, double the heals). This
      is the gate: it makes the +10 weakness a tenth of a fight and makes smooth
      levers safe. Tried five times and not shipped; the builds are in git history
      (latest `669a13e`). If tried again, the next lever is to scale the weakness
      bonus on the ten-hit bar: +10 is a whole hit there and made pairs read 264 of
      264; +5 and +2 did not cross the line.
- [ ] Same-type attack bonus (STAB, 1.5x) and the real 2x / 0.5x type chart, on that
      bar. At five hits 2x of 59 is 118, a three-hit kill, so they break this field.
- [ ] Critical hits (5% to 6%, 1.5x). Drama, not balance: it pulls every rate toward
      50%. Only after the bar, and the batch must count crits.
- [ ] Status (burn 5 a turn, paralysis skips a turn, sleep one turn) and stat stages
      (+10% ATK move). Gate: ten-hit bar.

Other levers, no fixed order:

- [ ] Damage roll band. Now 0.92 to 1.08. Try 0.88 to 1.12 and 0.95 to 1.05. One
      constant, one field run per band.
- [ ] Type-boost held item (+5 to one type, in place of the Berry). One item.
- [ ] Second ability per body, one of two picked at battle start. Measure both
      variants; it adds per-battle variance.
- [ ] Multi-hit move (2 or 3 hits that add up to one hit's damage). The weakness
      bonus applies once per move, never per hit.
- [ ] Defence stat (one number, cuts every incoming hit). A second knob besides ATK
      and HP; smooth only on a longer bar.
- [ ] Speed stat and fixed turn order. It replaces the coin flip, which is in the
      brief, so it needs the user's yes first.
- [ ] Healing move (25 HP once, or drain half the damage). At five hits it turns a
      five-hit body into a six-hit body.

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
- [ ] The defence rule is on for one relation only (Lightning on Metal, -10). If a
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
- The ten-hit bar is one commit of its own. Keep the old numbers in the comment.
- If a mechanic fails, revert that one commit. The `?v=` bump makes the browser take
  the old file.

## Recently shipped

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
