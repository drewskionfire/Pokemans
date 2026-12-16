# Open ideas

Unfinished work on 1v1 Pocket Battle. Tick items as they land. Old run logs were
removed in December 2026; the full history is in git. The live build is `?v=81`,
with status and stat stages, critical hits, STAB, the real type chart on the
ten-hit bar, offline play and an Install button.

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

## Live build (`?v=81`)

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
- Critical hits: each landed regular move has a 5% chance for ×1.5 DMG. The roll
  follows the accuracy check, so misses and Squirtle's special never crit. Ability
  numbers stay flat after the multiplier. The log shows "Critical hit! ×1.5".
- Status and stat stages: each landed regular move adds its type's effect. Fire and
  Water moves can burn (12%): 5 DMG at the end of each turn. Lightning and Metal
  moves can paralyze (10%): 25% chance to skip its move each turn. Grass, Psychic
  and Darkness moves can put the foe to sleep (6%): it skips its next turn.
  Fighting and Colorless moves add one ATK stage (+10%, up to +30%). One status at
  a time: a new status does not replace an old one. Burn and paralysis last until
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
  sprites in a cache named after the `?v=` number (81). It fetches the page from
  the network first when online, and deletes older caches when a new build takes
  over. The INSTALL APP button in the select header shows only when Chrome fires
  `beforeinstallprompt`; it opens Chrome's install prompt.

### Roster

| Body | Type | HP | ATK | Ability | Item | Best move |
|---|---|---|---|---|---|---|
| Charmander | Fire | 550 | 29 | Blaze | Sitrus Berry | Flame Burst 50, 87.8% |
| Squirtle | Water | 555 | 24 | Torrent | Leftovers | Aqua Tail 52, 94.5% |
| Machop | Fighting | 550 | 30 | Analytic* | Sitrus Berry | Cross Chop 50, 82% |
| Mew | Psychic | 550 | 27 | Analytic* | Sitrus Berry | Psychic 51, 95% |
| Pikachu | Lightning | 550 | 28 | Analytic* | Sitrus Berry | Thunderbolt 50, 83.5% |
| Bulbasaur | Grass | 550 | 28 | Overgrow | Sitrus Berry | Razor Leaf 50, 88.8% |
| Tyranitar | Darkness | 555 | 30 | Heatproof* | Leftovers | Crunch 49, 91.5% |
| Steelix | Metal | 555 | 48 | Heatproof* | Leftovers | Iron Tail 52, 100% |
| Vulpix | Fire | 550 | 29 | Blaze | Sitrus Berry | Fire Spin 50, 87.5% |
| Oddish | Grass | 550 | 28 | Overgrow | Sitrus Berry | Razor Leaf 50, 89.5% |
| Psyduck | Water | 555 | 24 | Torrent | Leftovers | Aqua Tail 52, 96% |
| Gengar | Darkness | 550 | 28 | Analytic* | Sitrus Berry | Dark Pulse 50, 90.5% |

*Stand-in ability. See "Smaller open points".

### Field at three seeds, last shipped pass (`?v=78`)

132 battles against each foe per seed (1452 per body per seed).

| You pick | 987654 | 20261210 | 424242 |
|---|---|---|---|
| Charmander | 49.0 | 49.1 | 48.2 |
| Squirtle | 48.6 | 48.0 | 49.5 |
| Machop | 48.6 | 49.7 | 49.4 |
| Mew | 49.8 | 49.7 | 49.4 |
| Pikachu | 49.9 | 49.7 | 48.8 |
| Bulbasaur | 48.9 | 48.3 | 49.2 |
| Tyranitar | 49.2 | 48.3 | 50.3 |
| Steelix | 44.8 | 44.6 | 45.2 |
| Vulpix | 47.7 | 47.8 | 49.3 |
| Oddish | 50.3 | 48.6 | 49.7 |
| Psyduck | 47.0 | 48.7 | 48.2 |
| Gengar | 49.5 | 48.5 | 48.6 |
| Spread | 5.5 | 5.1 | 5.1 |
| Mean | 48.6 | 48.4 | 48.8 |

- Gate seeds are 987654 and 20261210: both sit under the 6.9 gate (5.5 and 5.1,
  against 4.9 and 4.7 for `?v=77`). Seed 424242 reads 5.1 against 5.3. The three-seed
  mean spread is 5.2 against 5.0. All 36 logs read `done: 1452`, `heads: 726`,
  `badFoe: 0`.
- The pass: status and stat stages on landed regular moves (type effects above).
  Bars, stats and kits are unchanged; Gengar's kit stays type, ATK, moves, ability,
  item, art, with bar 550 and Dark Pulse 90.5% (91.5% at `?v=77`). He reads
  49.5 / 48.5 / 48.6 (mean 48.9), against 47.2 / 48.0 / 45.9 (mean 47.0) at `?v=77`.
  All aims are retuned for the new effects: Flame Burst 87.3% -> 87.8%, Aqua Tail
  98.7% -> 94.5% (Squirtle) and 95.2% -> 96% (Psyduck), Cross Chop 82.8% -> 82%,
  Psychic 95.3% -> 95%, Thunderbolt 85.6% -> 83.5%, Razor Leaf 89.4% -> 88.8%
  (Bulbasaur) and 90.5% -> 89.5% (Oddish), Crunch 92.7% -> 91.5%, Fire Spin 86.5%
  -> 87.5%, Dark Pulse 91.5% -> 90.5%. Steelix Iron Tail stays 100%.
- Effect count over the field: 15,522 burns (0.30 a battle) with 60,789 burn ticks
  (1.16 a battle), 6,979 paralysis (0.13 a battle) with 7,379 skipped turns (0.14
  a battle), 14,139 sleeps (0.27 a battle) with 14,033 skipped turns (0.27 a
  battle), and 24,797 ATK stages (0.47 a battle). Crits stayed at 28,896 in 579,422
  landed regular attacks (4.99%); per seed 4.95%, 5.05% and 4.96%.
- Pair Pikachu vs Squirtle, pooled over three seeds: 98.1% (777/792), against 99.1%
  at `?v=77`. Pairs over 20 points from even: 35 of 66, against 36.

## Balance status

- No open balance step. The three-seed spreads are 5.5 / 5.1 / 5.1 (mean 5.2),
  under the 6.9 gate at both gate seeds.
- Read three seeds before calling a 0.3-point change real: one seed carries about
  1.3 points of width here. Use `node tools/three-seed-field.cjs`. One cell carries
  about 4 points of noise at 132 battles per foe.
- The field is tight, but the type pairs are steep on this bar: 2× with STAB is 3×
  neutral, and 0.5× with STAB is 0.75× neutral. Aim and stat tuning balance the
  average; they do not even the pairs. Another pass on pairs needs more types,
  changes to the chart scope, or a new mechanic, not more aim.
- Status and stat stages are not luck-neutral: the type effects and the ATK stages
  shift bodies by type, so all aims are retuned to keep the average near the middle.
  Steelix stays the low body (44.8 / 44.6 / 45.2) and Iron Tail is already at 100%,
  so the top of the field carries the cut.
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
      (Sturdy) carry Heatproof. Status now exists, so Synchronize and Guts can use it;
      Static needs contact, Cursed Body move disable, Sand Stream weather and Sturdy
      its one-use save.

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
  `done: 1452`, `heads: 726`, `badFoe: 0`. The JSON also has `crits` and `attacks`
  (landed regular moves, special and intro lines excluded); the crit rate should sit
  near 5% over a field. The status counters are `burns` and `burnTicks`, `paras` and
  `paraSkips`, `sleeps` and `sleepSkips`, and `stages`.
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
  `js/*.js`, `css/styles.css` or `sprites/` changes, the note here, then push. A
  doc-only step skips the bump. `js/game.js` reads the number from its own script
  URL. It registers `sw.js` with the same `?v=` and adds it to every sprite URL,
  so the worker cache and the page always match. Do not hard-code the number in
  `sw.js`.
- A mechanic step is one commit of its own. Keep the old numbers in the comment.
- If a mechanic fails, revert that one commit. The `?v=` bump makes the browser take
  the old file.

## Recently shipped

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
