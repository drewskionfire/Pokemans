# Open ideas

Unfinished work on 1v1 Pocket Battle. Tick items as they land.

## Balance — parked until more Pokémon are added

- [ ] Add more starters, then measure win rates again. With more types, not every fight has a weakness hit on one side.
- [ ] Decide if the HP boost stays: Charmander 170 HP, ATK 28; Squirtle 150 HP, ATK 24.
- [ ] Decide the special's bar. It now unlocks at 40% of the foe's HP. 25% would make it land later and less often.
- [ ] If the AI is allowed to use Watermageddon, compare it with the player's version. For now the AI never uses it.

### Numbers to compare against

400 full battles per starter, AI uses its strongest move when it has no weakness hit:

| Starter | Win rate |
|---|---|
| Squirtle | 52.0% (208/400) |
| Charmander | 35.8% (143/400) |

- The special appeared in 347 of 400 Squirtle games (87%). All of Squirtle's wins came from it.
- In the 53 games where it never appeared, Squirtle won 0.
- Before the AI fix: Squirtle 79.0%, Charmander 37.8%.
- Before the HP boost (150/120 HP, ATK 26/24): Squirtle 53.5%, Charmander 33.3%.

The 95% margin is about ±5 points per rate.

### How to re-run

Ask me to run the battle batch. It plays the real game in the browser with timers compressed
and reduced motion on, 400 battles per starter in about 80 seconds. Damage, AI choice and
turn order are the real code.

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
