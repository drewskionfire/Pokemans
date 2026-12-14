# Reference: Pokémon types

For the full 18-type chart with the 2×, ½× and 0× numbers, see
`docs/reference/pokemondb-types.md` (harvested from https://pokemondb.net/type).

Saved from `pokemon_types.csv` and `pokemon_complete.csv`, December 2026.
These are the real games' rules. Our game does not use them. Pikachu is now the
first Lightning Pokémon, and this chart is the reference for the ones after him.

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

## How our game differs

Our game uses one chain of 7 types and a flat +10 damage for a weakness hit:

    Fire -> Water -> Lightning -> Fighting -> Psychic -> Darkness -> Grass -> Fire

Our game also has a Metal type for Steelix. Metal is weak to Fire (it is in the chain map,
but no other type leads to it), and Steelix also takes the Fire and Fighting weakness hits
from the real chart. Lightning takes 10 less from Metal moves, and that is the only
defence in the game.

Darkness takes the real Fighting weakness hit as a second weakness. The chain still puts
Grass over Darkness. The Fighting hit is +5, not +10, because two bodies carry Darkness
(Tyranitar and Gengar) and one carries Fighting (Machop); a whole hit there is a cliff on
both cells. See
`WEAK_BONUS_FOR` in `js/game.js`.

Read an arrow as "is weak to". Our chain matches the real chart on these steps:
Water beats Fire, Lightning (electric) beats Water, Psychic beats Fighting,
Darkness beats Psychic.

Two details do not match the real games:
- Lightning is weak to Fighting. In the real chart electric is weak to ground.
- Darkness is weak to Grass in the chain. In the real chart dark is weak to
  fighting, bug and fairy. The real Fighting relation is now a second weakness at
  +5, so Grass and Fighting both hit Darkness. (This line used to say Fire, which
  was a reading mistake: in our chain Grass beats Darkness, and the code and the
  batches agree with that.)

## What this means for the next Pokémon

An Electric (Lightning) Pokémon closes the wheel for Squirtle:
- It gets the +20 hit on Water, so Squirtle can take a weakness hit at last.
- Machop gets the +20 hit on it, because our chain puts Fighting over Lightning.
- In the real chart electric has one weakness (ground) and hits water and
  flying. Keep that in mind when you pick its moves.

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
the 400-battle batch in `docs/CHECKLIST.md`.
