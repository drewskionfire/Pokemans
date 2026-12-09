# Open ideas

Unfinished work on 1v1 Pocket Battle. Tick items as they land.

## Files

```
index.html          the page and its three screens
css/styles.css      all styles
js/sprites.js       the SVG art of the eight sprites
js/game.js          the game logic and the stats of each Pokémon
docs/CHECKLIST.md   this file
screenshots/        check images, not part of the game, ignored by git
```

## Balance

- [x] Add more Pokémon so not every fight has a weakness hit. Done: Machop (Fighting)
      and Mew (Psychic) join the two starters.
- [x] Machop was too strong. He won 59.5% and beat both starters about 3 times in 4.
      Toned down: HP 175 → 168, ATK 30 → 27, Cross Chop 50 → 46. He won 40.3% in the
      latest run.
- [x] Squirtle was too weak against Machop, so his ATK went to 27. That made him the
      strongest at 59.3%, so he is back at ATK 24 and wins 51.5%, near the middle.
- [x] Mew was the lowest at 41.0%. Only his Psychic move changed: accuracy 88% → 95%.
      He now wins 51.8%. ATK 33 was tried as well and gave 55.3%, which was too much.
- [x] Charmander was the lowest at 41.5%. His ATK went from 28 to 30, which is +1 DMG
      a hit, and he now wins 52.5%. He still wins only 35.7% against Squirtle, because
      Squirtle gets the +20 Water hit on him and his Fire moves get no bonus back.
- [ ] Machop is now the lowest at 40.3%. He beats a player Charmander only 27.1% of the
      time and Mew only 25.0%. He has no Psychic move, so he never lands a weakness hit.
      Decide if he needs a small boost.
- [ ] Charmander has no smaller step. Flame Burst at 55 DMG wins 41.5% and at 56 DMG
      wins 52.5%, because three hits of 56 kill a 168 HP Machop and three of 55 do not.
- [ ] Squirtle has no middle step. ATK 24 gives +8 DMG and he wins about 51%. ATK 25 to
      27 give +9 and he wins about 59%. A finer tune must change move power or HP.
- [ ] The special still decides every Squirtle game: 0 wins in the 54 games where it
      never showed. Decide if that is the intent.
- [ ] The no-weakness matchups swing hard. Machop vs Charmander and Charmander vs Mew
      use no weakness hit, so 2 or 3 points of HP or move power can decide the fight.
- [ ] Decide if the HP boost stays: Charmander 170 HP, ATK 30; Squirtle 150 HP, ATK 24.
- [ ] Decide the special's bar. It now unlocks at 40% of the foe's HP. 25% would make
      it land later and less often.
- [ ] If the AI is allowed to use Watermageddon, compare it with the player's version.
      For now the AI never uses it.

### Numbers: four Pokémon after the Charmander boost, December 2026

Charmander is now 170 HP, ATK 30 (was ATK 28). Squirtle 150/24, Machop 168/27
(Cross Chop 46) and Mew 145/30 (Psychic 95% accurate) are unchanged.
400 full battles per Pokémon, the foe picked at random from the other three.
The player clicks the special when it is ready, else the move with the most power.

| You pick | Win rate |
|---|---|
| Charmander | 52.5% (210/400) |
| Mew | 52.0% (208/400) |
| Squirtle | 51.5% (206/400) |
| Machop | 40.3% (161/400) |

Win rate by foe:

| You pick | vs Charmander | vs Squirtle | vs Machop | vs Mew |
|---|---|---|---|---|
| Charmander | — | 35.7% (46/129) | 69.0% (100/145) | 50.8% (64/126) |
| Squirtle | 55.3% (73/132) | — | 56.8% (71/125) | 43.4% (62/143) |
| Machop | 27.1% (38/140) | 71.8% (89/124) | — | 25.0% (34/136) |
| Mew | 46.0% (63/137) | 49.7% (71/143) | 61.7% (74/120) | — |

- Charmander went up from 41.5% to 52.5%. He beats Machop 69.0% of the time now (was
  49.3%). ATK 30 makes Flame Burst 56 DMG instead of 55, and three hits of 56 kill a
  168 HP Machop. At 55 DMG he needed four hits.
- Charmander still wins only 35.7% against Squirtle. Squirtle's Water moves take the
  +20 weakness hit on Fire, and Charmander's Fire moves get nothing back from Water.
- Machop is now the lowest at 40.3%, down from 48.0%. A stronger Charmander beats him
  69.0% of the time, and Mew beats him 61.7%.
- Squirtle 51.0% → 51.5% and Mew 51.8% → 52.0%. Those two moves are chance.
- The special appeared in 346 of 400 Squirtle games (86.5%). All 206 Squirtle wins came
  from it. In the 54 games without it, Squirtle won none.
- A player Squirtle wins more often than a foe Squirtle, because only the player has the
  special. That is why a player Squirtle beats Machop 56.8% while a foe Squirtle loses
  to a player Machop 71.8%.
- The 95% margin is about ±5 points per win rate and ±8.5 points per matchup.
- Older run, after the Squirtle and Mew tune (Charmander ATK 28):
  Mew 51.8%, Squirtle 51.0%, Machop 48.0%, Charmander 41.5%.
- Older run, after the Squirtle attack boost (ATK 27):
  Squirtle 59.3%, Charmander 51.5%, Machop 48.0%, Mew 41.0%.
- Also measured: Mew at ATK 33 with 95% Psychic won 55.3%. That was too much help, so
  his attack went back to 30.
- Older run, after the Machop change (Squirtle ATK 24, Mew 88% Psychic):
  Squirtle 53.3%, Charmander 52.3%, Machop 49.0%, Mew 47.0%.
- Older run, before the Machop change (Machop 175 HP, ATK 30, Cross Chop 50):
  Machop 59.5%, Mew 47.8%, Squirtle 44.0%, Charmander 36.8%.
- Older runs, two starters only:
  - Charmander 170/28 vs Squirtle 150/24: Squirtle 52.0%, Charmander 35.8%.
  - Squirtle 79.0% and Charmander 37.8% before the AI was fixed to use its strongest move.
  - Squirtle 53.5% and Charmander 33.3% before the HP boost (150/120 HP, ATK 26/24).

### How to re-run

Ask me to run the battle batch. It plays the real game in the browser with timers
compressed and reduced motion on, 400 battles per Pokémon in about 12 seconds each.
Damage, AI choice and turn order are the real code.

## Move wheel

- [ ] Water is weak to Lightning, but no Pokémon has a Lightning move. Squirtle can never
      take a weakness hit. Add an Electric Pokémon to close the wheel.
- [ ] Psychic is weak to Darkness and Fighting is weak to Psychic. Only Mew has Psychic
      moves, so Machop is the only one who takes that hit. No one has Darkness moves.

## AI

- [ ] The AI's weakness step picks any move of that type, so the AI Squirtle sometimes uses
      Aqua Jet (25 PWR) instead of Aqua Tail (45). Fixing this makes the AI Squirtle stronger,
      so do it together with the balance pass.
- [ ] The AI never evolves. A front-view Mega Blastoise sprite is needed before it can.

## Other

- [ ] Real phone check. Only desktop sizes and a 360×640 viewport have been tested.
- [x] Keep the root folder clean. The files now sit in `css/`, `js/`, `docs/` and
      `screenshots/`. Only `index.html` is left in the root.

## Done

- [x] Squirtle special: Mega Blastoise, Watermageddon, 2.5x strongest move.
- [x] Static hit mark for reduced motion.
- [x] FRONT/BACK labels under the fighters removed.
- [x] AI uses its strongest move when it has no weakness hit.
- [x] Machop and Mew added as playable Pokémon, art included. The foe is now picked at
      random from the other three. REMATCH keeps the same foe.
- [x] Machop toned down: HP 175 → 168, ATK 30 → 27, Cross Chop 50 → 46. Win rate
      59.5% → 40.3%.
- [x] Squirtle attack raised: ATK 24 → 27, then back to 24 after he became the
      strongest. He now wins 51.5%, near the middle.
- [x] Mew given a little help: Psychic accuracy 88% → 95%. Win rate 41.0% → 51.8%.
- [x] Charmander given a small boost: ATK 28 → 30. Win rate 41.5% → 52.5%.
