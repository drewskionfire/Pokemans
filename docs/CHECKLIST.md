# Open ideas

Unfinished work on 1v1 Pocket Battle. Tick items as they land.

## Files

```
index.html          the page and its three screens
css/styles.css      all styles
js/sprites.js       the inline fallback art for the roster
js/game.js          the game logic and the stats of each Pokémon
docs/CHECKLIST.md   this file
docs/reference/     the real type chart and the notes on the big Pokédex table
tools/              the seeded fixed-foe batch that measures the win rates
screenshots/        check images, not part of the game, ignored by git
```

## Balance

- [x] Add more Pokémon so not every fight has a weakness hit. Done: Machop (Fighting)
      and Mew (Psychic) join the two starters.
- [x] Machop was too strong. He won 59.5% and beat both starters about 3 times in 4.
      Toned down: HP 175 → 168, ATK 30 → 27, Cross Chop 50 → 46. He won 45.0% in the
      latest run.
- [x] Squirtle was too weak against Machop, so his ATK went to 27. That made him the
      strongest at 59.3%, so he is back at ATK 24 and wins 50.8%, near the middle.
- [x] Mew was the lowest at 41.0%. Only his Psychic move changed: accuracy 88% → 95%.
      He now wins 51.8%. ATK 33 was tried as well and gave 55.3%, which was too much.
- [x] Charmander was the lowest at 41.5%. His ATK went from 28 to 30, which is +1 DMG
      a hit, and he now wins 54.3%. He still wins only 40.3% against Squirtle, because
      Squirtle gets the +20 Water hit on him and his Fire moves get no bonus back.
- [x] Machop was the lowest at 40.3%. His ATK went from 27 to 28, which is +1 DMG a
      hit, and he now wins 45.0%.
- [x] Pikachu was lopsided: 94.0% against Squirtle, 19.8% against Machop. Squirtle went
      from 150 to 160 HP, so two Thunderbolts no longer kill him. Pikachu's rate against
      Squirtle fell to 65.7%.
- [x] Tried Squirtle ATK 24 → 26. Pikachu's rate against him went 65.7% → 65.1%, which is
      no change. Squirtle's own rate went 49.8% → 53.5%.
- [x] ATK 26 stays or goes: it goes. Squirtle is back at ATK 24. The test did not help
      against Pikachu, and it opened the spread from 11 to 14 points, because Squirtle rose
      to 53.5% and Pikachu fell to 39.8%.
- [x] Weighed Aqua Tail 64 PWR against a Thunderbolt cut, and tried Aqua Tail. It fixed
      the Pikachu matchup, 65.1% → 30.8%, but it gave Squirtle a two-hit kill on Charmander
      too. Squirtle reached 68.5% and 93.0% against Charmander.
- [x] Aqua Tail is back at 45. The +20 weakness hit is what decides Pikachu against
      Squirtle, and it pays only one way, so Aqua Tail cannot settle that fight without also
      giving Squirtle a two-hit kill on Charmander.
- [x] The special's bar was tried at 55% of the foe's HP, then put back to 40%. Pikachu's
      rate against Squirtle went 65.1% → 62.0%, which is no change. Two Aqua Tails leave
      Pikachu under 40% and under 55% on the same turn, so the bar cannot bring the special
      earlier.
- [ ] Machop is the strongest now at 57.8%, mostly because he beats Pikachu 86.1%.
      Decide if he needs a small cut, such as HP 168 → 162.
- [x] Machop was still the lowest at 45.0%. He is the strongest now at 57.8%, so he no
      longer needs the HP 168 → 170 step.
- [ ] Charmander has no smaller step. Flame Burst at 55 DMG wins 41.5% and at 56 DMG
      wins 52.5%, because three hits of 56 kill a 168 HP Machop and three of 55 do not.
- [ ] Squirtle has no middle step. ATK 24 gives +8 DMG and he wins about 51%. ATK 25 to
      27 give +9 and he wins about 59%. A finer tune must change move power or HP.
- [ ] The special still decides every Squirtle game: 0 wins in the 45 games where it
      never showed. Decide if that is the intent.
- [ ] The no-weakness matchups swing hard. Machop vs Charmander and Charmander vs Mew
      use no weakness hit, so 2 or 3 points of HP or move power can decide the fight.
- [ ] Decide if the HP boost stays: Charmander 170 HP, ATK 30; Squirtle 160 HP, ATK 24;
      Machop 168 HP, ATK 28; Pikachu 156 HP, ATK 28.
- [x] Decide the special's bar. It is now 25% of the foe's HP, with a 1.9x multiplier.
      At 35% and 1.9x the special ended fights one turn early and Squirtle won 62.8%. At 25%
      it lands on the same turn as a plain hit. At 55% it changed nothing, and at a 40% bar
      with 2.3x it always finished the fight.
- [ ] All five are now within 7 points, so the roster is even enough to add a sixth
      Pokémon. Charmander is the lowest at 45.3% and Mew the highest at 52.5%. Decide if
      Charmander gets a small boost, or if the next Pokémon comes first.
- [x] Cut Thunderbolt to 85% accuracy to ease the pair. It went to about 60%, but Pikachu
      fell to 36.0% overall, so the change is not kept. Back to 95%.
- [x] Thunderbolt 95% → 90% tried. The pair went 70% → about 64%, Pikachu 50.0% → 46.0%,
      and the spread fell from 7.2 to 3.5 points, so this is the best setting found.
- [ ] Decide if Thunderbolt stays at 90% (recommended, and it is committed) or goes back
      to 95%. At 95% the pair sits at 70%.
- [ ] Pikachu against Squirtle is still about 64%, the last pair over the ±8.5 margin.
      Every lever tried moves that pair and Pikachu's overall rate together, so it may be
      the one pair to leave as it is.
- [ ] The real cause of the pair: Squirtle needs three Aqua Tails for 159 against 156 HP,
      which needs above-average rolls, and Pikachu needs three Thunderbolts for 234 against
      160 HP, which is sure. Squirtle's three-hit is the shaky one.
- [x] REMATCH picked the same foe. It now picks a foe at random again, like the first
      battle. The picker and `startBattle` already used a random foe.
- [x] The special is a plain move in the turn order, so a foe that moves first can kill
      Squirtle on the turn the special is ready, and Pikachu's Volt Tackle (FIRST) always
      moved first. The special now has priority 2 and always strikes first. The cost is
      large: Squirtle went from 54.8% to 75.3%. See the run below.
- [x] Squirtle is now far ahead at 75.3%, and the spread is 32 points. He needs a step
      back. The special is the cause: he wins 299 of the 299 games where it appears and
      2 of the 101 games where it does not. The levers are the 25% bar and the 1.9x
      multiplier, or a lower Aqua Tail. Decide which one to try.
      Done: the multiplier and the bar cannot change the kill, so Squirtle's HP is 242. He
      now wins 52.8% and the spread is 10.7 points.
- [x] Mew (58.5%) and Tyranitar (54.8%) sat above the middle of a 10.7-point spread, and
      Mew was the clear top at 61.0% in the next run. Cut: ATK 30 → 27 and Psychic 95% →
      100%. He now wins 50.7% to 55.5%. See the section below.
- [x] Pikachu (55.5%) was the top. Cut: Thunderbolt 92% → 90% accuracy, because the
      damage could not move without a cliff. He averages 52.1% in the fixed-foe batch.
- [ ] Use the fixed-foe batch from here. A rate near 53% is level in that harness, not 50%.
      See "Fixed-foe batch" below for why.
- [ ] Machop (48.2%) is the low one and Charmander (56.1%) the high one, a 7.9-point spread.
      Machop loses the Mew pair 22.7% to 68.9% and the Squirtle pair 72.7% to 55.3%.
- [ ] The widest pair is still Pikachu against Squirtle: 88.6% and 40.2% (sum 129). Next is
      Bulbasaur against Charmander: 31.1% and 53.8% (sum 85). Balance the pairs, not the
      totals, because a lopsided pair moves both Pokémon the same way.
- [x] A second type lever (each type takes 20 or 10 less from another type) was tested and
      is not kept. It breaks pairs: 16 of 42 per-foe cells fall outside 30% to 70% at −20.
      One flat 10 is a whole hit in a five-hit fight.
- [ ] If the type chart should carry more of the balance, the fight needs more hits first.
      Test a higher HP bar with lower damage a hit (for example 600 HP and 60 damage), then
      try the defence again on that build.
- [x] One run of 400 was not a firm number. The same build gave Squirtle 52.5% to 59.0% in
      four runs, because the foe mix varied (Pikachu appeared in 45 to 85 of the 400 games).
      The fixed-foe batch below fixes the mix, and the drift fell to 0 to 3.5 points.
- [ ] Mew is the most accurate Pokémon now. His best move is 50 PWR at 99%, and every
      other strongest move is 49 to 52 PWR at 90% to 95%. The 99% aim is one step above
      the 98% that sat too low after the foe's special came in.
- [x] The Pikachu/Squirtle pair stayed wide while only the player had the special:
      Pikachu won 86.2% of it and Squirtle 39.0%. A stat could not even it, and the probe
      below says why. The fix came from the foe's special, which took the pair to 71.2%
      and 34.1%. See "Foe special" below.
- [ ] Tried 400 base HP for all seven, to answer the size and cushion question. Squirtle
      went to 87.0% and the spread to 45 points. Not kept. HP does not even a pair, because
      it only moves the hit counts, and the hit counts are what decide a fight.
- [x] The AI now uses Watermageddon. The foe fires it as soon as it is ready, from its
      own copy of the bar, so both sides play the same game. It cost the field 2.5 points
      of mean and broke the Pikachu pair open. See "Foe special" below.
- [ ] The new baseline is 290 HP for all seven, 60 damage on every strongest move and a +10
      weakness bonus. The spread is 6.8 points. A small step on Squirtle (special 1.9x →
      1.85x) is the only obvious one left; a sixth Pokémon or a Dragon type may matter more.

### Test run: cushion HP for all seven, December 2026

This was a test. Every HP moved into a band where three hits from any move fall at least
10 points short of it, so a small stat change cannot flip a pair.
Charmander 268/30, Squirtle 266/24, Machop 270/28, Mew 266/30, Pikachu 268/28,
Bulbasaur 268/28, Tyranitar 270/30, Aqua Tail 56, special 2.3, Thunderbolt 90%.
The cushion works, but the balance broke, so these HP values are not kept.

| You pick | Win rate | Run before |
|---|---|---|
| Squirtle | 84.8% (339/400) | 51.8% |
| Mew | 52.3% (209/400) | 52.3% |
| Tyranitar | 51.3% (205/400) | 44.0% |
| Charmander | 46.5% (186/400) | 42.3% |
| Pikachu | 43.8% (175/400) | 51.3% |
| Bulbasaur | 43.5% (174/400) | 37.8% |
| Machop | 37.8% (151/400) | 47.8% |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 9.3% (7/75) | 58.2% (39/67) | 29.7% (19/64) | 40.0% (24/60) | 87.1% (61/70) | 56.3% (36/64) |
| Squirtle | 100% (63/63) | — | 93.1% (67/72) | 92.3% (48/52) | 55.8% (43/77) | 87.3% (62/71) | 86.2% (56/65) |
| Machop | 34.4% (22/64) | 37.1% (26/70) | — | 0.0% (0/68) | 79.4% (50/63) | 42.2% (27/64) | 36.6% (26/71) |
| Mew | 59.2% (45/76) | 46.5% (33/71) | 100% (58/58) | — | 53.7% (36/67) | 51.7% (30/58) | 10.0% (7/70) |
| Pikachu | 46.3% (25/54) | 79.0% (64/81) | 19.0% (12/63) | 23.7% (14/59) | — | 47.3% (35/74) | 36.2% (25/69) |
| Bulbasaur | 5.0% (3/60) | 42.3% (30/71) | 58.3% (35/60) | 29.2% (21/72) | 39.1% (25/64) | — | 82.2% (60/73) |
| Tyranitar | 53.7% (36/67) | 42.7% (32/75) | 63.5% (40/63) | 87.8% (43/49) | 56.6% (43/76) | 15.7% (11/70) | — |

- The cushion does what it was asked to do: no HP sits within 10 points of a three-hit
  total, so a small move or ATK change cannot flip a pair by one hit any more.
- It also broke the balance. The spread went from 14.5 to 47 points, and pairs became
  lopsided: Squirtle beats Charmander 100% of the time, Machop beats Mew 0%, Bulbasaur
  beats Charmander 5%, Mew beats Machop 100%.
- Why: with the old HP, almost every pair needed three hits from both sides, so the coin
  and the misses decided the fight. That is what made the win rates look even. With more
  HP the hit counts differ (three for an 84 hit, five for a 56 hit), so the damage per hit
  decides, and the +20 weakness hit becomes a whole extra turn.
- So the even numbers earlier were partly the result of hit-count ties, not of even stats.
- The special appeared in 385 of 400 Squirtle games, because longer fights reach the 40%
  bar almost every time.
- Decision taken: keep a cushion and retune the damage numbers and the weakness bonus to
  match it. The new run is below.

### Spread pass, eight Pokémon, December 2026

Machop and Tyranitar were low and Charmander was high, so their stats moved. The batch
runs 132 battles against each foe, 924 battles per Pokémon, because the same setup swings
by up to 5 points at 66 per foe. That swing is bigger than most one-stat steps, so one
pass cannot settle a tune; the steps below were each measured on its own.

The batch is now seeded, so these are the firm numbers. Seed 20261210, 132 battles per
foe, 924 per Pokémon. A repeat run at the same seed gives exactly the same rates.

| You pick | Win rate |
|---|---|
| Charmander | 54.7% (505/924) |
| Bulbasaur | 54.5% (504/924) |
| Squirtle | 53.2% (492/924) |
| Tyranitar | 53.1% (491/924) |
| Machop | 52.8% (488/924) |
| Mew | 51.3% (474/924) |
| Pikachu | 51.0% (471/924) |
| Steelix | 47.6% (440/924) |

Spread 7.1 points, mean 52.3%. The table runs with Mew's Psychic at 50 power and 98%
accuracy, which landed after the passes below. A later Iron Tail step took the spread to
3.8 points; see "Pair pass" below.

How to run it:

```
npm install jsdom                          once, from the repo root
python3 -m http.server 3000                in another terminal, from the repo root
node tools/fixed-foe-batch.cjs all 132 20261210
```

The first argument takes a list too, such as `charmander,mew`. The third is the seed and
defaults to 20261210. A different seed moves every number a little, so compare runs only
at the same seed. An earlier run of this table was not seeded and read up to 2.4 points
away, which is why the seed is fixed now.

Do not line this up with the 66-per-foe tables below: the foe count and the sample size
differ.

What changed, and what did not survive:

- Charmander ATK 30 → 29, so Flame Burst makes 59, and Flame Burst 92% → 95%. The ATK
  step alone took him to 47.4 to 50.9%, which is too low; the accuracy step put him back
  near 53%.
- Machop ATK 28 → 30. ATK 28 and 29 both give +10 DMG, so 30 is the next real step: +11,
  and Cross Chop makes 61.
- Tyranitar: Crunch 49 → 50 was tried and not kept. 61 DMG kills Squirtle's 242 HP bar in
  four hits where 60 leaves him on 240, so Tyranitar ran from 46.1% to 56.3%. HP 300 was
  tried too and gave 56.7%. Crunch stays at 49 and is 93% accurate instead of 92%.
- Bulbasaur: HP 300 was tried and not kept. Five plain hits no longer kill him, so he ran
  from 47.4% to 61.5%. HP is back at 290 and Razor Leaf is 95% accurate instead of 92%.
- Steelix: HP 300 was tried and not kept. Five hits of 60 are 300, so 300 HP means five
  hits to kill and 320 HP means six: at 320 he won 58.7%, at 300 only 43.1%. He keeps the
  six-hit body at 320 HP and his ATK went 26 → 24, so Iron Tail makes 58 and five of his
  hits are exactly the 290 HP bar.

Still open:

- [x] Steelix was the only low end at 47.6%. Iron Tail 90% → 92% fixed it: he won
      51.1% and the field spread fell from 7.1 to 3.8 points. See "Pair pass" below.
- [x] Charmander beat Steelix 81.1% (107/132). The same step took it to 75.0%
      (99/132), and Steelix's own side went 33.3% → 39.4%.
- [x] Pikachu beat Squirtle 83.3% (110/132). The foe's special is the lever that pair
      needed: Pikachu now wins 71.2% (94/132) and Squirtle 34.1% (45/132). See "Foe
      special" below.
- [x] Charmander beat Steelix 74.2% (98/132) against Steelix's 40.2% (53/132). A
      smaller Fire hit on Metal (+5) took the pair to 57.6% and 61.4%. See "Smaller Fire
      hit" below.
- [x] Steelix beats Mew 56.1% (74/132) against 15.9% (21/132). Mew HP 296 was tried and
      dropped, and the pair stays: the HP moved only Steelix's side. See "Mew HP 296"
      below.
- [ ] Squirtle is the top at 54.4% and Machop the bottom at 49.8%, a 4.6-point spread with
      the pair at 62.9% and 76.5%. See "Seven steps" below. The order inside the spread is
      close to the batch noise, so tune pairs, not names.

Steelix ATK 25 was tried at the same seed and dropped. Iron Tail goes 58 → 59, so five
of his hits are 295 against the 290 HP bar and the five-hit kill stops being a coin toss.
He went from 47.4% to 56.5%, 522 of 924, and the rest of the field moved by 0.6 to 1.6
points: Charmander 54.9, Bulbasaur 54.5, Squirtle 53.9, Tyranitar 52.6, Machop 50.8,
Pikachu 49.8, Mew 47.6. Spread 8.9 points either way, so the step only chooses which end
he sits on. He stays at ATK 24.

Mew HP 295 was tried at the same seed and dropped as well. Five 58-damage hits are 290,
so a 295 bar turns that kill from a coin toss into six hits for the foes who sit at 58.
Mew went from 47.6% to 53.1%, 491 of 924, and the rest of the field moved a little:
Charmander 54.7, Squirtle 54.5, Bulbasaur 54.5, Tyranitar 53.0, Machop 52.3, Pikachu
50.3, Steelix 45.2. Mew is a foe for the other seven, and Steelix paid for the change:
he fell from 47.4% to 45.2% and now loses to Mew 90 games of 132. Spread 9.5 points,
against 8.9 at HP 290, so the step fixes one low end and adds a lower one. HP stays at
290.

Mew's Psychic is the lever that worked. Confusion and Pound cannot move him at all: the
batch always plays the highest-PWR move, and Confusion at 50% accuracy left him on the
same 441 wins, with the same result against every foe. So Psychic went from 49 power at
100% to 50 at 98%: one more point of damage, 58 -> 59, and a 2% miss. He went from
47.7% to 51.3%, and the field moved with him: Charmander 54.7, Bulbasaur 54.5, Squirtle
53.2, Tyranitar 53.1, Machop 52.8, Pikachu 51.0, Steelix 47.6. Spread 8.9 -> 7.1 points.
The accuracy ladder at 50 power was 97% 50.1, 98% 51.3, 99% 54.0, so 98% is the closest
fit to the mean.

### Pair pass, December 2026

Two pairs were much wider than the field: Pikachu over Squirtle and Charmander over
Steelix. Note the direction: the 110/132 cell belongs to Pikachu's row, so Pikachu beats
Squirtle 83.3% and Squirtle beats Pikachu 34.1%. An earlier note had this back to front.

Steelix has a smooth lever. His best move is the only move he plays, so each point of
Iron Tail accuracy shows up in all seven of his pairs:

| Iron Tail | Steelix total | Charmander vs Steelix | Steelix vs Charmander |
|---|---|---|---|
| 90% (before) | 47.6% (440) | 81.1% (107/132) | 33.3% (44/132) |
| 92% (kept) | 51.1% (472) | 75.0% (99/132) | 39.4% (52/132) |
| 93% (tried) | 53.5% (494) | 74.2% (98/132) | 40.2% (53/132) |
| 95% (tried) | 58.9% (544) | 72.0% (95/132) | 43.9% (58/132) |

92% is kept. It narrows the pair by 6.1 points and leaves Steelix near the middle. 95%
narrows the pair only 3 more points, but it adds 11.3 points to his total, so it spoils
the field.

The step is not free: it widens Steelix's pair with Squirtle, from 80.3% (106/132) at 90%
to 84.0% (111/132) at 92%. Squirtle lands no weakness hit on Steelix, so he has no answer
to the extra Iron Tail hits. That pair stays open. Squirtle's own rate against Steelix is
52.3% (69/132). The Charmander pair is still the wider one, 75.0% and 39.4%, so it got
the step first. The foe's special later took that pair from 84.0% and 52.3% to 48.5% and
51.5%, which is the evenest it has been.

Full field at Iron Tail 92%, seed 20261210, 132 battles per foe, 924 per Pokémon:

| You pick | Win rate |
|---|---|
| Bulbasaur | 53.9% (498/924) |
| Charmander | 53.8% (497/924) |
| Squirtle | 52.7% (487/924) |
| Tyranitar | 52.6% (486/924) |
| Machop | 52.5% (485/924) |
| Steelix | 51.1% (472/924) |
| Mew | 51.1% (472/924) |
| Pikachu | 50.1% (463/924) |

Spread 3.8 points, mean 52.0%, against 7.1 points and 52.3% before. All eight sit
between 50.1% and 53.9%.

The Pikachu/Squirtle pair did not move. Three levers were tried at the same seed:

- Thunderbolt 90% → 92%: Pikachu beat Squirtle 113/132 (85.6%) and his total went to
  55.0%. The pair got wider, so this is not kept.
- Aqua Tail 92% → 95%: Squirtle beat Pikachu 49/132 (37.1%), which is 4 games more,
  while his total went to 58.0%. The pair barely moves and the field spoils, so this is
  not kept.
- Flame Burst 95% → 90%, on the other pair: Charmander still beat Steelix 107/132
  (81.1%) and his total read 54.2%. Charmander's misses do not decide that pair, so
  this is not kept either.

Why the Pikachu pair is stuck: Pikachu kills Squirtle in four hits (70 damage against
242 HP) and Squirtle needs five turns, because his fourth Aqua Tail leaves Pikachu on
50 HP and the special fires on turn five. Pikachu wins every tie. The pair flips only at
a cliff: Squirtle at 281 HP or more, where Pikachu needs five hits, or a special bar of
38% of the foe's HP, where the special fires after three hits. Both take Squirtle far
above the field, and the special rule (it always strikes first) stays. So the pair stays
as it is: a stat step cannot land between 34% and 90%.

### Foe special and two aim steps, December 2026

The Pikachu/Squirtle pair had one lever that no stat could touch: only the player could
fire Watermageddon. The foe now fires it as soon as it is ready, from its own copy of the
bar, so both sides play the same game. Pikachu's win in the pair fell from 83.3% to 71.2%
in one step.

That step cost the rest of the field, because Squirtle is a foe for seven of the eight.
Steelix and Mew fell hardest, so each took one aim step: Iron Tail 92% → 93% and Psychic
98% → 99%. All three runs below are at seed 20261210, 132 battles per foe, 924 per
Pokémon.

| You pick | Player only (before) | Foe has it too | + Iron Tail 93%, Psychic 99% (kept) |
|---|---|---|---|
| Squirtle | 52.7% (487) | 52.7% (487) | 52.4% (484) |
| Machop | 52.5% (485) | 51.1% (472) | 50.5% (467) |
| Charmander | 53.8% (497) | 50.6% (468) | 50.2% (464) |
| Bulbasaur | 53.9% (498) | 51.1% (472) | 50.1% (463) |
| Mew | 51.1% (472) | 46.3% (428) | 49.0% (453) |
| Tyranitar | 52.6% (486) | 49.8% (460) | 48.7% (450) |
| Steelix | 51.1% (472) | 45.8% (423) | 47.9% (443) |
| Pikachu | 50.1% (463) | 48.4% (447) | 47.8% (442) |
| Spread | 3.8 | 6.9 | 4.6 |
| Mean | 52.0% | 49.5% | 49.6% |

- Squirtle's own rate barely moves when the foe gets the special: his seven foes have no
  special, so his total can only follow theirs. He falls 0.3 points in the kept build.
- The Pikachu pair is 71.2% (94/132) and 34.1% (45/132). Squirtle's side is unmoved,
  because his foe in that direction is Pikachu.
- Steelix paid the most for the special, 51.1% → 45.8%, because his bar is 25% of 320 HP
  (80) and four Aqua Tails leave him under it. The special then makes 114. His pair with
  Squirtle went from 84.0% and 52.3% to 48.5% and 51.5%.
- The two aim steps lift Steelix 2.1 points and Mew 2.7 points. They cost the six others
  0.3 to 1.1 points each, because both are foes too, and they left the Pikachu pair alone.
- The mean falls from 52.0% to 49.6% because the foe side is stronger: seven picks now
  face a Squirtle with its special. Read the pair and the spread, not the mean against 50%.
- The foe's Mega Blastoise needed art for the front view, so `js/sprites.js` has
  `megaBlastoiseFront`: the Squirtle front art, larger, on a wide shell, with two shoulder
  cannons. I did not open the page in a browser, so that drawing is unchecked.

Next levers, if any: Charmander over Steelix (74.2% and 40.2%) and Steelix over Mew
(56.1% and 15.9%). Both are hit-count pairs: Steelix needs six hits for a 320 bar while
Charmander needs five, and Mew needs six while Steelix needs five.

### Smaller Fire hit on Metal, December 2026

Charmander's pair with Steelix was the widest left at 74.2% (98/132) and 40.2% (53/132),
and it is a hill, not a slope. Five Flame Bursts at 69 kill the 320 HP bar outright,
while five Iron Tails at 58 are 290 against Charmander's 290 HP, so only his good rolls
kill. Every value from +6 to +10 leaves Charmander's five-hit kill certain, so the aim,
the HP and the ATK all step past the pair. The first value that lands on it is a smaller
Fire hit on Metal: at +5 the Flame Burst makes 64, and five of those are exactly 320,
which is the same coin toss Steelix already lives on.

Seed 20261210, 132 battles per foe, 924 per Pokémon:

| You pick | Fire hit +5 (tried) | Fire hit +10 (before) |
|---|---|---|
| Squirtle | 52.4% (484) | 52.4% (484) |
| Steelix | 51.0% (471) | 47.9% (443) |
| Machop | 50.5% (467) | 50.5% (467) |
| Bulbasaur | 50.1% (463) | 50.1% (463) |
| Mew | 49.0% (453) | 49.0% (453) |
| Tyranitar | 48.7% (450) | 48.7% (450) |
| Charmander | 47.8% (442) | 50.2% (464) |
| Pikachu | 47.8% (442) | 47.8% (442) |

- The pair flips: Charmander 57.6% (76/132) and Steelix 61.4% (81/132). The gap falls
  from 34.0 points to 3.8, but the two rates add to 119, up from 114.
- Nothing else moves. Charmander lost 22 games in that cell and 26 in total, Steelix
  gained 28 and 28, and the other six read the same numbers, game for game. The step is
  as narrow as a type rule can be.
- The spread holds at 4.6 points, 52.4% to 47.8%, and the mean at 49.6%. The cost is the
  order: Charmander drops from 50.2% to the bottom tie with Pikachu, and Steelix rises
  from 47.9% to 51.0%.
- The screen now reads the real bonus. One function, `weaknessValue`, feeds the picker
  card, the two HUD lines, the move button hint and the battle log, so this hit says +5
  where the rest say +10. The line on the select screen no longer states a number.
- Open: keep it or not. It is right for the pair, because the gap is what a lopsided pair
  costs, and wrong for the sum, which rose 5 points. A wider HP bar was tried at 600 HP
  and dropped, so the bonus stays a flat number for now. See "600 HP" below.

### Mew HP 296, tried and dropped, December 2026

Steelix over Mew was the widest pair left: 56.1% (74/132) and 15.9% (21/132). The cause is
a race. Steelix's five Iron Tails at 58 add to 290, which is Mew's HP exactly, so his
five-hit kill waits on the rolls. Mew's five hits at 59 are 295 against Steelix's 320 bar,
so Mew always needs a sixth turn.

The step: Mew 290 HP → 296, one point past the 295 that five 59-damage hits add up to.
Five Iron Tails at 58 now fall short of the bar, so Steelix needs six hits too.

| You pick | Mew 296 (tried) | Mew 290 (kept) |
|---|---|---|
| Mew | 54.8% (506) | 49.0% (453) |
| Squirtle | 52.4% (484) | 52.4% (484) |
| Machop | 50.3% (465) | 50.5% (467) |
| Bulbasaur | 49.0% (453) | 50.1% (463) |
| Tyranitar | 48.2% (445) | 48.7% (450) |
| Steelix | 48.1% (444) | 51.0% (471) |
| Pikachu | 47.2% (436) | 47.8% (442) |
| Charmander | 46.6% (431) | 47.8% (442) |

- The pair reads 35.6% (47/132) and 15.9% (21/132). Steelix's side fell 20.5 points, and
  Mew's side won the same 21 games as before.
- Why: Mew still needs six hits. When he moves second, the sixth hit never lands, so the
  extra HP does not turn into a win. The step buys Steelix a turn, not Mew.
- The extra HP did lift Mew in five other cells. His own wins went 77 → 100 against
  Charmander, 64 → 72 against Bulbasaur, 61 → 69 against Tyranitar, 82 → 92 against
  Pikachu and 92 → 96 against Machop. He took the top, and Charmander fell to the bottom.
- The spread went from 4.6 to 8.2 points, so the step is dropped and HP is back at 290. No
  game file changed.

Decision: the pair stays. A Metal cut on Psychic (Iron Tail 53 against Mew) would give
Steelix six hits too, which should move Mew's side at last, but the same arithmetic lifts
Mew to about 53%, above Squirtle, and the spread to about 5 points. It would also be the
second fudge in a seven-type game, with no line in the real chart behind it. Both wide
pairs, this one and Pikachu/Squirtle, are hit-count races. The 600 HP build was tried to
give them room and is dropped; see below.

### Lightning on Water at +5, tried and dropped, December 2026

Pikachu against Squirtle was the widest pair left: 71.2% (94/132) and 34.1% (45/132). The
step: a smaller Lightning hit on Water, +5 instead of +10, the same shape as the Metal/Fire
step. Only that one pair reads it, so the other six keep their rates.

| | Before | +5 (tried) |
|---|---|---|
| Squirtle in the pair | 34.1% (45/132) | 62.9% (83/132) |
| Pikachu in the pair | 71.2% (94/132) | 71.2% (94/132) |
| Squirtle's rate | 52.4% (484) | 56.5% (522) |
| Spread | 4.6 points | 8.7 points |

- Pikachu did not move. Four of his hits still kill Squirtle's 242 HP bar, and the 5 points
  only matter when every hit rolls low, which happened in none of the 132 games.
- Squirtle gained 38 games on the other side of the board. The foe Pikachu measures 65
  instead of 70 for a knockout, so it picks a different move in some turns.
- The gap between the two sides of the pair fell from 37.1 points to 8.3, so the pair did
  come closer. But Squirtle took the top by 5.5 points and the spread nearly doubled. It is
  dropped.
- Why one lever cannot meet both limits: Squirtle is the top of the field and Pikachu the
  bottom, so every point Squirtle gains in the pair lands on the spread. 132 games are 1/7
  of his total, so a 7-point gain in the pair is a 1-point rise on his rate.
- Next was two levers at once: this +5 and a small lift for the bottom, so that the top
  would not move. See "Two levers" below.

### Two levers: Lightning +5 with a lift for the bottom, December 2026

The +5 alone lifted Squirtle and spoiled the spread. The second step was a small lift for the
two at the bottom: Charmander's Flame Burst aim 95% → 98% and Pikachu's Thunderbolt aim 90%
→ 93%. The plan was for the bottom to rise with Squirtle, so that the top would not move.

| You pick | Two-step | Now |
|---|---|---|
| Squirtle | 56.0% (517) | 52.4% (484) |
| Pikachu | 53.1% (491) | 47.8% (442) |
| Charmander | 52.9% (489) | 47.8% (442) |
| Machop | 49.7% (459) | 50.5% (467) |
| Steelix | 49.2% (455) | 51.0% (471) |
| Bulbasaur | 49.2% (455) | 50.1% (463) |
| Mew | 48.2% (445) | 49.0% (453) |
| Tyranitar | 47.7% (441) | 48.7% (450) |

- The pair: Squirtle 62.9% (83/132) and Pikachu 76.5% (101/132), against 34.1% and 71.2%.
  The gap between the two sides fell from 37.1 points to 13.6, so the pair came much closer
  to even.
- Squirtle's rate is 56.0% (517/924), up 3.6 points.
- The spread is 8.3 points, from Squirtle's 56.0 down to Tyranitar's 47.7, against 4.6. So the
  pair improved and the spread did not hold.
- The top did move. Squirtle is still first, 2.9 points above Pikachu (53.1) and Charmander
  (52.9). Their better aim also cost the others: Mew 453 → 445 wins, Steelix 471 → 455, and
  Tyranitar went to the bottom at 47.7.
- To hold 4.6 points with Squirtle at 56.0, the bottom has to reach about 51.4. That is a lift
  of 3.7 points for six Pokémon, not one small step.
- Not committed. The field stays at 4.6 with the pair at 71.2% and 34.1% until you choose.

### Seven steps: two smaller weakness hits and five aim steps, December 2026

The two-step above brought the pair closer and spoiled the spread. This pass kept both of its
steps and added five more, so the bottom of the field could rise to meet Squirtle.

- Two smaller weakness hits: Lightning on Water at 5, and Darkness on Psychic at 5. Mew is
  the only Psychic and Steelix carries a Darkness move (Crunch), so the second one is Mew's
  lever: his Steelix cell went 19 → 45 wins of 132 and his Tyranitar cell 66 → 88.
- Aim steps: Flame Burst 95% → 98%, Thunderbolt 90% → 93%, Psychic 99% → 100%, Iron Tail
  93% → 94%, Cross Chop 92% → 93%, Razor Leaf 95% → 97%, Crunch 93% → 96%.
- Tyranitar is in the pass although he is not in the pair. At 47.6% he would have been the
  bottom and would have held the spread at 8.3 on his own.

| You pick | Seven steps | Before |
|---|---|---|
| Squirtle | 54.4% (503) | 52.4% (484) |
| Mew | 53.5% (494) | 49.0% (453) |
| Pikachu | 51.3% (474) | 47.8% (442) |
| Tyranitar | 51.1% (472) | 48.7% (450) |
| Charmander | 50.5% (467) | 47.8% (442) |
| Steelix | 50.3% (465) | 51.0% (471) |
| Bulbasaur | 50.2% (464) | 50.1% (463) |
| Machop | 49.8% (460) | 50.5% (467) |

- The pair: Squirtle 62.9% (83/132) and Pikachu 76.5% (101/132), against 34.1% and 71.2%.
  The two sides are 13.6 points apart instead of 37.1.
- Squirtle's rate is 54.4% (503/924), which is 1.6 below the 56.0 the two-step alone gave him,
  because the other six are stronger foes now.
- The spread is 4.6 points, from Squirtle's 54.4 to Machop's 49.8.
- To put Squirtle back at 56.0 with an aim step of his own would take the spread back to about
  7, because he is the top. The spread was kept and the top was left 1.6 low.
- Mew's run was repeated and matched exactly. That matters here, because the Psychic/Darkness
  step moved two of his cells by 26 and 22 games.
- All seven steps are in `js/game.js`, with the comments beside each Pokémon updated, and
  `game.js?v=18` in `index.html`.

#### The same field at three seeds

| You pick | 20261210 | 424242 | 987654 | Mean |
|---|---|---|---|---|
| Squirtle | 54.4% | 48.8% | 54.9% | 52.7% |
| Steelix | 50.3% | 50.0% | 53.2% | 51.2% |
| Pikachu | 51.3% | 49.2% | 52.9% | 51.1% |
| Mew | 53.5% | 49.7% | 52.6% | 51.9% |
| Charmander | 50.5% | 51.4% | 50.1% | 50.7% |
| Tyranitar | 51.1% | 50.6% | 49.9% | 50.5% |
| Bulbasaur | 50.2% | 51.5% | 48.9% | 50.2% |
| Machop | 49.8% | 47.5% | 53.0% | 50.1% |
| Spread | 4.6 | 4.0 | 6.0 | 4.9 |

- The spread holds: 4.6, 4.0 and 6.0 points, an average of 4.9. On the three-seed averages
  the field runs 52.7% down to 50.1%, a 2.6-point spread. The pass is not fitted to one seed.
- The pair is narrower, but less than one seed showed. Pooled over both sides and all three
  seeds, 792 games: Pikachu 62.8% (497/792) and Squirtle 37.2% (295/792), against 68.6% and
  31.4% for the old build.
- Per seed, pooled over both sides, Pikachu reads 56.8%, 66.3% and 65.2%. So the standing
  seed's read of 56.8% was about 6 points optimistic.
- The old build was first measured at seed 20261210 only. Every "Before" number in this
  file, including the 4.6-point spread and the 68.6% pair, came from that one seed.
- It has since been run at all three seeds too, so the comparison is like for like. Its old
  spreads were 4.6, 5.6 and 7.6 (mean 5.9) and its pooled pair was 70.8% Pikachu and 29.2%
  Squirtle over 792 games. So the seven steps moved the mean spread 5.9 → 4.9 and the pooled
  pair 70.8% → 62.8%.
- One cell carries about 4 points of noise at 132 games per foe, so the order inside a tight
  field, and one Pokémon's place in it, is not firm. Read the three-seed mean, not one run.

#### The old build at the same three seeds

| You pick | 20261210 | 424242 | 987654 | Mean |
|---|---|---|---|---|
| Squirtle | 52.4% | 48.8% | 54.3% | 51.8% |
| Steelix | 51.0% | 51.1% | 52.4% | 51.5% |
| Machop | 50.5% | 48.5% | 54.5% | 51.2% |
| Bulbasaur | 50.1% | 49.8% | 49.6% | 49.8% |
| Pikachu | 47.8% | 46.8% | 50.3% | 48.3% |
| Tyranitar | 48.7% | 47.3% | 48.3% | 48.1% |
| Charmander | 47.8% | 47.6% | 46.9% | 47.4% |
| Mew | 49.0% | 45.5% | 47.7% | 47.4% |
| Spread | 4.6 | 5.6 | 7.6 | 5.9 |

| Seed | Old spread | New spread | Old pair, Pikachu | New pair, Pikachu |
|---|---|---|---|---|
| 20261210 | 4.6 | 4.6 | 68.6% | 56.8% |
| 424242 | 5.6 | 4.0 | 72.7% | 66.3% |
| 987654 | 7.6 | 6.0 | 71.2% | 65.2% |
| Pooled, 792 games | — | — | 70.8% (561/792) | 62.8% (497/792) |

- The spread gain is real but small: 5.9 → 4.9 points per seed, and 4.1 → 2.6 points on the
  three-seed averages.
- The pair gain is larger: 70.8% → 62.8% pooled, which is 8 points off Pikachu's share.
- The old pair was steadily wide: 68.6%, 72.7% and 71.2% per seed, a 4.1-point range. The new
  pair is lower but less steady: 56.8%, 66.3% and 65.2%, a 9.5-point range. So the new pair
  is better on average and one seed can still read it 5 points low.
- The old build's 4.6-point spread was also a one-seed number. At three seeds it reads 5.9, so
  every spread quoted from one run in this file is the best of three, not the middle.

#### How to read a pair from one batch

Each batch plays one Pokémon as the player against seven fixed foes. So the two sides of a
pair come from two separate runs, with their own rolls and foe seats, and the two percentages
do not add to 100. Under the +5 the sides read 71.2 + 62.9, which is 134 points together. That
is the sign that they are different samples of the same match.

- Read a pair from one batch by giving the rest of the cell to the other side. Pikachu's run
  under the two-step reads 101/132 against Squirtle, so Pikachu won 76.5% and Squirtle won
  23.5% of those same 132 games.
- Compare a pair with itself the same way every time: use one side's batch, or the average of
  the two. The two-step sides give (101 + 49) / 264 = 56.8% for Pikachu, where the two runs
  alone read 76.5% and 37.1%.
- Never add the two percentages, and do not treat the gap between them as noise alone. The
  player follows the harness rule (highest PWR, special when ready) and the foe uses its own
  AI, so the same pair can read differently from each side.

#### When to use the three-seed field tool

`tools/three-seed-field.cjs` runs the whole field at three seeds and prints each spread,
the mean spread, and the Pikachu/Squirtle pair with both sides added together. It calls the
batch, so the seed, the 132 battles per foe and the play style stay the same.

```
node tools/three-seed-field.cjs              all eight, 132 per foe, the three seeds
node tools/three-seed-field.cjs 66 20261210 one seed only, 66 per foe
```

- Use it after a balance step, before you write the number down. One seed can read the pair
  5 points low: the same field reads 56.8% at seed 20261210 and 66.3% at seed 424242.
- Use it when a step changes one cell by a few games. That can be noise: one cell carries
  about 4 points at 132 games per foe.
- Do not use it for every quick probe. A full run takes about 15 minutes on two cores, so
  start it in the background. A one-Pokémon batch is enough while the levers are moving.
- The roster is in `tools/roster.cjs`, and both tools read it. Add a Pokémon there, not in
  the tools.

#### The roster check

A cheap check ties that list to the game. When a page loads, `tools/fixed-foe-batch.cjs`
compares the eight names in `tools/roster.cjs` with the names of the cards the page serves,
in the same order. It reads the page that is already open, so it costs no battles.

If the two lists differ, the batch stops with exit code 1 and prints both lists:

```
tools/roster.cjs does not match the cards the game serves.
  tools/roster.cjs: Charmander, Squirtle, MachopX, Mew, Pikachu, Bulbasaur, Tyranitar, Steelix
  the game serves:  Charmander, Squirtle, Machop, Mew, Pikachu, Bulbasaur, Tyranitar, Steelix
Fix tools/roster.cjs so the keys, the names and the order match the picker in js/game.js, then run again.
```

- Both tools stop on this message. `tools/three-seed-field.cjs` stops at the first job that
  fails it, so it never prints a spread from a partial field.
- Fix the list, then run again. Do not read the message as a failed page load.

### Aqua Tail at 90.5%, December 2026

The 90% step fixed seed 20261210 and seed 987654, but it left seed 424242 0.2 points
under the pair limit, with its spread at 5.2 points. So the aim went back by half a point:
Aqua Tail 90% → 90.5%. The Lightning-on-Water bonus stays at 2.

Half a point is enough here because both numbers follow it. The pair falls at every seed,
because a Squirtle miss is a Pikachu win, and his own rate rises, which closes the widest
spread.

Three seeds, 132 battles per foe, 924 per Pokémon:

| You pick | 20261210 | 424242 | 987654 | Mean |
|---|---|---|---|---|
| Mew | 53.8% | 50.2% | 53.1% | 52.4% |
| Squirtle | 54.1% | 47.8% | 54.2% | 52.0% |
| Steelix | 50.4% | 50.3% | 53.8% | 51.5% |
| Tyranitar | 51.4% | 51.2% | 50.6% | 51.1% |
| Charmander | 50.6% | 51.7% | 50.2% | 50.8% |
| Bulbasaur | 50.5% | 51.9% | 49.7% | 50.7% |
| Machop | 49.9% | 47.8% | 53.2% | 50.3% |
| Pikachu | 50.0% | 48.7% | 51.8% | 50.2% |
| Spread | 4.2 | 4.1 | 4.5 | 4.3 |

- The mean spread is 4.3 points, against 4.5, and under the 5.0 limit. The widest seed is
  987654 at 4.5 points, against 5.2 at the 90% step.
- The pair, both sides pooled, 264 games per seed: 47.0% (124), 58.7% (155) and 53.8%
  (142). Pooled over the three seeds, 792 games: 53.2% (421), against 53.9%.
- No seed is over the 60% pair limit. The highest is 424242 at 58.7%, which is 1.3 under
  it, against 0.2 at the 90% step.
- Seed 424242, the reason for the step, improved on both counts: pair 59.8% → 58.7% and
  spread 5.2 → 4.1 points.
- The other two seeds held: seed 20261210's pair stays at 47.0% with its spread 4.0 → 4.2
  points, and seed 987654's spread went 4.3 → 4.5 points.
- Squirtle reads 54.1 / 47.8 / 54.2, against 53.0 / 47.0 / 53.2.
- Half a point is not a whole percent. The move buttons and the screen reader label used to
  round the aim, so 90.5% would have read as 91%. A new `accuracyText` helper prints
  "90.5%" instead.
- In `js/game.js`: Aqua Tail at 90.5%, `Water: { Lightning: 2 }`, and `game.js?v=26` in
  `index.html`.

Two more seeds, same build, to see if seed 20261210's 47.0% is sampling noise:

| Seed | Pair (both sides, 264 games) | Spread | Lowest and highest |
|---|---|---|---|
| 13579 | 55.7% (147) | 5.1 | Steelix 47.6 · Mew 52.7 |
| 246810 | 51.5% (136) | 4.1 | Machop 48.9 · Mew 53.0 |

- Over the two extra seeds the pair was 53.6% (283 of 528 games) and the mean spread was
  4.6 points: 5.1 at seed 13579, where Steelix is the low pick.
- Over five seeds the pair reads 47.0% / 51.5% / 53.8% / 55.7% / 58.7%, pooled 53.3%
  (704 of 1320 games). The five spreads are 4.2 / 4.0 / 4.5 / 5.1 / 4.1 points, mean 4.4.
- Each seed plays 264 pair games, so one seed's reading swings about 3.1 points either way
  from the true rate. Seed 20261210 sits 2.1 of those swings below the pool, and seed 424242
  sits 1.8 above it. One seed in about twenty-five drifts that far, and with five seeds the
  chance that at least one does is about one in ten.
- So 47.0% at seed 20261210 is consistent with sampling noise. It is the edge of what noise
  usually does. It is not proof of a fault at that seed. Read the pooled pair, 53.3%, and do
  not tune a stat to one seed: a test at Thunderbolt 93.5% lifted that seed's pair by only
  0.3 points (47.0% → 47.3%) and seed 424242's by 0.8 (58.7% → 59.5%), so it was put back.

### Aqua Tail at 90%, December 2026

The bonus of 2 held the pair, but seed 20261210 read 45.8% from the Pikachu side, and
seed 987654 carried the widest field at 5.7 points. Squirtle is the top at that seed, so
his best move went one point less accurate: Aqua Tail 91% → 90%. The Lightning-on-Water
bonus stays at 2.

One lever moves both readings the same way. A miss on Squirtle is a Pikachu win, so his
cut raises the pair, and the same cut takes his own rate down, which lowers the top of the
field.

Three seeds, 132 battles per foe, 924 per Pokémon:

| You pick | 20261210 | 424242 | 987654 | Mean |
|---|---|---|---|---|
| Mew | 53.8% | 50.2% | 53.4% | 52.5% |
| Steelix | 50.4% | 50.4% | 54.1% | 51.6% |
| Tyranitar | 51.5% | 51.4% | 50.8% | 51.2% |
| Squirtle | 53.0% | 47.0% | 53.2% | 51.1% |
| Charmander | 50.9% | 51.7% | 50.5% | 51.0% |
| Bulbasaur | 50.6% | 52.2% | 49.8% | 50.9% |
| Machop | 49.8% | 47.9% | 53.4% | 50.4% |
| Pikachu | 50.0% | 48.7% | 52.1% | 50.3% |
| Spread | 4.0 | 5.2 | 4.3 | 4.5 |

- The mean spread is 4.5 points, against 4.8, and under the 5.0 limit.
- The pair, both sides pooled, 264 games per seed: 47.0% (124), 59.8% (158) and 54.9%
  (145). Pooled over the three seeds, 792 games: 53.9% (427), against 52.4%.
- No seed is over the 60% pair limit.
- Both readings the step went for moved: seed 20261210's pair 45.8% → 47.0%, and seed
  987654's spread 5.7 → 4.3 points.
- The cost moved to seed 424242: its pair went 57.6% → 59.8%, which is 0.2 under the
  limit, and its spread went 4.0 → 5.2 points. Squirtle is its bottom at 47.0%.
- Squirtle reads 53.0 / 47.0 / 53.2 against 54.5 / 49.1 / 55.2.
- In `js/game.js`: Aqua Tail at 90%, `Water: { Lightning: 2 }`, and `game.js?v=23` in
  `index.html`.

### Lightning on Water at +2, December 2026

The Aqua Tail step (92% → 91%) took the field spread from 6.0 to 4.4 points, but it also
moved the Pikachu/Squirtle pair: seed 424242 alone read 61.7%, against 59.8% before. Every
Squirtle cut is a Pikachu gain, so that pair needed its own lever. The Lightning-on-Water
weakness bonus went 3 → 2 and Aqua Tail stayed at 91%.

This lever is narrow. The pair is 132 of Squirtle's 924 games, so a cut of 4.8 points on the
pooled pair moves his field rate about 0.4 points. The pair falls and the top of the field
stays near where it was.

Three seeds, 132 battles per foe, 924 per Pokémon:

| You pick | 20261210 | 424242 | 987654 | Mean |
|---|---|---|---|---|
| Squirtle | 54.5% | 49.1% | 55.2% | 52.9% |
| Mew | 53.5% | 50.0% | 53.0% | 52.2% |
| Steelix | 50.3% | 50.1% | 53.8% | 51.4% |
| Tyranitar | 51.3% | 50.9% | 50.4% | 50.9% |
| Charmander | 50.5% | 51.7% | 50.1% | 50.8% |
| Bulbasaur | 50.4% | 51.7% | 49.5% | 50.5% |
| Machop | 49.9% | 47.7% | 53.2% | 50.3% |
| Pikachu | 49.8% | 48.7% | 51.8% | 50.1% |
| Spread | 4.7 | 4.0 | 5.7 | 4.8 |

- The mean spread is 4.8 points, under the 5.0 limit. Seed 987654 alone is 5.7: Squirtle is
  the top there at 55.2% and Bulbasaur the bottom at 49.5%.
- The pair, both sides pooled, 264 games per seed: 45.8% (121), 57.6% (152) and 53.8% (142).
  Pooled over the three seeds, 792 games: 52.4% (415).
- Against the 91% aim step on its own, which read 50.4%, 61.7% and 59.5% (57.2%, 453/792).
  So this step took seed 424242 from 1.7 points over the limit to 2.4 points under it, and
  no seed is above 60%.
- The cost is on the other side: at seed 20261210 the pair now reads 45.8%, so Pikachu loses
  that matchup more often than he wins. Pooled, the pair is near even at 52.4%.
- In `js/game.js`: `Water: { Lightning: 2 }`, Aqua Tail at 91%, and `game.js?v=22` in
  `index.html`.

### 600 HP, tried and dropped, December 2026

The question was whether longer fights make the two wide pairs easier to tune. The step:
double every HP bar and leave damage alone, so 290 → 580, 242 → 484 and 320 → 640. The
special still unlocks at 25% and still hits for 114. Seed 20261210, 132 battles per foe,
924 per Pokémon.

| You pick | 600 HP | Now |
|---|---|---|
| Mew | 59.1% (546) | 49.0% (453) |
| Charmander | 55.5% (513) | 47.8% (442) |
| Bulbasaur | 50.9% (470) | 50.1% (463) |
| Machop | 50.3% (465) | 50.5% (467) |
| Squirtle | 49.5% (457) | 52.4% (484) |
| Steelix | 49.4% (456) | 51.0% (471) |
| Tyranitar | 49.0% (453) | 48.7% (450) |
| Pikachu | 46.5% (430) | 47.8% (442) |

The spread is 12.6 points against 4.6 now.

- Steelix against Mew reads 50.8% (67/132) and 22.0% (29/132), against 56.1% and 15.9%.
  Steelix's side came down 5.3 points and Mew's side rose 6.1, so the pair is a little
  narrower, and Mew's side is still the worst number in the game.
- Pikachu against Squirtle reads 79.5% (105/132) and 40.2% (53/132), against 71.2% and
  34.1%. This pair got wider.
- The answer is no: the pairs do not get easier to tune, they get harder. A hit is now
  about 10% of a bar. The +10 weakness is 1.7% of a bar where it is 3.4%, and Squirtle's
  114 special is 20% where it is 39%. The two numbers that tuned these pairs lost half
  their weight.
- So the special stopped deciding the turn. It fired 523 times in 924 games and Squirtle
  still fell from 52.4% to 49.5%, because the special that held him up is now one small
  hit. That is also why the Pikachu pair widened.
- Mew ran away with it. His bar now takes ten 59-damage hits, and his own 580 bar takes ten
  foe hits, so the coin decides most of his fights. He went to 59.1% and Pikachu fell to
  46.5% against him and Machop.

Verdict: dropped. A 600 HP build needs damage to grow with it, about 120 a hit, and then
the fight is the same shape as now, with the same five-hit cliffs. For long fights as a
feel, the weakness hit has to be a share of the bar (10% of HP, not a flat 10), and that is
its own pass. No game file changed.

### Steelix, temporary, December 2026

Steelix is in the roster to test the Steel (our `Metal`) type against Pikachu. He is
marked TEMP in `js/game.js`: in the final game he is the last step of the Onix line, so
that entry moves or grows when the line exists.

- Type: Metal. HP 320, the most in the roster, and ATK 26, so he is a wall, not a hitter.
- Moves: Iron Tail (Metal 50, 93%), Crunch (Darkness 45, 95%), Slam (Colorless 40, 95%),
  Bind (Colorless 25, FIRST).
- Two chart rules came in with him, and they touch no other pair:
  - Steel takes 2× from Fire and from Fighting there. Our chain holds one weakness, so the
    second one is a small extra list: Steelix takes the weakness hit from Charmander and
    from Machop.
  - Steel moves do ½× to an Electric Pokémon there, so Pikachu takes 10 less from his
    Metal moves. This is the only defence in the game: the other eight types have none.

Fixed-foe batch, now 8 Pokémon and 7 foes, so 462 battles each (66 against each foe):

| You pick | Win rate |
|---|---|
| Charmander | 57.4% (265/462) |
| Pikachu | 55.2% (255/462) |
| Squirtle | 55.0% (254/462) |
| Steelix | 52.6% (243/462) |
| Machop | 51.3% (237/462) |
| Mew | 48.7% (225/462) |
| Bulbasaur | 47.4% (219/462) |
| Tyranitar | 47.2% (218/462) |

Spread 10.2 points, mean 51.9%. Do not line this up with the 7-Pokémon batch: the foe
mix changed, so every rate moved.

The Pikachu test, 66 games each way:

| Pair | Pikachu as player | Steelix as player |
|---|---|---|
| Pikachu vs Steelix | 62.1% (41/66) | 30.3% (20/66) |

The type says Pikachu should have the edge and he does: his Lightning does full damage to
Metal, and Steelix's Metal moves lose 10 to Pikachu. That pair is also the closest pair in
the game: 62.1% and 30.3% add up to 92, where Pikachu against Squirtle adds up to 129.

Steelix against the rest (as the player): Tyranitar 72.7%, Squirtle 75.8%, Bulbasaur 65.2%,
Mew 54.5%, Charmander 36.4%, Machop 33.3%, Pikachu 30.3%. He loses to the two types that
land a weakness hit on him and beats the slow ones, which is what a wall should do.

Open points:

- [ ] Steelix is TEMP. Decide his evolution line (Onix first?) and whether the roster keeps
      a Steel Pokémon at all.
- [ ] The defence is on for one relation only. If a second Steel Pokémon arrives, the rule
      needs a real home. The full version from the chart is in the test below, and that one
      measured worse.
- [ ] The 8-card picker is a new grid class, `pick-grid-eight`. I could not open the page in
      a browser, so the layout is unchecked.

### Test: a second type lever, a resistance, December 2026

Idea from the user: give every type a defence as well as a weakness. Each type would take
20 less damage from one other type, for example Pikachu takes less from Steel. The offence
stays at +10, because +20 was already tested and rejected (the bonus alone decided a weak
fight).

Which type gives the defence: the type that beats the type that beats you. Fire is weak to
Water, and Water is weak to Lightning, so Fire takes less from Lightning. This gives every
type one defence against a type that is not its weakness:

| Type | Weak to | Takes less from |
|---|---|---|
| Fire | Water | Lightning |
| Water | Lightning | Fighting |
| Lightning | Fighting | Psychic |
| Fighting | Psychic | Darkness |
| Psychic | Darkness | Grass |
| Darkness | Grass | Fire |
| Grass | Fire | Water |

It was built, run with the fixed-foe batch (396 battles each), then taken out again.

| Cut | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar | Spread |
|---|---|---|---|---|---|---|---|---|
| No defence (kept) | 56.1% | 55.6% | 48.2% | 54.5% | 52.1% | 52.4% | 51.9% | 7.9 |
| −10 (tried) | 54.8% | 49.2% | 52.0% | 53.3% | 57.6% | 47.5% | 53.3% | 10.1 |
| −20 (tried) | 53.3% | 53.0% | 52.3% | 53.8% | 51.0% | 47.7% | 55.8% | 8.1 |

The totals look close, but the pairs give it away. Count the 42 per-foe cells that fall
outside 30% to 70%:

- No defence: 3 cells, the worst is Pikachu against Squirtle at 88.6%.
- −10: 15 cells. Charmander beat Pikachu 90.9% and lost to Tyranitar 16.7%. Squirtle beat
  Bulbasaur 13.6%. Mew beat Bulbasaur 80.3% and lost to Pikachu 18.2%.
- −20: 16 cells, and 10 of them sit at 1.5% to 4.5% or 95% to 100%. Charmander won 66 of 66
  against Pikachu and 1 of 66 against Tyranitar. Mew won 66 of 66 against Bulbasaur and 3 of
  66 against Pikachu. Tyranitar won 65 of 66 against Charmander.

Why it fails: at about 60 damage a hit on a 290 HP bar, a fight is a five-hit race. Ten
damage is a whole hit, so a weakness and a defence on the same pair is a two-hit swing, and
a 20 cut turns a five-hit kill into an eight-hit kill. The type levers are simply too big for
this damage-to-HP ratio.

Verdict: not kept. `js/game.js` and `index.html` are back at the build that was committed,
and the version tag stays at `?v=8`. A check run after the revert gave Pikachu 53.5%, which
is inside the 51.3% to 53.0% from the fixed-foe batch.

#### The same test with the real chart, later in December 2026

Then I used the real chart instead of a made-up rule: every ½× relation on
https://pokemondb.net/type became a flat 10 off, limited to the types we have. Fire takes ½
from Fire and Grass, Grass takes ½ from Water, Grass and Lightning, Fighting takes ½ from
Dark, Psychic takes ½ from Fighting and Psychic, and so on. The 0× rows were left out,
because Psychic does 0 to Dark there and Mew could then never hurt Tyranitar.

One round of the fixed-foe batch, 396 battles each:

| You pick | Win rate |
|---|---|
| Mew | 59.1% (234/396) |
| Bulbasaur | 57.1% (226/396) |
| Charmander | 54.3% (215/396) |
| Squirtle | 51.5% (204/396) |
| Machop | 49.7% (197/396) |
| Pikachu | 48.0% (190/396) |
| Tyranitar | 46.0% (182/396) |

Spread 13.1 points, against 7.9 with no defence, so this is worse than the made-up rule.
The pairs show why: Mew won 66 of 66 against Machop, Charmander won 59 of 66 against
Bulbasaur, and Bulbasaur won 3 of 66 against Charmander. A resistance is a whole hit too,
and it lands on top of a weakness, so the swing doubles.

Verdict: not kept either. Reverted again, `?v=8` again, and no game file changed.

#### What the chart cannot fix

The real chart agrees with the direction of our three widest pairs: Lightning beats Water,
Psychic beats Fighting, and Fire beats Grass. Our worst pairs are Pikachu over Squirtle
(88.6% and 40.2%), Mew over Machop (68.9% and 22.7%) and Charmander over Bulbasaur (53.8%
and 31.1%). The type data says those directions are right. So the wideness comes from the
stats and the hit counts, not from the type rules, and a type change cannot close it.

One real error did come out of the chart: `docs/reference/type-chart.md` said our Darkness
is weak to Fire. The chain and the code both have Darkness weak to Grass, and the batches
agree. That line is fixed.

### Fixed-foe batch, December 2026

Method change. The random foe used to give every run a different mix, and that mix moved a
rate by up to 6 points. Every run now faces each foe the same number of times.

- 400 does not divide by six, so a run is 396 battles: 66 against each of the other six.
- Half of the games against each foe go first and half go second. Heads is forced, so the
  coin is 33 heads and 33 tails per foe.
- The harness plays the strongest move and clicks the special when it is ready, as before.
  It now runs in Node with jsdom against the local server, because the preview browser
  stopped connecting. It loads `index.html` and `js/game.js` unchanged, sets reduced motion
  the same way and waits for the same DOM states. The one browser run with the fixed mix
  gave Pikachu 51.0% and jsdom gave 51.3% and 53.0%, so the two harnesses agree.

Two rounds, 396 battles per Pokémon per round:

| You pick | Round 1 | Round 2 | Both rounds | Run before |
|---|---|---|---|---|
| Charmander | 55.6% (220/396) | 56.6% (224/396) | 56.1% (444/792) | 55.2% |
| Squirtle | 55.1% (218/396) | 56.1% (222/396) | 55.6% (440/792) | 56.4% |
| Mew | 56.3% (223/396) | 52.8% (209/396) | 54.5% (432/792) | 56.0% |
| Bulbasaur | 52.3% (207/396) | 52.5% (208/396) | 52.4% (415/792) | 53.1% |
| Pikachu | 51.3% (203/396) | 53.0% (210/396) | 52.1% (413/792) | 52.6% |
| Tyranitar | 51.5% (204/396) | 52.3% (207/396) | 51.9% (411/792) | 54.5% |
| Machop | 48.2% (191/396) | 48.2% (191/396) | 48.2% (382/792) | 50.9% |

- The spread is 7.9 points, 48.2% to 56.1%.
- The round-to-round drift is now 0 to 3.5 points, against up to 6 points with the random
  foe mix. Machop gave the same number twice, and Mew moved the most (3.5 points).
- The seven rates average 53.0%, so 53% is the level line in this harness and 50% is not.
  The player side is stronger than the AI side: only the player can fire the special, and
  the AI picks at random among its weakness moves 70% of the time, which is sometimes its
  weaker move. Compare the Pokémon with each other, not with 50%.

Win rate against each foe, both rounds together, 132 games per cell:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 68.9% (91) | 56.8% (75) | 50.0% (66) | 51.5% (68) | 53.8% (71) | 55.3% (73) |
| Squirtle | 60.6% (80) | — | 55.3% (73) | 64.4% (85) | 40.2% (53) | 58.3% (77) | 54.5% (72) |
| Machop | 47.7% (63) | 72.7% (96) | — | 22.7% (30) | 52.3% (69) | 46.2% (61) | 47.7% (63) |
| Mew | 55.3% (73) | 66.7% (88) | 68.9% (91) | — | 50.0% (66) | 47.0% (62) | 39.4% (52) |
| Pikachu | 43.2% (57) | 88.6% (117) | 39.4% (52) | 52.3% (69) | — | 43.2% (57) | 46.2% (61) |
| Bulbasaur | 31.1% (41) | 62.9% (83) | 53.8% (71) | 56.8% (75) | 62.9% (83) | — | 47.0% (62) |
| Tyranitar | 49.2% (65) | 65.9% (87) | 50.0% (66) | 56.1% (74) | 53.0% (70) | 37.1% (49) | — |

- The special was ready in 216 of 396 Squirtle games in round 1 and 221 in round 2. Every
  special won its battle.
- The pair with the widest gap in both directions is Pikachu against Squirtle: 88.6% and
  40.2%. That pair is the main reason Pikachu is not the lowest.
- Bulbasaur against Charmander is lopsided the same way in both directions: Charmander wins
  53.8% and Bulbasaur wins 31.1%. Fire hits Grass for the weakness bonus, so Charmander
  holds that pair both ways.

### Pikachu cut, December 2026

Pikachu was the top at 55.5%. His best move, Thunderbolt, made 60 DMG at 92% accuracy.
The DMG could not take the cut. ATK 27 makes it 59, five hits are 295 against a 290 HP bar,
so the five-hit kill becomes a coin toss. Mew lost 15 points on that same step. So the cut
is the aim: Thunderbolt goes from 92% to 90%, which is the aim the code comment already had.

| Pikachu build | Win rate |
|---|---|
| Thunderbolt 92% (before) | 55.5% (222/400) |
| Thunderbolt 90% (kept) | 52.6% (841/1600) |

Four runs at 90%: 53.3%, 50.5%, 52.8% and 53.8%. The move aims at 90% and lands near 50%.

### Numbers: seven Pokémon, Pikachu at 90%, December 2026

400 battles per Pokémon per round, the foe picked at random from the other six. Two rounds
per Pokémon, and Squirtle and Charmander got a third round because their first numbers were
far apart. Mew 290/27 with Psychic at 100%, Pikachu with Thunderbolt at 90%, the rest
unchanged.

| You pick | Round 1 | Round 2 | Mean | Run before |
|---|---|---|---|---|
| Squirtle | 57.8% (231/400) | 56.3% (225/400) | 56.4% (902/1600) | 49.3% |
| Mew | 56.5% (226/400) | 53.8% (215/400) | 56.0% (672/1200) | 50.7% |
| Charmander | 55.3% (221/400) | 56.3% (225/400) | 55.2% (662/1200) | 54.5% |
| Tyranitar | 53.3% (213/400) | 55.8% (223/400) | 54.5% (436/800) | 52.8% |
| Bulbasaur | 50.5% (202/400) | 55.8% (223/400) | 53.1% (425/800) | 54.0% |
| Pikachu | 52.8% (211/400) | 53.8% (215/400) | 52.6% (841/1600) | 55.5% |
| Machop | 49.3% (197/400) | 52.5% (210/400) | 50.9% (407/800) | 50.0% |

The mean column holds every run of the round or rounds above, so Squirtle has four runs,
Charmander and Mew three, and the rest two. Mean of the seven means: 54.1%.

- The spread is 5.5 points, 50.9% to 56.4%. It is the tightest spread so far, but the noise
  is now bigger than the spread, so read the order with care.
- The seven means sit a little over 50% because some pairs are lopsided in both directions.
  Pikachu beat Squirtle 91.5% in round 1, and Squirtle beat Pikachu 42.3% in the same round,
  so that one pair adds 34 points that the middle cannot spend.
- Squirtle's win rate follows his special. He fired 229 specials in the 400 games of round
  1 and won 231 of them, and he fired 224 in a later run and won 225. Every special won
  its battle.

Round 1 win rate against each foe. Each cell is about 60 to 80 games, so it can be 6 points
out.

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 71.6% (48/67) | 59.5% (44/74) | 46.2% (30/65) | 51.3% (39/76) | 54.1% (33/61) | 47.4% (27/57) |
| Squirtle | 59.6% (34/57) | — | 59.4% (41/69) | 75.0% (51/68) | 42.3% (30/71) | 65.2% (43/66) | 46.4% (32/69) |
| Machop | 49.3% (34/69) | 61.9% (39/63) | — | 19.4% (14/72) | 62.1% (41/66) | 54.5% (30/55) | 52.0% (39/75) |
| Mew | 42.3% (30/71) | 66.7% (50/75) | 80.3% (49/61) | — | 55.1% (38/69) | 44.1% (26/59) | 50.8% (33/65) |
| Pikachu | 59.6% (28/47) | 91.5% (65/71) | 35.0% (28/80) | 40.0% (30/75) | — | 43.2% (32/74) | 52.8% (28/53) |
| Bulbasaur | 37.3% (28/75) | 63.0% (34/54) | 58.0% (40/69) | 52.7% (39/74) | 49.2% (32/65) | — | 46.0% (29/63) |
| Tyranitar | 47.5% (28/59) | 69.6% (39/56) | 60.5% (49/81) | 57.7% (41/71) | 43.3% (29/67) | 40.9% (27/66) | — |

### Mew cut, December 2026

Mew was the top at 61.0%. His best move, Psychic, made 59 DMG: 49 PWR plus 10 from ATK 30.
Five hits of 59 are 295 against a 290 HP bar, so his five-hit kill was safe, and he needed
five hits while most foes needed five too.

The HP bar is the cliff. Five hits of 58 are exactly 290, so the kill becomes a coin toss.

| Mew build | Win rate |
|---|---|
| ATK 30, Psychic 95% (before) | 61.0% (244/400) |
| ATK 24, Psychic 95% | 40.3% (161/400) and 39.0% (156/400) |
| ATK 27, Psychic 95% | 46.0% (180/400) and 47.3% (189/400) |
| ATK 27, Psychic 100% (kept) | 50.7% (203/400) and 55.5% (222/400) |

- ATK 30 → 24 was the first try. It makes 57, five hits are 285, so he needs six hits and he
  fell to about 40%. Too far.
- ATK 27 makes 58. Five hits of 58 are 290, so the five-hit kill is a coin toss and he fell
  to about 47%.
- Psychic then went from 95% to 100% accuracy to put back the miss that the ATK cut took
  away. That build is kept, and four runs of 400 games give 52.9% (846/1600).

### Numbers: seven Pokémon, Mew at ATK 27, December 2026

400 battles per Pokémon, the foe picked at random from the other six.
Mew 290/27 with Psychic at 100%, the other six unchanged.

| You pick | Win rate | Run before |
|---|---|---|
| Pikachu | 55.5% (222/400) | 53.5% |
| Charmander | 54.5% (218/400) | 50.5% |
| Bulbasaur | 54.0% (216/400) | 47.5% |
| Tyranitar | 52.8% (211/400) | 53.3% |
| Mew | 50.7% (203/400) | 61.0% |
| Machop | 50.0% (200/400) | 50.0% |
| Squirtle | 49.3% (197/400) | 51.5% |

Spread: 6.2 points, 49.3% to 55.5%. This is the tightest spread so far, against 6.8 points
in the retune run and 13.5 in the run before this one.

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 65.2% (43/66) | 54.7% (35/64) | 59.3% (35/59) | 47.9% (35/73) | 57.4% (39/68) | 44.3% (31/70) |
| Squirtle | 53.7% (36/67) | — | 51.9% (28/54) | 73.8% (48/65) | 30.6% (26/85) | 47.7% (31/65) | 43.8% (28/64) |
| Machop | 56.1% (37/66) | 72.2% (39/54) | — | 18.8% (12/64) | 51.4% (36/70) | 55.3% (42/76) | 48.6% (34/70) |
| Mew | 47.6% (30/63) | 66.7% (44/66) | 64.6% (42/65) | — | 36.5% (27/74) | 44.3% (31/70) | 46.8% (29/62) |
| Pikachu | 47.9% (34/71) | 87.3% (62/71) | 43.2% (32/74) | 49.2% (29/59) | — | 46.2% (30/65) | 58.3% (35/60) |
| Bulbasaur | 53.5% (38/71) | 68.7% (46/67) | 55.2% (37/67) | 50.0% (31/62) | 43.1% (31/72) | — | 54.1% (33/61) |
| Tyranitar | 44.6% (33/74) | 62.1% (41/66) | 52.2% (35/67) | 50.0% (31/62) | 54.5% (36/66) | 53.8% (35/65) | — |

- The special appeared in 196 of 400 Squirtle games and won every one.
- The widest pair is still Pikachu against Squirtle: 87.3% one way and 30.6% the other.
- The next is Machop against Mew: 18.8% one way and 64.6% the other. Mew's ATK cut made
  that pair wider, because Machop is the foe that Mew hits with a weakness (Psychic on
  Fighting) and Mew now needs one more hit for it.
- Mew's four runs at this build: 50.7%, 55.5%, 50.7% and 54.5%, for 52.9% overall.

### Probe: Pikachu against Squirtle, December 2026

This pair was the widest left, 88.7% in the run before, so it got its own probe. Each battle
forced this pair, and no stat changed. Build: 290 HP for six, Squirtle 242 HP, +10 weakness
bonus, special 1.9× at a 25% bar and always first. 400 battles in each direction:

| Player | Wins | Rate |
|---|---|---|
| Pikachu | 362/400 | 90.5% |
| Squirtle | 146/400 | 36.5% |

The same pair reads 90.5% one way and 63.5% the other. The special is the cause: only the
player can use it. Every Squirtle win used the special (146 of 146).

The stat gap is one hit: Pikachu needs four Thunderbolts for 242 HP (65 to 75 each) and
Squirtle needs five Aqua Tails for 290 HP (55 to 65 each). Pikachu wins the race by one turn.

Why no stat evens this pair:

- Squirtle's HP does not help the Pikachu side. Pikachu's lowest roll is 65, so four hits are
  260. Squirtle must pass 260 HP before Pikachu needs a fifth hit, and every value over 260
  also lifts Squirtle's own rate by more than 20 points.
- Pikachu's damage does not help either. Squirtle survives four hits only when Thunderbolt
  falls from 50 to about 33 PWR, and then Pikachu needs seven hits against a 290 HP foe.
- A stronger move does not help. The harness and the AI both play the strongest move, so a
  stronger move lands on every foe, not only on Pikachu.
- The pair total stays above 100% at every HP. The player side gets the special, so the two
  rates add to about 125%, and each rate moves the same way when HP moves.

### Test: 400 base HP for all seven, December 2026

This tested the idea of a higher base HP, to hold the matchups steady until abilities arrive.
All seven had 400 HP, with no other change. 200 battles each, foe random from the other six:

| You pick | Win rate | Rate at the current HP |
|---|---|---|
| Squirtle | 87.0% (174/200) | 51.5% |
| Mew | 63.0% (126/200) | 61.0% |
| Tyranitar | 55.0% (110/200) | 53.3% |
| Charmander | 50.0% (100/200) | 50.5% |
| Bulbasaur | 47.5% (95/200) | 47.5% |
| Pikachu | 46.0% (92/200) | 53.5% |
| Machop | 42.0% (84/200) | 50.0% |

The pair at 400 HP: Pikachu as player 88.0% (176/200), Squirtle as player 80.5% (161/200).

- A higher HP does not even the pairs. A longer fight gives Squirtle more time to reach the
  25% bar, so he went from 51.5% to 87.0%.
- The spread went from 13.5 to 45 points.
- HP only sets how many hits each side needs. Pikachu's four hits against Squirtle's five
  stay four against five at any HP, because the +10 weakness bonus does not scale.
- Not kept. The six are back at 290 HP and Squirtle at 242 HP.

### Numbers: seven Pokémon, re-run at 242 HP, December 2026

No stat changed from commit 6fc2a6e. This run confirms that build with fresh numbers.
400 battles per Pokémon, the foe picked at random from the other six.

| You pick | Win rate | Run before |
|---|---|---|
| Mew | 61.0% (244/400) | 58.5% |
| Pikachu | 53.5% (214/400) | 51.8% |
| Tyranitar | 53.3% (213/400) | 54.8% |
| Squirtle | 51.5% (206/400) | 52.8% |
| Charmander | 50.5% (202/400) | 49.0% |
| Machop | 50.0% (200/400) | 47.8% |
| Bulbasaur | 47.5% (190/400) | 50.3% |

Spread: 13.5 points, 47.5% to 61.0%. Mew is the top.

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 67.8% (40/59) | 50.8% (33/65) | 46.0% (29/63) | 42.2% (27/64) | 65.2% (43/66) | 36.1% (30/83) |
| Squirtle | 52.6% (40/76) | — | 52.3% (34/65) | 52.2% (35/67) | 39.0% (23/59) | 51.7% (31/60) | 58.9% (43/73) |
| Machop | 49.2% (31/63) | 72.7% (48/66) | — | 22.7% (17/75) | 56.7% (38/67) | 42.1% (24/57) | 58.3% (42/72) |
| Mew | 53.6% (37/69) | 77.3% (58/75) | 60.3% (44/73) | — | 54.7% (35/64) | 62.7% (42/67) | 53.8% (28/52) |
| Pikachu | 53.2% (33/62) | 86.2% (56/65) | 41.6% (32/77) | 44.1% (26/59) | — | 51.7% (31/60) | 46.8% (36/77) |
| Bulbasaur | 31.5% (23/73) | 64.6% (42/65) | 43.8% (28/64) | 36.5% (23/63) | 47.6% (30/63) | — | 61.1% (44/72) |
| Tyranitar | 62.0% (31/50) | 65.1% (41/63) | 51.2% (42/82) | 47.0% (31/66) | 55.8% (43/77) | 40.3% (25/62) | — |

- The special appeared in 205 of 400 Squirtle games and won all 205.
- The widest pair is Pikachu against Squirtle: 86.2% one way and 39.0% the other.
- The next widest is Machop against Mew: 22.7% one way and 60.3% the other.
- A second Pikachu run of 400 games gave 55.5% (222/400), so his rate sits at about 54%.

### Tune Squirtle's HP for the always-first special, December 2026

The always-first special made Squirtle win 75.3%. A probe of 120 games showed the cause:
the special wins the turn that decides the five-hit race (97 of 97 games where it appeared),
and he only lost when a miss kept the foe above the 25% bar. The special is 114 DMG against
a 72 HP bar, so no damage or multiplier change can stop it from being the finisher. HP is the
only smooth lever, so Squirtle now has 242 HP and the other six stay at 290.

Squirtle's HP, 400 battles each, foe random from the other six:

| HP | Win rate |
|---|---|
| 290 | 75.3% (301/400) |
| 245 | 59.5% (238/400) |
| 240 | 46.0% (184/400) |
| 242 | 52.8% (211/400) |

The lever is steep because four foe hits are worth about 240 DMG. Five HP on this one stat is
worth about 13 points of win rate.

Seven Pokémon at 242 HP for Squirtle, 400 battles each, foe random from the other six:

| You pick | Win rate | Run before |
|---|---|---|
| Mew | 58.5% (234/400) | 55.8% |
| Tyranitar | 54.8% (219/400) | 50.5% |
| Squirtle | 52.8% (211/400) | 75.3% |
| Pikachu | 51.8% (207/400) | 45.8% |
| Bulbasaur | 50.3% (201/400) | 43.3% |
| Charmander | 49.0% (196/400) | 46.5% |
| Machop | 47.8% (191/400) | 43.8% |

Spread: 10.7 points, 47.8% to 58.5%. Mew and Tyranitar are the two above the middle.

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 56.3% (40/71) | 61.0% (36/59) | 33.8% (26/77) | 51.9% (28/54) | 47.1% (32/68) | 47.9% (34/71) |
| Squirtle | 58.9% (43/73) | — | 48.4% (30/62) | 56.3% (40/71) | 40.7% (22/54) | 51.4% (36/70) | 57.1% (40/70) |
| Machop | 55.7% (39/70) | 62.1% (41/66) | — | 29.3% (22/75) | 56.0% (42/75) | 43.9% (25/57) | 38.6% (22/57) |
| Mew | 55.0% (44/80) | 71.0% (44/62) | 59.7% (40/67) | — | 57.7% (41/71) | 59.3% (35/59) | 49.2% (30/61) |
| Pikachu | 54.2% (39/72) | 88.7% (47/53) | 40.5% (34/84) | 38.9% (21/54) | — | 34.3% (23/67) | 61.4% (43/70) |
| Bulbasaur | 43.1% (25/58) | 61.2% (41/67) | 51.9% (41/79) | 43.1% (28/65) | 48.4% (30/62) | — | 52.2% (36/69) |
| Tyranitar | 52.1% (37/71) | 67.1% (57/85) | 60.0% (30/50) | 50.9% (28/55) | 52.6% (40/76) | 42.9% (27/63) | — |

- Every Squirtle win came in a game where the special appeared. All 216 games where it did
  not appear were losses at 240 HP, and 162 of 162 at 245 HP.
- Pikachu beats Squirtle 88.7% of the time. Squirtle's HP is low and Pikachu lands +10
  weakness hits with Thunderbolt.
- `index.html` now loads `js/game.js?v=4`. The preview host cached the old script, and a run
  used 290 HP after the file had changed. Bump the number after each edit to `js/game.js`.

### Special always strikes first: seven Pokémon, December 2026

The special now has priority 2, so it lands before any move, including Volt Tackle (FIRST).
Nothing else changed from the run below it: 290 HP for all seven, 60 damage on every
strongest move, weakness bonus +10, special 1.9x at a 25% bar.
400 full battles per Pokémon, the foe picked at random from the other six.

| You pick | Win rate | Run before |
|---|---|---|
| Squirtle | 75.3% (301/400) | 54.8% |
| Mew | 55.8% (223/400) | 54.0% |
| Tyranitar | 50.5% (202/400) | 48.0% |
| Charmander | 46.5% (186/400) | 52.3% |
| Pikachu | 45.8% (183/400) | 48.3% |
| Machop | 43.8% (175/400) | 49.5% |
| Bulbasaur | 43.3% (173/400) | 49.5% |

Spread: 32 points, 43.3% to 75.3%.

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 46.3% (31/67) | 50.0% (31/62) | 43.1% (25/58) | 49.3% (34/69) | 49.3% (35/71) | 41.1% (30/73) |
| Squirtle | 78.9% (45/57) | — | 68.5% (50/73) | 78.1% (50/64) | 78.5% (73/93) | 72.2% (39/54) | 74.6% (44/59) |
| Machop | 39.1% (25/64) | 45.8% (27/59) | — | 27.7% (18/65) | 52.4% (43/82) | 47.4% (27/57) | 47.9% (35/73) |
| Mew | 55.1% (43/78) | 54.4% (31/57) | 64.8% (46/71) | — | 53.8% (28/52) | 60.0% (42/70) | 45.8% (33/72) |
| Pikachu | 45.8% (33/72) | 49.0% (25/51) | 47.2% (25/53) | 47.1% (32/68) | — | 48.8% (42/86) | 37.1% (26/70) |
| Bulbasaur | 32.5% (25/77) | 42.9% (24/56) | 43.5% (27/62) | 42.0% (29/69) | 49.3% (33/67) | — | 50.7% (35/69) |
| Tyranitar | 57.1% (32/56) | 44.4% (28/63) | 50.6% (42/83) | 54.2% (39/72) | 49.2% (32/65) | 47.5% (29/61) | — |

- The special decides every Squirtle game: 299 of the 299 games where it appeared, against
  2 of the 101 games where it did not.
- The problem is the pairing. Squirtle needs three normal hits to bring a 290 HP foe under
  the 25% bar, and the special then kills on the next turn. A foe needs five hits, so
  Squirtle finishes about a turn early in almost every game.
- Before the change the special lost the race when the coin gave the foe the first move, or
  when Pikachu used Volt Tackle. That kept him near 55%.
- The other six are within 12.5 points of each other (43.3% to 55.8%). Squirtle alone makes
  the 32-point spread.

### Retune: cushion HP, damage numbers and weakness bonus, December 2026

Every HP is 290, so five hits of 60 damage (300) is the kill, and no HP sits on a hit total.
Every strongest move now makes 60 damage: Flame Burst 49, Aqua Tail 52, Cross Chop 50,
Psychic 49, Thunderbolt 50, Razor Leaf 50, Crunch 49. The weakness bonus is +10, down from
+20, and it is shown on the buttons from the same constant.
Charmander 290/30, Squirtle 290/24, Machop 290/28, Mew 290/30, Pikachu 290/28,
Bulbasaur 290/28, Tyranitar 290/30, special 1.9 at a 25% bar, Cross Chop and Thunderbolt 92%.
400 full battles per Pokémon, the foe picked at random from the other six.

| You pick | Win rate | Run before |
|---|---|---|
| Squirtle | 54.8% (219/400) | 51.8% |
| Mew | 54.0% (216/400) | 52.3% |
| Charmander | 52.3% (209/400) | 42.3% |
| Machop | 49.5% (198/400) | 47.8% |
| Bulbasaur | 49.5% (198/400) | 37.8% |
| Pikachu | 48.3% (193/400) | 51.3% |
| Tyranitar | 48.0% (192/400) | 44.0% |

Spread: 6.8 points, 48.0% to 54.8%.

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 45.6% (31/68) | 56.7% (34/60) | 45.7% (37/81) | 48.4% (30/62) | 63.5% (40/63) | 56.1% (37/66) |
| Squirtle | 67.2% (45/67) | — | 51.3% (39/76) | 55.7% (34/61) | 47.6% (30/63) | 54.9% (39/71) | 51.6% (32/62) |
| Machop | 58.1% (36/62) | 47.9% (35/73) | — | 34.7% (25/72) | 58.0% (40/69) | 50.0% (33/66) | 50.0% (29/58) |
| Mew | 61.0% (36/59) | 54.5% (36/66) | 56.1% (32/57) | — | 51.4% (37/72) | 58.1% (50/86) | 41.7% (25/60) |
| Pikachu | 47.7% (31/65) | 44.1% (26/59) | 30.5% (18/59) | 55.1% (38/69) | — | 60.6% (40/66) | 48.8% (40/82) |
| Bulbasaur | 50.0% (29/58) | 47.4% (37/78) | 37.7% (29/77) | 50.8% (30/59) | 61.9% (39/63) | — | 52.3% (34/65) |
| Tyranitar | 48.1% (37/77) | 45.5% (30/66) | 61.9% (39/63) | 47.7% (31/65) | 38.0% (27/71) | 48.3% (28/58) | — |

- The spread is the best so far: 6.8 points against 14.5 before the retune.
- How it works: all seven need five hits for a kill, so both sides finish on the same turn
  and the coin and the misses decide. A +10 weakness hit is 70, which still needs five hits,
  so it does not buy a turn. It only guards against low rolls.
- The weakness hit is now a small edge, not a switch. The widest pair is Squirtle against
  Charmander at 67.2%, and Machop against Mew at 34.7%.
- The special had to change twice. At 2.3x and a 40% bar it deals 138 from a 116 HP bar,
  so it always finished the fight: Squirtle won 90.5%. At 1.9x and a 35% bar he won 62.8%,
  because his weakness hits reach that bar one turn early. At a 25% bar it lands on the
  same turn as a plain hit, and he sits at 54.8%.
- Cross Chop and Thunderbolt both went to 92% accuracy to match the other strongest moves.
  Machop was at 85% and won 35.8% in a test of the new HP.
- Two runs before this one, kept for reference: at 290 HP with +10 and no other change,
  Squirtle won 90.5% and Machop 35.8%. At a 35% bar Squirtle won 62.8%.
- Squirtle is still the highest at 54.8%. The next small step would be the special at 1.85x
  or 1.8x, which lowers his late-fight finish.

### Numbers: seven Pokémon, Pikachu at 176 HP, December 2026

Pikachu's HP went from 168 to 176. Three Aqua Tails (192) still kill him, so the Squirtle
pair is unchanged, but Charmander's three Flame Bursts (168) and Bulbasaur's three Razor
Leaves (174) now fall short.
Charmander 170/30, Squirtle 160/24, Machop 176/28, Mew 160/30, Bulbasaur 158/28,
Tyranitar 158/30, Aqua Tail 56, special 2.3, Thunderbolt 90%.
400 full battles per Pokémon, the foe picked at random from the other six.

| You pick | Win rate | Run before |
|---|---|---|
| Mew | 52.3% (209/400) | 54.5% |
| Squirtle | 51.8% (207/400) | 51.8% |
| Pikachu | 51.3% (205/400) | 41.5% |
| Machop | 47.8% (191/400) | 44.8% |
| Tyranitar | 44.0% (176/400) | 42.0% |
| Charmander | 42.3% (169/400) | 50.5% |
| Bulbasaur | 37.8% (151/400) | 45.3% |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 27.1% (16/59) | 40.3% (25/62) | 56.3% (40/71) | 16.7% (11/66) | 63.5% (40/63) | 46.8% (37/79) |
| Squirtle | 67.2% (43/64) | — | 62.9% (44/70) | 43.3% (26/60) | 28.0% (23/82) | 60.9% (42/69) | 52.7% (29/55) |
| Machop | 50.9% (29/57) | 36.5% (27/74) | — | 27.1% (19/70) | 61.5% (32/52) | 59.2% (45/76) | 54.9% (39/71) |
| Mew | 63.4% (45/71) | 50.0% (33/66) | 60.6% (40/66) | — | 52.3% (23/44) | 61.4% (43/70) | 30.1% (25/83) |
| Pikachu | 73.9% (51/69) | 47.5% (28/59) | 15.6% (10/64) | 44.0% (33/75) | — | 75.0% (45/60) | 52.1% (38/73) |
| Bulbasaur | 34.3% (24/70) | 37.7% (29/77) | 30.6% (19/62) | 44.7% (34/76) | 24.1% (14/58) | — | 54.4% (31/57) |
| Tyranitar | 58.6% (34/58) | 39.0% (30/77) | 42.9% (24/56) | 62.5% (45/72) | 36.6% (26/71) | 25.8% (17/66) | — |

- Pikachu went from 41.5% to 51.3%, a gain of 9.8 points, and is now third.
- The Squirtle pair did not change: Pikachu against Squirtle is 47.5% here and 28.0% from
  Squirtle's games. That is the same range as the run before.
- Pikachu against Machop is still his worst at 15.6%.
- The cost landed on Charmander and Bulbasaur: Charmander 50.5% → 42.3% (11 of 66 against
  Pikachu) and Bulbasaur 45.3% → 37.8% (14 of 58 against Pikachu). Both lost their
  three-hit kill on him.
- The spread went from 13 to 14.5 points: 37.8% to 52.3%. Bulbasaur is now the lowest.
- The special appeared in 324 of 400 Squirtle games (81.0%), and Squirtle won 17 of the 76
  games without it.

### Numbers: seven Pokémon, Aqua Tail at 56 PWR, December 2026

Aqua Tail went from 50 to 56 PWR, so it hits for 64. Three of them make 192, and the
lowest roll still makes 177, which reaches Pikachu's 168 HP every time. The special's
multiplier went from 2.5 to 2.3, so it deals 147, and its highest roll (159) still falls
short of a full 160 HP Mew.
Charmander 170/30, Squirtle 160/24, Machop 176/28, Mew 160/30, Pikachu 168/28,
Bulbasaur 158/28, Tyranitar 158/30, Thunderbolt 90%.
400 full battles per Pokémon, the foe picked at random from the other six.

| You pick | Win rate | Run before |
|---|---|---|
| Mew | 54.5% (218/400) | 54.0% |
| Squirtle | 51.8% (207/400) | 51.8% |
| Charmander | 50.5% (202/400) | 46.0% |
| Bulbasaur | 45.3% (181/400) | 45.5% |
| Machop | 44.8% (179/400) | 48.8% |
| Tyranitar | 42.0% (168/400) | 48.3% |
| Pikachu | 41.5% (166/400) | 49.5% |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 36.0% (18/50) | 41.2% (33/80) | 54.2% (39/72) | 44.4% (32/72) | 69.2% (45/65) | 57.4% (35/61) |
| Squirtle | 73.5% (61/83) | — | 58.9% (43/73) | 45.1% (23/51) | 25.4% (16/63) | 53.3% (32/60) | 45.7% (32/70) |
| Machop | 43.5% (27/62) | 39.4% (39/99) | — | 16.4% (9/55) | 66.7% (42/63) | 58.6% (34/58) | 44.4% (28/63) |
| Mew | 60.5% (49/81) | 56.9% (37/65) | 59.7% (37/62) | — | 53.6% (37/69) | 66.7% (40/60) | 28.6% (18/63) |
| Pikachu | 59.4% (38/64) | 42.6% (26/61) | 18.1% (13/72) | 40.0% (28/70) | — | 46.9% (30/64) | 44.9% (31/69) |
| Bulbasaur | 30.3% (20/66) | 37.8% (28/74) | 35.4% (23/65) | 42.9% (27/63) | 54.4% (31/57) | — | 69.3% (52/75) |
| Tyranitar | 38.4% (33/86) | 46.5% (33/71) | 35.4% (23/65) | 47.4% (27/57) | 60.0% (39/65) | 23.2% (13/56) | — |

- Pikachu against Squirtle: 73.6% → 42.6% from Pikachu's games, and 25.4% from Squirtle's
  games, so Squirtle now wins that pair more often than not. The low rolls no longer save
  Pikachu. Those two samples disagree by 17 points, so treat the exact size with care.
- Squirtle won 32 of 400 games without the special for the first time. Its plain Aqua Tail
  now does enough damage to finish some fights.
- Pikachu fell from 49.5% to 41.5% and is now the lowest. Squirtle kills him in three hits
  every time.
- The spread widened from 8.5 to 13 points: 41.5% to 54.5%. Tyranitar fell from 48.3% to
  42.0% and Charmander rose from 46.0% to 50.5%.
- The special appeared in 312 of 400 Squirtle games (78.0%), down from 87.0%, because fewer
  fights reach the 40% bar before Aqua Tail ends them.

### Numbers: seven Pokémon, Aqua Tail at 50 PWR, December 2026

Squirtle's Aqua Tail went from 45 to 50 PWR, so it hits for 58. Three of them make 174,
which reaches Pikachu's 168 HP and Mew's 160.
Charmander 170/30, Squirtle 160/24, Machop 176/28, Mew 160/30, Pikachu 168/28,
Bulbasaur 158/28, Tyranitar 158/30, Thunderbolt 90%.
400 full battles per Pokémon, the foe picked at random from the other six.

| You pick | Win rate | Run before |
|---|---|---|
| Mew | 54.0% (216/400) | 56.3% |
| Squirtle | 51.8% (207/400) | 49.5% |
| Pikachu | 49.5% (198/400) | 51.3% |
| Machop | 48.8% (195/400) | 54.8% |
| Tyranitar | 48.3% (193/400) | 47.0% |
| Charmander | 46.0% (184/400) | 47.8% |
| Bulbasaur | 45.5% (182/400) | 48.8% |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 33.3% (23/69) | 38.6% (27/70) | 40.8% (29/71) | 45.2% (28/62) | 59.4% (38/64) | 60.9% (39/64) |
| Squirtle | 56.5% (39/69) | — | 56.7% (38/67) | 54.4% (37/68) | 31.4% (22/70) | 47.8% (32/67) | 66.1% (39/59) |
| Machop | 38.5% (30/78) | 63.2% (36/57) | — | 30.0% (21/70) | 59.7% (46/77) | 60.3% (38/63) | 43.6% (24/55) |
| Mew | 38.0% (27/71) | 64.4% (47/73) | 77.2% (44/57) | — | 57.4% (35/61) | 58.2% (39/67) | 33.8% (24/71) |
| Pikachu | 60.7% (37/61) | 73.6% (53/72) | 27.1% (19/70) | 35.6% (21/59) | — | 47.2% (34/72) | 51.5% (34/66) |
| Bulbasaur | 23.0% (14/61) | 41.8% (28/67) | 44.3% (27/61) | 43.8% (32/73) | 52.9% (37/70) | — | 64.7% (44/68) |
| Tyranitar | 53.2% (33/62) | 60.3% (44/73) | 44.3% (27/61) | 56.3% (40/71) | 50.7% (34/67) | 22.7% (15/66) | — |

- Pikachu against Squirtle: 95.0% → 73.6% from Pikachu's games, and 68.6% from Squirtle's
  games. Call it about 71%. Much better, but it is still the worst pair.
- Why it is not level: the damage roll runs from 92% to 108% of 58, so three hits can make
  as little as 159, which leaves Pikachu alive. Squirtle's three-hit kill lands about half
  the time, while Pikachu's three Thunderbolts (234) always kill.
- The spread is still tight: 45.5% to 54.0% is 8.5 points, a little narrower than the 9.3
  of the run before.
- Squirtle gained on Mew (54.4%) because three Aqua Tails now reach 160.
- The special appeared in 348 of 400 Squirtle games (87.0%). All 207 Squirtle wins came
  from it. In the 52 games without it, Squirtle won none.

### Numbers: seven Pokémon, Pikachu at 168 HP, December 2026

Pikachu's HP went from 156 to 168. Machop's Cross Chop (76 with the weakness) still takes
three hits, but Squirtle's three Aqua Tails (159) now fall short, so Squirtle needs four.
Charmander 170/30, Squirtle 160/24, Machop 176/28, Mew 160/30, Bulbasaur 158/28,
Tyranitar 158/30, Thunderbolt 90%.
400 full battles per Pokémon, the foe picked at random from the other six.

| You pick | Win rate | Run before |
|---|---|---|
| Mew | 56.3% (225/400) | 55.8% |
| Machop | 54.8% (219/400) | 59.8% |
| Pikachu | 51.3% (205/400) | 45.8% |
| Squirtle | 49.5% (198/400) | 53.0% |
| Bulbasaur | 48.8% (195/400) | 47.0% |
| Charmander | 47.8% (191/400) | 51.8% |
| Tyranitar | 47.0% (188/400) | 49.8% |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 43.4% (23/53) | 42.6% (26/61) | 50.6% (41/81) | 35.8% (29/81) | 60.9% (42/69) | 54.5% (30/55) |
| Squirtle | 52.1% (37/71) | — | 48.7% (37/76) | 52.8% (28/53) | 35.2% (25/71) | 56.9% (37/65) | 53.1% (34/64) |
| Machop | 47.0% (31/66) | 73.9% (51/69) | — | 28.6% (18/63) | 65.3% (47/72) | 60.0% (42/70) | 50.0% (30/60) |
| Mew | 63.9% (39/61) | 69.0% (40/58) | 61.3% (49/80) | — | 55.6% (35/63) | 53.6% (37/69) | 36.2% (25/69) |
| Pikachu | 52.2% (36/69) | 95.0% (57/60) | 20.0% (14/70) | 52.8% (38/72) | — | 50.7% (37/73) | 41.1% (23/56) |
| Bulbasaur | 28.6% (20/70) | 66.7% (46/69) | 36.8% (21/57) | 45.3% (29/64) | 51.3% (39/76) | — | 62.5% (40/64) |
| Tyranitar | 36.9% (24/65) | 60.0% (39/65) | 41.0% (25/61) | 61.2% (41/67) | 54.3% (38/70) | 29.2% (21/72) | — |

- Pikachu went from 45.8% to 51.3%, so the HP helps him overall.
- Pikachu against Machop did not move: 21.0% → 20.0%. At 168 HP he still needs three hits
  from Cross Chop, so the pair is unchanged and still his worst.
- Pikachu against Squirtle went from 72.1% to 95.0%, because three Aqua Tails (159) no
  longer kill him. That is now the worst pair in the game.
- The seven sit between 47.0% and 56.3%, a spread of 9.3 points, the tightest the roster has
  been, but two pairs are still lopsided: Pikachu over Squirtle (95%) and Machop over
  Pikachu (80%).
- The special appeared in 326 of 400 Squirtle games (81.5%). All 198 Squirtle wins came
  from it. In the 74 games without it, Squirtle won none.

### Numbers: repeat run, seven Pokémon, Machop at 176 HP, December 2026

This is a second run of the same code, to check the numbers from the run before. Nothing
changed in the game.
400 full battles per Pokémon, the foe picked at random from the other six.

| You pick | Win rate | Run before |
|---|---|---|
| Machop | 59.8% (239/400) | 56.5% |
| Mew | 55.8% (223/400) | 62.5% |
| Squirtle | 53.0% (212/400) | 52.0% |
| Charmander | 51.8% (207/400) | 49.8% |
| Tyranitar | 49.8% (199/400) | 47.0% |
| Bulbasaur | 47.0% (188/400) | 47.5% |
| Pikachu | 45.8% (183/400) | 45.8% |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 36.7% (29/79) | 51.5% (34/66) | 47.5% (28/59) | 62.7% (42/67) | 58.0% (40/69) | 56.7% (34/60) |
| Squirtle | 64.2% (43/67) | — | 41.5% (27/65) | 45.9% (28/61) | 34.4% (21/61) | 68.1% (49/72) | 59.5% (44/74) |
| Machop | 43.3% (26/60) | 82.7% (67/81) | — | 31.8% (21/66) | 83.3% (60/72) | 58.7% (37/63) | 48.3% (28/58) |
| Mew | 69.4% (43/62) | 67.1% (55/82) | 60.0% (45/75) | — | 55.9% (33/59) | 44.3% (27/61) | 32.8% (20/61) |
| Pikachu | 44.2% (34/77) | 72.1% (49/68) | 21.0% (13/62) | 43.8% (28/64) | — | 43.3% (29/67) | 48.4% (30/62) |
| Bulbasaur | 27.0% (17/63) | 62.5% (40/64) | 38.2% (29/76) | 38.2% (21/55) | 52.6% (30/57) | — | 60.0% (51/85) |
| Tyranitar | 47.3% (35/74) | 55.7% (34/61) | 39.1% (27/69) | 62.5% (40/64) | 51.3% (39/76) | 42.9% (24/56) | — |

- Pikachu against Machop is real: 17.3% in the run before, 21.0% here, and 16.7% from
  Machop's side. The earlier guess that it was a bad sample was wrong.
- Why: Machop's Karate Chop (50 + 10 + 20 = 70) lands every time, and Pikachu's Thunderbolt
  aims at 90%. Both need three hits, so the misses decide it.
- The two runs of the same code differ by 0 to 6.7 points per win rate, mostly under 3.
  So the 8 points between two earlier runs was high for drift but not impossible.
- The seven sit between 45.8% and 59.8% here, a spread of 14 points. Machop is the highest
  and Pikachu the lowest.
- The special appeared in 343 of 400 Squirtle games (85.8%). All 212 Squirtle wins came
  from it. In the 57 games without it, Squirtle won none.

### Numbers: seven Pokémon, Machop at 176 HP, December 2026

Machop's HP went from 168 to 176. Three Flame Bursts hit for 168, so Charmander used to
kill him in three. At 176 they take four.
Charmander 170/30, Squirtle 160/24, Mew 160/30, Pikachu 156/28, Bulbasaur 158/28,
Tyranitar 158/30, Thunderbolt 90%.
400 full battles per Pokémon, the foe picked at random from the other six.

| You pick | Win rate |
|---|---|
| Mew | 62.5% (250/400) |
| Machop | 56.5% (226/400) |
| Squirtle | 52.0% (208/400) |
| Charmander | 49.8% (199/400) |
| Bulbasaur | 47.5% (190/400) |
| Tyranitar | 47.0% (188/400) |
| Pikachu | 45.8% (183/400) |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 27.3% (18/66) | 46.2% (30/65) | 42.6% (26/61) | 74.5% (38/51) | 61.0% (47/77) | 50.0% (40/80) |
| Squirtle | 60.6% (43/71) | — | 50.0% (29/58) | 34.2% (25/73) | 47.4% (27/57) | 62.1% (41/66) | 57.3% (43/75) |
| Machop | 42.6% (23/54) | 76.7% (46/60) | — | 25.7% (18/70) | 65.6% (42/64) | 71.2% (47/66) | 58.1% (50/86) |
| Mew | 55.2% (37/67) | 87.3% (55/63) | 72.6% (53/73) | — | 60.0% (42/70) | 56.8% (42/74) | 39.6% (21/53) |
| Pikachu | 55.2% (32/58) | 69.8% (44/63) | 17.3% (13/75) | 42.5% (31/73) | — | 49.3% (33/67) | 46.9% (30/64) |
| Bulbasaur | 39.1% (25/64) | 73.0% (54/74) | 30.2% (26/86) | 45.6% (26/57) | 36.5% (19/52) | — | 59.7% (40/67) |
| Tyranitar | 47.5% (28/59) | 66.7% (44/66) | 47.7% (31/65) | 48.6% (34/70) | 52.3% (34/65) | 22.7% (17/75) | — |

- Machop went from 41.0% to 56.5%, the second highest, and Charmander no longer wins his
  pair: Charmander against Machop is 46.2%, and Machop against Charmander 42.6%, so it is
  about even.
- Mew is still the highest at 62.5%, up from 58.8%. He is now 160 HP, and three Psychic
  hits need 183 against that.
- Tyranitar fell from 53.8% to 47.0%, and Bulbasaur from 53.0% to 47.5%. Both are inside
  the 5 to 8 points of drift seen between runs, but this is a second run in a row below
  their best.
- Pikachu against Machop reads 17.3% here and 47.5% in the run before, with no hit-count
  change in that pair. That is more than drift and looks like a bad sample of 75 games.
- The seven sit between 45.8% and 62.5%, a spread of 16.7 points.
- The special appeared in 345 of 400 Squirtle games (86.3%). All 208 Squirtle wins came
  from it. In the 55 games without it, Squirtle won none.

### Numbers: seven Pokémon, Mew at 160 HP, December 2026

Mew's HP went from 145 to 160. Two Crunches with the Darkness weakness hit for 79 each,
so 158 used to kill him. At 160 they take three hits.
Tyranitar 158/30, Bulbasaur 158/28, Charmander 170/30, Squirtle 160/24, Machop 168/28,
Pikachu 156/28, Thunderbolt 90%.
400 full battles per Pokémon, the foe picked at random from the other six.

| You pick | Win rate |
|---|---|
| Mew | 58.8% (235/400) |
| Tyranitar | 53.8% (215/400) |
| Squirtle | 53.3% (213/400) |
| Bulbasaur | 53.0% (212/400) |
| Charmander | 51.8% (207/400) |
| Pikachu | 46.5% (186/400) |
| Machop | 41.0% (164/400) |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 32.9% (24/73) | 62.7% (42/67) | 51.6% (32/62) | 58.1% (36/62) | 60.9% (39/64) | 47.2% (34/72) |
| Squirtle | 71.0% (44/62) | — | 58.6% (41/70) | 38.5% (25/65) | 40.0% (24/60) | 55.4% (41/74) | 55.1% (38/69) |
| Machop | 25.0% (18/72) | 75.8% (50/66) | — | 28.4% (21/74) | 47.5% (29/61) | 36.2% (21/58) | 36.2% (25/69) |
| Mew | 59.2% (45/76) | 78.6% (55/70) | 63.3% (38/60) | — | 67.2% (41/61) | 52.4% (33/63) | 32.9% (23/70) |
| Pikachu | 38.0% (27/71) | 79.6% (43/54) | 34.9% (22/63) | 38.4% (28/73) | — | 54.9% (39/71) | 39.7% (27/68) |
| Bulbasaur | 28.6% (20/70) | 61.3% (38/62) | 69.6% (48/69) | 50.0% (28/56) | 44.4% (32/72) | — | 64.8% (46/71) |
| Tyranitar | 57.1% (36/63) | 66.7% (44/66) | 48.7% (37/76) | 59.7% (40/67) | 60.4% (32/53) | 34.7% (26/75) | — |

- Tyranitar against Mew: 94.3% → 59.7% from Tyranitar's games, and 67.1% from Mew's
  games. Call it about 64%. The pair is fixed: two Crunches no longer kill.
- Mew went from 40.5% to 58.8% and is now the highest. Three Psychic hits need 183 against
  a 160 HP Mew, and Pikachu's two Thunderbolts (156) no longer kill him either.
- Machop is the lowest at 41.0%. He is weak to Psychic, and Mew is now the strongest, so
  he lost his best matchup.
- The seven sit between 41.0% and 58.8%, a spread of 17.8 points. That is a little
  tighter than the 21 points of the run before.
- The special appeared in 357 of 400 Squirtle games (89.3%). All 213 Squirtle wins came
  from it. In the 43 games without it, Squirtle won none.

### Numbers: seven Pokémon on one picker screen, December 2026

The picker changed: seven cards now sit four in the first row and three in the
second, centered. All seven show without scrolling. Game stats did not change.
Tyranitar 158/30, Bulbasaur 158/28, Charmander 170/30, Squirtle 160/24, Machop 168/28,
Mew 145/30, Pikachu 156/28 with Thunderbolt at 90%.
400 full battles per Pokémon, the foe picked at random from the other six.

| You pick | Win rate |
|---|---|
| Tyranitar | 61.0% (244/400) |
| Squirtle | 54.3% (217/400) |
| Bulbasaur | 53.0% (212/400) |
| Charmander | 52.8% (211/400) |
| Machop | 47.8% (191/400) |
| Mew | 40.5% (162/400) |
| Pikachu | 40.0% (160/400) |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 31.5% (23/73) | 52.5% (31/59) | 51.2% (42/82) | 63.0% (46/73) | 66.7% (34/51) | 56.5% (35/62) |
| Squirtle | 57.1% (40/70) | — | 68.2% (45/66) | 38.0% (27/71) | 38.9% (21/54) | 61.1% (44/72) | 59.7% (40/67) |
| Machop | 40.9% (27/66) | 69.7% (46/66) | — | 29.0% (20/69) | 55.2% (37/67) | 46.6% (34/73) | 45.8% (27/59) |
| Mew | 54.7% (35/64) | 47.4% (36/76) | 48.0% (24/50) | — | 36.2% (21/58) | 39.2% (29/74) | 21.8% (17/78) |
| Pikachu | 32.2% (19/59) | 52.3% (34/65) | 35.3% (24/68) | 32.6% (28/86) | — | 42.2% (27/64) | 48.3% (28/58) |
| Bulbasaur | 16.7% (11/66) | 67.6% (50/74) | 71.9% (46/64) | 39.4% (26/66) | 57.4% (35/61) | — | 63.8% (44/69) |
| Tyranitar | 61.3% (38/62) | 64.1% (41/64) | 58.7% (37/63) | 94.3% (66/70) | 50.7% (35/69) | 37.5% (27/72) | — |

- Tyranitar is now 61.0%, up from 55.8% in the run before. Mew fell from 48.8% to 40.5%
  and Pikachu from 46.8% to 40.0%, with the same game code. So two runs of 400 can differ
  by 5 to 8 points, more than the ±5 the binomial margin suggests. Treat a gap under 8
  points between two runs as no change.
- Tyranitar against Mew is 94.3% here, 89.8% in the run before. Two Crunches (79 each)
  reach Mew's 145 HP and Mew needs three hits on 158. It is the worst pair in the game.
- Tyranitar's worst foe is Bulbasaur at 37.5%: Grass beats Darkness.
- Bulbasaur's worst foe is Charmander at 16.7%: Fire beats Grass.
- Pikachu and Mew are the two lowest, at 40.0% and 40.5%, about 20 points under Tyranitar.
- The seven sit between 40.0% and 61.0%, a spread of 21 points.
- The special appeared in 357 of 400 Squirtle games (89.3%). All 217 Squirtle wins came
  from it. In the 43 games without it, Squirtle won none.

### Numbers: seven Pokémon with Tyranitar, December 2026

Tyranitar is new: Darkness type, 158 HP, ATK 30 (+11). His moves are Dark Pulse
(Darkness 35, 100%), Tackle (Colorless 30, 100%), Crunch (Darkness 48, 92%) and Feint
Attack (Darkness 25, priority 1).
The roster is now Fire, Water, Fighting, Psychic, Lightning, Grass and Darkness. Only
Colorless and Dragon are still missing, and Colorless is a move type, not a pick type.
400 full battles per Pokémon, the foe picked at random from the other six.
The player clicks the special when it is ready, else the move with the most power.

| You pick | Win rate |
|---|---|
| Tyranitar | 55.8% (223/400) |
| Bulbasaur | 53.3% (213/400) |
| Charmander | 52.8% (211/400) |
| Squirtle | 51.0% (204/400) |
| Mew | 48.8% (195/400) |
| Pikachu | 46.8% (187/400) |
| Machop | 44.3% (177/400) |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur | Tyranitar |
|---|---|---|---|---|---|---|---|
| Charmander | — | 38.8% (33/85) | 67.2% (39/58) | 43.3% (29/67) | 70.2% (40/57) | 59.7% (37/62) | 46.5% (33/71) |
| Squirtle | 57.5% (42/73) | — | 48.5% (32/66) | 45.2% (28/62) | 35.6% (21/59) | 56.5% (35/62) | 59.0% (46/78) |
| Machop | 26.0% (20/77) | 77.3% (58/75) | — | 26.8% (19/71) | 57.1% (36/63) | 33.9% (20/59) | 43.6% (24/55) |
| Mew | 52.0% (39/75) | 65.2% (43/66) | 65.7% (44/67) | — | 46.4% (26/56) | 42.5% (31/73) | 19.0% (12/63) |
| Pikachu | 40.6% (26/64) | 70.1% (54/77) | 31.8% (21/66) | 38.2% (26/68) | — | 56.7% (34/60) | 40.0% (26/65) |
| Bulbasaur | 28.4% (19/67) | 58.7% (44/75) | 65.1% (41/63) | 40.0% (26/65) | 62.3% (43/69) | — | 65.6% (40/61) |
| Tyranitar | 55.1% (38/69) | 62.3% (48/77) | 56.9% (37/65) | 89.8% (53/59) | 42.1% (32/76) | 27.8% (15/54) | — |

- Tyranitar lands at 55.8%, the highest rate so far.
- Bulbasaur lands his weakness hit at last: 65.6% against Tyranitar, because Grass beats
  Darkness. Tyranitar returns the favour on Mew: 89.8%, because two Crunches (79 each with
  the +20) kill Mew's 145 HP. That is the new worst pair, worse than Pikachu's 70% against
  Squirtle was.
- Tyranitar's worst foe is Bulbasaur at 27.8%. That is the Fire-style weakness again.
- Machop is now the lowest at 44.3%. He lands no weakness hit on anyone, and one more foe
  makes his average drop.
- The seven sit between 44.3% and 55.8%, a spread of 11.5 points. That is wider than the
  six had, and the new Darkness pair is the reason.
- The special appeared in 338 of 400 Squirtle games (84.5%). All 204 Squirtle wins came
  from it. In the 62 games without it, Squirtle won none.
- Harness note: 400 battles take about 12 seconds, so all seven ran in one batch.
- The 95% margin is about ±5 points per win rate and ±8.5 points per matchup.

### Numbers: six Pokémon with Bulbasaur, December 2026

Bulbasaur is new: Grass type, 158 HP, ATK 28 (+10). His moves are Vine Whip (Grass 35,
100%), Tackle (Colorless 30, 100%), Razor Leaf (Grass 48, 92%) and Bullet Seed (Grass 25,
priority 1).
Charmander 170/30, Squirtle 160/24, Machop 168/28, Mew 145/30, Pikachu 156/28,
Thunderbolt 90%.
400 full battles per Pokémon, the foe picked at random from the other five.
The player clicks the special when it is ready, else the move with the most power.

| You pick | Win rate |
|---|---|
| Charmander | 53.5% (214/400) |
| Mew | 53.3% (213/400) |
| Squirtle | 50.0% (200/400) |
| Bulbasaur | 50.0% (200/400) |
| Machop | 47.0% (188/400) |
| Pikachu | 46.8% (187/400) |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu | Bulbasaur |
|---|---|---|---|---|---|---|
| Charmander | — | 34.0% (34/100) | 59.0% (49/83) | 57.1% (44/77) | 67.1% (47/70) | 57.1% (40/70) |
| Squirtle | 56.8% (42/74) | — | 61.0% (47/77) | 50.0% (49/98) | 28.2% (22/78) | 54.8% (40/73) |
| Machop | 20.0% (14/70) | 76.8% (53/69) | — | 26.3% (26/99) | 70.7% (65/92) | 42.9% (30/70) |
| Mew | 36.4% (24/66) | 56.0% (47/84) | 65.6% (63/96) | — | 50.7% (37/73) | 51.9% (42/81) |
| Pikachu | 44.4% (36/81) | 56.5% (39/69) | 38.0% (30/79) | 45.5% (35/77) | — | 50.0% (47/94) |
| Bulbasaur | 23.8% (19/80) | 70.9% (61/86) | 55.3% (42/76) | 44.4% (32/72) | 53.5% (46/86) | — |

- Bulbasaur lands at 50.0%, in the middle of the pack, so his stats are in line with the
  other five and need no change on the first pass.
- He is weak to Fire, so Charmander is his worst foe at 23.8%. That is close to Squirtle's
  31.0% against Charmander, the same kind of weakness matchup.
- He lands no weakness hit himself: Grass beats Darkness, and no Darkness Pokémon was in
  the roster in this run.
- His best foe is Squirtle at 70.9%. Both need three hits, and three Aqua Tails (159)
  barely reach his 158 HP, so Squirtle's three-hit is the shaky one.
- The six sit between 46.8% and 53.5%, a spread of 6.7 points, which is about the same as
  the five had before.
- A pair can read differently from the two sides, because the foe picks its moves with a
  little more variety than the player. Charmander against Squirtle reads 34.0% and 56.8%.
  Treat any single matchup as ±8.5.
- Harness note: a battle can hang on turn 1 when the foe wins the coin and the page is in
  a background tab. The fix is to call bringToFront and to raise the idle-spin limit, then
  reload and replay any game that hangs. All 2,400 games here are clean, 0 hangs.
- The 95% margin is about ±5 points per win rate and ±8.5 points per matchup.

### Numbers: five Pokémon, Thunderbolt at 90%, December 2026

Pikachu's Thunderbolt went from 95% to 90% accuracy. That is one step down from 95% and
one step up from the 85% test.
Charmander 170/30, Squirtle 160/24, Machop 168/28, Mew 145/30, Pikachu 156/28.
400 full battles per Pokémon, the foe picked at random from the other four.
The player clicks the special when it is ready, else the move with the most power.

| You pick | Win rate |
|---|---|
| Squirtle | 49.5% (198/400) |
| Mew | 49.3% (197/400) |
| Machop | 49.0% (196/400) |
| Charmander | 47.3% (189/400) |
| Pikachu | 46.0% (184/400) |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu |
|---|---|---|---|---|---|
| Charmander | — | 31.0% (35/113) | 65.3% (64/98) | 41.3% (38/92) | 53.6% (52/97) |
| Squirtle | 55.0% (55/100) | — | 64.4% (65/101) | 47.5% (48/101) | 30.6% (30/98) |
| Machop | 40.6% (43/106) | 79.4% (81/102) | — | 26.1% (29/111) | 53.1% (43/81) |
| Mew | 49.5% (54/109) | 42.6% (46/108) | 63.5% (54/85) | — | 43.9% (43/98) |
| Pikachu | 55.2% (53/96) | 59.3% (54/91) | 34.2% (38/111) | 38.2% (39/102) | — |

- Pikachu against Squirtle: 70.0% → 59.3% from Pikachu's games, and 69.4% from
  Squirtle's games. The two samples disagree, so call it about 64%.
- Pikachu 50.0% → 46.0%. He stays in the pack, 4 points under the top.
- The five now sit between 46.0% and 49.5%, a spread of 3.5 points. That is the tightest
  the roster has been, and it is inside the ±5 margin once.
- The other four moved less than the margin: Squirtle 48.5% → 49.5%, Machop 47.5% →
  49.0%, Mew 52.5% → 49.3%, Charmander 45.3% → 47.3%.
- The special appeared in 342 of 400 Squirtle games (85.5%). All 198 Squirtle wins came
  from it. In the 58 games without it, Squirtle won none.
- The 95% margin is about ±5 points per win rate and ±8.5 points per matchup.

### Test run: Thunderbolt aims at 85%, December 2026

This was a test. Pikachu's Thunderbolt went from 95% to 85% accuracy. Everything else is
as committed: Pikachu 156/28, Squirtle 160/24, Charmander 170/30, Machop 168/28, Mew
145/30.
The test eased the Squirtle pair but cost Pikachu every other matchup. Not kept.

| You pick | Win rate |
|---|---|
| Charmander | 55.0% (220/400) |
| Mew | 53.0% (212/400) |
| Squirtle | 49.8% (199/400) |
| Machop | 46.0% (184/400) |
| Pikachu | 36.0% (144/400) |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu |
|---|---|---|---|---|---|
| Charmander | — | 36.5% (38/104) | 67.0% (61/91) | 51.4% (57/111) | 68.1% (64/94) |
| Squirtle | 56.7% (59/104) | — | 64.4% (65/101) | 43.1% (47/109) | 32.6% (28/86) |
| Machop | 30.9% (29/94) | 75.5% (74/98) | — | 23.1% (25/108) | 56.0% (56/100) |
| Mew | 43.7% (45/103) | 54.8% (63/115) | 61.5% (59/96) | — | 52.3% (45/86) |
| Pikachu | 33.0% (31/94) | 55.7% (59/106) | 27.5% (28/102) | 26.5% (26/98) | — |

- Pikachu against Squirtle: 70.0% → 55.7% from Pikachu's games, and 67.4% from
  Squirtle's games. The two samples are 12 points apart, so call it about 60%.
- Pikachu 50.0% → 36.0%. The 85% aim cost him everywhere: Mew 39.4% → 26.5%, Machop
  51.2% → 27.5%, Charmander 49.4% → 33.0%.
- The other four rose: Charmander 45.3% → 55.0%, Mew 52.5% → 53.0%, Squirtle 48.5% →
  49.8%, Machop 47.5% → 46.0%.
- So the trade is poor. It eases the pair, but it leaves Pikachu the weak one at 36.0%
  and Charmander the strong one at 55.0%.
- The special appeared in 339 of 400 Squirtle games (84.8%). All 199 Squirtle wins came
  from it. In the 61 games without it, Squirtle won none.
- The 95% margin is about ±5 points per win rate and ±8.5 points per matchup.

### Numbers: five Pokémon, Pikachu at 156 HP, December 2026

Pikachu's HP went from 145 to 156. Machop's Cross Chop hits him for 76 with the weakness,
so two of them killed him. At 156 HP they take three.
Charmander 170/30, Squirtle 160/24, Machop 168/28, Mew 145/30, Pikachu 156/28.
400 full battles per Pokémon, the foe picked at random from the other four.
The player clicks the special when it is ready, else the move with the most power.

| You pick | Win rate |
|---|---|
| Mew | 52.5% (210/400) |
| Pikachu | 50.0% (200/400) |
| Squirtle | 48.5% (194/400) |
| Machop | 47.5% (190/400) |
| Charmander | 45.3% (181/400) |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu |
|---|---|---|---|---|---|
| Charmander | — | 25.7% (29/113) | 65.7% (65/99) | 43.7% (45/103) | 49.4% (42/85) |
| Squirtle | 44.3% (43/97) | — | 66.0% (62/94) | 46.4% (51/110) | 38.4% (38/99) |
| Machop | 38.8% (40/103) | 78.5% (84/107) | — | 21.2% (22/104) | 51.2% (44/86) |
| Mew | 49.5% (52/105) | 58.6% (65/111) | 63.5% (54/85) | — | 39.4% (39/99) |
| Pikachu | 41.6% (42/101) | 70.0% (70/100) | 43.0% (46/107) | 45.7% (42/92) | — |

- Pikachu against Machop: 21.1% → 43.0%. Machop's own rate there went 84.0% → 51.2%, so
  the matchup is close to even now.
- Pikachu 40.8% → 50.0%. He is no longer the lowest.
- The five now sit between 45.3% and 52.5%, a spread of 7 points, inside the ±5 margin
  twice over. Every Pokémon is within reach of every other.
- Pikachu against Squirtle went 62.0% → 70.0%. That is his best matchup and it got a little
  better, though ±8.5 applies to it.
- Charmander is now the lowest, at 45.3%, and Squirtle is 38.4% against Pikachu.
- The special appeared in 347 of 400 Squirtle games (86.8%). All 194 Squirtle wins came
  from it. In the 53 games without it, Squirtle won none.
- The 95% margin is about ±5 points per win rate and ±8.5 points per matchup.

### Test run: special unlocks below 55% of the foe's HP, December 2026

This was a test. Squirtle's special bar went from 40% to 55% of the foe's HP.
Aqua Tail is back at 45, Squirtle is 160/24, and the other four were unchanged.
The test did not answer Pikachu. The bar went back to 40%, and the game was committed in
that state. Keep these numbers for the record.

| You pick | Win rate |
|---|---|
| Mew | 50.8% (203/400) |
| Squirtle | 49.8% (199/400) |
| Machop | 49.8% (199/400) |
| Charmander | 45.3% (181/400) |
| Pikachu | 40.8% (163/400) |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu |
|---|---|---|---|---|---|
| Charmander | — | 31.8% (27/85) | 57.0% (57/100) | 44.0% (48/109) | 46.2% (49/106) |
| Squirtle | 55.9% (57/102) | — | 61.5% (59/96) | 41.3% (43/104) | 40.8% (40/98) |
| Machop | 23.5% (23/98) | 73.5% (72/98) | — | 22.7% (25/110) | 84.0% (79/94) |
| Mew | 58.6% (68/116) | 54.3% (50/92) | 51.8% (43/83) | — | 38.5% (42/109) |
| Pikachu | 39.2% (40/102) | 62.0% (57/92) | 21.1% (20/95) | 41.4% (46/111) | — |

- Pikachu against Squirtle: 65.1% → 62.0%. That is inside the margin, so the bar does
  not answer Pikachu either.
- Why: an Aqua Tail takes 106 HP off a 145 HP Pikachu in two hits. That leaves him at
  39 HP, which is under 40% and under 55% on the same turn. The bar moves, but the
  special arrives at the same moment.
- The special appeared in 340 of 400 games (85%), about the same as before.
- Pikachu 39.8% → 40.8%, still the lowest. The other four are within 6 points of each
  other. Run-to-run noise is about ±5 points per rate, so treat these four as level.
- The 95% margin is about ±5 points per win rate and ±8.5 points per matchup.

### Test run: Aqua Tail at 64 PWR, December 2026

This was a test. Aqua Tail went from 45 to 64 PWR, so it hit for 72, or 92 on Water's
weakness days. Squirtle was otherwise 160/24, and the other four were unchanged.
The test fixed the Pikachu matchup and broke the balance. Aqua Tail went back to 45, and
the game was committed in that state. Keep these numbers for the record.

| You pick | Win rate |
|---|---|
| Squirtle | 68.5% (274/400) |
| Charmander | 48.0% (192/400) |
| Machop | 44.8% (179/400) |
| Mew | 41.0% (164/400) |
| Pikachu | 27.8% (111/400) |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu |
|---|---|---|---|---|---|
| Charmander | — | 22.4% (22/98) | 65.1% (71/109) | 51.4% (57/111) | 51.2% (42/82) |
| Squirtle | 93.0% (107/115) | — | 54.5% (54/99) | 59.8% (49/82) | 61.5% (64/104) |
| Machop | 26.4% (29/110) | 24.7% (22/89) | — | 33.7% (31/92) | 89.0% (97/109) |
| Mew | 42.6% (40/94) | 23.4% (26/111) | 61.3% (57/93) | — | 40.2% (41/102) |
| Pikachu | 26.4% (23/87) | 30.8% (33/107) | 20.5% (23/112) | 34.0% (32/94) | — |

- Why Aqua Tail and not Thunderbolt: Thunderbolt hits for 78, and three of them kill the
  160 HP Squirtle. A cut to 40 PWR still hits for 70 and still takes three hits. So a cut
  cannot change the race, and it would make the weakest Pokémon weaker.
- Pikachu against Squirtle: 65.1% → 30.8%. The matchup is fixed.
- But 92 a hit also kills the 170 HP Charmander in two. Squirtle went from 56.4% to 93.0%
  against him, and his own rate from 53.5% to 68.5%.
- Pikachu went from 39.8% to 27.8%, still the lowest and worse than before.
- The two targets collide. Aqua Tail at 57 or more gives Squirtle a two-hit kill on
  Charmander. Aqua Tail at 65 or more gives him one on Pikachu too. So this move cannot
  fix Pikachu without also breaking Charmander.
- The special appeared in only 168 of 400 games (42%), because Squirtle ends the fight
  before the foe drops below 40%.
- The 95% margin is about ±5 points per win rate and ±8.5 points per matchup.

### Test run: five Pokémon, Squirtle at 160 HP and ATK 26, December 2026

This was a test. Squirtle's ATK went from 24 to 26, so every hit does +9 DMG instead
of +8. Aqua Tail was 54, not 53, and the special 135, not 133.
The test failed: it did not help against Pikachu and it pushed the other four apart.
Squirtle went back to ATK 24 after this run. Keep these numbers for the record.
Charmander 170/30, Squirtle 160/26, Machop 168/28, Mew 145/30, Pikachu 145/28.
400 full battles per Pokémon, the foe picked at random from the other four.
The player clicks the special when it is ready, else the move with the most power.

| You pick | Win rate |
|---|---|
| Machop | 54.0% (216/400) |
| Squirtle | 53.5% (214/400) |
| Mew | 51.0% (204/400) |
| Charmander | 47.0% (188/400) |
| Pikachu | 39.8% (159/400) |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu |
|---|---|---|---|---|---|
| Charmander | — | 31.3% (31/99) | 60.2% (53/88) | 44.1% (45/102) | 53.2% (59/111) |
| Squirtle | 56.4% (57/101) | — | 70.9% (56/79) | 52.2% (59/113) | 39.3% (42/107) |
| Machop | 37.5% (36/96) | 75.7% (84/111) | — | 19.0% (19/100) | 82.8% (77/93) |
| Mew | 39.6% (38/96) | 61.5% (59/96) | 62.6% (72/115) | — | 37.6% (35/93) |
| Pikachu | 34.4% (32/93) | 65.1% (69/106) | 26.8% (30/112) | 31.5% (28/89) | — |

- Pikachu against Squirtle: 65.7% → 65.1%. That is inside the margin, so ATK 26 does
  not change the matchup.
- Why: both sides now need three hits. Pikachu's three hits make 234 DMG against 160 HP.
  Squirtle's three make 162 against 145 HP, a tighter fit, and Thunderbolt aims at 95%.
- Squirtle 49.8% → 53.5%, his best rate so far. The extra damage helps him against
  Charmander, Machop and Mew.
- Pikachu 43.5% → 39.8%, now the lowest. Charmander 48.0% → 47.0%, Mew 46.8% → 51.0%,
  Machop 54.5% → 54.0%. Pikachu is the only one more than 5 points from the middle.
- The special appeared in 346 of 400 Squirtle games (86.5%). All 214 Squirtle wins came
  from it. In the 54 games without it, Squirtle won none.
- The 95% margin is about ±5 points per win rate and ±8.5 points per matchup.

### Older run: five Pokémon, Squirtle at 160 HP, December 2026

Squirtle's HP went from 150 to 160, so two Thunderbolts (78 each) no longer kill him.
Charmander 170/30, Squirtle 160/24, Machop 168/28, Mew 145/30, Pikachu 145/28.
400 full battles per Pokémon, the foe picked at random from the other four.
The player clicks the special when it is ready, else the move with the most power.

| You pick | Win rate |
|---|---|
| Machop | 54.5% (218/400) |
| Squirtle | 49.8% (199/400) |
| Charmander | 48.0% (192/400) |
| Mew | 46.8% (187/400) |
| Pikachu | 43.5% (174/400) |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu |
|---|---|---|---|---|---|
| Charmander | — | 29.0% (27/93) | 58.7% (64/109) | 48.4% (46/95) | 53.4% (55/103) |
| Squirtle | 57.7% (60/104) | — | 59.5% (50/84) | 53.3% (56/105) | 30.8% (33/107) |
| Machop | 36.5% (31/85) | 72.8% (67/92) | — | 26.7% (32/120) | 85.4% (88/103) |
| Mew | 42.5% (45/106) | 52.5% (42/80) | 56.4% (53/94) | — | 39.2% (47/120) |
| Pikachu | 45.5% (46/101) | 65.7% (69/105) | 28.4% (25/88) | 32.1% (34/106) | — |

- Pikachu against Squirtle: 94.0% → 65.7%. Two Thunderbolts no longer kill, but
  Thunderbolt still hits Water for 78, the biggest hit in the game, and three of them
  kill 160 HP.
- So HP alone is not all it takes. Squirtle now wins 57.7% against Charmander (was 50.0%)
  and 53.3% against Mew (was 38.0%). The extra HP helps him more against the others.
- Pikachu 43.3% → 43.5%. His worst foe is still Machop, at 28.4%.
- Machop 57.8% → 54.5%, Charmander 49.5% → 48.0%, Mew 48.3% → 46.8%. Squirtle is the
  only one who went up. All five now sit within 11 points.
- The special appeared in 347 of 400 Squirtle games (86.8%). All 199 Squirtle wins came
  from it. In the 53 games without it, Squirtle won none.
- The 95% margin is about ±5 points per win rate and ±8.5 points per matchup.

### Older run: five Pokémon with Squirtle at 150 HP, December 2026

Pikachu is new: Lightning type, 145 HP, ATK 28 (+10). Charmander 170/30, Squirtle
150/24, Machop 168/28 and Mew 145/30 are unchanged.
400 full battles per Pokémon, the foe picked at random from the other four.
The player clicks the special when it is ready, else the move with the most power.

| You pick | Win rate |
|---|---|
| Machop | 57.8% (231/400) |
| Charmander | 49.5% (198/400) |
| Mew | 48.3% (193/400) |
| Squirtle | 43.3% (173/400) |
| Pikachu | 43.3% (173/400) |

Win rate against each foe:

| You pick | Charmander | Squirtle | Machop | Mew | Pikachu |
|---|---|---|---|---|---|
| Charmander | — | 38.4% (38/99) | 62.1% (59/95) | 50.9% (56/110) | 46.9% (45/96) |
| Squirtle | 50.0% (50/100) | — | 61.5% (64/104) | 38.0% (35/92) | 23.1% (24/104) |
| Machop | 37.9% (36/95) | 73.2% (71/97) | — | 31.0% (31/100) | 86.1% (93/108) |
| Mew | 42.9% (48/112) | 50.5% (54/107) | 57.0% (53/93) | — | 43.2% (38/88) |
| Pikachu | 37.3% (38/102) | 94.0% (79/84) | 19.8% (22/111) | 33.0% (34/103) | — |

- Pikachu wins 94.0% against Squirtle. Thunderbolt hits for 58, the +20 on Water makes
  it 78, and two hits kill a 150 HP Squirtle. Squirtle's Water moves get no bonus back
  on Lightning.
- Pikachu wins only 19.8% against Machop. Fighting is strong against Lightning, so
  Karate Chop hits for 70 and three hits kill him. Pikachu needs three Thunderbolts.
- Machop is now the strongest at 57.8%, up from 45.0%. The new foe he beats most often
  (86.1%) lifts his rate.
- Squirtle fell from 50.8% to 43.3%, mostly because Pikachu beats him 94.0% of the time.
- The special appeared in 303 of 400 Squirtle games (75.8%), fewer than before, because
  battles end sooner. All 173 Squirtle wins still came from it. In the 97 games without
  it, Squirtle won none.
- Charmander 54.3% → 49.5% and Mew 48.8% → 48.3%. A fifth foe moves every number.
- The 95% margin is about ±5 points per win rate and ±8.5 points per matchup.

### Older run: four Pokémon after the Machop boost, December 2026

Machop is now 168 HP, ATK 28 (was ATK 27). Charmander 170/30, Squirtle 150/24 and
Mew 145/30 (Psychic 95% accurate) are unchanged.
400 full battles per Pokémon, the foe picked at random from the other three.
The player clicks the special when it is ready, else the move with the most power.

| You pick | Win rate |
|---|---|
| Charmander | 54.3% (217/400) |
| Squirtle | 50.8% (203/400) |
| Mew | 48.8% (195/400) |
| Machop | 45.0% (180/400) |

Win rate by foe:

| You pick | vs Charmander | vs Squirtle | vs Machop | vs Mew |
|---|---|---|---|---|
| Charmander | — | 40.3% (48/119) | 69.3% (95/137) | 51.4% (74/144) |
| Squirtle | 54.3% (75/138) | — | 53.6% (74/138) | 43.5% (54/124) |
| Machop | 37.0% (51/138) | 79.0% (98/124) | — | 22.5% (31/138) |
| Mew | 43.5% (60/138) | 51.4% (71/138) | 51.6% (64/124) | — |

- Machop went up from 40.3% to 45.0%. ATK 28 gives +10 DMG instead of +9. His win
  rate against Charmander went from 27.1% to 37.0%.
- Charmander 52.5% → 54.3%, Squirtle 51.5% → 50.8%, Mew 52.0% → 48.8%. A stronger
  Machop is a harder foe for them, and the rest is chance. All four now sit within
  9 points of each other.
- Charmander wins 69.3% against Machop. He kills a 168 HP Machop with three hits of
  56 DMG.
- Machop wins only 22.5% against Mew, because Mew's Psychic moves take the +20 hit on
  Fighting. He wins 79.0% against a foe Squirtle.
- The special appeared in 355 of 400 Squirtle games (88.8%). All 203 Squirtle wins came
  from it. In the 45 games without it, Squirtle won none.
- A player Squirtle wins 53.6% against Machop, but a foe Squirtle loses 79.0% to a
  player Machop, because only the player has the special.
- The 95% margin is about ±5 points per win rate and ±8.5 points per matchup.
- Older run, after the Charmander boost (Machop ATK 27): Charmander 52.5%, Mew 52.0%,
  Squirtle 51.5%, Machop 40.3%.
- Older run, after the Squirtle and Mew tune (Charmander ATK 28): Mew 51.8%,
  Squirtle 51.0%, Machop 48.0%, Charmander 41.5%.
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
      take a weakness hit. Add an Electric Pokémon to close the wheel. This is next, and
      the type work is saved in `docs/reference/type-chart.md`.
- [ ] Psychic is weak to Darkness and Fighting is weak to Psychic. Only Mew has Psychic
      moves, so Machop is the only one who takes that hit. No one has Darkness moves.

## AI

- [x] The AI's weakness step picked any move of that type, so the AI Squirtle sometimes
      used Aqua Jet (25 PWR) instead of Aqua Tail (52). It now takes the strongest move of
      that type. The fix and the retune are in the section below.
- [ ] The AI still never switches and never holds a move back, so its only choices are the
      weakness step, a knockout and the strongest move.
- [x] The AI does evolve. On the live site the foe Squirtle fired Watermageddon at turn 6
      and its front cut art (`sprites/MegaBlastoise009F.png`) took the stage, so the old
      note that the AI never evolves was wrong.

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
      59.5% → 40.3%. He is now ATK 28 and wins 45.0%.
- [x] Squirtle attack raised: ATK 24 → 27, then back to 24 after he became the
      strongest. He now wins 50.8%, near the middle.
- [x] Mew given a little help: Psychic accuracy 88% → 95%. Win rate 41.0% → 51.8%.
- [x] Charmander given a small boost: ATK 28 → 30. Win rate 41.5% → 54.3%.
- [x] Machop given a small boost: ATK 27 → 28. Win rate 40.3% → 45.0%.
- [x] Squirtle HP 150 → 160, so two Thunderbolts no longer kill him. Win rate 43.3% →
      49.8%. Pikachu's rate against him 94.0% → 65.7%.
- [x] Thunderbolt accuracy 95% → 85% tried. Pikachu against Squirtle 70.0% → about 60%,
      but Pikachu 50.0% → 36.0% overall, so it went back to 95%.
- [x] Thunderbolt 95% → 90%. Pair 70% → about 64%, Pikachu 50.0% → 46.0%, spread 3.5
      points, the tightest so far.
- [x] Bulbasaur added as the first Grass Pokémon: 158 HP, ATK 28, Vine Whip, Tackle, Razor
      Leaf, Bullet Seed. He wins 50.0%, in the middle of the six.
- [x] The picker takes six cards: five and six now share the small three-across grid, and
      five still centers its last two cards. Six cards read 3 + 3 and fit the screen.
- [x] Tyranitar added as the first Darkness Pokémon: 158 HP, ATK 30, Dark Pulse, Tackle,
      Crunch, Feint Attack. He wins 55.8%, the highest rate so far.
- [x] Bulbasaur now lands a weakness hit: 65.6% against Tyranitar.
- [x] Mew HP 145 → 160. Tyranitar against Mew went 94.3% → about 64%, so two Crunches no
      longer kill. Mew's own rate went 40.5% → 58.8%.
- [x] Machop HP 168 → 176. Three Flame Bursts (168) now fall short, and Machop went
      41.0% → 56.5%.
- [x] Pikachu's 17.3% against Machop was checked with a repeat run: 21.0% this time and
      16.7% from Machop's side. It is real, not a bad sample. Machop's hits never miss
      where Pikachu's aim at 90%.
- [x] Pikachu HP 156 → 168. He went 45.8% → 51.3%, but Pikachu against Machop did not
      move (20.0%).
- [x] Aqua Tail 45 → 50 PWR. Pikachu against Squirtle went 95.0% → about 71%, and the
      spread stayed tight at 8.5 points.
- [x] Aqua Tail 56 with the special at 2.3. Pikachu against Squirtle went about 71% →
      about 42% from Pikachu's side, and the special's top roll (159) falls short of Mew's
      160 HP.
- [x] Pikachu HP 168 → 176. He went 41.5% → 51.3%, and the Squirtle pair did not change.
- [x] The spread widened to 14.5 points and Bulbasaur was the lowest at 37.8%. He lost
      his three-hit kill on Pikachu, whose 176 HP is 2 more than three Razor Leaves (174).
      The step to try is Razor Leaf 48 → 50: it would hit for 60 and make 180 in three.
      That does not change the Charmander fight, where three hits were already needed.
- [x] The picker fits seven cards on one screen without scrolling: four in the first row,
      three centered in the second. Cards are 72 wide and 183 to 195 tall, and the screen
      reads 669 px of content in a 669 px box.
- [x] Cushion HP was tried for all seven (266 to 270). Pairs stop flipping, but the spread
      went to 47 points, so the HP values are back to 170/160/176/160/176/158/158.
- [ ] The lesson from the cushion test: the even numbers came from nearly every pair needing
      three hits. If a cushion is wanted, the damage numbers and the +20 weakness bonus must
      be retuned to it, which is a bigger change than one stat at a time.
- [ ] Bulbasaur's Razor Leaf 48 → 50 still stands at the restored HP: it would make 180 in
      three hits, which beats Pikachu's 176.
- [ ] Machop is the lowest at 44.3%. He is the only one weak to Psychic, so Mew beats him
      65.7%. He does land the +20 on Pikachu (57.1%), but one good foe out of six is not
      enough. He stays low until another Lightning Pokémon joins.
- [x] Pikachu HP 145 → 156. Machop's Cross Chop takes three hits, not two, so Pikachu's
      rate against Machop went 21.1% → 43.0% and his own rate 40.8% → 50.0%.
- [x] Aqua Tail 45 → 64 PWR tried, then not kept. Pikachu's rate against Squirtle went
      65.1% → 30.8%, but Squirtle 53.5% → 68.5% and 93.0% against Charmander.
- [x] Squirtle ATK 24 → 26 (+9 DMG a hit), then back to 24. Squirtle went 49.8% →
      53.5% and Pikachu 43.5% → 39.8%, but the Pikachu matchup stayed at about 65%, so the
      step did not pay for itself.
- [x] Pikachu added as the first Lightning Pokémon: 145 HP, ATK 28 (+10), Thunder Shock,
      Quick Attack, Thunderbolt and Volt Tackle. Win rate 43.3%. He is the first Pokémon
      who can land a weakness hit on Squirtle.
- [x] Picker made to take five cards: three in the first row, two in the middle of the
      second row.

## Abilities and held items

- [x] One ability and one held item per Pokémon. The card shows the ability name, the
      battle HUD shows the ability and the item, and the log names every effect that fires.
      The rules that stayed: Blaze, Torrent and Overgrow add 10 to their own type under 30%
      HP; Flash Fire adds 10 to Fire moves after the holder takes a Fire hit; Heatproof
      takes 10 off an incoming Fire hit; Analytic adds 4 when the attack goes second;
      Leftovers heals 5 at the end of each turn; Sitrus Berry heals 25 once, under half HP.
      Kits: Charmander Blaze/Berry, Squirtle Torrent/Leftovers, Machop Analytic/Berry, Mew
      Analytic/Berry, Pikachu Analytic/Berry, Bulbasaur Overgrow/Berry, Tyranitar
      Heatproof/Leftovers, Steelix Heatproof/Leftovers, Vulpix Blaze/Berry, Oddish
      Overgrow/Berry, Psyduck Torrent/Leftovers. Flash Fire is still in the table but no
      Pokémon carries it now.
- [x] The first field run tried the one-use saves too (Sturdy, Focus Band: survive the
      knockout hit on 1 HP), Sitrus Berry at 50, and No Guard on Machop. Seed 20261210 read
      31.7% (Oddish) to 68.1% (Steelix): a spread of 36.4 points, against about 4 before the
      kits. One more turn on a five-hit body decides a pair on its own, and a 94% move that
      always lands is a whole hit over four turns, which is the warning at the end of
      `docs/reference/abilities.md`. All four are out.
- [x] After the cut the same seed read 40.8% (Vulpix) to 56.5% (Mew), a spread of 15.7
      points. That is better than 36.4 but still far from the 4.3 the field held before the
      kits: the low three were Vulpix, Tyranitar and Steelix and the high three were Mew,
      Psyduck and Machop. Each lever below was run alone, at seed 20261210, 132 battles
      against each foe, and the whole field was measured every time.
- [x] Analytic 5 -> 4. At 5 the three holders sat at the top. At 3 Mew fell 56.5 -> 42.4
      and the spread held at 15.6, so 4 it is: Mew 50.1, Machop 54.5, Pikachu 52.1. Two
      points of damage is about one hit over a fight, so this is not a small lever.
- [x] Vulpix Flash Fire -> Blaze. Flash Fire needs the holder to take a Fire hit, and only
      Charmander deals Fire damage to him, so nine of his ten pairs got nothing. Blaze took
      him 42.0 -> 49.4, the best single lift in the pass.
- [x] Tyranitar HP 290 -> 300. His kit pays in two pairs only, and the two Grass bodies
      outlast him because their Berry beats his Leftovers. HP 300 took him 39.8 -> 50.8.
      Both his other numbers (Crunch 50, HP 300) were rejected on the older field; 300 was
      tried again here because the field had moved.
- [x] Steelix Iron Tail 93.5% -> 95%: 43.9 -> 47.3. Aim is the smooth lever on him, because
      he plays one move and every point shows up in all ten pairs.
- [x] Mew, twice. HP 295 took him 44.6 -> 54.8 and a Berry took him 44.6 -> 54.4: both
      cross the same five-hit cliff on a 290 HP bar, so both are out. Psychic went 100% ->
      98.5% instead and he reads 51.7.
- [x] Vulpix Fire Spin 99% -> 100%: 45.9 -> 47.6.
- [x] Bulbasaur Razor Leaf 98% -> 96.5%: 52.3 -> 49.5.
- [x] The field now reads 47.6% (Vulpix) to 52.0% (Psyduck), a spread of 4.4 points, against
      the 4.3 the field held before the kits. All eleven sit between 47.6 and 52.0:
      Vulpix 47.6, Charmander 47.7, Steelix 48.5, Pikachu 48.9, Bulbasaur 49.5, Squirtle
      49.6, Tyranitar 50.6, Oddish 50.8, Machop 51.0, Mew 51.7, Psyduck 52.0.
- [x] Psyduck (56.4) and Machop (55.9) came down without a change of their own: every cut
      above is a pair they lose, and they ended at 52.0 and 51.0.
- [ ] Three abilities stand in for a real one that needs a system we do not have: Mew,
      Pikachu and Machop carry Analytic (Synchronize, Static and Guts need status), and
      Tyranitar and Steelix carry Heatproof (Sand Stream and Sturdy need weather or a
      one-use save that is too strong here).

## Mega Blastoise cut art

- [x] The delivered front art is a 256 x 256 file on a 2 px pixel grid, with a hot pink
      key line (234, 0, 86) around the silhouette. The key line is not part of the body, so
      it went first. The back art is a 2x copy at 120 x 112. Both are kept as
      `assets/front-sprites/mega-blastoise.png` and `assets/back-sprites/mega-blastoise.png`
      (source: https://files.catbox.moe/q2b07o.png and https://files.catbox.moe/jo7zew.png).
- [x] `tools/cut-sprites.py forms` cuts them: no white-paper steps, because the art is
      already transparent, then the same one-pixel pad and square box as the roster. Output
      is `sprites/MegaBlastoise009F.png` and `sprites/MegaBlastoise009B.png`. `js/game.js`
      already asked for those two names, so no game code changed.
- [x] Size in the battle box. The foe art draws 78.7 px wide and the player art 107.5 px
      wide, so the art file size sets the pixel size. Both forms first went in at the art's
      native grid (front 102 px, back 49 px): the front then read 0.77 px per art pixel and
      the back 2.19, against 0.89 to 2.32 for the eleven fronts and 1.23 to 3.16 for the
      backs. A block-majority downscale keeps flat colours, unlike a normal resize, which
      left speckle. The front is now 43 px and the back 45 px, so the front reads 1.83 and
      the back 2.39: both sit at the middle of their side (medians 1.90 and 2.59).
- [x] Browser check: with the foe forced to Squirtle and the special bar at 90% on a test
      build, the foe swapped to `MegaBlastoise009F.png` at the mega step and the player
      side swapped to `009B.png`. The test build is reverted; the real bar is 25%.
- [x] Looked at both in the real boxes next to Mew and Machop. The two forms now carry the
      same pixel size as the roster pair, and the front no longer looks finer than the
      eleven.
- [x] Phone width. At 360 px the mega back reached 14 px under the player card, and about
      20 px at the top of the pop. At 400 px and below the fighter and its platform move
      27 px left and the mega zoom is 1.12, with the pop keyframe at 1.22 (the easing
      overshoots to about 1.248). Measured at 360 x 701 the art box ends 9 px before the
      card at rest and 2 px before it at the pop top; at 360 x 640 the gaps are 16 px and
      9 px. The art and the 96% width it draws at do not change, and wider screens keep the
      1.2 zoom. The cost is the platform: its left edge now sits on the arena edge at
      360 x 701 and 2 px from the screen edge at 360 x 640.
- [x] Very narrow width. At 320 and 340 px the 27 px shift pushed the platform over the
      arena edge and the pop art under the card, so a 360 px and below rule takes over:
      the platform sits 2 px inside the arena and the mega zoom is 0.95, with the pop
      keyframe at 1.04. At 320 x 700 the art box ends 8 px before the card at rest and
      2 px before it at the pop top (16 px and 9 px at 340). The sprite keeps its place on
      the platform because both use the same anchor.
- [x] Title at 320. "Mega Blastoise" plus the WATER pill did not fit the 167 px card at
      0.84rem and wrapped. Below 350 px the player name is 0.72rem and stays on one line:
      87 px of text plus 54 px of pill and gap in 143 px. The card keeps its width and the
      sprite and platform rules do not change.

## Gengar cut art

- [x] Sources: front `https://files.catbox.moe/snk04k.png` (920 x 947) and back
      `https://files.catbox.moe/ttpq23.png` (96 x 96). Kept as
      `assets/front-sprites/gengar.png` and `assets/back-sprites/gengar.png`.
- [x] The front has a checkerboard drawn into the pixels, not transparency: the white
      (255, 255, 255) and pale grey (230, 231, 231) squares add up to 401,468 pixels. Both
      colours were filled from the border, so the white teeth and the eye highlight stayed.
      The result has no pale fringe.
- [x] Size. The front art was 920 px wide, so it was cut to 45 px: it reads 1.79 px per art
      pixel, inside the roster's 0.97 to 2.31. A straight resize left white dots on the
      silhouette, because the empty pixels still hold white, so the cut averages in
      premultiplied alpha and then snaps each pixel to the art's 16 colours. The back is
      native 96 x 96 with 55 x 54 of art, which reads 1.95 px per art pixel (roster 1.34 to
      3.36).
- [x] `tools/cut-sprites.py forms` writes `sprites/Gengar094F.png` (47 x 47) and
      `sprites/Gengar094B.png` (57 x 57). The source art touches the frame on all four sides
      by 1 to 17 px, which is under 1 px at game size, so nothing is cut off.
- [x] Gengar is in the roster as a Darkness Pokémon. See the section below for the kit,
      the art check and the numbers.

## AI weakness step, streak and sound, December 2026

- [x] The AI weakness step now takes the strongest move of the weakness type, not a random
      one. A foe Squirtle used to pick Aqua Jet (25 PWR) as often as Aqua Tail (52). At seed
      20261210, 132 battles against each foe, the fix alone moved the field from the last
      pass (47.6% to 52.0%, spread 4.4) to 44.5% to 51.1%, a spread of 6.6:
      Charmander 47.7 -> 44.5, Steelix 48.5 -> 45.0, Vulpix 47.6 -> 45.8, Mew 51.7 -> 48.6,
      Tyranitar 50.6 -> 48.6, Squirtle 49.6 -> 48.0, Pikachu 48.9 -> 47.4, Bulbasaur
      49.5 -> 49.3, Oddish 50.8 -> 49.8, Psyduck 52.0 -> 48.3, Machop 51.0 -> 51.1. The fix
      makes every foe stronger, so most picks lost points. The bottom lost the most, because
      a Water foe now lands Aqua Tail.
- [x] The retune, in small steps:
      - The first pass changed three numbers at once: Charmander Flame Burst 98% -> 99%,
        Steelix Iron Tail 95% -> 96% and Vulpix ATK 29 -> 30. That run read Charmander
        45.0, Steelix 45.7 and Vulpix 54.5. The Vulpix step is a cliff, not a step: with
        Blaze the fourth Fire Spin lands exactly on a 290 HP bar. It went back to 29.
      - Water on Fire weakness 10 -> 5, a fourth tuned pair, so both Fire bodies take less
        from Squirtle and Psyduck.
      - The last run keeps Charmander 99%, Steelix 96%, Vulpix ATK 29 and Water on Fire 5.
      The field now reads 45.5% (Vulpix) to 50.9% (Machop), a spread of 5.4 points on the
      eleven (the next section adds Gengar):
      Vulpix 45.5, Charmander 46.1, Steelix 46.8, Pikachu 47.0, Squirtle 47.7, Psyduck 47.7,
      Tyranitar 48.3, Mew 48.5, Bulbasaur 49.1, Oddish 49.4, Machop 50.9. Every pick is
      within 3 points of 48. The spread is one point wider than the 4.4 before the fix.
- [x] The streak, the collection and the mute choice are saved in the browser under
      `pocket-battle-v1`: wins, battles, the current streak, the best streak, the collected
      set and the mute choice. A win adds one to the streak and marks that Pokémon; a loss
      sets the streak to 0. The picker shows one line, "Wins N · Streak N · Best N · N/11
      collected", and a gold tick sits on a card that has been won with. If the browser
      refuses the write, the numbers last for the visit and the play does not change.
- [x] The battle log ends with the new streak: "Streak N · best N · N/11 collected".
- [x] SHARE appears on the end panel after a win. A coarse pointer opens the phone share
      sheet; a desktop copies the text. A blocked share, a blocked clipboard or a window
      without focus falls back to a prompt that holds the text.
- [x] Sound: five synthesised blips (hit, miss, special, win, loss), no audio files. The
      switch in the top-right corner mutes them, saves the choice and works on both
      screens. Nothing plays before the first click opens the audio context.
- [x] Checks at 480 x 760, 360 x 640 and 320 x 640 in the browser. A won Charmander battle
      saved `{"wins":1,"battles":1,"streak":1,"best":1,"collected":{"charmander":true},
      "muted":false}`, the log read "Streak 1 · best 1 · 1/11 collected", the picker read
      "Wins 1 · Streak 1 · Best 1 · 1/11 collected" on one line at 320, 360 and 480, and the
      gold tick sat on the Charmander card. The end panel held three equal buttons: 60.4 px
      at 480 and 52 px at 360. SHARE showed COPIED! and returned to SHARE after 1.6 s. The
      mute switch set aria-pressed true, changed its label and saved `"muted":true`. At 320
      the switch (282 to 312) clears the target card (ends at 189) and the title.

## Gengar joins, December 2026

- [x] Gengar is a Darkness Pokémon (dex 94), in the 12th slot. Darkness is weak to Grass,
      so Bulbasaur and Oddish land +10 on him, and his Darkness moves land the smaller +5
      on Mew, the only Psychic body. The chain footer already lists Darkness -> Grass, so
      it did not change.
- [x] Kit: 290 HP, ATK 28, Shadow Ball (Darkness 35), Lick (Colorless 30), Dark Pulse
      (Darkness 50 at 98%) and Sucker Punch (Darkness 25, FIRST). Analytic stands in for
      Cursed Body, which needs a disabled move we do not have. Sitrus Berry is the held
      item.
- [x] Aim was the whole fit. At seed 20261210 Gengar read 41.1% with Dark Pulse at 95%: in
      a six-hit race one miss costs a whole turn, and the two Grass bodies miss less. At
      100% he read 51.5% (seed 987654: 42.1 -> 51.2). 98% holds the middle: 47.2% and 47.9%
      at the same two seeds.
- [x] The cut art from the section above is used as it is: 47 x 47 front and 57 x 57 back.
      On the card it draws 60 px in the 64 px tile, and in the battle the back draws
      107.5 px. At 320 the back ends at 118.1 and the player card starts at 130.8, a gap of
      12.7 px.
- [x] Gengar had no inline fallback, so a missing PNG would leave a broken card. `js/
      sprites.js` now has `gengarFront` and `gengarBack`, and `node tools/art-box.cjs
      --write` wrote their boxes (82.30 and 90.10). With both PNGs blocked, the card and
      the battle drew the SVG at the same sizes, 60 px and 107.5 px.
- [x] Picker at 480: 12 cards in 4 + 4 + 4, all above the fold (grid 503 px of 503). The
      record line now counts 12: "1/12 collected" after one win.
- [x] The field was wider with twelve: at seed 20261210, 132 battles against each of the
      11 foes, Mew 40.2, Charmander 43.9, Pikachu 44.5, Tyranitar 44.7, Vulpix 44.7, Steelix
      46.8, Gengar 47.2, Psyduck 48.0, Squirtle 49.7, Bulbasaur 51.2, Machop 51.4, Oddish
      53.9. That is a spread of 13.7 points, against 5.4 on eleven.
- [x] First pass, same seed and battles: Mew Psychic 98.5% -> 100% (40.2 -> 44.2), Machop
      Cross Chop 94% -> 93% (51.4 -> 49.4), Oddish Razor Leaf 98% -> 96.5% (53.9 -> 50.9).
      Spread 13.7 -> 7.3. Aim is the small step: one point is about 2.7 points of rate.
- [x] Second pass, same seed and battles: Bulbasaur Razor Leaf 96.5% -> 95.5%, Oddish
      Razor Leaf 96.5% -> 96%. Spread 7.3 -> 6.0, mean 47.2. Field: Oddish 50.1, Squirtle
      50.0, Machop 49.7, Bulbasaur 49.5, Psyduck 48.0, Gengar 47.7, Steelix 47.5, Tyranitar
      45.7, Pikachu 45.1, Vulpix 44.8, Mew 44.6, Charmander 44.1.
- [x] Gengar's kit did not change in either pass. His rate went 47.2 -> 47.7 because the
      field around him changed: the two Grass bodies that beat him miss a little more.
- [x] The Pikachu/Squirtle pair reads 147 of 264 (55.7%) at seed 20261210, the same as
      before both passes, because neither body changed.
- [x] The same twelve at seed 987654: Bulbasaur 51.0, Squirtle 50.4, Oddish 49.5, Machop
      49.0, Gengar 48.6, Psyduck 48.2, Steelix 46.2, Tyranitar 46.0, Mew 45.9, Pikachu
      45.1, Vulpix 44.7, Charmander 44.3. Spread 6.7, mean 47.4.
- [ ] The twelve sit about one point wider than the eleven did: 6.0 and 6.7 against 5.4 and
      5.7 at the same two seeds. Mew is the low end at both, because three Darkness bodies
      land on his weakness, and his aim is now at 100%. The next lever there is the
      Psychic-on-Darkness bonus or his held item, not accuracy. Charmander is the other
      low body at both seeds, and his aim is at 99%.

## Mechanics pass: options and order, December 2026

The twelve sit at a spread of 6.9 at both seeds. Almost every gap left is a hit count: five
hits of 59 are 295 against the 290 bar, so one miss or one extra turn decides the pair. A
new mechanic either adds a smooth lever or a new cliff. Each entry gives its size, its cost and
its risk. Only the type rule below is built. Gengar is left alone.

### Type rule from the user: Darkness takes the Fighting hit, December 2026

The rule: Darkness is weak to Fighting and has the advantage over Psychic. The second half
was already in the game (Psychic takes +5 from Darkness). The first half was not: the chain
put Grass over Darkness and nothing else did.

- [x] `EXTRA_WEAK_TO` now lists Fighting for Darkness as well as Metal, and
      `weaknessValue` reads `WEAK_BONUS_FOR` for the extra list too, so the new pair is
      tuned like a chain pair. The card reads "Weak: Grass +10, Fighting +5".
- [x] Size: two bodies carry Darkness (Tyranitar and Gengar) and Machop is the only
      Fighting body, so any bonus is a whole hit on both cells. At +5 alone (Cross Chop
      still 93%) Machop went 49.0 -> 54.2 at seed 987654, Tyranitar 46.0 -> 44.6, Gengar
      48.6 -> 46.1, and the field spread 6.7 -> 9.9. +10 was not tried: the smaller +5
      already crossed the cliff.
- [x] The price is paid by the attacker: Cross Chop 93% -> 91.5%. That is 1.5 points of
      aim, about four points of rate, and it lands Machop at 50.3, Tyranitar at 45.2 and
      Gengar at 46.3. The field at seed 987654: Bulbasaur 51.5, Squirtle 50.6, Machop
      50.3, Oddish 49.9, Psyduck 48.6, Steelix 46.5, Gengar 46.3, Mew 46.0, Pikachu 45.6,
      Tyranitar 45.2, Vulpix 45.0, Charmander 44.6. Spread 6.9, mean 47.5, against 6.7
      and 47.4 before the rule.
- [x] Seed 20261210: Bulbasaur 49.5, Squirtle 50.1, Oddish 50.1, Machop 51.5, Psyduck
      48.1, Steelix 47.6, Pikachu 45.5, Gengar 45.5, Tyranitar 45.1, Vulpix 44.8,
      Charmander 44.7, Mew 44.6. Spread 6.9, mean 47.3, against 6.0 and 47.2 before the
      rule. Machop 49.7 -> 51.5, Gengar 47.7 -> 45.5, Tyranitar 45.7 -> 45.1.
- [x] Cost: the spread reads 6.9 at both seeds against 6.0 and 6.7, so the rule costs
      about one point of spread and moves no body more than 2.2 points. Every body stays
      between 44.6 and 51.5. The card reads "Weak: Grass +10, Fighting +5" in the HUD.
- [ ] Why this is not a smooth lever: five hits of 60 are 300 against Tyranitar's 300 HP
      bar, so one +5 a hit turns a coin-toss kill into a certain one. The same rule on the
      ten-hit bar would be a tenth of a fight and would need no aim cut. This is the gate
      argument in one measured pair.

### The gate: more hits per fight

- [ ] Rescale every body and every hit, for example 600 HP against 60 DMG. A fight is then
      ten hits, and the flat +10 weakness hit is a tenth of a fight instead of a fifth. Why
      it comes first: every smooth mechanic below is a cliff at five hits. Cost: all twelve
      bars, the two heal numbers (5 and 25), every HUD number and every tuning note. The
      special stays at 1.9x of his own best move, so it scales with him. Feasibility: high
      as code (numbers only), low as tuning time (three to four full passes). Risk: the
      fight feels slower and the log is twice as long.
- [ ] What the gate unlocks: STAB (1.5x on own-type moves) and the real 2x / 0.5x chart.
      Both are the right rules for a longer fight and both break this one: 2x of 59 is 118,
      a three-hit kill. The flat +10 exists because of that.

### Smooth levers, no new system

- [ ] Damage roll band. Each hit now rolls 0.92 to 1.08 (+/-8%). One constant. A wider band
      crosses cliffs more often and makes the rates noisy; a narrower band makes the game
      more certain. Cost: one line, one full run per band. Risk: a 2-point tuning step
      disappears inside a wider band. Try 0.88 to 1.12 and 0.95 to 1.05.
- [ ] Type-boost held item (+5 to one type, in place of the Berry). One number, no new
      rules, and it gives Mew and Charmander a lever that is not aim. Cost: one item, one
      field run. Risk: small on the holder and invisible in most pairs.
- [ ] A second ability per body, one of the two picked at battle start. Doubles the kit
      space without a new rule. Cost: one table and one coin. Risk: it adds per-battle
      variance, so the batch needs both variants measured, and it raises the spread before
      it lowers it.
- [ ] Multi-hit move (two or three hits that add up to one hit's damage). Gives a smaller,
      repeatable damage step and smooths the roll. Rule: the weakness bonus applies once
      per move, never per hit, or it doubles or triples. Cost: a move flag and a loop in
      `performAttack`.

### One stat more

- [ ] Defence stat (one number, cuts every incoming hit). A second knob besides ATK and HP,
      and it helps bodies whose ATK sits on a cliff (Mew at 27, Steelix at 24). At five hits
      a flat cut is another cliff; at ten hits it is smooth. Cost: one field, one
      subtraction, one HUD slot.
- [ ] Speed stat and a fixed turn order. It replaces the coin flip, which is in the brief,
      so it needs your yes first. It gives the priority moves and the natures a job. Cost:
      a new number on every body and a new HUD line. Every rate moves, because the first
      mover changes.
- [ ] Stat stages (a +10% ATK move, once per battle). Costs a turn to gain a smaller hit
      count. At five hits the turn is worth more than the buff; at ten it is a fair trade.
      Cost: a move flag and one flag on the fighter.

### New systems, later

- [ ] Status: burn (5 a turn), paralysis (skip a turn), sleep (one turn). A skipped turn
      decided a pair on its own in the kit pass, where the one-use saves took the spread to
      36.4 points. Gate: the ten-hit bar. Cost: a status flag, a turn check, a HUD line, a
      cure rule and an AI rule.
- [ ] Critical hits (5% to 6%, 1.5x). Drama, not balance: it pulls every rate toward 50% by
      adding a lucky turn. Only after the bar, and the batch must count crits, or the rate
      cannot be read. Cost: one roll and one log line.
- [ ] Healing move (25 HP once, or drain half the damage). The Berry shows the size: 25 HP
      is a fifth of a bar, which turns a five-hit body into a six-hit body. Cost: a move
      flag and a heal call.

### Choices the batch cannot see

- [ ] The batch always clicks the strongest move and the special. A mechanic that punishes
      a bad choice (move lock, cooldown, guard) reads as free in the batch, and a mechanic
      that needs a choice (status move, buff, switch) reads as unused. Each new choice needs
      a harness rule before its rate means anything. This is the contract that keeps two
      runs comparable.

### Measurement and order

- [x] Cliff report first: a tool that prints, for each of the 132 ordered pairs, the hits
      to knock out on both sides at the mean damage, and flags the pairs where one point or
      one miss crosses a boundary. Built as `tools/cliff-report.cjs`; it reads the data
      blocks in `js/game.js` and changes no game file, so no `?v=` bump. Run
      `node tools/cliff-report.cjs` (add `--all` for the 132 lines).
      - One point of DMG crosses a hit boundary in 4 of 132 pairs: Machop vs Psyduck and
        Pikachu vs Psyduck, both directions. Psyduck is the fragile bar: 61 is 6 hits and
        62 is 5, with his Leftovers counted.
      - One miss flips the winner in 128 of 132. The four that survive are the Squirtle
        pairs where he needs 6 hits and the foe needs 5: Squirtle vs Machop and vs
        Pikachu, both directions.
      - Slack to the next hit boundary, over the 264 bars: 4 at 0 points, 26 at 1, 84 at 2
        and 18 at 3 or more. The roll band moves a 60 hit by about 5 points, so most of
        the field is inside the roll's reach.
      - The gaps are not one-point gaps. Accuracy and the coin decide most pairs; a
        one-point damage step almost never changes a fight. This is the case for the
        ten-hit bar: a hit that is a fifth of a fight is a cliff at every pair.
- [ ] Then one mechanic per pass, two seeds, 132 battles against each foe, the full field
      every time. A field run costs about 11 minutes per seed on two cores.
- [ ] Order: cliff report, then the ten-hit bar, then STAB and the real chart on that bar,
      then crits, then status and stages. A passive number (item, defence) can go earlier
      if a body needs a lever now.
- [ ] Do not bring back the one-use saves, No Guard or a second flat type cut at five hits.
      Each was measured and each breaks a pair.

### Deployment

- [ ] Every step is one commit: the code, the `?v=` bump, the note here, the push, then a
      live check after 3 to 4 minutes. A doc-only step skips the bump, because no asset
      changes.
- [ ] The ten-hit bar is one commit of its own. It changes every number, so it must not
      share a commit with a mechanic. Keep the old numbers in the comment, as the field
      notes do now.
- [ ] If a mechanic fails, revert that one commit. The `?v=` bump makes the browser take
      the old file, so no cache rule is needed.

## Ten-hit bar, December 2026

The cliff report said the field is decided by misses, not by one point of damage. This
pass doubles every bar and keeps the damage per hit, so a five-hit fight becomes a ten-hit
fight. It is one commit: the bars, the heals, `?v=68` and this note.

- [x] HP x2: 290 -> 580 on the nine plain bodies, Squirtle 242 -> 484, Tyranitar 300 ->
      600, Steelix 320 -> 640.
- [x] Damage stays. Move power and ATK do not change, so the best hits stay 58 to 70 and
      the weakness values stay +10, +5 and +2. At 60 DMG a 580 bar is 10 hits, 600 is 10,
      640 is 11 and Squirtle's 484 is 9.
- [x] Berry 25 -> 50: one use can hold its share of the bar (50 of 580 is the same 8.6%
      as 25 of 290). Leftovers stays at 5. It is paid every turn, and ten turns pay it
      twice as often as five, so 5 holds its share of a whole fight. At 10 Charmander
      needed 16 hits on Tyranitar against 11; at 5 it is 14 against 11. The first check
      rejected 10 before any run.
- [x] Squirtle's special stays 1.9x (about 114) with the unlock at 25% of the foe's bar.
      That is 20% of a 580 bar against 39% of a 290 bar. The first field run says he does:
      see the verdict below.
- [x] Gengar keeps his kit: same type, moves, ability, item, attack and art. Only his bar
      doubles with everyone else's.
- [x] Both seeds at 132 battles per foe, one run each, the build in `92c6efa`:
      seed 987654: Steelix 59.3, Mew 57.8, Tyranitar 56.3, Psyduck 54.9, Oddish 52.1,
      Gengar 51.8, Bulbasaur 50.5, Machop 49.6, Pikachu 45.4, Vulpix 44.6, Charmander
      42.5, Squirtle 17.8. Spread 41.5, mean 48.5.
      seed 20261210: Steelix 59.7, Mew 56.0, Psyduck 55.7, Tyranitar 54.2, Oddish 51.7,
      Gengar 50.8, Bulbasaur 50.6, Machop 48.6, Pikachu 45.5, Vulpix 44.7, Charmander
      43.2, Squirtle 18.4. Spread 41.3, mean 48.3.
- [x] Verdict: reverted. The spread is 41 points against 6.9, and Squirtle falls about 32
      points. The bar rewards a high aim and a big HP bar, and it takes away the burst
      Squirtle is built on: 114 is less than the 145 unlock, so the special no longer ends
      a fight. Steelix's 640 bar is worth 11 hits against 10, and Mew's 100% aim never
      gives a turn back. The live site is back on the five-hit field at `?v=69`; the bar
      stays in `92c6efa` for the next attempt.
- [ ] If the bar is tried again, fix these before the field: (1) Squirtle's special
      1.9x -> 3.5x (about 215, the old 37% of a bar) and test his HP at 580; (2) Steelix
      640 -> 600 and Tyranitar 600 -> 580; (3) Mew's bar or his Darkness bonus; (4)
      Charmander ATK 29 -> 30. That is three or four passes at about 25 minutes each for
      both seeds.

### Second pass: the special and the two tanks, December 2026

The first run failed on three bodies: Squirtle 17.8/18.4, Steelix 59.3/59.7, Tyranitar
56.3/54.2. The fixes, one commit:

- [x] Squirtle's special 1.9x -> 3.5x, about 210. At 1.9x it made 114 against a 145
      unlock, so it only wounded. 3.5x gives back the old share of a bar (210 of 580
      against 114 of 290) and still ends a fight on the turn it fires. His HP stays 484.
- [x] Steelix 640 -> 600. At 60 DMG a 640 bar is 11 hits against 10 for a plain 580 bar;
      600 is the plain ten-hit bar.
- [x] Tyranitar 600 -> 580. He was third and fourth of twelve; 20 HP is a third of a hit.
- [x] Gengar keeps his kit: same type, moves, ability, item, attack and art. His bar is
      580 with the others.
- [x] Both seeds at 132 battles per foe, the build in `d4f6552`:
      seed 987654: Squirtle 59.4, Mew 56.5, Psyduck 54.8, Gengar 53.7, Oddish 50.6,
      Machop 48.8, Bulbasaur 48.7, Pikachu 45.0, Tyranitar 44.5, Vulpix 44.2, Charmander
      41.8, Steelix 38.9. Spread 20.5, mean 48.9.
      seed 20261210: Squirtle 59.0, Psyduck 57.0, Mew 55.0, Gengar 52.5, Oddish 50.0,
      Bulbasaur 49.2, Machop 47.7, Pikachu 45.3, Vulpix 43.7, Tyranitar 43.0, Charmander
      42.5, Steelix 38.0. Spread 21.0, mean 48.6.
- [x] What the pass taught: the special is a cliff, not a dial. At 1.9x it makes 114,
      under the 145 unlock, and Squirtle reads 18. At 3.5x it makes 210, over the unlock,
      and he reads 59. Any multiplier from about 2.42 up kills from the unlock, so there is
      little room between the two results. HP is a cliff too: Steelix 640 reads 59 and 600
      reads 38, because the bar crosses one whole 60-DMG hit. Tyranitar 600 reads 54 and
      580 reads 44.
- [x] Verdict: reverted again. The spread is 20.5 and 21.0 against 6.9, and three bodies
      sit 10 points or more from the mean. The bar needs a hit-count design, not HP
      guesses: put every body on the same number of hits and use aim to separate them. The
      build stays in `d4f6552`; the live site is back on the five-hit field at `?v=71`.
- [x] Next design for the bar: (1) use `tools/cliff-report.cjs` to place every body on
      the same hit count at 60 DMG, with its item counted; (2) give Squirtle a special that
      is not a cliff, for example a fixed share of the foe's bar or a hit that always
      leaves the foe on 1 HP; (3) then tune with aim, not HP. Tried: see "Third pass"
      below.

### Third pass: equal hit counts and a 1-HP special, December 2026

The second pass put most bodies on 11 hits and Squirtle on 9, and the field was 20.5
and 21.0 wide. This pass puts every body on the same ten hits at 60 DMG, with the item
counted, and replaces the special's multiplier with a fixed result.

- [x] Berry 25 -> 50, so one use keeps about its share of the longer bar. Leftovers
      stays 5: a turn heal is paid twice as often over ten turns.
- [x] `tools/cliff-report.cjs --place` gives the band for 10 hits at 60 DMG with the
      item: 491-550 for a Berry body and 501-555 for a Leftovers body. Every bar sits
      near the middle: 520 HP with the Berry and 528 with Leftovers. The report then
      reads 10 hits for all twelve at 60 DMG. A +5 or +10 weakness hit reads 9; the
      +2 Lightning hit on Water reads 10.
- [x] Squirtle's special always leaves the foe on 1 HP, and finishes a foe that is
      already on 1 HP. The unlock is still 25% of the foe's bar and the special still
      strikes first. It cannot win a fight from a full bar, and no HP or DMG step turns
      it into a kill. It fired 1275 of 1452 times at seed 987654 and 1267 of 1452 at
      seed 20261210.
- [x] Gengar keeps his kit: type, stats, moves, ability, item and art. Only his bar
      and his aim moved with the field.
- [x] First field run, 132 battles per foe. Seed 987654: Charmander 42.6, Squirtle
      33.9, Machop 50.9, Mew 58.3, Pikachu 47.1, Bulbasaur 50.2, Tyranitar 45.8,
      Steelix 31.9, Vulpix 45.8, Oddish 53.3, Psyduck 56.1, Gengar 57.6. Spread 26.4,
      mean 47.8. Seed 20261210: Charmander 43.6, Squirtle 34.2, Machop 50.8, Mew 57.5,
      Pikachu 46.8, Bulbasaur 50.0, Tyranitar 45.3, Steelix 32.5, Vulpix 45.1, Oddish
      50.4, Psyduck 57.8, Gengar 56.8. Spread 25.3, mean 47.6. The low bodies were
      Steelix and Squirtle; the top were Mew, Gengar and Psyduck.
- [x] Aim pass, one accuracy step per body: Charmander 99 -> 100, Squirtle 90.5 -> 95,
      Machop 91.5 -> 91, Mew 100 -> 97, Pikachu 93.5 -> 94, Bulbasaur 95.5 -> 95,
      Tyranitar 97 -> 98, Steelix 96 -> 100, Oddish 96 -> 95, Psyduck 95 -> 92.5,
      Gengar 98 -> 96. Vulpix stays at 100.
- [x] Second field run, same seeds and battles. Seed 987654: Charmander 45.7, Squirtle
      46.9, Machop 48.8, Mew 47.7, Pikachu 49.3, Bulbasaur 49.5, Tyranitar 47.6,
      Steelix 44.6, Vulpix 44.1, Oddish 49.4, Psyduck 49.2, Gengar 50.6. Spread 6.5,
      mean 47.8. Seed 20261210: Charmander 44.3, Squirtle 46.3, Machop 50.2, Mew 47.4,
      Pikachu 50.7, Bulbasaur 48.6, Tyranitar 47.1, Steelix 46.1, Vulpix 43.7, Oddish
      47.7, Psyduck 51.0, Gengar 48.5. Spread 7.3, mean 47.6. The two-seed mean spread
      is 6.9 and the pooled spread is 6.2; the live five-hit field is 6.9 at both seeds.
- [x] What the pass taught: at ten equal hits a 5-to-10% aim gap decides the race.
      Squirtle's 90.5% aim lost the mirror to Psyduck's 95%, and the aim pass moved him
      and Steelix about 13 points. The equal bars also make every weakness of +5 or
      more a whole hit, so the type pairs are as wide as the five-hit field: 26 of 66
      pairs are over 20 points against 24 at live. The worst is Vulpix vs Oddish
      97.7/1.1 against Machop vs Mew 96.6/2.3 at live. The field width is at the live
      level but does not beat it at both seeds.
- [x] Verdict: not shipped. The live site stays on the five-hit field at `?v=71`; the
      equal-bar build is in `b441454`. The 1-HP special and the `--place` mode are kept
      for the next pass.
- [x] Next lever for the pairs: the middle of each band makes +5 and +10 the same size,
      because both cross the 9-hit line. The top of a band keeps a +5 hit at 10 hits and
      a +10 hit at 9, but a 59-damage attacker then needs 11 hits. Tried: see "Fourth
      pass" below.

### Fourth pass: the top of each band, December 2026

Every body sat on the middle of its band and the field was 6.5 and 7.3 wide. This pass
moves every body to the top of the same band, so a +5 weakness hit still needs 10 hits
and a +10 hit needs 9. The field opens wide instead.

- [x] `tools/cliff-report.cjs --place` now prints the middle and the top of each band,
      and the hit count at +5 and +10 on the top. The band is 491-550 for a Berry body
      and 501-555 for a Leftovers body, so the bars are 550 and 555. All twelve read
      10 hits at 60 DMG, a +5 hit reads 10 and a +10 hit reads 9.
- [x] Gengar keeps his kit: type, stats, moves, ability, item and art. Only his bar and
      his aim move with the field, as in the third pass.
- [x] Field run, 132 battles per foe. Seed 987654: Charmander 60.6, Squirtle 62.0,
      Machop 44.1, Mew 35.5, Pikachu 40.6, Bulbasaur 51.4, Tyranitar 50.2, Steelix
      26.8, Vulpix 59.5, Oddish 51.9, Psyduck 51.5, Gengar 40.1. Spread 35.2, mean
      47.9. Seed 20261210: Charmander 59.0, Squirtle 58.5, Machop 42.8, Mew 35.0,
      Pikachu 40.8, Bulbasaur 51.7, Tyranitar 49.2, Steelix 25.8, Vulpix 59.2, Oddish
      50.7, Psyduck 49.4, Gengar 38.0. Spread 33.4, mean 46.7. The two-seed mean
      spread is 34.3 and the pooled spread is 34.0, against 6.9 at live. Each of the 24
      runs reads done 1452, heads 726 and badFoe 0.
- [x] Pairs: 34 of 66 are over 20 points from even, against 21 at live by the same
      count. The worst is Charmander vs Bulbasaur at 100.0/0.0. Charmander vs Oddish
      and Vulpix vs Oddish also read 100.0/0.0.
- [x] Cause: at 550 HP the 11th hit starts at 59 DMG. The cliff report reads 11 hits
      for 68 of the 264 sides, at 58 or 59 DMG, and a body on 11 hits loses almost
      every race against one on 10. Squirtle and Charmander sit on top because their
      Water and Fire hits reach 69 or 70 on a weakness; Steelix and Mew sit at the
      bottom at 59 DMG. The middle of the band did not have that split.
- [x] Squirtle's special fired 1410 of 1452 times at seed 987654 and 1404 of 1452 at
      seed 20261210. It is not the cause of the width: the low bodies barely reach it.
- [x] Verdict: not shipped. The live site stays on the five-hit field at `?v=71`. The
      top-of-band build is in `fe0ac03`. The `--place` top and the +5/+10 check stay
      for the next pass.

### Fifth pass: the four slow bodies at 60 DMG, December 2026

The top of every band put 68 of the 264 sides on 11 hits at 58 or 59 DMG. This pass
raises the four slow bodies to 60 DMG on their best move, so no side sits on that
cliff. Gengar is not one of them and his block is unchanged.

- [x] Move power, one point on three bodies and two on Steelix: Charmander Flame
      Burst 49 -> 50, Vulpix Fire Spin 49 -> 50, Mew Psychic 50 -> 51, Steelix Iron
      Tail 50 -> 52. Type, accuracy, attack, ability, item and art stay as they were.
      The build bumped `?v=` to 75.
- [x] `tools/cliff-report.cjs --all` over the 264 sides: 224 read 10 hits (198 at 60
      DMG, 14 at 61, 4 at 62, 4 at 65, 4 at 66), 30 read 9 at a +10 weakness hit
      (70/71), and 10 read 11 to 13 at Heatproof or the Metal resist (55/50). No side
      reads 58 or 59. The `--place` check still reads plain 10, +5 10 and +10 9 on
      every bar.
- [x] Field run, 132 battles per foe, both seeds, one run each, the build in
      `669a13e`. Seed 987654: Charmander 58.4, Squirtle 58.1, Vulpix 56.8,
      Bulbasaur 49.0, Psyduck 49.0, Oddish 48.3, Tyranitar 46.8, Steelix 46.7,
      Mew 44.4, Machop 43.0, Pikachu 39.1, Gengar 36.6. Spread 21.8, mean 48.0.
      Seed 20261210: Vulpix 57.4, Charmander 56.7, Squirtle 55.0, Bulbasaur 49.1,
      Oddish 47.9, Tyranitar 46.1, Steelix 46.0, Psyduck 45.9, Mew 42.5, Machop
      41.5, Pikachu 39.5, Gengar 34.5. Spread 22.9, mean 46.8. The two-seed mean
      spread is 22.3 and the pooled spread is 22.0, against 6.9 at live. All 24 runs
      read done 1452, heads 726 and badFoe 0.
- [x] Pairs: 29 of 66 are over 20 points from even, against 34 in the fourth pass and
      21 at live by the same count. Charmander beats Bulbasaur and Oddish 264 of 264
      over the two seeds, and Vulpix beats Bulbasaur and Oddish 264 of 264.
- [x] Squirtle's special fired 1407 of 1452 times at seed 987654 and 1394 of 1452 at
      seed 20261210.
- [x] The fix moved the two bottoms: Steelix went from 26.8/25.8 to 46.7/46.0 and Mew
      from 35.5/35.0 to 44.4/42.5. Charmander and Vulpix fell about 2 points
      (58.4/56.7 and 56.8/57.4 against 60.6/59.0 and 59.5/59.2). Reasoning: their own
      step did not change their race against most of the field, while Steelix and Mew,
      two of their foes, stopped needing 11 hits. At seed 987654 Steelix went from 66
      to 96 wins of 132 against Charmander.
- [x] Gengar keeps his kit. This pass changes no line in his block; he reads 36.6/34.5,
      the bottom of the field.
- [x] Cause of the remaining width, reasoning: on ten hits a +10 weakness hit is a
      whole extra hit (70 against 60), so the pairs with a +10 hit sit at the top and
      win every game against the bodies that take it. The +5 and +2 hits do not cross
      the 10-hit line. Aim sets the rest of the order: Squirtle at 95% sits at 58 and
      Gengar at 96% sits at 35, because the special and the type pairs carry the top.
- [x] Verdict: not shipped. The live site stays on the five-hit field at `?v=71`. The
      fixed top-of-band build is in `669a13e`. The spread is 22.3 against 6.9, so the
      top-of-band design still does not pass the gate.
- [x] Next lever, if the bar is tried again: scale the weakness bonus on the ten-hit
      bar. The +10 hit is one whole hit there and makes the 264-of-264 pairs; the +5
      and +2 hits do not. HP and aim no longer touch that split.

## Water on Fire at +5, December 2026

The table had the pair in the wrong place: `Water: { Lightning: 2, Fire: 5 }`. `WEAK_BONUS_FOR`
is read by the defender's type, so a Water move on a Fire body looked under `Fire`, found
nothing, and took the full +10. The entry is now `Fire: { Water: 5 }`, so Squirtle and Psyduck
deal 5 less to Charmander and Vulpix. No other line changes; Gengar keeps his kit and the
five-hit field stays. `?v=72`.

- [x] Cliff check: Squirtle and Psyduck now read 65 DMG (weak +5) on Charmander and Vulpix,
      not 70. The bars do not move: Squirtle 5 hits, the other eleven 6 at 60 DMG.
- [x] Field run, 132 battles per foe, both seeds, 24 runs, every run `done: 1452`,
      `heads: 726`, `badFoe: 0`.
      Seed 987654: Bulbasaur 51.5, Squirtle 50.6, Machop 50.3, Oddish 49.9, Psyduck 48.6,
      Steelix 46.5, Gengar 46.3, Mew 46.0, Pikachu 45.6, Vulpix 45.4, Tyranitar 45.2,
      Charmander 45.0. Spread 6.5, mean 47.6.
      Seed 20261210: Machop 51.5, Squirtle 50.1, Oddish 50.1, Bulbasaur 49.5, Psyduck 48.1,
      Steelix 47.6, Gengar 45.5, Pikachu 45.5, Mew 44.6, Vulpix 45.2, Tyranitar 45.1,
      Charmander 45.0. Spread 6.9, mean 47.3.
- [x] Against live, only the two Fire bodies move: Vulpix 45.0 -> 45.4 and Charmander
      44.6 -> 45.0 at seed 987654; Vulpix 44.8 -> 45.2 and Charmander 44.7 -> 45.0 at seed
      20261210. Every other rate is the same to the decimal.
- [x] The spread is 6.5 and 6.9, against 6.9 at both seeds: one seed improves and one ties,
      so the fixed build does not beat 6.9 at both seeds. The mean spread is 6.7 and the
      pooled spread is 5.9, against 6.9 and 6.2 live.
- [x] Pairs: 20 of 66 are over 20 points from even, against 21 at live by the same count.
      The widest pairs do not change: Mew over Machop 96.6, Vulpix over Oddish 91.3,
      Bulbasaur over Tyranitar 89.0.
- [x] Verdict: shipped as a rules fix, not a field pass. It is the same five-hit field, the
      bars do not move, no rate falls, and no body leaves the 44.6 to 51.5 band.

## Psychic on Fighting at +5, tried and dropped, December 2026

Mew beat Machop 255 of 264 games (96.6%) over the two seeds, and Machop won 6 (2.3%). The
pair is a hit-count race. Mew's Psychic makes 69, and five hits are 345 against Machop's 290
bar plus a 25 HP Berry, so the five-hit kill is sure. Cross Chop makes 61, and five hits are
305, so Machop needs six. One table entry moves this pair only: `Fighting: { Psychic: 5 }`
in `WEAK_BONUS_FOR`. Mew is the only Psychic attacker and Machop the only Fighting body, so
no other pair reads the entry.

- [x] Pair, 132 games each way per seed. Seed 987654: Mew 88.6% (117/132), Machop 6.8%
      (9/132). Seed 20261210: Mew 90.2% (119/132), Machop 7.6% (10/132). Pooled over both
      sides and both seeds: Mew 91.1% (481/528), against 97.2% (513/528).
- [x] Field, 132 battles per foe. Seed 987654: Machop 50.9 (was 50.3), Mew 45.3 (was 46.0),
      spread 6.5 (was 6.5). Seed 20261210: Machop 51.9 (was 51.5), Mew 44.0 (was 44.6),
      spread 7.9 (was 6.9). The other ten rows are from the last full run; the entry touches
      no other body, so their games do not change. The mean spread is 7.2, against 6.7.
- [x] Verdict: dropped. Seed 20261210 is over the 6.9 gate, and the pair is still about
      89/7. The live site stays at `?v=72`; `js/game.js` and `index.html` are unchanged, and
      Gengar's kit is unchanged.
- [x] Why one +5 step is small: 64 damage makes five hits 320 against 315 (bar plus Berry),
      so Mew still kills in five on most rolls. Reasoning, not measured: at 63 the five hits
      average exactly 315, and at 62 they average 310; either step crosses the line, and it
      would move the field about twice as far.

## Mew/Machop: the pair is the field at one seed, December 2026

No code change. This records the analysis of the pair after the +5 test was dropped.

- At seed 20261210 the pair is the field: Mew is the lowest body (44.6) and Machop the
  highest (51.5), so the 6.9 spread is their gap. At seed 987654 the ends are Charmander
  (45.0) and Bulbasaur (51.5), and Mew (46.0) and Machop (50.3) have 1.0 and 1.2 points
  of room.
- One point of pair closure lowers Mew 0.09 and lifts Machop 0.09, because the pair is
  132 of 1452 games. The spread therefore grows 0.18. The +5 test closed the pair 5.5
  points (96.6 -> 91.1) and the spread grew 1.0 (6.9 -> 7.9). The arithmetic and the
  measurement agree, so the result is structural, not noise.
- So no pair-only number can close the pair and hold 6.9. A plan must also lower the top
  of the field or move a third body.
- Mew has no smooth positive lever: Psychic aims at 100%, ATK 27 makes 59 (28 makes 60,
  the 315 total with the Berry), HP 290 (295 reads 54.8) and the Berry is another hit.
  Machop's aim is the smooth dial near this pair: about 2.7 field points per point of aim
  on Cross Chop (the Darkness rule paid 93 -> 91.5).
- Ranked options, not started:
  1. Pair tune paid by aim: Psychic-on-Fighting +4 (model ~83%) or +3 (~75%), with Cross
     Chop 91.5 -> ~90.6 or ~90.0. Expected spread 6.5 and ~6.9. The limit is about 22
     points of closure: Mew reaches 42.6 while Bulbasaur (49.5) is the ceiling.
  2. The same at +5 with a 0.4-point aim cut: pair 91/8, spread 6.5/6.9.
  3. Pooled gate: the +5 build already reads 5.9 pooled against 6.2 live. A policy
     choice, not a code change.
  4. Lower Bulbasaur, Squirtle and Oddish, then go to 50/50. The only route to a true even
     pair, and the most expensive.
  5. A Darkness move for Machop at 50 PWR: 66 a hit on Mew, both sides kill in five, the
     coin decides. A clean 50/50, but about 8 points of field cost, and the batch would
     click it in every pair.
- Do not try: Mew's numbers (all cliffs); a one-way Fighting resist on Mew (Mew goes to
  ~100, the pair widens, the field narrows); a 13th body for the 9.1% pair weight (it
  buys 15%); or the ten-hit bar (failed twice).

## Psychic on Fighting at +5 with Cross Chop at 91.1%, December 2026

The safe calibration from the analysis above: the +5 Psychic hit on Machop, paid by a
0.4-point aim cut on Cross Chop (91.5% -> 91.1%), both seeds, full field. The test build
read `?v=73`. Gengar's kit is unchanged.

- Pair, 132 games each way per seed. Seed 987654: Mew 88.6% (117/132), Machop 6.8%
  (9/132). Seed 20261210: Mew 90.2% (119/132), Machop 7.6% (10/132). Pooled: Mew 91.1%
  (481/528), Machop 8.9% (47/528). The pair is the same game for game as the +5-only run:
  no decisive hit fell in the 0.4% aim band, so 0.4 aim does not move this pair.
- Field, 132 battles per foe. Seed 987654: Bulbasaur 51.7, Squirtle 50.8, Machop 49.9,
  Oddish 49.9, Psyduck 48.7, Steelix 46.6, Gengar 46.4, Pikachu 45.7, Vulpix 45.5,
  Mew 45.3, Tyranitar 45.3, Charmander 45.0. Spread 6.7, mean 47.6.
  Seed 20261210: Machop 51.2, Oddish 50.3, Squirtle 50.1, Bulbasaur 49.6, Psyduck 48.2,
  Steelix 47.7, Pikachu 45.6, Gengar 45.5, Vulpix 45.4, Charmander 45.2, Tyranitar 45.2,
  Mew 44.0. Spread 7.2, mean 47.3.
- Against the +5-only run (6.5 and 7.9) the cut bought 0.7 at seed 20261210 and cost 0.2
  at seed 987654. It was 0.3 short of the 1.0 that pair cost at 20261210.
- Against live (6.5 and 6.9) both seeds are wider: 6.7 and 7.2. Mew is the floor at
  20261210 (44.0) and Bulbasaur the top at 987654 (51.7).
- Why 987654 got wider: a Machop miss gives the win to his foe, and Bulbasaur is the top
  there. Bulbasaur went 51.5 -> 51.7 while Mew stayed 45.3 and Charmander 45.0.
- Machop's own rate fell 1.0 (50.9 -> 49.9) and 0.7 (51.9 -> 51.2), so 0.4 aim bought
  1.0 and 0.7 points against the +5-only run. The other ten bodies each moved 0.0 to 0.2,
  all in their Machop cell. Every run read done 1452, heads 726, badFoe 0.
- Verdict: dropped. Seed 20261210 is 0.3 over the 6.9 gate and seed 987654 is 0.2 over
  live, so the build is reverted. The live site stays at `?v=72`, and Gengar's kit is
  unchanged.
- Next step, reasoning only: 0.1 more aim on Cross Chop (91.1 -> ~91.0) covers the last
  0.3 at 20261210, but it lifts Bulbasaur again at 987654. A pair of steps is needed: ~0.1
  more on Cross Chop and ~0.1 on Razor Leaf (Bulbasaur 95.5 -> 95.4) to hold that top.

## Psychic on Fighting at +4 with Cross Chop at 90.7%, December 2026

The next calibration from the analysis: a +4 Psychic hit on Machop, paid by a 0.8-point
aim cut on Cross Chop (91.5% -> 90.7%), plus a 0.3-point Razor Leaf cut on Bulbasaur
(95.5% -> 95.2%) because he was the top at seed 987654. Both seeds, full field. The test
build read `?v=73`. Gengar's kit is unchanged.

- Pair, 132 games each way per seed. Seed 987654: Mew 79.5% (105/132), Machop 13.6%
  (18/132). Seed 20261210: Mew 78.8% (104/132), Machop 15.2% (20/132). Pooled: Mew 79.2%
  (209/264), Machop 14.4% (38/264). The +4 opened the pair 11.4 points (90.2 -> 78.8) at
  20261210, against the +5 build.
- Field, 132 battles per foe. Seed 987654: Bulbasaur 50.9, Squirtle 50.9, Machop 50.2,
  Oddish 49.9, Psyduck 48.8, Steelix 46.8, Gengar 46.6, Pikachu 45.9, Tyranitar 45.5,
  Vulpix 45.5, Charmander 45.2, Mew 44.5. Spread 6.4, mean 47.6.
  Seed 20261210: Machop 51.2, Oddish 50.5, Squirtle 50.2, Bulbasaur 49.4, Psyduck 48.3,
  Steelix 47.8, Gengar 45.7, Pikachu 45.7, Tyranitar 45.7, Vulpix 45.5, Charmander 45.3,
  Mew 43.1. Spread 8.1, mean 47.4.
- Every run read done 1452, heads 726, badFoe 0.
- Against the +5 build (6.7 and 7.2): Mew fell 0.8 (45.3 -> 44.5) and 0.9 (44.0 -> 43.1),
  and Machop went 49.9 -> 50.2 and 51.2 -> 51.2. His pair wins doubled (9 -> 18 and
  10 -> 20), which paid for the 0.8 aim cut and left him where he was. So the cut paid
  for the +4 step and no more. The other ten bodies moved within 0.5 points.
- The Razor Leaf cut took Bulbasaur 51.7 -> 50.9 at seed 987654 and 49.6 -> 49.4 at
  20261210: about 0.8 and 0.2 points of his field rate for 0.3 aim. Seed 987654 fell to
  6.4, which is under live (6.5), because the cut lowered the top faster than Mew fell.
- Verdict: dropped. Seed 20261210 is 8.1 against the 6.9 gate and 1.2 over live, because
  Mew is the floor there (43.1) and Machop the top (51.2), so the spread is the pair gap
  again. The live site stays at `?v=72`, and Gengar's kit is unchanged.
- Next step, reasoning only: the +4 cannot pass at 20261210 without lifting Mew as well as
  cutting Cross Chop. The +5 build was 0.3 short there (7.2), which is about 3 more points
  of pair closure or about 3.3 points of Cross Chop aim (91.1 -> ~90.8). That lifts
  Bulbasaur at 987654 by an estimated 0.2 to 0.3, and the 0.3 Razor Leaf cut measured
  here (0.8) would cover it. That is the smallest pair of steps left: Cross Chop near
  90.8 and Razor Leaf near 95.3, with the +5 Psychic step.

## Psychic on Fighting at +5 with Cross Chop at 90.8%, three seeds, December 2026

The first build to pass the gate. It is the +5 Psychic step with a 0.7-point aim cut on
Cross Chop (91.5% -> 90.8%) and a 0.2-point cut on Razor Leaf (95.5% -> 95.3%), at seeds
987654, 20261210 and 424242, full field. The test build read `?v=73`. Gengar's kit is
unchanged.

- Pair, 132 games each way per seed. Seed 987654: Mew 88.6% (117/132), Machop 6.8%
  (9/132). Seed 20261210: Mew 90.2% (119/132), Machop 7.6% (10/132). Seed 424242: Mew
  93.2% (123/132), Machop 10.6% (14/132). Pooled: Mew 90.7% (359/396), Machop 8.3%
  (33/396). The live build at seed 424242, measured the same day: Mew 98.5% (130/132),
  Machop 3.0% (4/132).
- Field, 132 battles per foe. Seed 987654: Bulbasaur 51.1, Squirtle 50.9, Oddish 49.9,
  Machop 49.8, Psyduck 48.7, Steelix 46.8, Gengar 46.5, Pikachu 45.9, Tyranitar 45.5,
  Vulpix 45.5, Mew 45.3, Charmander 45.2. Spread 5.9, mean 47.6.
  Seed 20261210: Machop 50.6, Oddish 50.5, Squirtle 50.1, Bulbasaur 49.4, Psyduck 48.3,
  Steelix 47.8, Gengar 45.7, Pikachu 45.7, Tyranitar 45.6, Vulpix 45.5, Charmander 45.2,
  Mew 44.0. Spread 6.6, mean 47.4.
  Seed 424242: Oddish 51.1, Squirtle 51.0, Machop 49.7, Charmander 48.4, Bulbasaur 48.1,
  Gengar 47.8, Psyduck 47.6, Vulpix 47.0, Pikachu 46.7, Steelix 45.7, Tyranitar 43.5,
  Mew 42.1. Spread 9.0, mean 47.4.
- Every run read done 1452, heads 726, badFoe 0.
- Both gate seeds beat live: 5.9 against 6.5, and 6.6 against 6.9. The pair did not move
  against the +5 build with the 0.4-point cut (117/9 and 119/10 again): no pair game fell
  in the extra 0.3 points of aim. At seed 987654 the far end is Charmander, so the win
  came from the top: Bulbasaur 51.7 -> 51.1 and Charmander 45.0 -> 45.2.
- Seed 424242 is wide for both builds: the live build reads 8.2 there (Oddish 50.8 and
  Squirtle 50.8 on top, Mew 42.6 at the floor) and the new build 9.0 (Oddish 51.1 on top,
  Mew 42.1). So the 6.9 gate is a two-seed number and seed 424242 sits 1.3 to 2.1 points
  above it on both builds. Over three seeds the mean spread is 7.2 for each build
  (6.5 / 6.9 / 8.2 live, 5.9 / 6.6 / 9.0 new), so this build moves the field no further
  on average and narrows the pair 8.2 points pooled.
- Verdict: shipped at `?v=73`. Gengar's kit is unchanged.
- Next step, reasoning only: the floor at seed 424242 is Mew (42.1) and Tyranitar (43.5)
  on both builds, so that seed's width is a body problem, not the pair. Any later pass
  should read three seeds before it calls a 0.3-point change real, because one seed
  carries 1.3 points of width here.
