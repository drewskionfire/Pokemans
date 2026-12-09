# Open ideas

Unfinished work on 1v1 Pocket Battle. Tick items as they land.

## Balance

- [x] Add more Pokémon so not every fight has a weakness hit. Done: Machop (Fighting)
      and Mew (Psychic) join the two starters.
- [x] Machop was too strong. He won 59.5% and beat both starters about 3 times in 4.
      Toned down: HP 175 → 168, ATK 30 → 27, Cross Chop 50 → 46. He now wins 49.0%.
- [x] Charmander was too weak. He now wins 52.3% against the weaker Machop. No change
      to Charmander himself.
- [ ] Squirtle now wins 53.3%, but the special still decides every game: 0 wins in the
      54 games where it never showed. Decide if that is the intent.
- [ ] Mew is now the lowest at 47.0%. His one weakness hit (Psychic on Machop) only
      works in one matchup, so he may need a little more attack.
- [ ] The no-weakness matchups swing hard. Machop vs Charmander, Machop vs Squirtle and
      Charmander vs Squirtle use no weakness hit, so 2 or 3 points of HP or move power
      can decide the fight. Machop beats Squirtle 3 times in 4 only because Squirtle
      hits soft (ATK 24). A small Squirtle attack boost would even that matchup out.
- [ ] Decide if the HP boost stays: Charmander 170 HP, ATK 28; Squirtle 150 HP, ATK 24.
- [ ] Decide the special's bar. It now unlocks at 40% of the foe's HP. 25% would make
      it land later and less often.
- [ ] If the AI is allowed to use Watermageddon, compare it with the player's version.
      For now the AI never uses it.

### Numbers: four Pokémon after the Machop change, December 2026

Machop is now 168 HP, ATK 27, Cross Chop 46. The other three are unchanged.
400 full battles per Pokémon, the foe picked at random from the other three.
The player clicks the special when it is ready, else the move with the most power.

| You pick | Win rate |
|---|---|
| Squirtle | 53.3% (213/400) |
| Charmander | 52.3% (209/400) |
| Machop | 49.0% (196/400) |
| Mew | 47.0% (188/400) |

Win rate by foe:

| You pick | vs Charmander | vs Squirtle | vs Machop | vs Mew |
|---|---|---|---|---|
| Charmander | — | 38.2% (52/136) | 61.7% (74/120) | 57.6% (83/144) |
| Squirtle | 51.7% (75/145) | — | 56.3% (72/128) | 52.0% (66/127) |
| Machop | 34.6% (45/130) | 77.0% (97/126) | — | 37.5% (54/144) |
| Mew | 41.5% (49/118) | 44.8% (65/145) | 54.0% (74/137) | — |

- Machop dropped from 59.5% to 49.0%. Against the starters he went from 78.4% to 34.6%
  vs Charmander, and from 75.2% to 77.0% vs Squirtle.
- Charmander rose from 36.8% to 52.3% and Squirtle from 44.0% to 53.3%, only because
  Machop became a weaker foe. Their own stats did not change.
- The special appeared in 346 of 400 Squirtle games (86.5%). All 213 Squirtle wins came
  from it. In the 54 games without it, Squirtle won none.
- A player Squirtle wins more often than a foe Squirtle, because only the player has the
  special. That is why Squirtle beats Machop 56.3% while Machop beats Squirtle 77.0%.
- The 95% margin is about ±5 points per win rate and ±8.5 points per matchup.
- Older run, before the Machop change (Machop 175 HP, ATK 30, Cross Chop 50):
  Machop 59.5%, Mew 47.8%, Squirtle 44.0%, Charmander 36.8%.
- Older runs, two starters only:
  - Charmander 170/28 vs Squirtle 150/24: Squirtle 52.0%, Charmander 35.8%.
  - Squirtle 79.0% and Charmander 37.8% before the AI was fixed to use its strongest move.
  - Squirtle 53.5% and Charmander 33.3% before the HP boost (150/120 HP, ATK 26/24).

### How to re-run

Ask me to run the battle batch. It plays the real game in the browser with timers
compressed and reduced motion on, 400 battles per Pokémon in about 40 seconds each.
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
- [ ] Screenshot files are ignored by `.gitignore` (`rev-*.png`, `shot-*.png`).

## Done

- [x] Squirtle special: Mega Blastoise, Watermageddon, 2.5x strongest move.
- [x] Static hit mark for reduced motion.
- [x] FRONT/BACK labels under the fighters removed.
- [x] AI uses its strongest move when it has no weakness hit.
- [x] Machop and Mew added as playable Pokémon, art included. The foe is now picked at
      random from the other three. REMATCH keeps the same foe.
- [x] Machop toned down: HP 175 → 168, ATK 30 → 27, Cross Chop 50 → 46. Win rate
      59.5% → 49.0%.
