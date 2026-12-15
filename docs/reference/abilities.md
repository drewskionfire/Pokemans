# Reference: abilities, from Pokémon Database

Source: https://pokemondb.net/ability, read in December 2026. A Pokémon can have one
ability. Some Pokémon pick from two at random. Our game gives each Pokémon one ability and
one held item; the live list is in `js/game.js` (`ABILITIES`, `ITEMS`). This file is the
data for ability ideas in `docs/IDEAS.md`, and it only lists the abilities that suit our
small rules: one HP bar, one attack stat, no weather, no terrain, no status.

## Easy fits (one number or one check)

| Ability | Real effect text | Fit in our game |
|---|---|---|
| Torrent | Powers up Water-type moves in a pinch. | +10 to Water moves under 30% HP. Same family: Blaze (Fire), Overgrow (Grass), Swarm (Bug). |
| Flash Fire | Powers up Fire-type moves if it is hit by one. | +10 to Fire moves after taking a Fire hit. |
| Heatproof | Weakens the power of Fire-type moves. | −10 to incoming Fire moves. |
| Sturdy | It cannot be knocked out with one hit. | Survive a hit at 1 HP, once per battle. |
| Disguise | Avoids damage for one turn. | Skip one hit, once per battle. |
| No Guard | Ensures attacks by or against the Pokémon land. | Both sides hit 100%, misses are gone. |
| Compound Eyes | The Pokémon's accuracy is boosted. | +4% accuracy on the Pokémon's moves. |
| Analytic | Boosts move power when the Pokémon moves last. | +5 DMG when it moves second. |
| Slow Start | Temporarily halves Attack and Speed. | Half ATK for the first three turns. |
| Tough Claws | Boosts the power of contact moves. | +5 to a set of marked moves. |
| Aftermath | Damages the attacker landing the finishing hit. | 20 DMG back when the holder faints. |
| Wonder Guard | Only supereffective moves will hit. | Only weakness hits land; all else does 0. Very strong, keep for one Pokémon. |
| Sniper | Powers up moves if they become critical hits. | Needs critical hits first. |
| Serene Grace | Boosts the likelihood of added effects appearing. | Needs moves with added effects. |

## Hard fits (need a system we do not have)

| Ability | Real effect text | Needs |
|---|---|---|
| Motor Drive, Storm Drain, Lightning Rod family | Raises Speed or Sp. Atk when hit by a type. | A speed stat or a special stat. |
| Poison Heal | Restores HP if the Pokémon is poisoned. | Status conditions. |
| Pixilate, Aerilate, Dragonize, Normalize | Turns one type of move into another type. | Move rewrites; easy later, confusing now with 7 types. |
| Mold Breaker, Neutralizing Gas | Ignores or neutralises abilities. | Two or more abilities in play. |
| Ice Scales | Halves damage from Special moves. | A special stat split. |
| Sand Stream, Snow Warning, the Surge abilities | Set weather or terrain. | Weather and terrain. |
| Pickpocket, Sticky Hold, Harvest, Ripen, Pickup | Item play. | Held items. |
| Contrary, Simple, Moody, Anger Point | Stat changes. | Stat stages. |

## What to keep in mind

Our numbers are small. ATK 28 gives 10 damage, so a 10% boost is 1 point. Abilities that
add or cut a flat 5 to 10 damage, or that buy one turn, land at about the size of the +10
weakness bonus, which is one hit in a five-hit fight. An ability that halves damage or gives
two turns will decide a pair on its own.
