# Reference: Pokémon types

For the full 18-type chart with the 2×, ½× and 0× numbers, see
`docs/reference/pokemondb-types.md` (harvested from https://pokemondb.net/type).

Saved from `pokemon_types.csv` and `pokemon_complete.csv`, December 2026.
These are the real games' rules. The live `?v=76` build uses them for the types in
play (2× and 0.5×; 0× entries are left out for now). Pikachu is the Lightning
Pokémon, and this chart is the reference for any new bodies.

## The real type chart

`x2` means double damage, `x0` means no damage.

Real type names are used here. Our game calls `electric` Lightning and `dark`
Darkness.

| Type | Deals x2 to | Takes x2 from | Deals x0 to | Takes x0 from |
|---|---|---|---|---|
| normal | rock, steel | fighting | ghost | ghost |
| fighting | normal, rock, steel, ice, dark | flying, psychic, fairy | ghost | — |
| flying | fighting, bug, grass | rock, electric, ice | — | ground |
| poison | grass, fairy | ground, psychic | steel | — |
| ground | poison, rock, steel, fire, electric | water, grass, ice | flying | electric |
| rock | flying, bug, fire, ice | fighting, ground, steel, water, grass | — | — |
| bug | grass, psychic, dark | flying, rock, fire | — | — |
| ghost | ghost, psychic | ghost, dark | normal | normal, fighting |
| steel | rock, ice, fairy | fighting, ground, fire | — | poison |
| fire | bug, steel, grass, ice | ground, rock, water | — | — |
| water | ground, rock, fire | grass, electric | — | — |
| grass | ground, rock, water | flying, poison, bug, fire, ice | — | — |
| electric | flying, water | ground | ground | — |
| psychic | fighting, poison | bug, ghost, dark | dark | — |
| ice | flying, ground, grass, dragon | fighting, rock, steel, fire | — | — |
| dragon | dragon | ice, dragon, fairy | fairy | — |
| dark | ghost, psychic | fighting, bug, fairy | — | psychic |
| fairy | fighting, dragon, dark | poison, steel | — | dragon |

## How our game uses it

The live `?v=76` build uses the real chart for the types in play: ×2 for a weakness,
×0.5 for a resistance, plus ×1.5 STAB. It leaves out 0× immunities for now, so
Psychic on Darkness is neutral. The old chain and flat weakness bonuses are in git.
The simple chart lives in `js/game.js` (`TYPE_CHART`).

## Type coverage now

Pikachu (Lightning) closed the water weakness for Squirtle, so every type in the
chain has an attacker. A new body should take its moves from its real type. In the
real chart electric is weak to ground and hits water and flying; keep that in mind
if a Ground Pokémon is ever added.

## The big table

`pokemon_complete.csv` holds hundreds of Pokémon with 32 columns each. The ones
we can use:

| Column | Use |
|---|---|
| `name`, `type_1`, `type_2` | Pick the Pokémon and its type. |
| `hp`, `attack`, `defense`, `sp_attack`, `sp_defense`, `speed` | Compare candidates. Not our numbers. |
| `base_stat_total` | Fast way to rank a candidate by overall power. |
| `generation`, `is_legendary`, `is_mythical` | Keep the roster to common Pokémon if you want. |
| `flavor_text` | Text for the picker card if you ever want it. |

Do not use `sprite_url`. Those are remote PNG images. Our game draws its own
SVG art in `js/sprites.js`, and the pages stay self-contained.

How the real numbers compare with ours: a base stat of 39 HP and 52 attack
(Charmander) becomes 170 HP and 30 attack in our game. Multiply by about 4 for
HP and divide by about 2 for attack if you need a starting point. Then tune with
the fixed-foe batch in `tools/` (see `docs/CHECKLIST.md`).
