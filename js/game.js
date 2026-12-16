'use strict';

(function () {
  // Build version, taken from this script's own ?v= query in index.html
  // (for example js/game.js?v=89). The service worker and every sprite URL use
  // the same number, so saved files always match the page.
  const BUILD_VERSION = (function () {
    const el = document.currentScript || document.querySelector('script[src*="js/game.js"]');
    if (!el || !el.src) return '';
    const match = /[?&]v=([^&]+)/.exec(el.src);
    return match ? decodeURIComponent(match[1]) : '';
  })();

  /* =========================================================
     RULES DATA
     ========================================================= */
  // REAL TYPE CHART + STAB, December 2026. The flat +5 weakness bonus and the -10
  // Metal cut are gone. Hits now use the real Gen 6+ chart on the ten-hit bar:
  // x2 for a weakness, x0.5 for a resistance, and x1.5 when the move shares the
  // user's type (STAB). The old five-hit chart had a single type chain; this table
  // follows docs/reference/pokemondb-types.md for the types in this game.
  // 0x immunities are left out for now: the batch always clicks the strongest move,
  // so Psychic on Darkness and Lightning on Ground are neutral here instead of 0x.
  const STAB = 1.5;
  // CRITICAL HITS, December 2026. Each landed regular move has a 5% chance to deal
  // x1.5 damage. The crit roll comes after the accuracy check, so a miss cannot crit,
  // and Squirtle's special never crits because it only leaves the foe on 1 HP. Flat
  // ability numbers stay after the crit multiplier, the same way they sit after STAB
  // and the chart.
  const CRIT_CHANCE = 0.05;
  const CRIT_MULT = 1.5;
  // STATUS AND STAT STAGES, December 2026. A landed regular move adds its type's
  // effect: Fire and Water moves can burn (12%), Lightning and Metal moves can
  // paralyze (10%), Grass, Psychic and Darkness moves can put the foe to sleep
  // (6%), and Fighting and Colorless moves always add one ATK stage (+10%, up to
  // +30%). The chances differ because the effects differ in size. One status at a
  // time: a new status does not replace an old one. Burn and paralysis last until
  // the battle ends; sleep skips one turn and then wakes. Like crits, the roll
  // comes after the accuracy check and Squirtle's special never adds an effect.
  // Ground, Ice, Ghost and Fairy moves add no status or stat stage.
  const BURN_CHANCE = 0.12;
  const PARA_CHANCE = 0.1;
  const SLEEP_CHANCE = 0.06;
  const BURN_DMG = 5;
  const PARA_SKIP = 0.25;
  const ATK_STAGE_STEP = 0.1;
  const ATK_STAGE_MAX = 3;
  const TYPE_EFFECT = {
    Fire: 'burn',
    Water: 'burn',
    Lightning: 'para',
    Metal: 'para',
    Grass: 'sleep',
    Psychic: 'sleep',
    Darkness: 'sleep',
    Fighting: 'stage',
    Colorless: 'stage'
  };
  // Outer key is the move's type, inner key is the defender's type. Only entries
  // that differ from 1 are listed. Colorless = Normal, Lightning = Electric,
  // Darkness = Dark, Metal = Steel. Ground joined the chart in December 2026 with
  // Sandshrew: 2x on Fire, Lightning and Metal; 0.5x on Grass; Water and Grass hit
  // Ground for 2x. Lightning on Ground stays neutral because 0x immunities are off.
  // Ice joined the chart in December 2026 with Snorunt: 2x on Grass and Ground;
  // 0.5x on Fire, Water, Ice and Metal; Fire, Fighting and Metal hit Ice for 2x and
  // Ice resists Ice for 0.5x. Flying and Dragon are left out until a body has
  // those types. Ghost joined in December 2026 with Misdreavus: 2x on Psychic and
  // Ghost, 0.5x on Darkness; Darkness hits Ghost for 2x and Ghost hits Ghost for 2x.
  // Poison and Bug, which Ghost resists, have no bodies yet; 0x immunities stay
  // off, so Colorless and Fighting on Ghost and Ghost on Colorless are neutral.
  // Fairy joined in December 2026 with Snubbull: 2x on Fighting and Darkness,
  // 0.5x on Fire and Metal; Metal hits Fairy for 2x, and Fighting and Darkness
  // hit Fairy for 0.5x. Poison, Bug and Dragon, which Fairy interacts with in
  // the real chart, have no bodies yet; 0x immunities stay off, so Dragon on
  // Fairy is neutral.
  const TYPE_CHART = {
    Colorless: { Metal: 0.5 },
    Fire: { Grass: 2, Ice: 2, Metal: 2, Fire: 0.5, Water: 0.5, Dragon: 0.5 },
    Water: { Fire: 2, Ground: 2, Water: 0.5, Grass: 0.5, Dragon: 0.5 },
    Lightning: { Water: 2, Grass: 0.5, Lightning: 0.5, Dragon: 0.5 },
    Grass: { Water: 2, Ground: 2, Fire: 0.5, Grass: 0.5, Metal: 0.5, Dragon: 0.5 },
    Fighting: { Colorless: 2, Ice: 2, Darkness: 2, Metal: 2, Psychic: 0.5, Fairy: 0.5 },
    Psychic: { Fighting: 2, Psychic: 0.5, Metal: 0.5 },
    Darkness: { Psychic: 2, Ghost: 2, Fighting: 0.5, Darkness: 0.5, Fairy: 0.5 },
    Ghost: { Psychic: 2, Ghost: 2, Darkness: 0.5 },
    Metal: { Ice: 2, Fire: 0.5, Water: 0.5, Lightning: 0.5, Metal: 0.5, Fairy: 2 },
    Ground: { Fire: 2, Lightning: 2, Metal: 2, Grass: 0.5 },
    Ice: { Grass: 2, Ground: 2, Fire: 0.5, Water: 0.5, Ice: 0.5, Metal: 0.5 },
    Dragon: { Dragon: 2, Metal: 0.5 },
    Fairy: { Fighting: 2, Darkness: 2, Fire: 0.5, Metal: 0.5 }
  };

  /* =========================================================
     ABILITIES AND HELD ITEMS
     ========================================================= */
  // One ability and one held item per Pokémon, from the easy half of the table in
  // docs/reference/abilities.md. Every effect is one number, sized on the five-hit
  // field; the ten-hit pass keeps the same numbers. Three abilities stand in for a
  // real one that needs a rule we do not have (status reactions, contact, move
  // disable, weather, a one-use save), and
  // the log names what fired, so the screen never hides a rule.
  //
  // Flash Fire is still in the table but no Pokémon carries it now: the field pass
  // moved Vulpix to Blaze, because only Charmander deals Fire damage to him, so nine
  // of his ten pairs got nothing from the charge. Analytic was 5 when the kits landed
  // and that read high on its three holders, so it is 4.
  //
  // The one-use saves (Sturdy, Focus Band) are NOT here. The first field run put
  // them in and the spread went from about 4 points to 36: one more turn on a
  // five-hit body decides a pair on its own, which is the warning at the end of
  // docs/reference/abilities.md. No Guard went for the same reason, because a 94%
  // move that always lands is a whole hit over four turns.
  const ABILITIES = {
    blaze: { name: 'Blaze', text: 'Fire moves +10 under 30% HP', boost: { type: 'Fire', amount: 10, lowHp: true } },
    torrent: { name: 'Torrent', text: 'Water moves +10 under 30% HP', boost: { type: 'Water', amount: 10, lowHp: true } },
    overgrow: { name: 'Overgrow', text: 'Grass moves +10 under 30% HP', boost: { type: 'Grass', amount: 10, lowHp: true } },
    flashFire: { name: 'Flash Fire', text: 'Fire moves +10 after a Fire hit', boost: { type: 'Fire', amount: 10, afterFire: true } },
    heatproof: { name: 'Heatproof', text: 'Takes 10 less from Fire', cut: { type: 'Fire', amount: 10 } },
    analytic: { name: 'Analytic', text: '+4 DMG when it moves second', second: 4 }
  };

  // Leftovers heals every turn. The berry fires once, under half HP. On the ten-hit
  // bar the berry is 50, about the same share of a bar as 25 of the five-hit bar.
  // Leftovers stays 5: a turn heal is paid twice as often over ten turns.
  const ITEMS = {
    leftovers: { name: 'Leftovers', text: 'Heals 5 HP each turn', heal: 5 },
    sitrus: { name: 'Sitrus Berry', text: 'Heals 50 HP once, under half HP', heal: 50, below: 0.5 }
  };

  // The "in a pinch" trio and Flash Fire check this share of the bar.
  const LOW_HP = 0.3;

  // TEN-HIT BAR + REAL CHART + STAB, December 2026. Every bar stays 550 HP with
  // Sitrus Berry (50 once, at half) or 555 HP with Leftovers (5 a turn). At ?v=75
  // the bars were top of the 10-hit band at 60 base DMG. On this pass every best
  // move is still 60 base DMG, then STAB x1.5 makes 90 before the chart: 7 hits at
  // neutral, 4 at 2x and 14 at 0.5x, items counted. Abilities keep their flat +10,
  // +4 and -10 numbers after the multipliers.
  // The real Gen 6+ chart replaces the old flat +5 weakness bonus and -10 Metal
  // cut; the old rules stay in git. Steelix goes ATK 24 -> 48 so he can beat the
  // two Darkness bodies: his Metal moves are resisted by Fire, Water and Lightning,
  // and the real chart makes him weak to Fire and Fighting. All twelve best-move
  // aims are retuned. Gengar keeps his kit: type, ATK, moves, ability, item and
  // art. Only his aim turns with the field (Dark Pulse 99% -> 91.5%); his bar stays
  // 550. At 132 battles per foe the field spreads read 4.8 / 5.2 / 4.0 at seeds
  // 987654 / 20261210 / 424242 (mean 4.7). Gengar reads 46.8 / 48.5 / 47.1.
  // CRITICAL HITS, December 2026: each landed regular move has a 5% chance for x1.5
  // damage (CRIT_CHANCE / CRIT_MULT above). Bars, stats, kits and aims stay as they
  // were at ?v=76. At 132 battles per foe the field spreads read 4.9 / 4.7 / 5.3
  // (mean 5.0); Gengar reads 47.2 / 48.0 / 45.9. The batch counted 29,395 crits in
  // 589,257 landed regular attacks (4.99%).
  // STATUS AND STAT STAGES, December 2026: each landed regular move can add its
  // type's effect (BURN_CHANCE / PARA_CHANCE / SLEEP_CHANCE and TYPE_EFFECT above),
  // and each landed Fighting or Colorless move adds one ATK stage (+10%, up to
  // +30%). One status at a time; burn and paralysis last the battle, sleep skips
  // one turn. Gengar keeps his kit: type, ATK, moves, ability, item and art; only
  // his aim moves, Dark Pulse 91.5% -> 90.5%. All aims are retuned for the new
  // effects: Flame Burst 87.3 -> 87.8%, Aqua Tail 98.7 -> 94.5% (Squirtle), Cross
  // Chop 82.8 -> 82%, Psychic 95.3 -> 95%, Thunderbolt 85.6 -> 83.5%, Razor Leaf
  // 89.4 -> 88.8% (Bulbasaur) and 90.5 -> 89.5% (Oddish), Crunch 92.7 -> 91.5%,
  // Fire Spin 86.5 -> 87.5%, Aqua Tail 95.2 -> 96% (Psyduck), Dark Pulse 91.5 ->
  // 90.5%. Steelix Iron Tail stays 100%. At 132 battles per foe the field spreads
  // read 5.5 / 5.1 / 5.1 at seeds 987654 / 20261210 / 424242 (mean 5.2); Gengar
  // reads 49.5 / 48.5 / 48.6. The batch counted 15,522 burns (60,789 burn ticks),
  // 6,979 paralysis (7,379 skipped turns), 14,139 sleeps (14,033 skipped turns) and
  // 24,797 ATK stages; crits stayed 4.99% in 579,422 landed regular attacks.
  // GROUND TYPE, December 2026: the first missing type joins the chart with
  // Sandshrew (#27). Ground moves hit Fire, Lightning and Metal for 2x and Grass
  // for 0.5x; Water and Grass hit Ground for 2x. Lightning on Ground stays neutral
  // while 0x immunities are off. Ground moves add no status or stat stage. Pikachu
  // gains his first real weakness: his card label and battle HUD list Weak: Ground
  // x2. Sandshrew has 550 HP, ATK 29, Analytic (stand-in for Sand Veil), Sitrus
  // Berry, and Earthquake 50 at 91.4%. Steelix takes 2x from Ground and Iron Tail
  // is already at 100%, so his HP goes 555 -> 590 (still a 7-hit body at 90 neutral
  // STAB DMG). Every best-move aim is retuned for the new bodies and pairs: Flame
  // Burst 87.8 -> 92.3%, Aqua Tail 94.5 -> 85.7% (Squirtle), Cross Chop 82 -> 80.8%,
  // Psychic 95 -> 91.6%, Thunderbolt 83.5 -> 86.2%, Razor Leaf 88.8 -> 80.2%
  // (Bulbasaur) and 89.5 -> 79.4% (Oddish), Crunch 91.5 -> 89.2%, Fire Spin 87.5 ->
  // 92.3%, Aqua Tail 96 -> 87.9% (Psyduck), Dark Pulse 90.5 -> 88.1%. Steelix Iron
  // Tail stays 100%; Sandshrew Earthquake starts at 91.4%. Gengar keeps his kit:
  // type, ATK, moves, ability, item and art; only his aim moves (90.5% -> 88.1%).
  // At 132 battles per foe the field spreads read 6.0 / 4.8 / 5.6 at seeds 987654 /
  // 20261210 / 424242 (mean 5.5), under the 6.9 gate at both gate seeds; Gengar
  // reads 48.2 / 46.1 / 45.4 (mean 46.6), Steelix 44.0 / 45.3 / 45.0, Pikachu 48.9 /
  // 48.5 / 50.4 and Sandshrew 48.8 / 48.2 / 49.0. Pikachu vs Sandshrew pooled over
  // three seeds: 2.4% (19/792). Pairs over 20 points from even, pooled both sides:
  // 43 of 78, against 37 of 66 at ?v=78. The batch counted 16,656 burns (64,904
  // ticks), 7,800 paralysis (8,500 skips), 14,826 sleeps (14,723 skips) and 27,429
  // ATK stages; crits were 4.96% in 665,961 landed regular attacks.
  // ICE TYPE, December 2026: the second missing type joins the chart with Glalie
  // (#362). Ice moves hit Grass and Ground for 2x and Fire, Water, Ice and Metal
  // for 0.5x; Fire, Fighting and Metal hit Ice for 2x and Ice resists Ice for 0.5x.
  // The real chart also gives Ice 2x on Flying and Dragon, but no body has those
  // types yet, so those entries wait. Ice moves add no status or stat stage. Glalie
  // has 550 HP, ATK 48, Analytic (stand-in for Inner Focus), Sitrus Berry, and
  // Blizzard 50 at 99%. ATK 29, the standard body, read about 42% even near 100%
  // aim because Fire, Water, Metal and Ice resist Ice and three types hit it for
  // 2x; ATK 48 matches Steelix's high attack and lifts Blizzard to 67 base (100.5
  // neutral STAB): 6 hits on a 550/berry bar at mean, 12 at 0.5x and 3 at 2x. Every
  // best-move aim is retuned: Flame Burst 92.3 -> 88%, Aqua Tail 85.7 -> 78.9%
  // (Squirtle), Cross Chop 80.8 -> 77.6%, Psychic 91.6 -> 92.1%, Thunderbolt 86.2 ->
  // 88%, Razor Leaf 80.2 -> 84.8% (Bulbasaur) and 79.4 -> 85.1% (Oddish), Crunch
  // 89.2 -> 90.8%, Iron Tail 100 -> 97.3%, Fire Spin 92.3 -> 87.5%, Aqua Tail 87.9
  // -> 79.9% (Psyduck), Dark Pulse 88.1 -> 89.9%, Earthquake 91.4 -> 96.4%. Gengar
  // keeps his kit: type, ATK, moves, ability, item and art; only his aim moves
  // (88.1% -> 89.9%). At 132 battles per foe the field spreads read 3.9 / 3.8 / 2.6
  // at seeds 987654 / 20261210 / 424242 (mean 3.4), under the 6.9 gate at both gate
  // seeds; Gengar reads 48.6 / 49.9 / 47.8 (mean 48.8), Steelix 48.0 / 49.1 / 49.2,
  // Pikachu 49.9 / 48.9 / 49.1, Sandshrew 47.4 / 49.4 / 49.0 and Glalie 48.8 / 49.5
  // / 49.0. The batch counted 17,521 burns (69,676 ticks), 8,038 paralysis (8,719
  // skips), 16,015 sleeps (15,915 skips) and 29,570 ATK stages; crits were 4.97% in
  // 760,192 landed regular attacks. Pikachu vs Sandshrew pooled over three seeds:
  // 1.4% (11/792); Pikachu vs Squirtle 99.7% (790/792); Charmander vs Glalie 100%
  // and Bulbasaur vs Glalie 0.3%. Pairs over 20 points from even, pooled both
  // sides: 64 of 91 (existing 13-body pairs 51 of 78), against 43 of 78 at ?v=82.
  // GHOST TYPE, December 2026: the third missing type joins the chart with
  // Mismagius (#429). Ghost moves hit Psychic and Ghost for 2x and Darkness for
  // 0.5x; Darkness hits Ghost for 2x and Ghost hits Ghost for 2x. Poison and Bug,
  // which Ghost resists, have no bodies yet, and 0x immunities stay off, so
  // Colorless and Fighting on Ghost and Ghost on Colorless are neutral. Ghost moves
  // add no status or stat stage. Mismagius has 550 HP, ATK 29, Analytic (stand-in
  // for Levitate), Sitrus Berry, and Hex 50 at 97.6%. Level with the standard body,
  // Hex makes 60 base (90 neutral STAB). Every best-move aim is retuned: Flame
  // Burst 88 -> 89.5%, Aqua Tail 78.9 -> 82.3% (Squirtle), Cross Chop 77.6 -> 81%,
  // Psychic 92.1 -> 96.7%, Thunderbolt 88 -> 88.7%, Razor Leaf 84.8 -> 88.1%
  // (Bulbasaur) and 85.1 -> 88.4% (Oddish), Crunch 90.8 -> 88.8%, Iron Tail 97.3 ->
  // 91.5%, Fire Spin 87.5 -> 89.9%, Aqua Tail 79.9 -> 85.3% (Psyduck), Dark Pulse
  // 89.9 -> 88.2%, Earthquake 96.4 -> 97.6%, Blizzard 99 -> 95.3%. Gengar keeps his
  // kit: type, ATK, moves, ability, item and art; only his aim moves (89.9% ->
  // 88.2%). At 132 battles per foe the field spreads read 2.5 / 3.5 / 2.7 at seeds
  // 987654 / 20261210 / 424242 (mean 2.9), under the 6.9 gate at both gate seeds;
  // Gengar reads 48.9 / 48.1 / 48.4, Mismagius 47.4 / 50.6 / 49.7, Mew 49.1 / 47.6
  // / 49.1, Tyranitar 48.2 / 48.4 / 47.7, Steelix 48.6 / 47.8 / 48.9 and Glalie
  // 46.8 / 48.3 / 47.5. The batch counted 19,078 burns (74,324 ticks), 8,706
  // paralysis (9,275 skips), 17,123 sleeps (17,003 skips) and 32,058 ATK stages;
  // crits were 5.02% in 880,592 landed regular attacks. Pikachu vs Sandshrew pooled
  // over three seeds: 1.3% (10/792); Pikachu vs Squirtle 100% (792/792); Mismagius
  // vs Mew 99.6% (789/792), Mismagius vs Gengar and Tyranitar 0% (0/792), Mismagius
  // vs Steelix 14.1% (112/792). Pairs over 20 points from even, pooled both sides:
  // 67 of 105 (existing 14-body pairs 59 of 91, Mismagius 8 of 14), against 64 of
  // 91 at ?v=83.
  // BASIC FORMS, December 2026: the two bodies added for Ice and Ghost move to the
  // base of their lines. Snorunt (#361) replaces Glalie (#362) and Misdreavus (#200)
  // replaces Mismagius (#429), so every added body is a basic form and the
  // evolutions come later. Type, HP, ATK, moves, ability, item and aim stay the same
  // for both, so the rules and aims match ?v=84 and the 12 other bodies read the same
  // at each seed. The batch seeds each pick's stream with the pick name length, so
  // the two renamed bodies draw fresh rolls: spreads 1.7 / 1.9 / 2.2 at seeds 987654
  // / 20261210 / 424242 (mean 1.9), under the 6.9 gate at both gate seeds. Snorunt
  // reads 48.5 / 48.3 / 48.3, Misdreavus 48.5 / 47.8 / 48.7 and Gengar 48.9 / 48.1 /
  // 48.4. Gengar's kit stays as it is; aims are unchanged.
  // FAIRY TYPE, December 2026: the fourth and last missing type joins the chart
  // with Snubbull (#209), the basic form of its line. Fairy moves hit Fighting
  // and Darkness for 2x and Fire and Metal for 0.5x; Metal hits Fairy for 2x,
  // and Fighting and Darkness hit Fairy for 0.5x. Poison, Bug and Dragon, which
  // Fairy interacts with in the real chart, have no bodies yet, and 0x
  // immunities stay off, so Dragon on Fairy is neutral. Fairy moves add no
  // status or stat stage. Snubbull has 550 HP, ATK 29, Analytic (stand-in for
  // Intimidate), Sitrus Berry, Fake Out 25 (Colorless, priority 1), Headbutt 35
  // (Colorless), Fairy Wind 35 (Fairy) and Play Rough 50 (Fairy) at 97%.
  // Every best-move aim is retuned: Flame Burst 89.5 -> 85.7%, Aqua Tail 82.3 ->
  // 87.9% (Squirtle), Cross Chop 81 -> 83.7%, Psychic 96.7 -> 96.4%,
  // Thunderbolt 88.7 -> 89%, Razor Leaf 88.1 -> 90% (Bulbasaur) and 88.4 ->
  // 90.1% (Oddish), Crunch 88.8 -> 91.8%, Iron Tail 91.5 -> 86.1%, Fire Spin
  // 89.9 -> 85.9%, Aqua Tail 85.3 -> 89.8% (Psyduck), Dark Pulse 88.2 -> 90.4%,
  // Earthquake 97.6 -> 99.2%, Blizzard 95.3 -> 94.3%, Hex 97.6 -> 98%, and
  // Play Rough starts at 97%. Gengar keeps his kit: type, ATK, moves, ability,
  // item and art; only his aim moves (88.2% -> 90.4%). At 132 battles per foe
  // the field spreads read 3.7 / 2.3 / 2.8 at seeds 987654 / 20261210 / 424242
  // (mean 2.9), under the 6.9 gate at both gate seeds; Gengar reads 48.1 / 47.5
  // / 49.3, Misdreavus 50.7 / 48.7 / 49.2, Mew 49.8 / 48.2 / 48.5, Steelix 47.8
  // / 48.9 / 48.7, Snorunt 47.5 / 48.4 / 48.9 and Snubbull 49.0 / 48.5 / 48.1.
  // The batch counted 20,666 burns (80,009 ticks), 9,002 paralysis (9,503
  // skips), 18,559 sleeps (18,436 skips) and 34,250 ATK stages; crits were
  // 4.98% in 1,010,994 landed regular attacks. Snubbull vs Machop, Gengar and
  // Tyranitar 100% (792/792 each), Snubbull vs Steelix and Vulpix 0% (0/792),
  // Snubbull vs Charmander 0.1% (1/792); Pikachu vs Sandshrew 1.0% (8/792) and
  // Pikachu vs Squirtle 99.5% (788/792). Pairs over 20 points from even, pooled
  // both sides: 76 of 120 (existing 15-body pairs 68 of 105, Snubbull 8 of 15),
  // against 67 of 105 at ?v=85.
  // PAIR PASS, December 2026: the first pass on the lopsided pairs, with HP, ATK
  // and aim only. No HP or ATK value changes; every best-move aim is retuned and
  // Gengar's kit stays as it is (type, ATK 28, HP 550, moves, ability, item, art,
  // Dark Pulse 90.4%). The 56 unequal-multiplier (type-locked) pairs all sit over
  // 40 points from even and stay there: a 2x STAB hit is 3x neutral (4 hits on
  // the bar) and a 0.5x STAB hit is 0.75x neutral (14 hits), so HP, ATK and aim
  // do not move them (Snubbull vs Machop, Gengar and Tyranitar stay 100%,
  // Pikachu vs Squirtle 99.5%, Snubbull vs Steelix and Vulpix 0%). Aim retuning
  // for the 64 equal-multiplier pairs fixed 8 of the 20 that sat over 20 points
  // from even: Vulpix vs Misdreavus 22.0 -> 16.2, Machop vs Sandshrew 25.1 ->
  // 19.7, Squirtle vs Psyduck 21.6 -> 16.5, Psyduck vs Misdreavus 22.5 -> 18.1,
  // Tyranitar vs Steelix 21.5 -> 17.7, Machop vs Misdreavus 22.7 -> 19.3,
  // Charmander vs Misdreavus 23.2 -> 19.8 and Gengar vs Snorunt 22.2 -> 19.2
  // (pooled both sides over three seeds). The cost is field spread: 5.5 / 4.3 /
  // 4.8 at seeds 987654 / 20261210 / 424242 (mean 4.9), both gate seeds under
  // 6.9; the mean spread at ?v=86 was 2.9. Aims: Flame Burst 85.7 -> 88.1%, Aqua
  // Tail 87.9 -> 88.3% (Squirtle) and 89.8 -> 91.6% (Psyduck), Cross Chop 83.7
  // -> 86%, Psychic 96.4 -> 96.3%, Thunderbolt 89 -> 89.5%, Razor Leaf 90 ->
  // 89.7% (Bulbasaur) and 90.1 -> 90.4% (Oddish), Crunch 91.8 -> 91%, Iron Tail
  // 86.1 -> 83.1%, Fire Spin 85.9 -> 88.8%, Earthquake 99.2 -> 98.1%, Blizzard
  // 94.3 -> 93%, Hex 98 -> 97.7%, Play Rough 97 -> 97.9%; Dark Pulse stays
  // 90.4%. At 132 battles per foe Gengar reads 48.2 / 47.0 / 49.4 (mean 48.2);
  // pairs over 20 points from even, pooled both sides: 68 of 120, against 76 of
  // 120 at ?v=86 (equal-multiplier pairs 12 of 64, against 20 of 64; all pairs
  // over 40 points: 56, against 55, all type-locked). The batch counted 20,842
  // burns (79,879 ticks), 8,921 paralysis (9,354 skips), 18,524 sleeps (18,398
  // skips) and 34,331 ATK stages; crits were 4.99% in 1,011,403 landed regular
  // attacks. All 48 logs read done 1980, heads 990, badFoe 0.
  // PAIR PASS RETUNE, December 2026: the ?v=87 pass raised the field mean
  // spread to 4.9 and widened pairs. This retune starts from the ?v=86 aims and
  // moves five best-move aims only: Flame Burst 85.7 -> 87.5%, Psychic 96.4 ->
  // 95.7%, Iron Tail 86.1 -> 86.0%, Fire Spin 85.9 -> 87.2% and Blizzard 94.3 ->
  // 93.1%. No HP or ATK value changes; Gengar's kit stays type, ATK 28, HP 550,
  // moves, ability, item and art, and his aim stays 90.4%. Field spreads read
  // 4.4 / 3.5 / 2.7 at seeds 987654 / 20261210 / 424242 (mean 3.5), under the
  // 6.9 gate at both gate seeds; Gengar reads 48.0 / 47.0 / 49.0 (mean 48.0). No
  // pair gets wider in the field: 30 pairs get narrower and two equal-multiplier
  // pairs move under 20 points from even, Vulpix vs Misdreavus 22.0 -> 19.7 and
  // Gengar vs Snorunt 22.2 -> 19.4 (pooled both sides over three seeds). Pairs
  // over 20 points from even: 74 of 120, against 76 of 120 at ?v=86 (equal-
  // multiplier pairs 18 of 64, against 20 of 64; over 15: 26, same as ?v=86;
  // over 40: 55, same as ?v=86). All 64 equal-multiplier pairs sit at 31.1
  // points or under; one is over 30 (Squirtle 18.9% vs Mew 31.1%). The 56
  // unequal-multiplier (type-locked) pairs do not move with HP, ATK and aim; 55
  // of them sit over 40 points from even. The batch counted 20,741 burns (79,972
  // ticks), 8,989 paralysis (9,476 skips), 18,542 sleeps (18,420 skips) and
  // 34,254 ATK stages; crits were 4.98% in 1,010,985 landed regular attacks.
  // PAIR PASS REVERT, December 2026: a high-sample true-odds check of the ?v=88
  // aims (exact game logic, 50,000 battles per side per pair, 200,000 games per
  // pair) found four pairs wider than ?v=86: Charmander vs Machop 50.4 -> 53.6%
  // (dev 0.4 -> 3.6), Machop vs Vulpix 49.4 -> 47.2% (dev 0.6 -> 2.8), Machop vs
  // Snorunt 93.75 -> 94.05% (dev 43.75 -> 44.05) and Charmander vs Vulpix 49.4 ->
  // 50.8% (dev 0.6 -> 0.8). A second seed at 100,000 battles per side confirmed
  // them (+3.22, +2.26, +0.29, +0.22). The ?v=88 field sample hid these widenings.
  // ?v=89 returns every best-move aim to the ?v=86 values: Flame Burst 85.7%,
  // Aqua Tail 87.9% (Squirtle) and 89.8% (Psyduck), Cross Chop 83.7%, Psychic
  // 96.4%, Thunderbolt 89%, Razor Leaf 90% (Bulbasaur) and 90.1% (Oddish), Crunch
  // 91.8%, Iron Tail 86.1%, Fire Spin 85.9%, Dark Pulse 90.4%, Earthquake 99.2%,
  // Blizzard 94.3%, Hex 98%, Play Rough 97%. No HP or ATK value changes; Gengar's
  // kit stays type, ATK 28, HP 550, moves, ability, item, art, and his aim stays
  // 90.4%. The field and true odds match ?v=86: spreads 3.7 / 2.3 / 2.8 (mean
  // 2.9), pairs over 20 points from even 76 of 120 (equal-multiplier pairs 20 of
  // 64), total deviation 3605.4; true-odds total deviation 3591.5 and body mean
  // spread 2.55.
  const ROSTER = {
    charmander: {
      id: 'charmander',
      name: 'Charmander',
      dex: 4,
      type: 'Fire',
      portraitBg: 'linear-gradient(145deg, #fff4e6, #ffd3a1)',
      ability: 'blaze',
      item: 'sitrus',
      // Cushion HP: 290 is 10 points clear of five 60-damage hits (300), so a small
      // stat change cannot flip a pair by one hit.
      // ATK 30 -> 29 makes his best move 59, so five hits are 295 against a 290 HP
      // bar: the fifth hit still kills, but a low roll no longer can. That step cost
      // him more than one, so Flame Burst is a little more accurate (92% -> 95%),
      // which puts about two points back without a whole DMG step. The field pass then
      // took the aim to 98%, to lift the bottom of the field.
      // The AI weakness fix then made every Water foe pick Aqua Tail, and he fell to
      // 44.5%. One more point of aim took him to 45.0%; the smaller Water hit on Fire
      // below carries the rest of the step.
      maxHp: 550,
      attack: 29,
      moves: [
        { name: 'Ember', type: 'Fire', power: 35, accuracy: 1 },
        { name: 'Scratch', type: 'Colorless', power: 30, accuracy: 1 },
        { name: 'Flame Burst', type: 'Fire', power: 50, accuracy: 0.857 },
        { name: 'Quick Strike', type: 'Colorless', power: 25, accuracy: 1, priority: 1 }
      ]
    },
    squirtle: {
      id: 'squirtle',
      name: 'Squirtle',
      dex: 7,
      artMargin: true,
      type: 'Water',
      portraitBg: 'linear-gradient(145deg, #eaf8ff, #b6e4fb)',
      ability: 'torrent',
      item: 'leftovers',
      // HP 242, not the 290 of the other six. The special always strikes first, so it
      // always wins the turn that decides a five-hit race: at 290 HP he won 75.3% of his
      // games, at 245 HP 59.5%, at 240 HP 46.0%. 242 is the midpoint. HP is a steep lever
      // for him because four foe hits are worth about 240. His best move makes 60 DMG.
      maxHp: 555,
      attack: 24,
      moves: [
        { name: 'Water Gun', type: 'Water', power: 35, accuracy: 1 },
        { name: 'Tackle', type: 'Colorless', power: 30, accuracy: 1 },
        // The status pass lets Water moves burn, and a burn finishes a foe left on
        // 1 HP by Watermageddon at the end of the turn. All aims are retuned for the
        // new effects; Aqua Tail went 98.7% -> 94.5%.
        { name: 'Aqua Tail', type: 'Water', power: 52, accuracy: 0.879 },
        { name: 'Aqua Jet', type: 'Water', power: 25, accuracy: 1, priority: 1 }
      ],
      // Special: unlocks when the foe drops below 25% of its HP and always leaves
      // the foe on 1 HP. On the five-hit bar the rule was 1.9x his strongest move
      // (114 against a 290 bar). On the doubled bar that made 114 against a 145
      // unlock and only wounded: Squirtle read 18% at 1.9x and 59% at 3.5x with no
      // middle. The 1-HP rule cannot win a fight from a full bar and no HP or DMG
      // step turns it into a kill: at 25% it takes the last 24% of the bar, at 5%
      // it takes the last 4%. The cannons still strike first (priority 2), so the
      // special lands before the foe's move; the cost is the turn and the hit the
      // foe then takes. A foe left on 1 HP also gets its pinch ability for that
      // last hit.
      special: {
        name: 'Watermageddon',
        type: 'Water',
        megaName: 'Mega Blastoise',
        leaveHp: 1,
        unlockBelow: 0.25
      }
    },
    machop: {
      id: 'machop',
      name: 'Machop',
      dex: 66,
      type: 'Fighting',
      portraitBg: 'linear-gradient(145deg, #eef2f8, #b3bfd3)',
      // A stand-in for Guts, which needs a status condition. No Guard was tried first
      // and it is far too strong here: see the note on ABILITIES.
      ability: 'analytic',
      item: 'sitrus',
      // Has no Psychic move, so he can never land a weakness hit. He has
      // good bulk, but no more than the starters, or he wins by stats alone.
      // ATK 28 and ATK 29 both give +10 DMG, so ATK 28 -> 30 is the next real step:
      // +11, and Cross Chop makes 61. He was the low one at 52.8%.
      // Cushion HP: 290 is 10 points clear of five 60-damage hits (300), so a small
      // stat change cannot flip a pair by one hit. Cross Chop's aim went 92% -> 93% in
      // the field pass, which is a small lift rather than a whole DMG step.
      // The 12-Pokémon pass put him at 51.4%, second of twelve, so his aim went one point
      // down to 93% and he reads 49.7%.
      // The old weakness pass then gave Darkness a +5 Fighting weakness,
      // and that is a whole hit on Tyranitar and Gengar: he went 49.0 -> 54.2 at seed
      // 987654 and the field spread 6.7 -> 9.9. Cross Chop pays for it at 91.5%: the
      // type rule stays on the card and the field comes back. One point of aim is about
      // 2.7 points of rate, so 1.5 points is the step that fits the +5.
      maxHp: 550,
      attack: 30,
      moves: [
        { name: 'Karate Chop', type: 'Fighting', power: 40, accuracy: 1 },
        { name: 'Mega Punch', type: 'Colorless', power: 35, accuracy: 0.95 },
        { name: 'Cross Chop', type: 'Fighting', power: 50, accuracy: 0.837 },
        { name: 'Mach Punch', type: 'Fighting', power: 25, accuracy: 1, priority: 1 }
      ]
    },
    mew: {
      id: 'mew',
      name: 'Mew',
      dex: 151,
      type: 'Psychic',
      portraitBg: 'linear-gradient(145deg, #fff0f6, #f4b6d0)',
      // Analytic is a stand-in: Mew's real Synchronize needs status conditions.
      ability: 'analytic',
      item: 'sitrus',
      // The only one who can hit Machop's weakness. He had the lowest win
      // rate, so Psychic is a little more accurate (88% -> 95%).
      // Cushion HP: 290 is 10 points clear of five 60-damage hits (300), so a small
      // stat change cannot flip a pair by one hit.
      // ATK 30 -> 27 is -1 DMG a hit, so his best move now makes 58. He won 61.0%
      // at ATK 30, where five hits of 59 are 295 against a 290 HP bar. Five hits of
      // 58 are exactly 290, so the five-hit kill is a coin toss and he fell to 46.0%.
      // ATK 24 was tried too: it drops him to 40.3%, because five hits of 57 fall
      // short and he needs six. Psychic moved up in aim to put the miss back.
      // ATK 28 was tried as a small step back up (58 -> 59 DMG) and it is too far:
      // five hits of 59 are 295 against the 290 HP bar, so the five-hit kill stops
      // being a coin toss and he jumped to 57.6%. ATK stays at 27.
      // HP 295 was tried and dropped on the old field: five 58-damage hits are 290, so
      // 295 turns that kill from a coin toss into six hits for the foes who sit at 58.
      // Mew went 47.6% -> 53.1%, but he is a foe for the rest and Steelix fell 47.4% ->
      // 45.2%, and the spread went 8.9 -> 9.5. The kits put Mew at 44.6%, the bottom of the
      // eleven, so HP 295 was tried again on the new field: he went to 54.8%, which is the
      // same one-hit cliff, and it is the top of the field. HP stays at 290. His body is on
      // that cliff on every side, so the smaller lever is his held item: the Berry took him
      // to 54.4% too, because 25 HP at half a bar is another hit of body.
      // Psychic is the aim lever that can be spent the other way: at 100% it was the top
      // of the field, so it comes back to 98.5%.
      // Confusion and Pound never fire, because the batch always plays Psychic: at 50%
      // accuracy Confusion changed nothing at all. So Psychic is the lever: 49 at 100%
      // left him at 47.7%, and 50 at 98% makes 59 DMG with a 2% miss, which took him
      // to 51.3% and the spread 8.9 -> 7.1. The foe's special then took him to 46.3%,
      // so the aim went one step to 99%: 49.0%. One point of aim is about 2.7 points
      // of rate on this build, so the field pass put Psychic at 100% and spent the rest
      // of his lift on a smaller Darkness hit in the old weakness table. He reached 53.5%.
      // The kits then put him at 44.6%, the bottom of the eleven, and a Berry took him to
      // 54.4% at 100%, which is the top. The aim is the lever that works in both
      // directions, so Psychic is 98.5% and he reads 51.7%.
      // The twelfth body is a third Darkness foe, and it lands on his weakness: he fell to
      // 40.2%, the bottom again. HP, ATK and the Berry are all cliffs here (see above), and
      // Psychic had 1.5 points of aim left, so it is 100% and he reads 44.6%. The 424242
      // pass then softened the Darkness hit on Psychic from 5 to 3 (old weakness pass):
      // he reads 45.5 / 44.4 / 47.5 at seeds 20261210 / 424242 / 987654.
      maxHp: 550,
      attack: 27,
      moves: [
        { name: 'Confusion', type: 'Psychic', power: 40, accuracy: 1 },
        { name: 'Pound', type: 'Colorless', power: 35, accuracy: 1 },
        { name: 'Psychic', type: 'Psychic', power: 51, accuracy: 0.964 },
        { name: 'Swift', type: 'Colorless', power: 25, accuracy: 1, priority: 1 }
      ]
    },
    pikachu: {
      id: 'pikachu',
      name: 'Pikachu',
      dex: 25,
      type: 'Lightning',
      portraitBg: 'linear-gradient(145deg, #fffbe6, #ffe083)',
      // Analytic is a stand-in: Static needs paralysis, which we do not have yet.
      ability: 'analytic',
      item: 'sitrus',
      // The first Lightning Pokémon. He gets the weakness hit on Water, so Squirtle
      // takes one at last. Machop gets the weakness hit on him; the Ground pass adds
      // his first real weakness, Ground x2 (card label and battle HUD).
      // Cushion HP: 290 is 10 points clear of five 60-damage hits (300), so a small
      // stat change cannot flip a pair by one hit. His best move makes 60 DMG.
      maxHp: 550,
      attack: 28,
      moves: [
        { name: 'Thunder Shock', type: 'Lightning', power: 35, accuracy: 1 },
        { name: 'Quick Attack', type: 'Colorless', power: 30, accuracy: 1 },
        // The status pass lets Lightning moves paralyze (25% chance to skip a turn
        // each turn), so Thunderbolt went 85.6% -> 83.5% to pay for the new effect.
        // Aims at 90%. 85% was tried to ease the Squirtle pair. It worked, but
        // Pikachu fell to 36% overall, so the aim went up one step to 92. He then
        // won 55.5% at 92%, so the aim went back to 90. The field passes took it to 93%
        // and then to 93.5%, which is the top of what the pair allows: at one seed he sits
        // at 49.2 and the pair at 57.6%.
        // which is where the bottom of the field needed the lift. His best move makes 60 DMG
        // and five hits are 300 against a 290 HP bar, so ATK is left alone: ATK 27
        // would make it 59, five hits of 295, and that is a coin toss.
        { name: 'Thunderbolt', type: 'Lightning', power: 50, accuracy: 0.89 },
        { name: 'Volt Tackle', type: 'Lightning', power: 25, accuracy: 1, priority: 1 }
      ]
    },
    bulbasaur: {
      id: 'bulbasaur',
      name: 'Bulbasaur',
      dex: 1,
      artMargin: true,
      type: 'Grass',
      portraitBg: 'linear-gradient(145deg, #effaf1, #a9e3c4)',
      ability: 'overgrow',
      item: 'sitrus',
      // The first Grass Pokémon. Grass is weak to Fire, so Charmander lands the
      // weakness hit on him. No Pokémon is weak to Grass yet (Darkness is next in the
      // chain), so he lands no weakness hit, like Machop.
      // HP 300 was tried and it is far too much: he went from 47.4% to 61.5%,
      // because five plain hits no longer kill him outright. HP stays at 290 and
      // Razor Leaf is a little more accurate instead (92% -> 95%), which is the
      // small step his 47.4% needed. The field pass took the aim to 97%, and the kit
      // pass made him the top of the field at 52.3%, so the aim came half a step back to
      // 96.5% and he reads 49.5%.
      // The 12-Pokémon field put him at 51.4%, the top of twelve, so Razor Leaf went one
      // point down to 95.5% and he reads 49.5% again.
      maxHp: 550,
      attack: 28,
      moves: [
        { name: 'Vine Whip', type: 'Grass', power: 35, accuracy: 1 },
        { name: 'Tackle', type: 'Colorless', power: 30, accuracy: 1 },
        { name: 'Razor Leaf', type: 'Grass', power: 50, accuracy: 0.9 },
        { name: 'Bullet Seed', type: 'Grass', power: 25, accuracy: 1, priority: 1 }
      ]
    },
    tyranitar: {
      id: 'tyranitar',
      name: 'Tyranitar',
      dex: 248,
      type: 'Darkness',
      portraitBg: 'linear-gradient(145deg, #eef7ee, #9ec9a4)',
      // Heatproof is a stand-in: his real Sand Stream needs weather. It also fits
      // the body, because Fire is the type that hurts him most.
      ability: 'heatproof',
      item: 'leftovers',
      // The first Darkness Pokémon. Darkness is weak to Grass, so Bulbasaur lands
      // the weakness hit on him, and to Fighting from the real chart, so Machop lands
      // the smaller +5 of the old weakness pass. His own Darkness moves land it on Mew,
      // the only Psychic Pokémon.
      // Cushion HP: 290 is 10 points clear of five 60-damage hits (300), so a small
      // stat change cannot flip a pair by one hit.
      // Crunch 49 -> 50 was tried and it is too sharp a lever: 61 DMG kills Squirtle's
      // 242 HP bar in four hits where 60 leaves him on 240, so Tyranitar swung from
      // 46.1% to 56.3%. HP 300 went to 56.7% too, so both were taken back. Crunch
      // accuracy is the lever that lifted his low 47.0%: 92% -> 95% ran hot at 56.9%,
      // so it sat at 93%, between the miss he could not afford and the hot run. The
      // field pass put it at 96%, which lifted him from 47.6% to 51.1%.
      // The kits then put him at 39.8%, the bottom of the eleven, because Heatproof only
      // pays in the two Fire pairs and the Grass bodies outlast him: their Berry is worth
      // more than his Leftovers in a five-hit race. Both numbers were tried on the old
      // field, where they ran hot; on this field HP 300 is the smaller lift. The 424242
      // pass lifted the other floor, Tyranitar (43.5% there), and paid for the softer
      // Darkness hit on Mew: Crunch 97% -> 99%. He reads 46.8 / 44.1 / 44.6 at seeds
      // 20261210 / 424242 / 987654.
      maxHp: 555,
      attack: 30,
      moves: [
        { name: 'Dark Pulse', type: 'Darkness', power: 35, accuracy: 1 },
        { name: 'Tackle', type: 'Colorless', power: 30, accuracy: 1 },
        { name: 'Crunch', type: 'Darkness', power: 49, accuracy: 0.918 },
        { name: 'Feint Attack', type: 'Darkness', power: 25, accuracy: 1, priority: 1 }
      ]
    },

    // TEMP: Steelix is here to test the Steel (Metal) type against Pikachu. In the final
    // game he is the last step of the Onix line, so this entry moves or grows when that
    // line exists. He is a wall: 320 HP, the most in the roster, and low ATK.
    // Five plain hits of 60 are 300, so 320 HP means six hits and 300 means five:
    // at 320 he won 58.7% of his games, at 300 only 43.1%. He keeps the six-hit
    // body, and the balance comes off his ATK instead: 26 -> 24 makes Iron Tail 58,
    // so five of his hits are exactly the 290 HP bar and the kill is a coin toss.
    // ATK 25 was tried and dropped: Iron Tail 59 makes that kill certain and took
    // him from 47.4% to 56.5%, the top of the field.
    // Iron Tail accuracy is the lever that evens the Charmander pair. He plays no other
    // move, so each point of accuracy shows up in all seven pairs. At 92% he went 47.6%
    // -> 51.1% and Charmander's pair 81.1% -> 75.0%, and the field spread fell 7.1 ->
    // 3.8 points. The foe's special then took him to 45.8%, so the aim went one step to
    // 93%: 47.9%. 95% read 58.9% on the older build, so it stayed out; the field pass put
    // it at 94%, which held. The pass with the three new Pokémon then took it to 93.5%:
    // at 93% he read 50.2 over three seeds with one seed at 47.4, the low end of eleven.
    // The kits then put him at 43.9%, the bottom of the field, so Iron Tail went to 95%
    // and he reads 48.5%. His Crunch is the move that lands the smaller Darkness hit
    // on Mew, so that pair is also softer than it looks.
    // The AI weakness fix made Machop pick Cross Chop every time and took him to 45.0%,
    // so Iron Tail went one point up to 96%.
    // Weak to Fire from the chain, and to Fighting from the real chart, so Charmander and
    // Machop both land the weakness hit. Pikachu takes 10 less from his Metal moves.
    // The real chart pass: Iron Tail is 0.5x on Fire, Water and Lightning, and his
    // Metal type takes 2x from Fire and Fighting. ATK 24 -> 48 keeps him in the field
    // without moving his bar: he reads 45.9 / 46.2 / 45.7 at seeds 987654 / 20261210
    // / 424242. Iron Tail stays at 100%.
    // GROUND PASS, December 2026: Ground hits Metal for 2x, so Sandshrew is a sixth
    // hard foe on top of Charmander and Vulpix (Fire x2), Squirtle and Psyduck
    // (Water resists Iron Tail) and Machop (Fighting x2). Iron Tail is already at
    // 100%, so his aim has no room to move. HP 555 -> 590 with Leftovers is the
    // lever: it stays a 7-hit body at 90 neutral STAB damage. He reads 44.0 / 45.3 /
    // 45.0 at seeds 987654 / 20261210 / 424242 (mean 44.8), against 44.8 / 44.6 /
    // 45.2 (mean 44.9) at ?v=78.
    // ICE PASS, December 2026: Glalie takes 2x from Iron Tail and resists Ice, so
    // he gains an easy foe. Iron Tail has room now, so aim 100% -> 97.3% brings him
    // back to 48.0 / 49.1 / 49.2 at seeds 987654 / 20261210 / 424242.
    steelix: {
      id: 'steelix',
      name: 'Steelix',
      dex: 208,
      artMargin: true,
      type: 'Metal',
      portraitBg: 'linear-gradient(145deg, #eef1f4, #9aa3ad)',
      // Sturdy was tried first and it is too strong on a 320 HP wall: the extra turn
      // took him to 68.1%. Heatproof is the smaller lever, and a Steel body that
      // shrugs off Fire fits the type.
      ability: 'heatproof',
      item: 'leftovers',
      maxHp: 590,
      attack: 48,
      moves: [
        { name: 'Slam', type: 'Colorless', power: 40, accuracy: 0.95 },
        { name: 'Crunch', type: 'Darkness', power: 45, accuracy: 0.95 },
        { name: 'Iron Tail', type: 'Metal', power: 52, accuracy: 0.861 },
        { name: 'Bind', type: 'Colorless', power: 25, accuracy: 1, priority: 1 }
      ]
    },

    // The second Fire Pokémon. Fire is weak to Water, so Squirtle and Psyduck land the
    // weakness hit on him, and Charmander and Vulpix himself are the ones the two Grass
    // bodies fear. The kit and the stats copy Charmander, the Fire that already sits in
    // the middle of the field. Fire Spin aims one point over Flame Burst.
    // Vulpix first carried Flash Fire, and that was the wrong ability here: it needs the
    // holder to take a Fire hit, and only Charmander deals Fire damage to him, so nine of
    // his ten pairs got nothing from it. The field pass put him at 42.0%, the bottom of
    // the eleven, and Blaze is the same ability Charmander carries: he went to 49.4%.
    // Fire Spin then went 99% -> 100%, which put him at 47.6% with the field around him.
    // The AI weakness fix put him at 45.8%. ATK 30 was tried and it is a cliff, not a step:
    // with Blaze the fourth Fire Spin lands exactly on a 290 HP bar, and he jumped to
    // 54.5%. ATK stays 29, and the Water-on-Fire bonus takes the small step instead.
    vulpix: {
      id: 'vulpix',
      name: 'Vulpix',
      dex: 37,
      type: 'Fire',
      portraitBg: 'linear-gradient(145deg, #fff2e4, #f2b489)',
      ability: 'blaze',
      item: 'sitrus',
      maxHp: 550,
      attack: 29,
      moves: [
        { name: 'Ember', type: 'Fire', power: 35, accuracy: 1 },
        { name: 'Quick Attack', type: 'Colorless', power: 30, accuracy: 1 },
        { name: 'Fire Spin', type: 'Fire', power: 50, accuracy: 0.859 },
        { name: 'Quick Strike', type: 'Colorless', power: 25, accuracy: 1, priority: 1 }
      ]
    },

    // The second Grass Pokémon. Grass is weak to Fire, so Charmander and Vulpix land the
    // weakness hit on him. The kit copies Bulbasaur, and Razor Leaf aims with him, so the
    // two Grass bodies can be compared at the same numbers: he read 50.3 over three seeds
    // against Bulbasaur's 50.9.
    // With twelve bodies he was the top of the field at 53.9%, because the two Grass
    // bodies miss less than any other body. Razor Leaf went 98% -> 96.5% (50.9%) and then
    // to 96% (50.1%), half a point over Bulbasaur's aim so the two are not the same card.
    oddish: {
      id: 'oddish',
      name: 'Oddish',
      dex: 43,
      type: 'Grass',
      portraitBg: 'linear-gradient(145deg, #eef4ff, #a9b5e8)',
      ability: 'overgrow',
      item: 'sitrus',
      maxHp: 550,
      attack: 28,
      moves: [
        { name: 'Absorb', type: 'Grass', power: 35, accuracy: 1 },
        { name: 'Tackle', type: 'Colorless', power: 30, accuracy: 1 },
        { name: 'Razor Leaf', type: 'Grass', power: 50, accuracy: 0.901 },
        { name: 'Bullet Seed', type: 'Grass', power: 25, accuracy: 1, priority: 1 }
      ]
    },

    // The second Water Pokémon, and the first without a special. Squirtle carries 242 HP
    // to pay for his special, so Psyduck takes the plain 290 HP body and one point less
    // attack than the other plain bodies. Lightning lands the smaller +2 hit on Water,
    // so Pikachu is a little stronger against him than against any other body.
    // Aqua Tail is his only lever: at 90% he read 41.9 over three seeds, the low end of
    // the field, at 94% 48.3 and at 95% 49.9. Aim is worth about 2.7 points of rate per
    // point, and the aim is what the pass used.
    psyduck: {
      id: 'psyduck',
      name: 'Psyduck',
      dex: 54,
      type: 'Water',
      portraitBg: 'linear-gradient(145deg, #fffbe8, #f6d76a)',
      ability: 'torrent',
      item: 'leftovers',
      maxHp: 555,
      attack: 24,
      moves: [
        { name: 'Water Gun', type: 'Water', power: 35, accuracy: 1 },
        { name: 'Scratch', type: 'Colorless', power: 30, accuracy: 1 },
        { name: 'Aqua Tail', type: 'Water', power: 52, accuracy: 0.898 },
        { name: 'Quick Attack', type: 'Colorless', power: 25, accuracy: 1, priority: 1 }
      ]
    },

    // The third Darkness Pokémon, with the Gengar art that is already cut. Darkness is
    // weak to Grass, so Bulbasaur and Oddish land the weakness hit on him, and to
    // Fighting from the real chart, so Machop lands the smaller +5. His own Darkness
    // moves land the smaller +5 hit on Mew, the only Psychic body. Cursed Body
    // needs a disabled move, which we do not have, so Analytic is the stand-in, like its
    // other three holders. His body is the plain 290 and his best move makes 60. Aim is a
    // steep lever on a six-hit race: at 95% he read 41.1, at 100% 51.5, so Dark Pulse sat
    // at 98%, which reads 47.2 and 47.9 at two seeds and sat him on the mean of the field.
    // The 424242 pass softened the Darkness hit on Mew (5 -> 3) and that cost Gengar, so
    // Dark Pulse is 99%: he reads 46.0 / 48.3 / 46.8 at seeds 20261210 / 424242 / 987654.
    // On the ten-hit bar at ?v=75 his bar was 550 and Dark Pulse was 99%: he read
    // 49.0 / 46.5 / 47.7 at seeds 987654 / 20261210 / 424242.
    // The real chart pass keeps his type, ATK, moves, ability, item and art. Only
    // the aim lever moves, Dark Pulse 99% -> 91.5%: he reads 46.8 / 48.5 / 47.1.
    // The crit pass changes no field here: he reads 47.2 / 48.0 / 45.9.
    // The status pass adds type effects for every body: his Darkness moves can put
    // the foe to sleep. Only his aim lever moves, Dark Pulse 91.5% -> 90.5%: he
    // reads 49.5 / 48.5 / 48.6 at seeds 987654 / 20261210 / 424242. The Ground pass
    // adds Sandshrew and Steelix HP, so his aim moves 90.5% -> 88.1%: he reads 48.2 /
    // 46.1 / 45.4 at seeds 987654 / 20261210 / 424242. The Ice pass adds Glalie and
    // Ice, so his aim moves 88.1% -> 89.9%: he reads 48.6 / 49.9 / 47.8. The Ghost
    // pass adds Mismagius and Ghost, so his aim moves 89.9% -> 88.2%: he reads 48.9 /
    // 48.1 / 48.4 at seeds 987654 / 20261210 / 424242. The basic-form pass swaps
    // Mismagius for Misdreavus and changes no aim, so he still reads 48.9 / 48.1 /
    // 48.4. The Fairy pass adds Snubbull and Fairy, so his aim moves 88.2% ->
    // 90.4%: he reads 48.1 / 47.5 / 49.3 at seeds 987654 / 20261210 / 424242.
    // The pair pass changes no aim for him (Dark Pulse stays 90.4%): he reads
    // 48.2 / 47.0 / 49.4 at seeds 987654 / 20261210 / 424242.
    gengar: {
      id: 'gengar',
      name: 'Gengar',
      dex: 94,
      type: 'Darkness',
      portraitBg: 'linear-gradient(145deg, #f6edff, #b18be0)',
      ability: 'analytic',
      item: 'sitrus',
      maxHp: 550,
      attack: 28,
      moves: [
        { name: 'Shadow Ball', type: 'Darkness', power: 35, accuracy: 1 },
        { name: 'Lick', type: 'Colorless', power: 30, accuracy: 1 },
        { name: 'Dark Pulse', type: 'Darkness', power: 50, accuracy: 0.904 },
        { name: 'Sucker Punch', type: 'Darkness', power: 25, accuracy: 1, priority: 1 }
      ]
    },

    // The first Ground Pokémon. Ground is the real answer to Lightning, so Pikachu
    // gets a weakness on his card at last: Ground moves hit him for 2x. Ground also
    // hits Fire and Metal for 2x (Charmander, Vulpix, Steelix) and is resisted by
    // Grass (Bulbasaur, Oddish). Water and Grass hit Ground for 2x. The real chart
    // gives Ground 0x from Lightning, but 0x immunities stay off for now: the batch
    // always clicks the strongest move. Analytic is a stand-in for Sand Veil, which
    // needs evasion or weather. Ground moves add no status or stat stage.
    sandshrew: {
      id: 'sandshrew',
      name: 'Sandshrew',
      dex: 27,
      type: 'Ground',
      portraitBg: 'linear-gradient(145deg, #fff8e3, #e9c46a)',
      ability: 'analytic',
      item: 'sitrus',
      maxHp: 550,
      attack: 29,
      moves: [
        { name: 'Scratch', type: 'Colorless', power: 30, accuracy: 1 },
        { name: 'Dig', type: 'Ground', power: 35, accuracy: 1 },
        { name: 'Earthquake', type: 'Ground', power: 50, accuracy: 0.992 },
        { name: 'Fury Swipes', type: 'Colorless', power: 25, accuracy: 1, priority: 1 }
      ]
    },

    // The first Ice Pokémon. Ice is the real answer to Grass and Ground, so
    // Bulbasaur, Oddish and Sandshrew take 2x from Snorunt, while Fire, Water,
    // Metal and Ice resist Ice. Snorunt takes 2x from Fire, Fighting and Metal,
    // and 0.5x from Ice. The real chart also gives Ice 2x on Flying and Dragon,
    // but no body has those types yet. Analytic is a stand-in for Inner Focus,
    // which needs flinching. Ice moves add no status or stat stage. ATK 48 matches
    // Steelix: at ATK 29 pure Ice read about 42% even near 100% aim because four
    // types resist it and three hit it for 2x. Blizzard at ATK 48 makes 67 base.
    // The Ice pass shipped this body as Glalie (#362); the basic-form pass at
    // ?v=85 swaps it to Snorunt (#361), the basic form of the line, with the same
    // type, stats, moves, ability, item and aim. Snorunt reads 48.5 / 48.3 / 48.3
    // across the three seeds.
    snorunt: {
      id: 'snorunt',
      name: 'Snorunt',
      dex: 361,
      type: 'Ice',
      portraitBg: 'linear-gradient(145deg, #fff9e3, #f2d27a)',
      ability: 'analytic',
      item: 'sitrus',
      maxHp: 550,
      attack: 48,
      moves: [
        { name: 'Ice Shard', type: 'Ice', power: 25, accuracy: 1, priority: 1 },
        { name: 'Headbutt', type: 'Colorless', power: 35, accuracy: 1 },
        { name: 'Ice Fang', type: 'Ice', power: 35, accuracy: 1 },
        { name: 'Blizzard', type: 'Ice', power: 50, accuracy: 0.943 }
      ]
    },

    // The first Ghost Pokémon. Ghost is the real answer to Psychic and Ghost, so Mew
    // takes 2x from Misdreavus and the Ghost mirror is 2x; Gengar and Tyranitar resist
    // Ghost (0.5x) and land Darkness for 2x. The real chart's 0x entries stay off:
    // Colorless and Fighting on Ghost and Ghost on Colorless are neutral. Poison and
    // Bug, which Ghost resists, have no bodies yet, so Misdreavus shows no
    // resistances. Ghost moves add no status or stat stage. Levitate needs a Ground
    // immunity, so Analytic is the stand-in. The body is the standard 550 HP and ATK
    // 29: Hex 50 makes 60 base (90 neutral STAB), and aim 97.6% puts Misdreavus at
    // 48.5 / 47.8 / 48.7 across the three seeds. The Ghost pass shipped this body as
    // Mismagius (#429); the basic-form pass at ?v=85 swaps it to Misdreavus (#200),
    // the basic form of the line, with the same type, stats, moves, ability, item
    // and aim.
    misdreavus: {
      id: 'misdreavus',
      name: 'Misdreavus',
      dex: 200,
      type: 'Ghost',
      portraitBg: 'linear-gradient(145deg, #eaf5f7, #8fc1d4)',
      ability: 'analytic',
      item: 'sitrus',
      maxHp: 550,
      attack: 29,
      moves: [
        { name: 'Shadow Sneak', type: 'Ghost', power: 25, accuracy: 1, priority: 1 },
        { name: 'Swift', type: 'Colorless', power: 35, accuracy: 1 },
        { name: 'Night Shade', type: 'Ghost', power: 35, accuracy: 1 },
        { name: 'Hex', type: 'Ghost', power: 50, accuracy: 0.98 }
      ]
    },

    // The first Fairy Pokémon and the basic form of its line (Snubbull evolves to
    // Granbull later). Fairy is the real answer to Fighting and Darkness, so
    // Machop, Gengar and Tyranitar take 2x from Snubbull; Fire and Metal resist
    // Fairy (Charmander, Vulpix, Steelix), Metal hits Fairy for 2x, and Fighting
    // and Darkness hit Fairy for 0.5x. Poison, Bug and Dragon have no bodies yet,
    // and 0x immunities stay off, so Dragon on Fairy is neutral. Fairy moves add no
    // status or stat stage. Intimidate needs an ATK drop at battle start, so
    // Analytic is the stand-in. The body is the standard 550 HP and ATK 29:
    // Play Rough 50 makes 60 base (90 neutral STAB) and aim 97% puts Snubbull at
    // 49.0 / 48.5 / 48.1 across the three seeds.
    snubbull: {
      id: 'snubbull',
      name: 'Snubbull',
      dex: 209,
      type: 'Fairy',
      portraitBg: 'linear-gradient(145deg, #fff0f6, #f4a6c8)',
      ability: 'analytic',
      item: 'sitrus',
      maxHp: 550,
      attack: 29,
      moves: [
        { name: 'Fake Out', type: 'Colorless', power: 25, accuracy: 1, priority: 1 },
        { name: 'Headbutt', type: 'Colorless', power: 35, accuracy: 1 },
        { name: 'Fairy Wind', type: 'Fairy', power: 35, accuracy: 1 },
        { name: 'Play Rough', type: 'Fairy', power: 50, accuracy: 0.97 }
      ]
    }
  };

  /* =========================================================
     SPRITE ART (cut PNGs, and inline SVG as the fallback)
     ========================================================= */
  const ART = window.POCKET_ART;
  // Each drawing carries a viewBox trimmed to its visible body, so the body
  // fills the box the way a cut file fills its own.
  const ART_BOX = window.POCKET_ART_BOX || {};

  function spriteSvg(id, perspective, extraClass) {
    const key = id + (perspective === 'back' ? 'Back' : 'Front');
    const art = ART[key];
    const box = ART_BOX[key] || '0 0 100 100';
    const cls = extraClass ? ' class="' + extraClass + '"' : '';
    return '<svg' + cls + ' viewBox="' + box + '" aria-hidden="true" focusable="false">' + art + '</svg>';
  }

  /* =========================================================
     DOM AND STATE
     ========================================================= */
  const $ = function (id) { return document.getElementById(id); };

  const dom = {
    select: $('select-screen'),
    battle: $('battle-screen'),
    grid: $('pick-grid'),
    panel: $('command-panel'),
    log: $('battle-log'),
    turnLabel: $('turn-label'),
    orderNote: $('order-note'),
    modal: $('coin-modal-backdrop'),
    coin: $('coin-toss-wrap'),
    coinResult: $('coin-result-text'),
    coinSub: $('coin-sub-text'),
    okBtn: $('coin-ok-btn')
  };

  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const wait = function (ms) {
    return new Promise(function (r) { setTimeout(r, ms); });
  };

  // Delays stay short when the user asks for less motion.
  const sleep = function (ms) {
    return wait(REDUCED ? Math.min(ms, 110) : ms);
  };

  const state = {
    phase: 'select',      // select | coin | battling | over
    turn: 1,
    playerGoesFirst: true,
    player: null,
    target: null,
    busy: false
  };

  let coinTimer = null;

  /* =========================================================
     SAVED RECORD AND SOUND
     ========================================================= */
  // The streak and the collection stay in the browser between visits. If the
  // browser refuses the write (a private window, full storage), the game keeps
  // its numbers for this visit only; nothing else changes.
  const STORE_KEY = 'pocket-battle-v1';

  const record = {
    wins: 0,
    battles: 0,
    streak: 0,
    best: 0,
    collected: {},
    muted: false
  };

  try {
    const saved = JSON.parse(window.localStorage.getItem(STORE_KEY) || '{}');
    if (saved && typeof saved === 'object') {
      record.wins = Math.max(0, Number(saved.wins) || 0);
      record.battles = Math.max(0, Number(saved.battles) || 0);
      record.streak = Math.max(0, Number(saved.streak) || 0);
      record.best = Math.max(0, Number(saved.best) || 0);
      record.muted = Boolean(saved.muted);
      if (saved.collected && typeof saved.collected === 'object') record.collected = saved.collected;
    }
  } catch (e) { /* no saved game, or storage is blocked */ }

  function saveRecord() {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(record));
    } catch (e) { /* play on without a save */ }
  }

  function rosterSize() {
    return Object.keys(ROSTER).length;
  }

  // "Collected" means won at least one battle with that Pokémon.
  function collectedCount() {
    return Object.keys(ROSTER).filter(function (key) { return record.collected[key] === true; }).length;
  }

  // A small synthesised blip per event: no files, and nothing plays until a
  // click opens the audio context. A browser that blocks audio, and the silent
  // batch, simply get no sound.
  const sound = (function () {
    let ctx = null;

    function context() {
      if (record.muted) return null;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!ctx) {
        try { ctx = new Ctx(); } catch (e) { return null; }
      }
      if (ctx.state === 'suspended') {
        const p = ctx.resume();
        if (p && p.catch) p.catch(function () {});
      }
      return ctx;
    }

    function tone(from, to, ms, type, volume, delay) {
      const c = context();
      if (!c) return;
      const at = c.currentTime + (delay || 0);
      const end = at + ms / 1000;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(from, at);
      osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), end);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(volume, at + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(at);
      osc.stop(end + 0.02);
    }

    return {
      hit: function () { tone(190, 95, 0.13, 'square', 0.045); },
      miss: function () { tone(330, 180, 0.1, 'sine', 0.03); },
      special: function () {
        tone(320, 640, 0.18, 'sawtooth', 0.04);
        tone(640, 960, 0.16, 'square', 0.035, 0.16);
      },
      win: function () {
        tone(523, 523, 0.12, 'square', 0.04);
        tone(659, 659, 0.12, 'square', 0.04, 0.13);
        tone(784, 784, 0.22, 'square', 0.045, 0.26);
      },
      lose: function () {
        tone(330, 294, 0.16, 'triangle', 0.04);
        tone(247, 196, 0.28, 'triangle', 0.04, 0.17);
      }
    };
  })();

  /* =========================================================
     SMALL HELPERS
     ========================================================= */
  function pickFrom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function otherRole(role) {
    return role === 'player' ? 'target' : 'player';
  }

  function makeFighter(base, role) {
    return Object.assign({}, base, {
      currentHp: base.maxHp,
      role: role,
      // The berry flag, Flash Fire charge, status and ATK stages start fresh every
      // battle. Status is null, 'burn', 'para' or 'sleep'; stage is 0 to 3.
      itemUsed: false,
      flashFire: false,
      status: null,
      stage: 0
    });
  }

  function abilityOf(fighter) {
    return fighter && fighter.ability ? ABILITIES[fighter.ability] || null : null;
  }

  function itemOf(fighter) {
    return fighter && fighter.item ? ITEMS[fighter.item] || null : null;
  }

  // The kit line the HUD and the log show: the ability, then the held item.
  function kitText(fighter) {
    const ab = abilityOf(fighter);
    const it = itemOf(fighter);
    return (ab ? ab.name : '—') + ' · ' + (it ? it.name : '—');
  }

  // A damage bonus from the attacker's ability: the "in a pinch" trio at low HP,
  // Flash Fire after a Fire hit, and Analytic when the attack goes second.
  function abilityBoost(attacker, move, second) {
    const ab = abilityOf(attacker);
    if (!ab) return 0;
    const b = ab.boost;
    if (b && b.type === move.type) {
      if (b.lowHp && attacker.currentHp <= attacker.maxHp * LOW_HP) return b.amount;
      if (b.afterFire && attacker.flashFire) return b.amount;
    }
    if (ab.second && second) return ab.second;
    return 0;
  }

  function abilityCut(defender, move) {
    const ab = abilityOf(defender);
    return ab && ab.cut && ab.cut.type === move.type ? ab.cut.amount : 0;
  }

  // No Guard on either side makes every move land, so the aim check is skipped
  // for both sides, the way the real ability works.
  function effectiveAccuracy(attacker, defender, move) {
    const a = abilityOf(attacker);
    const d = abilityOf(defender);
    if ((a && a.noGuard) || (d && d.noGuard)) return 1;
    return move.accuracy;
  }

  // The Sitrus Berry: one heal, once the holder drops to half its bar.
  function berryCheck(defender, lines) {
    const it = itemOf(defender);
    if (!it || !it.heal || !it.below || defender.itemUsed) return;
    if (defender.currentHp <= 0 || defender.currentHp > defender.maxHp * it.below) return;

    defender.itemUsed = true;
    const heal = Math.min(it.heal, defender.maxHp - defender.currentHp);
    defender.currentHp += heal;
    renderHP(defender.role);
    lines.push({ text: it.name + '! ' + defender.name + ' restores ' + heal + ' HP.', kind: 'item' });
  }

  function firstMover() {
    return state.playerGoesFirst ? state.player : state.target;
  }

  /* =========================================================
     DAMAGE MATH
     ========================================================= */
  // The one place that decides type damage: the real chart, no 0x entries for now.
  function typeMultiplier(defenderType, moveType) {
    const row = TYPE_CHART[moveType];
    const value = row ? row[defenderType] : undefined;
    return value === undefined ? 1 : value;
  }

  function stabMultiplier(attacker, move) {
    return move.type === attacker.type ? STAB : 1;
  }

  // Names for the card and HUD, so they show the same chart the damage uses.
  function weakNames(type) {
    const list = [];
    Object.keys(TYPE_CHART).forEach(function (moveType) {
      if (typeMultiplier(type, moveType) > 1) list.push(moveType + ' ×2');
    });
    return list.length ? list.join(', ') : '—';
  }

  function resistNames(type) {
    const list = [];
    Object.keys(TYPE_CHART).forEach(function (moveType) {
      if (typeMultiplier(type, moveType) < 1) list.push(moveType);
    });
    return list.length ? list.join(', ') : '—';
  }

  // Accuracy as a percentage, with one decimal only when the aim is not a whole
  // number of percent. Aqua Tail sits at 90.5%, and the screen must say so.
  function accuracyText(accuracy) {
    return String(Math.round(accuracy * 1000) / 10);
  }

  // ATK stages: +10% per stage, up to +30%. The HUD and the log show the stage,
  // and the AI's damage estimate reads the same number.
  function attackStat(fighter) {
    return fighter.attack * (1 + ATK_STAGE_STEP * (fighter.stage || 0));
  }

  function effectChance(effect) {
    if (effect === 'burn') return BURN_CHANCE;
    if (effect === 'para') return PARA_CHANCE;
    if (effect === 'sleep') return SLEEP_CHANCE;
    return 0;
  }

  function resolveDamage(attacker, defender, move, second) {
    const boost = abilityBoost(attacker, move, second);
    const guard = abilityCut(defender, move);
    const base = move.power + Math.round(attackStat(attacker) * 0.35);
    const stab = stabMultiplier(attacker, move);
    const typeMult = typeMultiplier(defender.type, move.type);
    const crit = Math.random() < CRIT_CHANCE;
    const critMult = crit ? CRIT_MULT : 1;
    const scaled = Math.round(base * (0.92 + Math.random() * 0.16) * stab * typeMult * critMult);
    return {
      total: Math.max(1, scaled + boost - guard),
      scaled: scaled,
      stab: stab,
      typeMult: typeMult,
      crit: crit,
      critMult: critMult,
      boost: boost,
      guard: guard,
      stabHit: stab > 1,
      weaknessHit: typeMult > 1,
      resistHit: typeMult < 1
    };
  }

  // Average damage, used by the AI to spot a knockout. The abilities that depend
  // on the turn order and critical hits are left out: the AI reads the body, not the luck.
  function estimateDamage(attacker, defender, move) {
    const base = move.power + attackStat(attacker) * 0.35;
    const raw = base * stabMultiplier(attacker, move) * typeMultiplier(defender.type, move.type) +
      abilityBoost(attacker, move, false) - abilityCut(defender, move);
    return Math.round(Math.max(1, raw));
  }

  function applyDamage(defender, total) {
    defender.currentHp = Math.max(0, defender.currentHp - total);
    renderHP(defender.role);
  }

  // A landed move's type effect: a status on the defender, or one ATK stage on
  // the attacker. Status effects only roll when the defender has no status yet.
  function applyMoveEffect(attacker, defender, move, lines) {
    const effect = TYPE_EFFECT[move.type];
    if (!effect || defender.currentHp <= 0) return;

    if (effect === 'stage') {
      if (attacker.stage >= ATK_STAGE_MAX) return;
      attacker.stage += 1;
      renderStatus(attacker.role);
      const pct = Math.round(ATK_STAGE_STEP * 100);
      lines.push({
        text: attacker.name + "'s ATK rose! +" + (pct * attacker.stage) + '% (stage ' + attacker.stage + ' of ' + ATK_STAGE_MAX + ')',
        kind: 'stage'
      });
      return;
    }

    if (defender.status) return;
    if (Math.random() >= effectChance(effect)) return;

    defender.status = effect;
    renderStatus(defender.role);
    if (effect === 'burn') {
      lines.push({ text: defender.name + ' is burned! ' + BURN_DMG + ' DMG a turn.', kind: 'burn' });
    } else if (effect === 'para') {
      lines.push({ text: defender.name + ' is paralyzed! It may skip a turn.', kind: 'para' });
    } else {
      lines.push({ text: defender.name + ' falls asleep! It skips one turn.', kind: 'sleep' });
    }
  }

  /* =========================================================
     SQUIRTLE SPECIAL: MEGA BLASTOISE + WATERMAGEDDON
     ========================================================= */
  function strongestMove(fighter) {
    return fighter.moves.reduce(function (best, move) {
      return move.power > best.power ? move : best;
    });
  }

  // Priority 2 beats every move in the game, so a ready special always lands. Without
  // it, a foe that moves first can kill Squirtle on the turn the special is ready, and
  // Pikachu's Volt Tackle (FIRST) always moved before the cannons.
  function specialMoveOf(fighter) {
    const sp = fighter.special;
    return { name: sp.name, type: sp.type, special: true, priority: 2 };
  }

  // True for either side. The bar is a share of the foe's HP, so each fighter checks
  // its own target.
  function specialReadyFor(fighter, foe) {
    if (!fighter || !fighter.special || fighter.mega || !foe) return false;
    return foe.currentHp > 0 && foe.currentHp <= foe.maxHp * fighter.special.unlockBelow;
  }

  function specialReady() {
    if (state.phase !== 'battling') return false;
    return specialReadyFor(state.player, state.target);
  }

  // The blast stops one point short, so the special can never win a fight from a
  // full bar and no DMG or HP step changes what it does. A foe already on 1 HP is
  // finished, because any hit would do it.
  function specialDamage(attacker, defender) {
    return { total: Math.max(1, defender.currentHp - attacker.special.leaveHp) };
  }

  /* =========================================================
     SCREENS
     ========================================================= */
  function openSelection() {
    if (coinTimer) { clearTimeout(coinTimer); coinTimer = null; }
    dom.modal.classList.add('hidden');
    dom.battle.classList.add('hidden');
    dom.select.classList.remove('hidden');
    state.phase = 'select';
    state.busy = false;
    renderPicker();
    renderRecord();
  }

  function showBattle() {
    dom.select.classList.add('hidden');
    dom.battle.classList.remove('hidden');
  }

  // Mega Blastoise is a form, not a dex row, so it has no dex number of its
  // own. It borrows Blastoise's 9 and the name the game shows, which makes its
  // cut files MegaBlastoise009B.png and MegaBlastoise009F.png.
  const MEGA_BLASTOISE = { id: 'megaBlastoise', name: 'MegaBlastoise', dex: 9 };

  // Cut art fills its box by default, because most cut sprites carry little ink
  // for the box and read small at a smaller width. Three fill the box so well
  // that they look tight, so artMargin gives them a small margin instead:
  // Squirtle, Steelix and Bulbasaur. The widths live in the stylesheet, in one
  // place, for the tile and for the battle.

  // The cut sprite for a Pokemon: Name<dex>F.png for the front view, or
  // Name<dex>B.png for the back view.
  function artPath(mon, side) {
    const path = 'sprites/' + mon.name + String(mon.dex).padStart(3, '0') + (side || 'F') + '.png';
    return BUILD_VERSION ? path + '?v=' + encodeURIComponent(BUILD_VERSION) : path;
  }

  // If a cut sprite file is missing, the built-in drawing takes its place, so
  // a card or a fighter never shows a broken image. The markup marks each cut
  // image with data-side, which picks the front or the back drawing.
  function artFallback(box, mon) {
    const img = box.querySelector('img[data-side]');
    if (!img) return;
    const swap = function () {
      // The drawing keeps the image classes, so it draws at the width the cut
      // art would have used, margin included.
      img.outerHTML = spriteSvg(mon.id, img.dataset.side === 'B' ? 'back' : 'front', img.className);
    };
    img.addEventListener('error', swap);
    if (img.complete && img.naturalWidth === 0) swap();
  }

  function renderPicker() {
    dom.grid.innerHTML = '';
    const list = Object.values(ROSTER);
    list.forEach(function (mon) {
      const weak = weakNames(mon.type);
      const res = resistNames(mon.type);
      const won = record.collected[mon.id] === true;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pick-card';
      const margin = mon.artMargin ? ' keeps-margin' : '';
      btn.innerHTML =
        (won ? '<span class="pick-won" aria-hidden="true">✓</span>' : '') +
        '<span class="pick-portrait" style="background:' + mon.portraitBg + '">' +
          '<img class="pick-art' + margin + '" data-side="F" src="' + artPath(mon) + '" alt="" width="48" height="48" />' +
        '</span>' +
        '<span class="pick-name">' + mon.name + '</span>' +
        '<span class="type-pill type-' + mon.type.toLowerCase() + '">' + mon.type + '</span>' +
        '<span class="pick-kit">' + (abilityOf(mon) ? abilityOf(mon).name : '—') + '</span>';
      // The card shows the name, the type and the ability name only, so more cards
      // fit. The rest of the detail stays in the aria-label below.
      artFallback(btn, mon);
      const ab = abilityOf(mon);
      const it = itemOf(mon);
      btn.setAttribute('aria-label', 'Choose ' + mon.name + ', ' + mon.type + ' type, ' + mon.maxHp +
        ' HP, weak to ' + weak + ', takes less damage from ' + res +
        (ab ? ', ability ' + ab.name + ': ' + ab.text : '') +
        (it ? ', holds ' + it.name + ': ' + it.text : '') +
        (won ? ', already won with' : ''));
      btn.addEventListener('click', function () { startBattle(mon.id); });
      dom.grid.appendChild(btn);
    });
  }

  /* =========================================================
     BATTLE SETUP + COIN FLIP
     ========================================================= */
  function startBattle(chosenId, foeId) {
    const others = Object.keys(ROSTER).filter(function (key) { return key !== chosenId; });
    const rivalId = foeId && foeId !== chosenId ? foeId : pickFrom(others);

    state.turn = 1;
    state.phase = 'coin';
    state.busy = true;
    state.player = makeFighter(ROSTER[chosenId], 'player');
    state.target = makeFighter(ROSTER[rivalId], 'target');

    showBattle();
    clearLog();
    renderHUD();
    updateTurnStrip();
    renderMoves();
    setMovesDisabled(true);
    addLog([{ text: state.player.name + ' faces ' + state.target.name + '.', kind: 'hit' }]);
    addLog([
      { text: state.player.name + ': ' + kitText(state.player) + '.', kind: 'ability' },
      { text: state.target.name + ': ' + kitText(state.target) + '.', kind: 'ability' }
    ]);

    openCoinFlip();
  }

  function openCoinFlip() {
    if (coinTimer) { clearTimeout(coinTimer); coinTimer = null; }

    const isHeads = Math.random() < 0.5;
    state.playerGoesFirst = isHeads;

    dom.modal.classList.remove('hidden');
    dom.okBtn.disabled = true;
    dom.coinResult.textContent = 'Flipping coin…';
    dom.coinSub.textContent = 'Heads = you move 1st · Tails = opponent moves 1st';

    dom.coin.className = 'coin-toss-wrap';
    void dom.coin.offsetWidth;
    dom.coin.classList.add(isHeads ? 'flipping-heads' : 'flipping-tails');

    coinTimer = setTimeout(function () {
      dom.coin.className = 'coin-toss-wrap ' + (isHeads ? 'landed-heads' : 'landed-tails');

      if (isHeads) {
        dom.coinResult.textContent = 'HEADS — you move 1st!';
        dom.coinSub.textContent = state.player.name + ' moves first on every turn.';
      } else {
        dom.coinResult.textContent = 'TAILS — opponent moves 1st!';
        dom.coinSub.textContent = state.target.name + ' moves first on every turn.';
      }

      renderHUD();
      updateTurnStrip();
      dom.okBtn.disabled = false;
      dom.okBtn.focus();
      coinTimer = null;
    }, 1150);
  }

  function confirmCoinFlip() {
    if (dom.okBtn.disabled || state.phase !== 'coin') return;

    dom.modal.classList.add('hidden');
    state.phase = 'battling';
    state.busy = false;

    addLog([
      { text: 'Coin: ' + (state.playerGoesFirst ? 'HEADS' : 'TAILS') + '. ' + firstMover().name + ' moves first.', kind: 'hit' },
      { text: '— Turn 1 —', kind: 'turn' }
    ]);

    setMovesDisabled(false);
    dom.panel.querySelector('.move-btn').focus();
  }

  /* =========================================================
     TURN LOOP
     ========================================================= */
  function orderMoves(playerMove, targetMove) {
    const pPrio = playerMove.priority || 0;
    const tPrio = targetMove.priority || 0;
    const playerFirst = pPrio === tPrio ? state.playerGoesFirst : pPrio > tPrio;

    const playerStep = { role: 'player', move: playerMove };
    const targetStep = { role: 'target', move: targetMove };
    return playerFirst ? [playerStep, targetStep] : [targetStep, playerStep];
  }

  function pickTargetMove() {
    const foe = state.target;
    const me = state.player;
    const moves = foe.moves;

    // 0. Fire the special as soon as it is ready. The batch always clicks it for the
    // player, so the foe plays the same game. Squirtle is the only foe with one.
    if (specialReadyFor(foe, me)) return specialMoveOf(foe);

    // 1. Take a knockout when one is available.
    const finishers = moves.filter(function (m) {
      return estimateDamage(foe, me, m) >= me.currentHp;
    });
    if (finishers.length > 0 && Math.random() < 0.9) return pickFrom(finishers);

    // 2. Prefer a weakness hit most of the time, and take the strongest one. Any
    //    move that is 2x on the real chart counts, not one chain type.
    const strong = moves.filter(function (m) { return typeMultiplier(me.type, m.type) > 1; });
    if (strong.length > 0 && Math.random() < 0.7) {
      return strong.reduce(function (best, m) { return m.power > best.power ? m : best; });
    }

    // 3. With no weakness hit to offer, hit as hard as possible.
    return strongestMove(foe);
  }

  function chooseMove(index) {
    if (state.phase !== 'battling' || state.busy) return;
    if (!state.player.moves[index]) return;
    runTurn(state.player.moves[index]);
  }

  function chooseSpecial() {
    if (state.busy || !specialReady()) return;
    runTurn(specialMoveOf(state.player));
  }

  // Sleep skips one turn and then wakes; paralysis has a 25% chance to skip each
  // turn and stays. The log shows the skipped move.
  function canAct(fighter) {
    if (fighter.status === 'sleep') {
      fighter.status = null;
      renderStatus(fighter.role);
      addLog([{ text: fighter.name + ' is asleep — cannot move! It wakes up.', kind: 'sleep' }]);
      return false;
    }
    if (fighter.status === 'para' && Math.random() < PARA_SKIP) {
      addLog([{ text: fighter.name + ' is paralyzed — cannot move!', kind: 'para' }]);
      return false;
    }
    return true;
  }

  async function runTurn(playerMove) {
    state.busy = true;
    setMovesDisabled(true);

    const sequence = orderMoves(playerMove, pickTargetMove());
    let stepIndex = 0;

    for (const step of sequence) {
      const attacker = state[step.role];
      const defender = state[otherRole(step.role)];
      const second = stepIndex === 1;
      stepIndex += 1;

      if (!canAct(attacker)) {
        await sleep(700);
        continue;
      }

      if (step.move.special) await performSpecial(attacker, defender);
      else await performAttack(attacker, defender, step.move, second);

      if (defender.currentHp <= 0) {
        endBattle(attacker, defender);
        return;
      }
    }

    const down = await endOfTurnEffects();
    if (down) {
      endBattle(state[otherRole(down)], state[down]);
      return;
    }

    state.turn += 1;
    state.busy = false;
    updateSpecial();
    setMovesDisabled(false);
    updateTurnStrip();
    addLog([{ text: '— Turn ' + state.turn + ' —', kind: 'turn' }]);
  }

  // Burn takes 5 HP at the end of each turn, before Leftovers heals. If burn
  // empties a bar, that fighter faints and the other side wins. Both ticks run
  // in move order, so the first one down loses. Leftovers works on both sides,
  // once per turn, and fires only on a bar that is not full.
  async function endOfTurnEffects() {
    const lines = [];
    const first = firstMover();
    const order = [first.role, otherRole(first.role)];

    for (const role of order) {
      const mon = state[role];
      if (!mon || mon.status !== 'burn' || mon.currentHp <= 0) continue;
      mon.currentHp = Math.max(0, mon.currentHp - BURN_DMG);
      renderHP(role);
      lines.push({ text: mon.name + ' is hurt by burn — ' + BURN_DMG + ' DMG', kind: 'burn' });
      if (mon.currentHp <= 0) {
        addLog(lines);
        await sleep(420);
        return role;
      }
    }

    ['player', 'target'].forEach(function (role) {
      const mon = state[role];
      const it = itemOf(mon);
      if (!mon || !it || !it.heal || it.below || mon.itemUsed) return;
      if (mon.currentHp <= 0 || mon.currentHp >= mon.maxHp) return;

      const heal = Math.min(it.heal, mon.maxHp - mon.currentHp);
      mon.currentHp += heal;
      renderHP(role);
      lines.push({ text: it.name + ': ' + mon.name + ' restores ' + heal + ' HP.', kind: 'item' });
    });

    if (lines.length === 0) return null;
    addLog(lines);
    await sleep(420);
    return null;
  }

  async function performAttack(attacker, defender, move, second) {
    const atkEl = $(attacker.role + '-sprite');
    const defEl = $(defender.role + '-sprite');
    const lunge = attacker.role === 'player' ? 'lunge-player' : 'lunge-target';

    atkEl.classList.add(lunge);
    await sleep(170);
    atkEl.classList.remove('lunge-player', 'lunge-target');
    await sleep(40);

    const hit = Math.random() <= effectiveAccuracy(attacker, defender, move);
    if (!hit) {
      sound.miss();
      addLog([{ text: attacker.name + ' used ' + move.name + ' — it missed!', kind: 'miss' }]);
      await sleep(650);
      return;
    }

    const dmg = resolveDamage(attacker, defender, move, second);
    applyDamage(defender, dmg.total);
    sound.hit();
    defEl.classList.add('hit-flash');

    const lines = [{ text: attacker.name + ' used ' + move.name + ' — ' + dmg.total + ' DMG', kind: 'hit' }];
    if (dmg.crit) {
      lines.push({ text: 'Critical hit! ×' + dmg.critMult, kind: 'crit' });
    }
    if (dmg.stabHit) {
      lines.push({ text: 'Same-type attack bonus! ×' + dmg.stab, kind: 'weak' });
    }
    if (dmg.weaknessHit) {
      lines.push({ text: 'Weakness hit! ×' + dmg.typeMult, kind: 'weak' });
    }
    if (dmg.resistHit) {
      lines.push({ text: 'Resisted! ×' + dmg.typeMult, kind: 'weak' });
    }
    if (dmg.boost) {
      const ab = abilityOf(attacker);
      lines.push({ text: ab.name + '! +' + dmg.boost + ' DMG', kind: 'ability' });
    }
    if (dmg.guard) {
      const ab = abilityOf(defender);
      lines.push({ text: ab.name + '! −' + dmg.guard + ' DMG', kind: 'ability' });
    }
    // A Fire hit charges Flash Fire for the rest of the battle.
    if (move.type === 'Fire' && defender.currentHp > 0) {
      const dab = abilityOf(defender);
      if (dab && dab.boost && dab.boost.afterFire && !defender.flashFire) {
        defender.flashFire = true;
        lines.push({ text: dab.name + '! ' + defender.name + ' powers up its Fire moves.', kind: 'ability' });
      }
    }
    berryCheck(defender, lines);
    applyMoveEffect(attacker, defender, move, lines);
    addLog(lines);

    await sleep(380);
    defEl.classList.remove('hit-flash');
    await sleep(560);
  }

  // Squirtle evolves, then the cannons and four rockets hit the other side.
  async function performSpecial(attacker, defender) {
    const sp = attacker.special;
    const atkEl = $(attacker.role + '-sprite');
    const defEl = $(defender.role + '-sprite');

    sound.special();
    addLog([{ text: attacker.name + ' is wrapped in a blinding light…', kind: 'special' }]);

    // The mega form takes the stage under cover of the light, before the glow
    // starts. The whole animation then shows one drawing, instead of swapping
    // the picture halfway through it.
    attacker.mega = true;
    attacker.name = sp.megaName;
    renderHUD();

    atkEl.classList.add('evolving');
    await sleep(640);
    atkEl.classList.remove('evolving');
    atkEl.classList.add('mega', 'mega-pop');
    await sleep(480);
    atkEl.classList.remove('mega-pop');

    addLog([{ text: attacker.name + ' aims its cannons! ' + sp.name + '!', kind: 'special' }]);
    await sleep(220);
    const mark = await fireVolley(atkEl, defEl);

    const dmg = specialDamage(attacker, defender);
    applyDamage(defender, dmg.total);

    addLog([
      { text: attacker.name + ' used ' + sp.name + ' — ' + dmg.total + ' DMG', kind: 'hit' },
      {
        text: defender.currentHp > 0
          ? 'The blast stops one point short — ' + defender.name + ' hangs on with 1 HP!'
          : 'The last point finishes ' + defender.name + '.',
        kind: 'special'
      }
    ]);

    if (mark) mark.remove();
  }

  function centerOf(el) {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  const HIT_MARK =
    '<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">' +
      '<path d="M20 1 L24.5 14 L37 9 L28 20 L37 31 L24.5 26 L20 39 L15.5 26 L3 31 L12 20 L3 9 L15.5 14 Z" ' +
        'fill="#fde047" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/>' +
    '</svg>';

  function spawnImpact(arena, arenaBox, target, kind, index) {
    const puff = document.createElement('div');
    puff.className = 'impact ' + kind;
    puff.style.left = (target.x - arenaBox.left + (index % 2 ? 11 : -11)) + 'px';
    puff.style.top = (target.y - arenaBox.top + (index - 1.5) * 10) + 'px';
    arena.appendChild(puff);
    setTimeout(function () { puff.remove(); }, 560);
  }

  async function fireVolley(atkEl, defEl) {
    const arena = $('arena');
    const arenaBox = arena.getBoundingClientRect();
    const from = centerOf(atkEl);
    const to = centerOf(defEl);

    // Reduced motion: no flying shots, just one static mark on the target.
    // The caller clears it, so it stays up while the damage lands.
    if (REDUCED) {
      const mark = document.createElement('div');
      mark.className = 'hit-mark';
      mark.innerHTML = HIT_MARK;
      mark.style.left = (to.x - arenaBox.left) + 'px';
      mark.style.top = (to.y - arenaBox.top) + 'px';
      arena.appendChild(mark);
      await wait(600);
      return mark;
    }

    const shots = [];
    for (let i = 0; i < 4; i += 1) {
      shots.push({ kind: 'blast', ox: -16 + i * 11, oy: -26, delay: i * 120 });
      shots.push({ kind: 'rocket', ox: -12 + i * 9, oy: -6, delay: 60 + i * 120 });
    }

    let flashed = false;

    const runs = shots.map(function (shot, index) {
      const proj = document.createElement('div');
      proj.className = 'projectile ' + shot.kind;
      proj.style.left = (from.x + shot.ox - arenaBox.left) + 'px';
      proj.style.top = (from.y + shot.oy - arenaBox.top) + 'px';
      arena.appendChild(proj);

      const dx = to.x - (from.x + shot.ox);
      const dy = to.y - (from.y + shot.oy);
      const end = 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px)) scale(1)';
      const frames = [
        { transform: 'translate(-50%, -50%) scale(0.35)', opacity: 0 },
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1, offset: 0.14 }
      ];

      if (shot.kind === 'rocket') {
        frames.push({
          transform: 'translate(calc(-50% + ' + (dx * 0.55) + 'px), calc(-50% + ' + (dy * 0.55 - 46) + 'px)) scale(1)',
          opacity: 1,
          offset: 0.62
        });
      }
      frames.push({ transform: end, opacity: 1 });

      return proj.animate(frames, {
        duration: shot.kind === 'rocket' ? 520 : 430,
        delay: shot.delay,
        easing: 'ease-in',
        fill: 'both'
      }).finished.then(function () {
        proj.remove();
        spawnImpact(arena, arenaBox, to, shot.kind, index);
        if (!flashed) {
          flashed = true;
          defEl.classList.add('hit-flash');
          setTimeout(function () { defEl.classList.remove('hit-flash'); }, 420);
        }
      }).catch(function () { proj.remove(); });
    });

    await Promise.all(runs);
    await sleep(320);
  }

  function endBattle(winner, loser) {
    state.phase = 'over';

    $(loser.role + '-sprite').classList.add('fainted');
    renderHP(loser.role);

    const youWin = winner.role === 'player';
    record.battles += 1;
    if (youWin) {
      record.wins += 1;
      record.streak += 1;
      if (record.streak > record.best) record.best = record.streak;
      record.collected[state.player.id] = true;
      sound.win();
    } else {
      record.streak = 0;
      sound.lose();
    }
    saveRecord();

    addLog([
      { text: loser.name + ' fainted!', kind: 'faint' },
      { text: youWin ? 'You win the battle!' : winner.name + ' wins the battle.', kind: 'result' },
      {
        text: (youWin ? 'Streak ' + record.streak + ' · best ' + record.best : 'Streak 0 · best ' + record.best) +
          ' · ' + collectedCount() + '/' + rosterSize() + ' collected',
        kind: 'result'
      }
    ]);

    updateTurnStrip();
    renderEndOptions(youWin);
  }

  /* =========================================================
     RENDERING
     ========================================================= */
  function renderHUD() {
    ['target', 'player'].forEach(function (role) {
      const mon = state[role];
      if (!mon) return;

      const isPlayer = role === 'player';
      const goesFirst = isPlayer ? state.playerGoesFirst : !state.playerGoesFirst;

      const typeEl = $(role + '-type');
      const orderEl = $(role + '-order');

      $(role + '-name').textContent = mon.name;
      typeEl.textContent = mon.type;
      typeEl.className = 'type-pill type-' + mon.type.toLowerCase();
      $(role + '-weakness').textContent = 'Weak: ' + weakNames(mon.type) + ' · Resists: ' + resistNames(mon.type);
      $(role + '-kit').textContent = kitText(mon);
      orderEl.textContent = goesFirst ? '1ST' : '2ND';
      orderEl.className = goesFirst ? 'order-badge first-badge' : 'order-badge';

      // Cut art covers both views: back for you, front for the foe, and the
      // same rule for the mega form. If a file is missing, the fallback keeps
      // the built-in drawing in its place.
      const artBox = $(role + '-art');
      const side = isPlayer ? 'B' : 'F';
      const art = mon.mega ? MEGA_BLASTOISE : mon;
      const margin = art.artMargin ? ' class="keeps-margin"' : '';
      artBox.innerHTML = '<img' + margin + ' data-side="' + side + '" src="' +
        artPath(art, side) + '" alt="" />';
      artFallback(artBox, art);
      const spriteEl = $(role + '-sprite');
      spriteEl.classList.remove('fainted');
      spriteEl.classList.toggle('mega', Boolean(mon.mega));

      renderHP(role);
      renderStatus(role);
    });
  }

  function renderHP(role) {
    const mon = state[role];
    if (!mon) return;

    const pct = Math.max(0, Math.min(100, (mon.currentHp / mon.maxHp) * 100));
    const fill = $(role + '-hp-fill');

    fill.style.width = pct + '%';
    fill.style.backgroundColor = pct > 50 ? 'var(--hp-high)' : pct > 20 ? 'var(--hp-mid)' : 'var(--hp-low)';
    $(role + '-hp-text').textContent = mon.currentHp + ' / ' + mon.maxHp;
  }

  // The HUD status line: the current status and any ATK stage. It stays hidden
  // when the fighter has neither.
  function renderStatus(role) {
    const mon = state[role];
    const el = $(role + '-status');
    if (!mon || !el) return;

    const parts = [];
    if (mon.status === 'burn') parts.push('<span class="status-tag status-burn">Burned</span>');
    else if (mon.status === 'para') parts.push('<span class="status-tag status-para">Paralyzed</span>');
    else if (mon.status === 'sleep') parts.push('<span class="status-tag status-sleep">Asleep</span>');
    if (mon.stage > 0) {
      parts.push('<span class="status-tag status-stage">ATK +' + Math.round(ATK_STAGE_STEP * mon.stage * 100) + '%</span>');
    }
    el.innerHTML = parts.join('');
    el.classList.toggle('hidden', parts.length === 0);
  }

  function renderMoves() {
    dom.panel.classList.remove('over', 'has-special');
    dom.panel.innerHTML = '';

    state.player.moves.forEach(function (move, index) {
      const mult = typeMultiplier(state.target.type, move.type);
      const stab = stabMultiplier(state.player, move);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'move-btn';
      btn.innerHTML =
        '<span class="move-top-row">' +
          '<span class="move-title">' + move.name + '</span>' +
          '<span class="move-type-tag type-' + move.type.toLowerCase() + '">' + move.type + '</span>' +
        '</span>' +
        '<span class="move-sub">PWR ' + move.power +
          (move.accuracy < 1 ? ' · ' + accuracyText(move.accuracy) + '% ACC' : '') +
          (move.priority ? ' · FIRST' : '') +
          (stab > 1 ? ' · <span class="move-stab-hint">STAB ×' + stab + '</span>' : '') +
          (mult > 1 ? ' · <span class="move-weak-hint">×' + mult + '</span>' : '') +
          (mult < 1 ? ' · <span class="move-resist-hint">×' + mult + '</span>' : '') +
        '</span>';
      btn.setAttribute(
        'aria-label',
        'Use ' + move.name + ', ' + move.type + ' type, ' + move.power + ' power' +
          (move.accuracy < 1 ? ', ' + accuracyText(move.accuracy) + ' percent accuracy' : '') +
          (move.priority ? ', always strikes first' : '') +
          (stab > 1 ? ', same-type bonus 1.5 times damage' : '') +
          (mult > 1 ? ', weak hit, 2 times damage' : '') +
          (mult < 1 ? ', resisted, 0.5 times damage' : '')
      );
      btn.addEventListener('click', function () { chooseMove(index); });
      dom.panel.appendChild(btn);
    });
  }

  // The special button appears only while the foe is under 25% of its total HP.
  function updateSpecial() {
    const ready = specialReady();
    const existing = dom.panel.querySelector('.special-btn');

    if (!ready) {
      if (existing) {
        existing.remove();
        dom.panel.classList.remove('has-special');
      }
      return;
    }
    if (existing) return;

    const sp = state.player.special;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'move-btn special-btn';
    btn.innerHTML =
      '<span class="move-top-row">' +
        '<span class="move-title">' + sp.name + '</span>' +
        '<span class="move-type-tag type-water">TO 1 HP</span>' +
      '</span>' +
      '<span class="move-sub">Foe under ' + Math.round(sp.unlockBelow * 100) + '% HP · leaves 1 HP · always first</span>';
    btn.setAttribute('aria-label', 'Use special move ' + sp.name + ', leaves the foe on 1 HP, always strikes first');
    btn.addEventListener('click', chooseSpecial);
    dom.panel.appendChild(btn);
    dom.panel.classList.add('has-special');
    addLog([{ text: 'Mega stone charged! ' + sp.name + ' is ready.', kind: 'special' }]);
  }

  function renderEndOptions(youWin) {
    dom.panel.classList.remove('has-special');
    dom.panel.classList.add('over');
    dom.panel.innerHTML = '';

    const rematch = document.createElement('button');
    rematch.type = 'button';
    rematch.className = 'end-btn';
    rematch.textContent = 'REMATCH';
    // A rematch picks a foe at random again, so the same opponent does not come back.
    rematch.addEventListener('click', function () { startBattle(state.player.id); });

    const switchBtn = document.createElement('button');
    switchBtn.type = 'button';
    switchBtn.className = 'end-btn secondary';
    switchBtn.textContent = 'SWITCH POKÉMON';
    switchBtn.addEventListener('click', openSelection);

    dom.panel.appendChild(rematch);

    // The share button is offered on a win only, so it always shares a result
    // the player wants to keep.
    if (youWin) {
      const share = document.createElement('button');
      share.type = 'button';
      share.className = 'end-btn secondary share-btn';
      share.textContent = 'SHARE';
      share.addEventListener('click', shareResult);
      dom.panel.appendChild(share);
    }

    dom.panel.appendChild(switchBtn);
    rematch.focus();
  }

  // On a phone, share the result sheet. On a desktop, copy the text. If either
  // one is blocked, show the text so it can be copied by hand: the button always
  // answers a click.
  function shareResult() {
    const text = 'I won with ' + state.player.name + ' in 1v1 Pocket Battle! Win streak ' + record.streak + '.';
    const url = 'https://drewskionfire.github.io/Pokemans/';
    const full = text + ' ' + url;
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

    if (navigator.share && coarse) {
      navigator.share({ title: '1v1 Pocket Battle', text: text, url: url }).catch(function () { copyResult(full); });
      return;
    }
    copyResult(full);
  }

  function copyResult(full) {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      window.prompt('Copy your result:', full);
      return;
    }

    // A browser that is not focused leaves the write pending, so a short timer
    // falls back to the text in a prompt instead of a dead button.
    let settled = false;
    const timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      window.prompt('Copy your result:', full);
    }, 1200);

    navigator.clipboard.writeText(full).then(function () {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      flashShare('COPIED!');
    }).catch(function () {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      window.prompt('Copy your result:', full);
    });
  }

  function flashShare(text) {
    const btn = dom.panel.querySelector('.share-btn');
    if (!btn) return;
    const label = btn.textContent;
    btn.textContent = text;
    setTimeout(function () { btn.textContent = label; }, 1600);
  }

  function setMovesDisabled(disabled) {
    Array.prototype.forEach.call(dom.panel.querySelectorAll('.move-btn'), function (btn) {
      btn.disabled = disabled;
    });
  }

  function renderRecord() {
    const line = $('record-line');
    if (!line) return;
    if (record.battles === 0) {
      line.textContent = 'Win a battle to start a streak · 0/' + rosterSize() + ' collected';
      return;
    }
    line.textContent = 'Wins ' + record.wins + ' · Streak ' + record.streak + ' · Best ' + record.best +
      ' · ' + collectedCount() + '/' + rosterSize() + ' collected';
  }

  function renderMute() {
    const btn = $('mute-btn');
    btn.setAttribute('aria-pressed', record.muted ? 'true' : 'false');
    btn.setAttribute('aria-label', record.muted ? 'Turn sound on' : 'Mute sound');
  }

  function updateTurnStrip() {
    dom.turnLabel.textContent = state.phase === 'over' ? 'Battle over' : 'Turn ' + state.turn;
    dom.orderNote.textContent = !state.player
      ? '—'
      : (state.playerGoesFirst ? state.player.name : state.target.name) + ' moves 1st';
  }

  /* =========================================================
     LOG
     ========================================================= */
  function clearLog() {
    dom.log.innerHTML = '';
  }

  function addLog(entries) {
    entries.forEach(function (entry) {
      const line = document.createElement('div');
      line.className = 'log-line log-' + (entry.kind || 'hit');
      line.textContent = entry.text;
      dom.log.appendChild(line);
    });

    while (dom.log.children.length > 60) {
      dom.log.removeChild(dom.log.firstChild);
    }

    dom.log.scrollTop = dom.log.scrollHeight;
  }

  /* =========================================================
     INPUT WIRING
     ========================================================= */
  dom.okBtn.addEventListener('click', confirmCoinFlip);

  $('mute-btn').addEventListener('click', function () {
    record.muted = !record.muted;
    saveRecord();
    renderMute();
    if (!record.muted) sound.hit();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' && state.phase === 'coin' && !dom.okBtn.disabled) {
      event.preventDefault();
      confirmCoinFlip();
      return;
    }

    if (state.phase !== 'battling' || state.busy) return;

    const n = parseInt(event.key, 10);
    if (n >= 1 && n <= state.player.moves.length) {
      event.preventDefault();
      chooseMove(n - 1);
      return;
    }

    if (n === 5 && specialReady()) {
      event.preventDefault();
      chooseSpecial();
    }
  });

  /* =========================================================
     INSTALL BUTTON
     ========================================================= */
  // Chrome fires beforeinstallprompt only when the game can be installed as an
  // app and is not installed yet. Until then the button stays hidden.
  let installPrompt = null;
  const installBtn = $('install-btn');

  function hideInstallButton() {
    installPrompt = null;
    if (installBtn) installBtn.classList.add('hidden');
  }

  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    const standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
    if (standalone) return;
    installPrompt = event;
    if (installBtn) installBtn.classList.remove('hidden');
  });

  if (installBtn) {
    installBtn.addEventListener('click', function () {
      if (!installPrompt) return;
      const promptEvent = installPrompt;
      hideInstallButton();
      promptEvent.prompt();
      if (promptEvent.userChoice && typeof promptEvent.userChoice.then === 'function') {
        promptEvent.userChoice.catch(function () {});
      }
    });
  }

  window.addEventListener('appinstalled', hideInstallButton);

  renderMute();
  openSelection();

  // Chrome on Android needs a service worker with a fetch handler to install
  // the game as an app with its real icon, not as a shortcut with a Chrome badge.
  // The ?v= query carries the build number to the worker, which names its cache
  // after it and saves the page files under the same number.
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      const script = BUILD_VERSION ? 'sw.js?v=' + encodeURIComponent(BUILD_VERSION) : 'sw.js';
      navigator.serviceWorker.register(script).catch(function () {});
    });
  }
})();
