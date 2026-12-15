# Reference: the real type chart, from Pokémon Database

Source: https://pokemondb.net/type, read in December 2026. This is the real games' chart
(Generations 6 to 9). Our game does not use it yet. Keep it here as the reference for new
types, new moves and the type ideas in `docs/IDEAS.md`.

## The 18 types

Normal, Fire, Water, Electric, Grass, Ice, Fighting, Poison, Ground, Flying, Psychic, Bug,
Rock, Ghost, Dragon, Dark, Steel, Fairy.

## The chart

`2×` is super effective, `½×` is not very effective, `0×` is no effect.

| Type | Deals 2× to | Deals ½× to | Deals 0× to | Takes 2× from | Takes ½× from | Takes 0× from |
|---|---|---|---|---|---|---|
| Normal | — | Rock, Steel | Ghost | Fighting | — | Ghost |
| Fire | Grass, Ice, Bug, Steel | Fire, Water, Rock, Dragon | — | Water, Ground, Rock | Fire, Grass, Ice, Bug, Steel, Fairy | — |
| Water | Fire, Ground, Rock | Water, Grass, Dragon | — | Electric, Grass | Fire, Water, Ice, Steel | — |
| Electric | Water, Flying | Electric, Grass, Dragon | Ground | Ground | Electric, Flying, Steel | — |
| Grass | Water, Ground, Rock | Fire, Grass, Poison, Flying, Bug, Dragon, Steel | — | Fire, Ice, Poison, Flying, Bug | Water, Electric, Grass, Ground | — |
| Ice | Grass, Ground, Flying, Dragon | Fire, Water, Ice, Steel | — | Fire, Fighting, Rock, Steel | Ice | — |
| Fighting | Normal, Ice, Rock, Dark, Steel | Poison, Flying, Psychic, Bug, Fairy | Ghost | Flying, Psychic, Fairy | Bug, Rock, Dark | — |
| Poison | Grass, Fairy | Poison, Ground, Rock, Ghost | Steel | Ground, Psychic | Grass, Fighting, Poison, Bug, Fairy | — |
| Ground | Fire, Electric, Poison, Rock, Steel | Grass, Bug | Flying | Water, Grass, Ice | Poison, Rock | Electric |
| Flying | Grass, Fighting, Bug | Electric, Rock, Steel | — | Electric, Ice, Rock | Grass, Fighting, Bug | Ground |
| Psychic | Fighting, Poison | Psychic, Steel | Dark | Bug, Ghost, Dark | Fighting, Psychic | — |
| Bug | Grass, Psychic, Dark | Fire, Fighting, Poison, Flying, Ghost, Steel, Fairy | — | Fire, Flying, Rock | Grass, Fighting, Ground | — |
| Rock | Fire, Ice, Flying, Bug | Fighting, Ground, Steel | — | Water, Grass, Fighting, Ground, Steel | Normal, Fire, Poison, Flying | — |
| Ghost | Psychic, Ghost | Dark | Normal | Ghost, Dark | Poison, Bug | Normal, Fighting |
| Dragon | Dragon | Steel | Fairy | Ice, Dragon, Fairy | Fire, Water, Electric, Grass | — |
| Dark | Psychic, Ghost | Fighting, Dark, Fairy | — | Fighting, Bug, Fairy | Ghost, Dark | Psychic |
| Steel | Ice, Rock, Fairy | Fire, Water, Electric, Steel | — | Fire, Fighting, Ground | Normal, Fire, Water, Electric, Grass, Ice, Flying, Psychic, Bug, Rock, Dragon, Steel, Fairy | Poison |
| Fairy | Fighting, Dragon, Dark | Fire, Poison, Steel | — | Poison, Steel | Fighting, Bug, Dark | Dragon |

To read a row as a defender, use the "takes" columns. Example: Pikachu is Electric, so it
takes 2× from Ground and ½× from Electric, Flying and Steel.

## Two more rules from the same page

- **STAB (same type attack bonus).** A move of the same type as its user does 1.5× damage.
  A Water Pokémon using a Water move on a Ground/Rock Pokémon does 2 × 2 × 1.5 = 6× damage.
- **Stacking.** A dual-type defender applies both halves, so a double weakness is 4× and a
  double resistance is ¼×.

## Chart changes over the games

- Generation 1: no Dark or Steel. Ghost did 0× to Psychic (a bug). Bug was 2× on Poison and
  Poison 2× on Bug. Ice was neutral on Fire.
- Generations 2 to 5: no Fairy. Ghost and Dark did ½× to Steel; from Gen 6 they are neutral.

## How our game compares

Our game has 7 types and one chain: Fire → Water → Lightning → Fighting → Psychic →
Darkness → Grass → Fire. An arrow reads "is weak to". A weakness hit is a flat +10 DMG.
See `docs/reference/type-chart.md` for that, and for the two steps that do not match the
real chart.

Our names against the real names:

| Ours | Real |
|---|---|
| Lightning | Electric |
| Darkness | Dark |
| Fire, Water, Grass, Fighting, Psychic | the same |

The real chart agrees with our chain on Water beats Fire, Lightning beats Water, Psychic
beats Fighting and Darkness beats Psychic. It does not agree on Lightning being weak to
Fighting (real: weak to Ground) or Darkness being weak to Grass (real: weak to Fighting, Bug,
Fairy).

Darkness now takes the real Fighting hit as a second weakness, at +5, because two bodies
carry Darkness and one carries Fighting. Grass still beats Darkness through the chain. The
only off step left is Lightning.

## Which types to add next

These real types fill the holes in our chain and are easy to explain to a player:

| Type | Why it fits | Real weaknesses |
|---|---|---|
| Ground | It is the real answer to Lightning, so Pikachu gets a true counter | Water, Grass, Ice; 0× from Electric |
| Steel | It resists the most types, so it makes a tank | Fire, Fighting, Ground |
| Ice | It beats Grass and Dragon, so it gives the chain a second angle | Fire, Fighting, Rock, Steel |
| Ghost | It pairs with Darkness and Psychic | Ghost, Dark |
| Fairy | It beats Fighting, Dragon and Dark, so it fixes the Fighting problem | Poison, Steel |

Do not use `type/x2` style numbers blindly in our game. A flat +10 is already a whole hit at
60 damage on a 290 HP bar. A 2× multiplier would be about 60 more damage. A 10-point cut was
tested in December 2026 and broke most pairs, so the live game keeps a flat +10 with a few
tuned pairs and one defence.
