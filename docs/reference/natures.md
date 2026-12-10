# Reference: natures, from Pokémon Database

Source: https://pokemondb.net/mechanics/natures, read in December 2026. Natures are a real
game mechanic from Generation 3 on. Our game has no natures yet. This file is the data for
the nature idea in `docs/IDEAS.md`.

## The rule

Every Pokémon has one of 25 natures. A nature raises one stat by 10% and lowers another by
10%. Five natures raise and lower the same stat, so they do nothing.

## The 25 natures

| Nature | Raises | Lowers |
|---|---|---|
| Adamant | Attack | Sp. Atk |
| Bashful | Sp. Atk | Sp. Atk |
| Bold | Defense | Attack |
| Brave | Attack | Speed |
| Calm | Sp. Def | Attack |
| Careful | Sp. Def | Sp. Atk |
| Docile | Defense | Defense |
| Gentle | Sp. Def | Defense |
| Hardy | Attack | Attack |
| Hasty | Speed | Defense |
| Impish | Defense | Sp. Atk |
| Jolly | Speed | Sp. Atk |
| Lax | Defense | Sp. Def |
| Lonely | Attack | Defense |
| Mild | Sp. Atk | Defense |
| Modest | Sp. Atk | Attack |
| Naive | Speed | Sp. Def |
| Naughty | Attack | Sp. Def |
| Quiet | Sp. Atk | Speed |
| Quirky | Sp. Def | Sp. Def |
| Rash | Sp. Atk | Sp. Def |
| Relaxed | Defense | Speed |
| Sassy | Sp. Def | Speed |
| Serious | Speed | Speed |
| Timid | Speed | Attack |

## Natures by stat

Rows raise, columns lower. The diagonal does nothing.

|  | −Attack | −Defense | −Sp. Atk | −Sp. Def | −Speed |
|---|---|---|---|---|---|
| +Attack | Hardy | Lonely | Adamant | Naughty | Brave |
| +Defense | Bold | Docile | Impish | Lax | Relaxed |
| +Sp. Atk | Modest | Mild | Bashful | Rash | Quiet |
| +Sp. Def | Calm | Gentle | Careful | Quirky | Sassy |
| +Speed | Timid | Hasty | Jolly | Naive | Serious |

## Notes for our game

- Our game has one attack stat and one HP bar, and no speed stat. A nature here would change
  ATK by 10% and HP by 10%, which is small next to the flat +10 weakness bonus. A ±10% on
  ATK 28 is under 3 points.
- The speed natures only make sense if the coin flip goes and a speed stat comes in. That is
  a bigger change than a nature table.
- The flavour part of natures (liked and disliked berry flavours) is a free way to give each
  Pokémon a line of text on its card: raised stat = liked flavour, lowered = disliked.
