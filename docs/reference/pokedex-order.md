# Reference: every Pokémon in Pokédex order, with its evolution family

Source: PokéAPI (https://pokeapi.co), read in December 2026. All 1025 species, Generation 1
to Generation 9. This file is a reference for a bigger roster. The game does not read it.

The eight Pokémon in the game now are in bold: Bulbasaur, Charmander, Squirtle, Pikachu,
Machop, Mew, Steelix and Tyranitar.

## How the rows are ordered

The rows follow the National Pokédex number, with one change: a family stays together. When
the first member of a family comes up, its base form and then every evolution of that family
take the next slots. Then the order goes on with the next Pokédex number that is not placed
yet. So every stage 1 Pokémon has its evolutions right after it.

- Eevee is #133, so the Eevee family fills slots 162 to 170: Eevee first, then its eight
  evolutions. The order then goes on at #137 (Porygon), because #134 to #136 (Vaporeon,
  Jolteon and Flareon) are already placed.
- A family with a baby form keeps the baby first, even when the baby has the higher number.
  Mime Jr. is #439 and Mr. Mime is #122, so Mime Jr. comes first in that family.

## The columns

- **Order**: the slot in this file. Use it as the roster order.
- **Dex**: the National Pokédex number.
- **Pokémon**: the name.
- **Type**: one or two types, in the real games' names.
- **Stage**: Baby, Stage 1, Stage 2 or Stage 3, by how deep the Pokémon sits in its family.
- **Evolves from** and **Evolves into**: the neighbour and the condition. `—` means none.
  A branch lists every evolution.

## Notes

- The game calls four types by other names: Electric is **Lightning**, Dark is **Darkness**,
  Steel is **Metal** and Normal is **Colorless**.
- Some evolutions come in two forms: day or night, male or female, or a second item. The
  condition lists both, separated by "or".
- A few newer Pokémon evolve on a level up with an extra condition that PokéAPI does not
  record, such as walking steps. These read "level up, special condition".
- Mega forms, Gigantamax forms and regional forms are not Pokédex entries, so they have no
  row. Mega Blastoise in the game is one of these.

## The list

| Order | Dex | Pokémon | Type | Stage | Evolves from | Evolves into |
|---|---|---|---|---|---|---|
| 1 | 1 | **Bulbasaur** | Grass / Poison | Stage 1 | — | Ivysaur (level 16) |
| 2 | 2 | Ivysaur | Grass / Poison | Stage 2 | Bulbasaur (level 16) | Venusaur (level 32) |
| 3 | 3 | Venusaur | Grass / Poison | Stage 3 | Ivysaur (level 32) | — |
| 4 | 4 | **Charmander** | Fire | Stage 1 | — | Charmeleon (level 16) |
| 5 | 5 | Charmeleon | Fire | Stage 2 | Charmander (level 16) | Charizard (level 36) |
| 6 | 6 | Charizard | Fire / Flying | Stage 3 | Charmeleon (level 36) | — |
| 7 | 7 | **Squirtle** | Water | Stage 1 | — | Wartortle (level 16) |
| 8 | 8 | Wartortle | Water | Stage 2 | Squirtle (level 16) | Blastoise (level 36) |
| 9 | 9 | Blastoise | Water | Stage 3 | Wartortle (level 36) | — |
| 10 | 10 | Caterpie | Bug | Stage 1 | — | Metapod (level 7) |
| 11 | 11 | Metapod | Bug | Stage 2 | Caterpie (level 7) | Butterfree (level 10) |
| 12 | 12 | Butterfree | Bug / Flying | Stage 3 | Metapod (level 10) | — |
| 13 | 13 | Weedle | Bug / Poison | Stage 1 | — | Kakuna (level 7) |
| 14 | 14 | Kakuna | Bug / Poison | Stage 2 | Weedle (level 7) | Beedrill (level 10) |
| 15 | 15 | Beedrill | Bug / Poison | Stage 3 | Kakuna (level 10) | — |
| 16 | 16 | Pidgey | Normal / Flying | Stage 1 | — | Pidgeotto (level 18) |
| 17 | 17 | Pidgeotto | Normal / Flying | Stage 2 | Pidgey (level 18) | Pidgeot (level 36) |
| 18 | 18 | Pidgeot | Normal / Flying | Stage 3 | Pidgeotto (level 36) | — |
| 19 | 19 | Rattata | Normal | Stage 1 | — | Raticate (level 20) |
| 20 | 20 | Raticate | Normal | Stage 2 | Rattata (level 20) | — |
| 21 | 21 | Spearow | Normal / Flying | Stage 1 | — | Fearow (level 20) |
| 22 | 22 | Fearow | Normal / Flying | Stage 2 | Spearow (level 20) | — |
| 23 | 23 | Ekans | Poison | Stage 1 | — | Arbok (level 22) |
| 24 | 24 | Arbok | Poison | Stage 2 | Ekans (level 22) | — |
| 25 | 172 | Pichu | Electric | Baby | — | Pikachu (high friendship) |
| 26 | 25 | **Pikachu** | Electric | Stage 2 | Pichu (high friendship) | Raichu (use Thunder Stone) |
| 27 | 26 | Raichu | Electric | Stage 3 | Pikachu (use Thunder Stone) | — |
| 28 | 27 | Sandshrew | Ground | Stage 1 | — | Sandslash (level 22) |
| 29 | 28 | Sandslash | Ground | Stage 2 | Sandshrew (level 22) | — |
| 30 | 29 | Nidoran♀ | Poison | Stage 1 | — | Nidorina (level 16) |
| 31 | 30 | Nidorina | Poison | Stage 2 | Nidoran♀ (level 16) | Nidoqueen (use Moon Stone) |
| 32 | 31 | Nidoqueen | Poison / Ground | Stage 3 | Nidorina (use Moon Stone) | — |
| 33 | 32 | Nidoran♂ | Poison | Stage 1 | — | Nidorino (level 16) |
| 34 | 33 | Nidorino | Poison | Stage 2 | Nidoran♂ (level 16) | Nidoking (use Moon Stone) |
| 35 | 34 | Nidoking | Poison / Ground | Stage 3 | Nidorino (use Moon Stone) | — |
| 36 | 173 | Cleffa | Fairy | Baby | — | Clefairy (high friendship) |
| 37 | 35 | Clefairy | Fairy | Stage 2 | Cleffa (high friendship) | Clefable (use Moon Stone) |
| 38 | 36 | Clefable | Fairy | Stage 3 | Clefairy (use Moon Stone) | — |
| 39 | 37 | Vulpix | Fire | Stage 1 | — | Ninetales (use Fire Stone) |
| 40 | 38 | Ninetales | Fire | Stage 2 | Vulpix (use Fire Stone) | — |
| 41 | 174 | Igglybuff | Normal / Fairy | Baby | — | Jigglypuff (high friendship) |
| 42 | 39 | Jigglypuff | Normal / Fairy | Stage 2 | Igglybuff (high friendship) | Wigglytuff (use Moon Stone) |
| 43 | 40 | Wigglytuff | Normal / Fairy | Stage 3 | Jigglypuff (use Moon Stone) | — |
| 44 | 41 | Zubat | Poison / Flying | Stage 1 | — | Golbat (level 22) |
| 45 | 42 | Golbat | Poison / Flying | Stage 2 | Zubat (level 22) | Crobat (high friendship) |
| 46 | 169 | Crobat | Poison / Flying | Stage 3 | Golbat (high friendship) | — |
| 47 | 43 | Oddish | Grass / Poison | Stage 1 | — | Gloom (level 21) |
| 48 | 44 | Gloom | Grass / Poison | Stage 2 | Oddish (level 21) | Vileplume (use Leaf Stone); Bellossom (use Sun Stone) |
| 49 | 45 | Vileplume | Grass / Poison | Stage 3 | Gloom (use Leaf Stone) | — |
| 50 | 182 | Bellossom | Grass | Stage 3 | Gloom (use Sun Stone) | — |
| 51 | 46 | Paras | Bug / Grass | Stage 1 | — | Parasect (level 24) |
| 52 | 47 | Parasect | Bug / Grass | Stage 2 | Paras (level 24) | — |
| 53 | 48 | Venonat | Bug / Poison | Stage 1 | — | Venomoth (level 31) |
| 54 | 49 | Venomoth | Bug / Poison | Stage 2 | Venonat (level 31) | — |
| 55 | 50 | Diglett | Ground | Stage 1 | — | Dugtrio (level 26) |
| 56 | 51 | Dugtrio | Ground | Stage 2 | Diglett (level 26) | — |
| 57 | 52 | Meowth | Normal | Stage 1 | — | Persian (level 28); Perrserker (level 28) |
| 58 | 53 | Persian | Normal | Stage 2 | Meowth (level 28) | — |
| 59 | 863 | Perrserker | Steel | Stage 2 | Meowth (level 28) | — |
| 60 | 54 | Psyduck | Water | Stage 1 | — | Golduck (level 33) |
| 61 | 55 | Golduck | Water | Stage 2 | Psyduck (level 33) | — |
| 62 | 56 | Mankey | Fighting | Stage 1 | — | Primeape (level 28) |
| 63 | 57 | Primeape | Fighting | Stage 2 | Mankey (level 28) | Annihilape (use move) |
| 64 | 979 | Annihilape | Fighting / Ghost | Stage 3 | Primeape (use move) | — |
| 65 | 58 | Growlithe | Fire | Stage 1 | — | Arcanine (use Fire Stone) |
| 66 | 59 | Arcanine | Fire | Stage 2 | Growlithe (use Fire Stone) | — |
| 67 | 60 | Poliwag | Water | Stage 1 | — | Poliwhirl (level 25) |
| 68 | 61 | Poliwhirl | Water | Stage 2 | Poliwag (level 25) | Poliwrath (use Water Stone); Politoed (trade holding Kings Rock) |
| 69 | 62 | Poliwrath | Water / Fighting | Stage 3 | Poliwhirl (use Water Stone) | — |
| 70 | 186 | Politoed | Water | Stage 3 | Poliwhirl (trade holding Kings Rock) | — |
| 71 | 63 | Abra | Psychic | Stage 1 | — | Kadabra (level 16) |
| 72 | 64 | Kadabra | Psychic | Stage 2 | Abra (level 16) | Alakazam (use Linking Cord) |
| 73 | 65 | Alakazam | Psychic | Stage 3 | Kadabra (use Linking Cord) | — |
| 74 | 66 | **Machop** | Fighting | Stage 1 | — | Machoke (level 28) |
| 75 | 67 | Machoke | Fighting | Stage 2 | Machop (level 28) | Machamp (use Linking Cord) |
| 76 | 68 | Machamp | Fighting | Stage 3 | Machoke (use Linking Cord) | — |
| 77 | 69 | Bellsprout | Grass / Poison | Stage 1 | — | Weepinbell (level 21) |
| 78 | 70 | Weepinbell | Grass / Poison | Stage 2 | Bellsprout (level 21) | Victreebel (use Leaf Stone) |
| 79 | 71 | Victreebel | Grass / Poison | Stage 3 | Weepinbell (use Leaf Stone) | — |
| 80 | 72 | Tentacool | Water / Poison | Stage 1 | — | Tentacruel (level 30) |
| 81 | 73 | Tentacruel | Water / Poison | Stage 2 | Tentacool (level 30) | — |
| 82 | 74 | Geodude | Rock / Ground | Stage 1 | — | Graveler (level 25) |
| 83 | 75 | Graveler | Rock / Ground | Stage 2 | Geodude (level 25) | Golem (use Linking Cord) |
| 84 | 76 | Golem | Rock / Ground | Stage 3 | Graveler (use Linking Cord) | — |
| 85 | 77 | Ponyta | Fire | Stage 1 | — | Rapidash (level 40) |
| 86 | 78 | Rapidash | Fire | Stage 2 | Ponyta (level 40) | — |
| 87 | 79 | Slowpoke | Water / Psychic | Stage 1 | — | Slowbro (level 37); Slowking (use Galarica Wreath) |
| 88 | 80 | Slowbro | Water / Psychic | Stage 2 | Slowpoke (level 37) | — |
| 89 | 199 | Slowking | Water / Psychic | Stage 2 | Slowpoke (use Galarica Wreath) | — |
| 90 | 81 | Magnemite | Electric / Steel | Stage 1 | — | Magneton (level 30) |
| 91 | 82 | Magneton | Electric / Steel | Stage 2 | Magnemite (level 30) | Magnezone (use Thunder Stone) |
| 92 | 462 | Magnezone | Electric / Steel | Stage 3 | Magneton (use Thunder Stone) | — |
| 93 | 83 | Farfetch'd | Normal / Flying | Stage 1 | — | Sirfetch'd (three critical hits) |
| 94 | 865 | Sirfetch'd | Fighting | Stage 2 | Farfetch'd (three critical hits) | — |
| 95 | 84 | Doduo | Normal / Flying | Stage 1 | — | Dodrio (level 31) |
| 96 | 85 | Dodrio | Normal / Flying | Stage 2 | Doduo (level 31) | — |
| 97 | 86 | Seel | Water | Stage 1 | — | Dewgong (level 34) |
| 98 | 87 | Dewgong | Water / Ice | Stage 2 | Seel (level 34) | — |
| 99 | 88 | Grimer | Poison | Stage 1 | — | Muk (level 38) |
| 100 | 89 | Muk | Poison | Stage 2 | Grimer (level 38) | — |
| 101 | 90 | Shellder | Water | Stage 1 | — | Cloyster (use Water Stone) |
| 102 | 91 | Cloyster | Water / Ice | Stage 2 | Shellder (use Water Stone) | — |
| 103 | 92 | Gastly | Ghost / Poison | Stage 1 | — | Haunter (level 25) |
| 104 | 93 | Haunter | Ghost / Poison | Stage 2 | Gastly (level 25) | Gengar (use Linking Cord) |
| 105 | 94 | Gengar | Ghost / Poison | Stage 3 | Haunter (use Linking Cord) | — |
| 106 | 95 | Onix | Rock / Ground | Stage 1 | — | Steelix (use Metal Coat) |
| 107 | 208 | **Steelix** | Steel / Ground | Stage 2 | Onix (use Metal Coat) | — |
| 108 | 96 | Drowzee | Psychic | Stage 1 | — | Hypno (level 26) |
| 109 | 97 | Hypno | Psychic | Stage 2 | Drowzee (level 26) | — |
| 110 | 98 | Krabby | Water | Stage 1 | — | Kingler (level 28) |
| 111 | 99 | Kingler | Water | Stage 2 | Krabby (level 28) | — |
| 112 | 100 | Voltorb | Electric | Stage 1 | — | Electrode (level 30) |
| 113 | 101 | Electrode | Electric | Stage 2 | Voltorb (level 30) | — |
| 114 | 102 | Exeggcute | Grass / Psychic | Stage 1 | — | Exeggutor (use Leaf Stone) |
| 115 | 103 | Exeggutor | Grass / Psychic | Stage 2 | Exeggcute (use Leaf Stone) | — |
| 116 | 104 | Cubone | Ground | Stage 1 | — | Marowak (level 28) |
| 117 | 105 | Marowak | Ground | Stage 2 | Cubone (level 28) | — |
| 118 | 236 | Tyrogue | Fighting | Baby | — | Hitmonlee (level 20, ATK > DEF); Hitmonchan (level 20, ATK < DEF); Hitmontop (level 20, ATK = DEF) |
| 119 | 106 | Hitmonlee | Fighting | Stage 2 | Tyrogue (level 20, ATK > DEF) | — |
| 120 | 107 | Hitmonchan | Fighting | Stage 2 | Tyrogue (level 20, ATK < DEF) | — |
| 121 | 237 | Hitmontop | Fighting | Stage 2 | Tyrogue (level 20, ATK = DEF) | — |
| 122 | 108 | Lickitung | Normal | Stage 1 | — | Lickilicky (knows Rollout) |
| 123 | 463 | Lickilicky | Normal | Stage 2 | Lickitung (knows Rollout) | — |
| 124 | 109 | Koffing | Poison | Stage 1 | — | Weezing (level 35) |
| 125 | 110 | Weezing | Poison | Stage 2 | Koffing (level 35) | — |
| 126 | 111 | Rhyhorn | Ground / Rock | Stage 1 | — | Rhydon (level 42) |
| 127 | 112 | Rhydon | Ground / Rock | Stage 2 | Rhyhorn (level 42) | Rhyperior (use Protector) |
| 128 | 464 | Rhyperior | Ground / Rock | Stage 3 | Rhydon (use Protector) | — |
| 129 | 440 | Happiny | Normal | Baby | — | Chansey (use Oval Stone, in the day) |
| 130 | 113 | Chansey | Normal | Stage 2 | Happiny (use Oval Stone, in the day) | Blissey (high friendship) |
| 131 | 242 | Blissey | Normal | Stage 3 | Chansey (high friendship) | — |
| 132 | 114 | Tangela | Grass | Stage 1 | — | Tangrowth (knows Ancient Power) |
| 133 | 465 | Tangrowth | Grass | Stage 2 | Tangela (knows Ancient Power) | — |
| 134 | 115 | Kangaskhan | Normal | Stage 1 | — | — |
| 135 | 116 | Horsea | Water | Stage 1 | — | Seadra (level 32) |
| 136 | 117 | Seadra | Water | Stage 2 | Horsea (level 32) | Kingdra (trade holding Dragon Scale) |
| 137 | 230 | Kingdra | Water / Dragon | Stage 3 | Seadra (trade holding Dragon Scale) | — |
| 138 | 118 | Goldeen | Water | Stage 1 | — | Seaking (level 33) |
| 139 | 119 | Seaking | Water | Stage 2 | Goldeen (level 33) | — |
| 140 | 120 | Staryu | Water | Stage 1 | — | Starmie (use Water Stone) |
| 141 | 121 | Starmie | Water / Psychic | Stage 2 | Staryu (use Water Stone) | — |
| 142 | 439 | Mime Jr. | Psychic / Fairy | Baby | — | Mr. Mime (knows Mimic) |
| 143 | 122 | Mr. Mime | Psychic / Fairy | Stage 2 | Mime Jr. (knows Mimic) | Mr. Rime (level 42) |
| 144 | 866 | Mr. Rime | Ice / Psychic | Stage 3 | Mr. Mime (level 42) | — |
| 145 | 123 | Scyther | Bug / Flying | Stage 1 | — | Scizor (use Metal Coat); Kleavor (use Black Augurite) |
| 146 | 212 | Scizor | Bug / Steel | Stage 2 | Scyther (use Metal Coat) | — |
| 147 | 900 | Kleavor | Bug / Rock | Stage 2 | Scyther (use Black Augurite) | — |
| 148 | 238 | Smoochum | Ice / Psychic | Baby | — | Jynx (level 30) |
| 149 | 124 | Jynx | Ice / Psychic | Stage 2 | Smoochum (level 30) | — |
| 150 | 239 | Elekid | Electric | Baby | — | Electabuzz (level 30) |
| 151 | 125 | Electabuzz | Electric | Stage 2 | Elekid (level 30) | Electivire (use Electirizer) |
| 152 | 466 | Electivire | Electric | Stage 3 | Electabuzz (use Electirizer) | — |
| 153 | 240 | Magby | Fire | Baby | — | Magmar (level 30) |
| 154 | 126 | Magmar | Fire | Stage 2 | Magby (level 30) | Magmortar (use Magmarizer) |
| 155 | 467 | Magmortar | Fire | Stage 3 | Magmar (use Magmarizer) | — |
| 156 | 127 | Pinsir | Bug | Stage 1 | — | — |
| 157 | 128 | Tauros | Normal | Stage 1 | — | — |
| 158 | 129 | Magikarp | Water | Stage 1 | — | Gyarados (level 20) |
| 159 | 130 | Gyarados | Water / Flying | Stage 2 | Magikarp (level 20) | — |
| 160 | 131 | Lapras | Water / Ice | Stage 1 | — | — |
| 161 | 132 | Ditto | Normal | Stage 1 | — | — |
| 162 | 133 | Eevee | Normal | Stage 1 | — | Vaporeon (use Water Stone); Jolteon (use Thunder Stone); Flareon (use Fire Stone); Espeon (in the day, high friendship); Umbreon (at night, high friendship); Leafeon (use Leaf Stone); Glaceon (use Ice Stone); Sylveon (high friendship, knows a Fairy move) |
| 163 | 134 | Vaporeon | Water | Stage 2 | Eevee (use Water Stone) | — |
| 164 | 135 | Jolteon | Electric | Stage 2 | Eevee (use Thunder Stone) | — |
| 165 | 136 | Flareon | Fire | Stage 2 | Eevee (use Fire Stone) | — |
| 166 | 196 | Espeon | Psychic | Stage 2 | Eevee (in the day, high friendship) | — |
| 167 | 197 | Umbreon | Dark | Stage 2 | Eevee (at night, high friendship) | — |
| 168 | 470 | Leafeon | Grass | Stage 2 | Eevee (use Leaf Stone) | — |
| 169 | 471 | Glaceon | Ice | Stage 2 | Eevee (use Ice Stone) | — |
| 170 | 700 | Sylveon | Fairy | Stage 2 | Eevee (high friendship, knows a Fairy move) | — |
| 171 | 137 | Porygon | Normal | Stage 1 | — | Porygon2 (use Up Grade) |
| 172 | 233 | Porygon2 | Normal | Stage 2 | Porygon (use Up Grade) | Porygon-Z (use Dubious Disc) |
| 173 | 474 | Porygon-Z | Normal | Stage 3 | Porygon2 (use Dubious Disc) | — |
| 174 | 138 | Omanyte | Rock / Water | Stage 1 | — | Omastar (level 40) |
| 175 | 139 | Omastar | Rock / Water | Stage 2 | Omanyte (level 40) | — |
| 176 | 140 | Kabuto | Rock / Water | Stage 1 | — | Kabutops (level 40) |
| 177 | 141 | Kabutops | Rock / Water | Stage 2 | Kabuto (level 40) | — |
| 178 | 142 | Aerodactyl | Rock / Flying | Stage 1 | — | — |
| 179 | 446 | Munchlax | Normal | Baby | — | Snorlax (high friendship) |
| 180 | 143 | Snorlax | Normal | Stage 2 | Munchlax (high friendship) | — |
| 181 | 144 | Articuno | Ice / Flying | Stage 1 | — | — |
| 182 | 145 | Zapdos | Electric / Flying | Stage 1 | — | — |
| 183 | 146 | Moltres | Fire / Flying | Stage 1 | — | — |
| 184 | 147 | Dratini | Dragon | Stage 1 | — | Dragonair (level 30) |
| 185 | 148 | Dragonair | Dragon | Stage 2 | Dratini (level 30) | Dragonite (level 55) |
| 186 | 149 | Dragonite | Dragon / Flying | Stage 3 | Dragonair (level 55) | — |
| 187 | 150 | Mewtwo | Psychic | Stage 1 | — | — |
| 188 | 151 | **Mew** | Psychic | Stage 1 | — | — |
| 189 | 152 | Chikorita | Grass | Stage 1 | — | Bayleef (level 16) |
| 190 | 153 | Bayleef | Grass | Stage 2 | Chikorita (level 16) | Meganium (level 32) |
| 191 | 154 | Meganium | Grass | Stage 3 | Bayleef (level 32) | — |
| 192 | 155 | Cyndaquil | Fire | Stage 1 | — | Quilava (level 17) |
| 193 | 156 | Quilava | Fire | Stage 2 | Cyndaquil (level 17) | Typhlosion (level 36) |
| 194 | 157 | Typhlosion | Fire | Stage 3 | Quilava (level 36) | — |
| 195 | 158 | Totodile | Water | Stage 1 | — | Croconaw (level 18) |
| 196 | 159 | Croconaw | Water | Stage 2 | Totodile (level 18) | Feraligatr (level 30) |
| 197 | 160 | Feraligatr | Water | Stage 3 | Croconaw (level 30) | — |
| 198 | 161 | Sentret | Normal | Stage 1 | — | Furret (level 15) |
| 199 | 162 | Furret | Normal | Stage 2 | Sentret (level 15) | — |
| 200 | 163 | Hoothoot | Normal / Flying | Stage 1 | — | Noctowl (level 20) |
| 201 | 164 | Noctowl | Normal / Flying | Stage 2 | Hoothoot (level 20) | — |
| 202 | 165 | Ledyba | Bug / Flying | Stage 1 | — | Ledian (level 18) |
| 203 | 166 | Ledian | Bug / Flying | Stage 2 | Ledyba (level 18) | — |
| 204 | 167 | Spinarak | Bug / Poison | Stage 1 | — | Ariados (level 22) |
| 205 | 168 | Ariados | Bug / Poison | Stage 2 | Spinarak (level 22) | — |
| 206 | 170 | Chinchou | Water / Electric | Stage 1 | — | Lanturn (level 27) |
| 207 | 171 | Lanturn | Water / Electric | Stage 2 | Chinchou (level 27) | — |
| 208 | 175 | Togepi | Fairy | Baby | — | Togetic (high friendship) |
| 209 | 176 | Togetic | Fairy / Flying | Stage 2 | Togepi (high friendship) | Togekiss (use Shiny Stone) |
| 210 | 468 | Togekiss | Fairy / Flying | Stage 3 | Togetic (use Shiny Stone) | — |
| 211 | 177 | Natu | Psychic / Flying | Stage 1 | — | Xatu (level 25) |
| 212 | 178 | Xatu | Psychic / Flying | Stage 2 | Natu (level 25) | — |
| 213 | 179 | Mareep | Electric | Stage 1 | — | Flaaffy (level 15) |
| 214 | 180 | Flaaffy | Electric | Stage 2 | Mareep (level 15) | Ampharos (level 30) |
| 215 | 181 | Ampharos | Electric | Stage 3 | Flaaffy (level 30) | — |
| 216 | 298 | Azurill | Normal / Fairy | Baby | — | Marill (high friendship) |
| 217 | 183 | Marill | Water / Fairy | Stage 2 | Azurill (high friendship) | Azumarill (level 18) |
| 218 | 184 | Azumarill | Water / Fairy | Stage 3 | Marill (level 18) | — |
| 219 | 438 | Bonsly | Rock | Baby | — | Sudowoodo (knows Mimic) |
| 220 | 185 | Sudowoodo | Rock | Stage 2 | Bonsly (knows Mimic) | — |
| 221 | 187 | Hoppip | Grass / Flying | Stage 1 | — | Skiploom (level 18) |
| 222 | 188 | Skiploom | Grass / Flying | Stage 2 | Hoppip (level 18) | Jumpluff (level 27) |
| 223 | 189 | Jumpluff | Grass / Flying | Stage 3 | Skiploom (level 27) | — |
| 224 | 190 | Aipom | Normal | Stage 1 | — | Ambipom (knows Double Hit) |
| 225 | 424 | Ambipom | Normal | Stage 2 | Aipom (knows Double Hit) | — |
| 226 | 191 | Sunkern | Grass | Stage 1 | — | Sunflora (use Sun Stone) |
| 227 | 192 | Sunflora | Grass | Stage 2 | Sunkern (use Sun Stone) | — |
| 228 | 193 | Yanma | Bug / Flying | Stage 1 | — | Yanmega (knows Ancient Power) |
| 229 | 469 | Yanmega | Bug / Flying | Stage 2 | Yanma (knows Ancient Power) | — |
| 230 | 194 | Wooper | Water / Ground | Stage 1 | — | Quagsire (level 20); Clodsire (level 20) |
| 231 | 195 | Quagsire | Water / Ground | Stage 2 | Wooper (level 20) | — |
| 232 | 980 | Clodsire | Poison / Ground | Stage 2 | Wooper (level 20) | — |
| 233 | 198 | Murkrow | Dark / Flying | Stage 1 | — | Honchkrow (use Dusk Stone) |
| 234 | 430 | Honchkrow | Dark / Flying | Stage 2 | Murkrow (use Dusk Stone) | — |
| 235 | 200 | Misdreavus | Ghost | Stage 1 | — | Mismagius (use Dusk Stone) |
| 236 | 429 | Mismagius | Ghost | Stage 2 | Misdreavus (use Dusk Stone) | — |
| 237 | 201 | Unown | Psychic | Stage 1 | — | — |
| 238 | 360 | Wynaut | Psychic | Baby | — | Wobbuffet (level 15) |
| 239 | 202 | Wobbuffet | Psychic | Stage 2 | Wynaut (level 15) | — |
| 240 | 203 | Girafarig | Normal / Psychic | Stage 1 | — | Farigiraf (knows Twin Beam) |
| 241 | 981 | Farigiraf | Normal / Psychic | Stage 2 | Girafarig (knows Twin Beam) | — |
| 242 | 204 | Pineco | Bug | Stage 1 | — | Forretress (level 31) |
| 243 | 205 | Forretress | Bug / Steel | Stage 2 | Pineco (level 31) | — |
| 244 | 206 | Dunsparce | Normal | Stage 1 | — | Dudunsparce (knows Hyper Drill) |
| 245 | 982 | Dudunsparce | Normal | Stage 2 | Dunsparce (knows Hyper Drill) | — |
| 246 | 207 | Gligar | Ground / Flying | Stage 1 | — | Gliscor (use Razor Fang, at night) |
| 247 | 472 | Gliscor | Ground / Flying | Stage 2 | Gligar (use Razor Fang, at night) | — |
| 248 | 209 | Snubbull | Fairy | Stage 1 | — | Granbull (level 23) |
| 249 | 210 | Granbull | Fairy | Stage 2 | Snubbull (level 23) | — |
| 250 | 211 | Qwilfish | Water / Poison | Stage 1 | — | Overqwil (use Barb Barrage in the strong style) |
| 251 | 904 | Overqwil | Dark / Poison | Stage 2 | Qwilfish (use Barb Barrage in the strong style) | — |
| 252 | 213 | Shuckle | Bug / Rock | Stage 1 | — | — |
| 253 | 214 | Heracross | Bug / Fighting | Stage 1 | — | — |
| 254 | 215 | Sneasel | Dark / Ice | Stage 1 | — | Weavile (use Razor Claw, at night); Sneasler (use Razor Claw, in the day) |
| 255 | 461 | Weavile | Dark / Ice | Stage 2 | Sneasel (use Razor Claw, at night) | — |
| 256 | 903 | Sneasler | Fighting / Poison | Stage 2 | Sneasel (use Razor Claw, in the day) | — |
| 257 | 216 | Teddiursa | Normal | Stage 1 | — | Ursaring (level 30) |
| 258 | 217 | Ursaring | Normal | Stage 2 | Teddiursa (level 30) | Ursaluna (use Peat Block, at night) |
| 259 | 901 | Ursaluna | Ground / Normal | Stage 3 | Ursaring (use Peat Block, at night) | — |
| 260 | 218 | Slugma | Fire | Stage 1 | — | Magcargo (level 38) |
| 261 | 219 | Magcargo | Fire / Rock | Stage 2 | Slugma (level 38) | — |
| 262 | 220 | Swinub | Ice / Ground | Stage 1 | — | Piloswine (level 33) |
| 263 | 221 | Piloswine | Ice / Ground | Stage 2 | Swinub (level 33) | Mamoswine (knows Ancient Power) |
| 264 | 473 | Mamoswine | Ice / Ground | Stage 3 | Piloswine (knows Ancient Power) | — |
| 265 | 222 | Corsola | Water / Rock | Stage 1 | — | Cursola (level 38) |
| 266 | 864 | Cursola | Ghost | Stage 2 | Corsola (level 38) | — |
| 267 | 223 | Remoraid | Water | Stage 1 | — | Octillery (level 25) |
| 268 | 224 | Octillery | Water | Stage 2 | Remoraid (level 25) | — |
| 269 | 225 | Delibird | Ice / Flying | Stage 1 | — | — |
| 270 | 458 | Mantyke | Water / Flying | Baby | — | Mantine (with Remoraid in the party) |
| 271 | 226 | Mantine | Water / Flying | Stage 2 | Mantyke (with Remoraid in the party) | — |
| 272 | 227 | Skarmory | Steel / Flying | Stage 1 | — | — |
| 273 | 228 | Houndour | Dark / Fire | Stage 1 | — | Houndoom (level 24) |
| 274 | 229 | Houndoom | Dark / Fire | Stage 2 | Houndour (level 24) | — |
| 275 | 231 | Phanpy | Ground | Stage 1 | — | Donphan (level 25) |
| 276 | 232 | Donphan | Ground | Stage 2 | Phanpy (level 25) | — |
| 277 | 234 | Stantler | Normal | Stage 1 | — | Wyrdeer (agile style move) |
| 278 | 899 | Wyrdeer | Normal / Psychic | Stage 2 | Stantler (agile style move) | — |
| 279 | 235 | Smeargle | Normal | Stage 1 | — | — |
| 280 | 241 | Miltank | Normal | Stage 1 | — | — |
| 281 | 243 | Raikou | Electric | Stage 1 | — | — |
| 282 | 244 | Entei | Fire | Stage 1 | — | — |
| 283 | 245 | Suicune | Water | Stage 1 | — | — |
| 284 | 246 | Larvitar | Rock / Ground | Stage 1 | — | Pupitar (level 30) |
| 285 | 247 | Pupitar | Rock / Ground | Stage 2 | Larvitar (level 30) | Tyranitar (level 55) |
| 286 | 248 | **Tyranitar** | Rock / Dark | Stage 3 | Pupitar (level 55) | — |
| 287 | 249 | Lugia | Psychic / Flying | Stage 1 | — | — |
| 288 | 250 | Ho-Oh | Fire / Flying | Stage 1 | — | — |
| 289 | 251 | Celebi | Psychic / Grass | Stage 1 | — | — |
| 290 | 252 | Treecko | Grass | Stage 1 | — | Grovyle (level 16) |
| 291 | 253 | Grovyle | Grass | Stage 2 | Treecko (level 16) | Sceptile (level 36) |
| 292 | 254 | Sceptile | Grass | Stage 3 | Grovyle (level 36) | — |
| 293 | 255 | Torchic | Fire | Stage 1 | — | Combusken (level 16) |
| 294 | 256 | Combusken | Fire / Fighting | Stage 2 | Torchic (level 16) | Blaziken (level 36) |
| 295 | 257 | Blaziken | Fire / Fighting | Stage 3 | Combusken (level 36) | — |
| 296 | 258 | Mudkip | Water | Stage 1 | — | Marshtomp (level 16) |
| 297 | 259 | Marshtomp | Water / Ground | Stage 2 | Mudkip (level 16) | Swampert (level 36) |
| 298 | 260 | Swampert | Water / Ground | Stage 3 | Marshtomp (level 36) | — |
| 299 | 261 | Poochyena | Dark | Stage 1 | — | Mightyena (level 18) |
| 300 | 262 | Mightyena | Dark | Stage 2 | Poochyena (level 18) | — |
| 301 | 263 | Zigzagoon | Normal | Stage 1 | — | Linoone (level 20) |
| 302 | 264 | Linoone | Normal | Stage 2 | Zigzagoon (level 20) | Obstagoon (level 35, at night) |
| 303 | 862 | Obstagoon | Dark / Normal | Stage 3 | Linoone (level 35, at night) | — |
| 304 | 265 | Wurmple | Bug | Stage 1 | — | Silcoon (level 7); Cascoon (level 7) |
| 305 | 266 | Silcoon | Bug | Stage 2 | Wurmple (level 7) | Beautifly (level 10) |
| 306 | 267 | Beautifly | Bug / Flying | Stage 3 | Silcoon (level 10) | — |
| 307 | 268 | Cascoon | Bug | Stage 2 | Wurmple (level 7) | Dustox (level 10) |
| 308 | 269 | Dustox | Bug / Poison | Stage 3 | Cascoon (level 10) | — |
| 309 | 270 | Lotad | Water / Grass | Stage 1 | — | Lombre (level 14) |
| 310 | 271 | Lombre | Water / Grass | Stage 2 | Lotad (level 14) | Ludicolo (use Water Stone) |
| 311 | 272 | Ludicolo | Water / Grass | Stage 3 | Lombre (use Water Stone) | — |
| 312 | 273 | Seedot | Grass | Stage 1 | — | Nuzleaf (level 14) |
| 313 | 274 | Nuzleaf | Grass / Dark | Stage 2 | Seedot (level 14) | Shiftry (use Leaf Stone) |
| 314 | 275 | Shiftry | Grass / Dark | Stage 3 | Nuzleaf (use Leaf Stone) | — |
| 315 | 276 | Taillow | Normal / Flying | Stage 1 | — | Swellow (level 22) |
| 316 | 277 | Swellow | Normal / Flying | Stage 2 | Taillow (level 22) | — |
| 317 | 278 | Wingull | Water / Flying | Stage 1 | — | Pelipper (level 25) |
| 318 | 279 | Pelipper | Water / Flying | Stage 2 | Wingull (level 25) | — |
| 319 | 280 | Ralts | Psychic / Fairy | Stage 1 | — | Kirlia (level 20) |
| 320 | 281 | Kirlia | Psychic / Fairy | Stage 2 | Ralts (level 20) | Gardevoir (level 30); Gallade (use Dawn Stone, male only) |
| 321 | 282 | Gardevoir | Psychic / Fairy | Stage 3 | Kirlia (level 30) | — |
| 322 | 475 | Gallade | Psychic / Fighting | Stage 3 | Kirlia (use Dawn Stone, male only) | — |
| 323 | 283 | Surskit | Bug / Water | Stage 1 | — | Masquerain (level 22) |
| 324 | 284 | Masquerain | Bug / Flying | Stage 2 | Surskit (level 22) | — |
| 325 | 285 | Shroomish | Grass | Stage 1 | — | Breloom (level 23) |
| 326 | 286 | Breloom | Grass / Fighting | Stage 2 | Shroomish (level 23) | — |
| 327 | 287 | Slakoth | Normal | Stage 1 | — | Vigoroth (level 18) |
| 328 | 288 | Vigoroth | Normal | Stage 2 | Slakoth (level 18) | Slaking (level 36) |
| 329 | 289 | Slaking | Normal | Stage 3 | Vigoroth (level 36) | — |
| 330 | 290 | Nincada | Bug / Ground | Stage 1 | — | Ninjask (level 20); Shedinja (shed) |
| 331 | 291 | Ninjask | Bug / Flying | Stage 2 | Nincada (level 20) | — |
| 332 | 292 | Shedinja | Bug / Ghost | Stage 2 | Nincada (shed) | — |
| 333 | 293 | Whismur | Normal | Stage 1 | — | Loudred (level 20) |
| 334 | 294 | Loudred | Normal | Stage 2 | Whismur (level 20) | Exploud (level 40) |
| 335 | 295 | Exploud | Normal | Stage 3 | Loudred (level 40) | — |
| 336 | 296 | Makuhita | Fighting | Stage 1 | — | Hariyama (level 24) |
| 337 | 297 | Hariyama | Fighting | Stage 2 | Makuhita (level 24) | — |
| 338 | 299 | Nosepass | Rock | Stage 1 | — | Probopass (use Thunder Stone) |
| 339 | 476 | Probopass | Rock / Steel | Stage 2 | Nosepass (use Thunder Stone) | — |
| 340 | 300 | Skitty | Normal | Stage 1 | — | Delcatty (use Moon Stone) |
| 341 | 301 | Delcatty | Normal | Stage 2 | Skitty (use Moon Stone) | — |
| 342 | 302 | Sableye | Dark / Ghost | Stage 1 | — | — |
| 343 | 303 | Mawile | Steel / Fairy | Stage 1 | — | — |
| 344 | 304 | Aron | Steel / Rock | Stage 1 | — | Lairon (level 32) |
| 345 | 305 | Lairon | Steel / Rock | Stage 2 | Aron (level 32) | Aggron (level 42) |
| 346 | 306 | Aggron | Steel / Rock | Stage 3 | Lairon (level 42) | — |
| 347 | 307 | Meditite | Fighting / Psychic | Stage 1 | — | Medicham (level 37) |
| 348 | 308 | Medicham | Fighting / Psychic | Stage 2 | Meditite (level 37) | — |
| 349 | 309 | Electrike | Electric | Stage 1 | — | Manectric (level 26) |
| 350 | 310 | Manectric | Electric | Stage 2 | Electrike (level 26) | — |
| 351 | 311 | Plusle | Electric | Stage 1 | — | — |
| 352 | 312 | Minun | Electric | Stage 1 | — | — |
| 353 | 313 | Volbeat | Bug | Stage 1 | — | — |
| 354 | 314 | Illumise | Bug | Stage 1 | — | — |
| 355 | 406 | Budew | Grass / Poison | Baby | — | Roselia (in the day, high friendship) |
| 356 | 315 | Roselia | Grass / Poison | Stage 2 | Budew (in the day, high friendship) | Roserade (use Shiny Stone) |
| 357 | 407 | Roserade | Grass / Poison | Stage 3 | Roselia (use Shiny Stone) | — |
| 358 | 316 | Gulpin | Poison | Stage 1 | — | Swalot (level 26) |
| 359 | 317 | Swalot | Poison | Stage 2 | Gulpin (level 26) | — |
| 360 | 318 | Carvanha | Water / Dark | Stage 1 | — | Sharpedo (level 30) |
| 361 | 319 | Sharpedo | Water / Dark | Stage 2 | Carvanha (level 30) | — |
| 362 | 320 | Wailmer | Water | Stage 1 | — | Wailord (level 40) |
| 363 | 321 | Wailord | Water | Stage 2 | Wailmer (level 40) | — |
| 364 | 322 | Numel | Fire / Ground | Stage 1 | — | Camerupt (level 33) |
| 365 | 323 | Camerupt | Fire / Ground | Stage 2 | Numel (level 33) | — |
| 366 | 324 | Torkoal | Fire | Stage 1 | — | — |
| 367 | 325 | Spoink | Psychic | Stage 1 | — | Grumpig (level 32) |
| 368 | 326 | Grumpig | Psychic | Stage 2 | Spoink (level 32) | — |
| 369 | 327 | Spinda | Normal | Stage 1 | — | — |
| 370 | 328 | Trapinch | Ground | Stage 1 | — | Vibrava (level 35) |
| 371 | 329 | Vibrava | Ground / Dragon | Stage 2 | Trapinch (level 35) | Flygon (level 45) |
| 372 | 330 | Flygon | Ground / Dragon | Stage 3 | Vibrava (level 45) | — |
| 373 | 331 | Cacnea | Grass | Stage 1 | — | Cacturne (level 32) |
| 374 | 332 | Cacturne | Grass / Dark | Stage 2 | Cacnea (level 32) | — |
| 375 | 333 | Swablu | Normal / Flying | Stage 1 | — | Altaria (level 35) |
| 376 | 334 | Altaria | Dragon / Flying | Stage 2 | Swablu (level 35) | — |
| 377 | 335 | Zangoose | Normal | Stage 1 | — | — |
| 378 | 336 | Seviper | Poison | Stage 1 | — | — |
| 379 | 337 | Lunatone | Rock / Psychic | Stage 1 | — | — |
| 380 | 338 | Solrock | Rock / Psychic | Stage 1 | — | — |
| 381 | 339 | Barboach | Water / Ground | Stage 1 | — | Whiscash (level 30) |
| 382 | 340 | Whiscash | Water / Ground | Stage 2 | Barboach (level 30) | — |
| 383 | 341 | Corphish | Water | Stage 1 | — | Crawdaunt (level 30) |
| 384 | 342 | Crawdaunt | Water / Dark | Stage 2 | Corphish (level 30) | — |
| 385 | 343 | Baltoy | Ground / Psychic | Stage 1 | — | Claydol (level 36) |
| 386 | 344 | Claydol | Ground / Psychic | Stage 2 | Baltoy (level 36) | — |
| 387 | 345 | Lileep | Rock / Grass | Stage 1 | — | Cradily (level 40) |
| 388 | 346 | Cradily | Rock / Grass | Stage 2 | Lileep (level 40) | — |
| 389 | 347 | Anorith | Rock / Bug | Stage 1 | — | Armaldo (level 40) |
| 390 | 348 | Armaldo | Rock / Bug | Stage 2 | Anorith (level 40) | — |
| 391 | 349 | Feebas | Water | Stage 1 | — | Milotic (high beauty or trade holding Prism Scale) |
| 392 | 350 | Milotic | Water | Stage 2 | Feebas (high beauty or trade holding Prism Scale) | — |
| 393 | 351 | Castform | Normal | Stage 1 | — | — |
| 394 | 352 | Kecleon | Normal | Stage 1 | — | — |
| 395 | 353 | Shuppet | Ghost | Stage 1 | — | Banette (level 37) |
| 396 | 354 | Banette | Ghost | Stage 2 | Shuppet (level 37) | — |
| 397 | 355 | Duskull | Ghost | Stage 1 | — | Dusclops (level 37) |
| 398 | 356 | Dusclops | Ghost | Stage 2 | Duskull (level 37) | Dusknoir (use Reaper Cloth) |
| 399 | 477 | Dusknoir | Ghost | Stage 3 | Dusclops (use Reaper Cloth) | — |
| 400 | 357 | Tropius | Grass / Flying | Stage 1 | — | — |
| 401 | 433 | Chingling | Psychic | Baby | — | Chimecho (at night, high friendship) |
| 402 | 358 | Chimecho | Psychic | Stage 2 | Chingling (at night, high friendship) | — |
| 403 | 359 | Absol | Dark | Stage 1 | — | — |
| 404 | 361 | Snorunt | Ice | Stage 1 | — | Glalie (level 42); Froslass (use Dawn Stone, female only) |
| 405 | 362 | Glalie | Ice | Stage 2 | Snorunt (level 42) | — |
| 406 | 478 | Froslass | Ice / Ghost | Stage 2 | Snorunt (use Dawn Stone, female only) | — |
| 407 | 363 | Spheal | Ice / Water | Stage 1 | — | Sealeo (level 32) |
| 408 | 364 | Sealeo | Ice / Water | Stage 2 | Spheal (level 32) | Walrein (level 44) |
| 409 | 365 | Walrein | Ice / Water | Stage 3 | Sealeo (level 44) | — |
| 410 | 366 | Clamperl | Water | Stage 1 | — | Huntail (trade holding Deep Sea Tooth); Gorebyss (trade holding Deep Sea Scale) |
| 411 | 367 | Huntail | Water | Stage 2 | Clamperl (trade holding Deep Sea Tooth) | — |
| 412 | 368 | Gorebyss | Water | Stage 2 | Clamperl (trade holding Deep Sea Scale) | — |
| 413 | 369 | Relicanth | Water / Rock | Stage 1 | — | — |
| 414 | 370 | Luvdisc | Water | Stage 1 | — | — |
| 415 | 371 | Bagon | Dragon | Stage 1 | — | Shelgon (level 30) |
| 416 | 372 | Shelgon | Dragon | Stage 2 | Bagon (level 30) | Salamence (level 50) |
| 417 | 373 | Salamence | Dragon / Flying | Stage 3 | Shelgon (level 50) | — |
| 418 | 374 | Beldum | Steel / Psychic | Stage 1 | — | Metang (level 20) |
| 419 | 375 | Metang | Steel / Psychic | Stage 2 | Beldum (level 20) | Metagross (level 45) |
| 420 | 376 | Metagross | Steel / Psychic | Stage 3 | Metang (level 45) | — |
| 421 | 377 | Regirock | Rock | Stage 1 | — | — |
| 422 | 378 | Regice | Ice | Stage 1 | — | — |
| 423 | 379 | Registeel | Steel | Stage 1 | — | — |
| 424 | 380 | Latias | Dragon / Psychic | Stage 1 | — | — |
| 425 | 381 | Latios | Dragon / Psychic | Stage 1 | — | — |
| 426 | 382 | Kyogre | Water | Stage 1 | — | — |
| 427 | 383 | Groudon | Ground | Stage 1 | — | — |
| 428 | 384 | Rayquaza | Dragon / Flying | Stage 1 | — | — |
| 429 | 385 | Jirachi | Steel / Psychic | Stage 1 | — | — |
| 430 | 386 | Deoxys | Psychic | Stage 1 | — | — |
| 431 | 387 | Turtwig | Grass | Stage 1 | — | Grotle (level 18) |
| 432 | 388 | Grotle | Grass | Stage 2 | Turtwig (level 18) | Torterra (level 32) |
| 433 | 389 | Torterra | Grass / Ground | Stage 3 | Grotle (level 32) | — |
| 434 | 390 | Chimchar | Fire | Stage 1 | — | Monferno (level 14) |
| 435 | 391 | Monferno | Fire / Fighting | Stage 2 | Chimchar (level 14) | Infernape (level 36) |
| 436 | 392 | Infernape | Fire / Fighting | Stage 3 | Monferno (level 36) | — |
| 437 | 393 | Piplup | Water | Stage 1 | — | Prinplup (level 16) |
| 438 | 394 | Prinplup | Water | Stage 2 | Piplup (level 16) | Empoleon (level 36) |
| 439 | 395 | Empoleon | Water / Steel | Stage 3 | Prinplup (level 36) | — |
| 440 | 396 | Starly | Normal / Flying | Stage 1 | — | Staravia (level 14) |
| 441 | 397 | Staravia | Normal / Flying | Stage 2 | Starly (level 14) | Staraptor (level 34) |
| 442 | 398 | Staraptor | Normal / Flying | Stage 3 | Staravia (level 34) | — |
| 443 | 399 | Bidoof | Normal | Stage 1 | — | Bibarel (level 15) |
| 444 | 400 | Bibarel | Normal / Water | Stage 2 | Bidoof (level 15) | — |
| 445 | 401 | Kricketot | Bug | Stage 1 | — | Kricketune (level 10) |
| 446 | 402 | Kricketune | Bug | Stage 2 | Kricketot (level 10) | — |
| 447 | 403 | Shinx | Electric | Stage 1 | — | Luxio (level 15) |
| 448 | 404 | Luxio | Electric | Stage 2 | Shinx (level 15) | Luxray (level 30) |
| 449 | 405 | Luxray | Electric | Stage 3 | Luxio (level 30) | — |
| 450 | 408 | Cranidos | Rock | Stage 1 | — | Rampardos (level 30) |
| 451 | 409 | Rampardos | Rock | Stage 2 | Cranidos (level 30) | — |
| 452 | 410 | Shieldon | Rock / Steel | Stage 1 | — | Bastiodon (level 30) |
| 453 | 411 | Bastiodon | Rock / Steel | Stage 2 | Shieldon (level 30) | — |
| 454 | 412 | Burmy | Bug | Stage 1 | — | Wormadam (level 20, female only); Mothim (level 20, male only) |
| 455 | 413 | Wormadam | Bug / Grass | Stage 2 | Burmy (level 20, female only) | — |
| 456 | 414 | Mothim | Bug / Flying | Stage 2 | Burmy (level 20, male only) | — |
| 457 | 415 | Combee | Bug / Flying | Stage 1 | — | Vespiquen (level 21, female only) |
| 458 | 416 | Vespiquen | Bug / Flying | Stage 2 | Combee (level 21, female only) | — |
| 459 | 417 | Pachirisu | Electric | Stage 1 | — | — |
| 460 | 418 | Buizel | Water | Stage 1 | — | Floatzel (level 26) |
| 461 | 419 | Floatzel | Water | Stage 2 | Buizel (level 26) | — |
| 462 | 420 | Cherubi | Grass | Stage 1 | — | Cherrim (level 25) |
| 463 | 421 | Cherrim | Grass | Stage 2 | Cherubi (level 25) | — |
| 464 | 422 | Shellos | Water | Stage 1 | — | Gastrodon (level 30) |
| 465 | 423 | Gastrodon | Water / Ground | Stage 2 | Shellos (level 30) | — |
| 466 | 425 | Drifloon | Ghost / Flying | Stage 1 | — | Drifblim (level 28) |
| 467 | 426 | Drifblim | Ghost / Flying | Stage 2 | Drifloon (level 28) | — |
| 468 | 427 | Buneary | Normal | Stage 1 | — | Lopunny (high friendship) |
| 469 | 428 | Lopunny | Normal | Stage 2 | Buneary (high friendship) | — |
| 470 | 431 | Glameow | Normal | Stage 1 | — | Purugly (level 38) |
| 471 | 432 | Purugly | Normal | Stage 2 | Glameow (level 38) | — |
| 472 | 434 | Stunky | Poison / Dark | Stage 1 | — | Skuntank (level 34) |
| 473 | 435 | Skuntank | Poison / Dark | Stage 2 | Stunky (level 34) | — |
| 474 | 436 | Bronzor | Steel / Psychic | Stage 1 | — | Bronzong (level 33) |
| 475 | 437 | Bronzong | Steel / Psychic | Stage 2 | Bronzor (level 33) | — |
| 476 | 441 | Chatot | Normal / Flying | Stage 1 | — | — |
| 477 | 442 | Spiritomb | Ghost / Dark | Stage 1 | — | — |
| 478 | 443 | Gible | Dragon / Ground | Stage 1 | — | Gabite (level 24) |
| 479 | 444 | Gabite | Dragon / Ground | Stage 2 | Gible (level 24) | Garchomp (level 48) |
| 480 | 445 | Garchomp | Dragon / Ground | Stage 3 | Gabite (level 48) | — |
| 481 | 447 | Riolu | Fighting | Baby | — | Lucario (in the day, high friendship) |
| 482 | 448 | Lucario | Fighting / Steel | Stage 2 | Riolu (in the day, high friendship) | — |
| 483 | 449 | Hippopotas | Ground | Stage 1 | — | Hippowdon (level 34) |
| 484 | 450 | Hippowdon | Ground | Stage 2 | Hippopotas (level 34) | — |
| 485 | 451 | Skorupi | Poison / Bug | Stage 1 | — | Drapion (level 40) |
| 486 | 452 | Drapion | Poison / Dark | Stage 2 | Skorupi (level 40) | — |
| 487 | 453 | Croagunk | Poison / Fighting | Stage 1 | — | Toxicroak (level 37) |
| 488 | 454 | Toxicroak | Poison / Fighting | Stage 2 | Croagunk (level 37) | — |
| 489 | 455 | Carnivine | Grass | Stage 1 | — | — |
| 490 | 456 | Finneon | Water | Stage 1 | — | Lumineon (level 31) |
| 491 | 457 | Lumineon | Water | Stage 2 | Finneon (level 31) | — |
| 492 | 459 | Snover | Grass / Ice | Stage 1 | — | Abomasnow (level 40) |
| 493 | 460 | Abomasnow | Grass / Ice | Stage 2 | Snover (level 40) | — |
| 494 | 479 | Rotom | Electric / Ghost | Stage 1 | — | — |
| 495 | 480 | Uxie | Psychic | Stage 1 | — | — |
| 496 | 481 | Mesprit | Psychic | Stage 1 | — | — |
| 497 | 482 | Azelf | Psychic | Stage 1 | — | — |
| 498 | 483 | Dialga | Steel / Dragon | Stage 1 | — | — |
| 499 | 484 | Palkia | Water / Dragon | Stage 1 | — | — |
| 500 | 485 | Heatran | Fire / Steel | Stage 1 | — | — |
| 501 | 486 | Regigigas | Normal | Stage 1 | — | — |
| 502 | 487 | Giratina | Ghost / Dragon | Stage 1 | — | — |
| 503 | 488 | Cresselia | Psychic | Stage 1 | — | — |
| 504 | 489 | Phione | Water | Stage 1 | — | Manaphy () |
| 505 | 490 | Manaphy | Water | Stage 2 | Phione | — |
| 506 | 491 | Darkrai | Dark | Stage 1 | — | — |
| 507 | 492 | Shaymin | Grass | Stage 1 | — | — |
| 508 | 493 | Arceus | Normal | Stage 1 | — | — |
| 509 | 494 | Victini | Psychic / Fire | Stage 1 | — | — |
| 510 | 495 | Snivy | Grass | Stage 1 | — | Servine (level 17) |
| 511 | 496 | Servine | Grass | Stage 2 | Snivy (level 17) | Serperior (level 36) |
| 512 | 497 | Serperior | Grass | Stage 3 | Servine (level 36) | — |
| 513 | 498 | Tepig | Fire | Stage 1 | — | Pignite (level 17) |
| 514 | 499 | Pignite | Fire / Fighting | Stage 2 | Tepig (level 17) | Emboar (level 36) |
| 515 | 500 | Emboar | Fire / Fighting | Stage 3 | Pignite (level 36) | — |
| 516 | 501 | Oshawott | Water | Stage 1 | — | Dewott (level 17) |
| 517 | 502 | Dewott | Water | Stage 2 | Oshawott (level 17) | Samurott (level 36) |
| 518 | 503 | Samurott | Water | Stage 3 | Dewott (level 36) | — |
| 519 | 504 | Patrat | Normal | Stage 1 | — | Watchog (level 20) |
| 520 | 505 | Watchog | Normal | Stage 2 | Patrat (level 20) | — |
| 521 | 506 | Lillipup | Normal | Stage 1 | — | Herdier (level 16) |
| 522 | 507 | Herdier | Normal | Stage 2 | Lillipup (level 16) | Stoutland (level 32) |
| 523 | 508 | Stoutland | Normal | Stage 3 | Herdier (level 32) | — |
| 524 | 509 | Purrloin | Dark | Stage 1 | — | Liepard (level 20) |
| 525 | 510 | Liepard | Dark | Stage 2 | Purrloin (level 20) | — |
| 526 | 511 | Pansage | Grass | Stage 1 | — | Simisage (use Leaf Stone) |
| 527 | 512 | Simisage | Grass | Stage 2 | Pansage (use Leaf Stone) | — |
| 528 | 513 | Pansear | Fire | Stage 1 | — | Simisear (use Fire Stone) |
| 529 | 514 | Simisear | Fire | Stage 2 | Pansear (use Fire Stone) | — |
| 530 | 515 | Panpour | Water | Stage 1 | — | Simipour (use Water Stone) |
| 531 | 516 | Simipour | Water | Stage 2 | Panpour (use Water Stone) | — |
| 532 | 517 | Munna | Psychic | Stage 1 | — | Musharna (use Moon Stone) |
| 533 | 518 | Musharna | Psychic | Stage 2 | Munna (use Moon Stone) | — |
| 534 | 519 | Pidove | Normal / Flying | Stage 1 | — | Tranquill (level 21) |
| 535 | 520 | Tranquill | Normal / Flying | Stage 2 | Pidove (level 21) | Unfezant (level 32) |
| 536 | 521 | Unfezant | Normal / Flying | Stage 3 | Tranquill (level 32) | — |
| 537 | 522 | Blitzle | Electric | Stage 1 | — | Zebstrika (level 27) |
| 538 | 523 | Zebstrika | Electric | Stage 2 | Blitzle (level 27) | — |
| 539 | 524 | Roggenrola | Rock | Stage 1 | — | Boldore (level 25) |
| 540 | 525 | Boldore | Rock | Stage 2 | Roggenrola (level 25) | Gigalith (trade) |
| 541 | 526 | Gigalith | Rock | Stage 3 | Boldore (trade) | — |
| 542 | 527 | Woobat | Psychic / Flying | Stage 1 | — | Swoobat (high friendship) |
| 543 | 528 | Swoobat | Psychic / Flying | Stage 2 | Woobat (high friendship) | — |
| 544 | 529 | Drilbur | Ground | Stage 1 | — | Excadrill (level 31) |
| 545 | 530 | Excadrill | Ground / Steel | Stage 2 | Drilbur (level 31) | — |
| 546 | 531 | Audino | Normal | Stage 1 | — | — |
| 547 | 532 | Timburr | Fighting | Stage 1 | — | Gurdurr (level 25) |
| 548 | 533 | Gurdurr | Fighting | Stage 2 | Timburr (level 25) | Conkeldurr (trade) |
| 549 | 534 | Conkeldurr | Fighting | Stage 3 | Gurdurr (trade) | — |
| 550 | 535 | Tympole | Water | Stage 1 | — | Palpitoad (level 25) |
| 551 | 536 | Palpitoad | Water / Ground | Stage 2 | Tympole (level 25) | Seismitoad (level 36) |
| 552 | 537 | Seismitoad | Water / Ground | Stage 3 | Palpitoad (level 36) | — |
| 553 | 538 | Throh | Fighting | Stage 1 | — | — |
| 554 | 539 | Sawk | Fighting | Stage 1 | — | — |
| 555 | 540 | Sewaddle | Bug / Grass | Stage 1 | — | Swadloon (level 20) |
| 556 | 541 | Swadloon | Bug / Grass | Stage 2 | Sewaddle (level 20) | Leavanny (high friendship) |
| 557 | 542 | Leavanny | Bug / Grass | Stage 3 | Swadloon (high friendship) | — |
| 558 | 543 | Venipede | Bug / Poison | Stage 1 | — | Whirlipede (level 22) |
| 559 | 544 | Whirlipede | Bug / Poison | Stage 2 | Venipede (level 22) | Scolipede (level 30) |
| 560 | 545 | Scolipede | Bug / Poison | Stage 3 | Whirlipede (level 30) | — |
| 561 | 546 | Cottonee | Grass / Fairy | Stage 1 | — | Whimsicott (use Sun Stone) |
| 562 | 547 | Whimsicott | Grass / Fairy | Stage 2 | Cottonee (use Sun Stone) | — |
| 563 | 548 | Petilil | Grass | Stage 1 | — | Lilligant (use Sun Stone) |
| 564 | 549 | Lilligant | Grass | Stage 2 | Petilil (use Sun Stone) | — |
| 565 | 550 | Basculin | Water | Stage 1 | — | Basculegion (level up after taking recoil damage) |
| 566 | 902 | Basculegion | Water / Ghost | Stage 2 | Basculin (level up after taking recoil damage) | — |
| 567 | 551 | Sandile | Ground / Dark | Stage 1 | — | Krokorok (level 29) |
| 568 | 552 | Krokorok | Ground / Dark | Stage 2 | Sandile (level 29) | Krookodile (level 40) |
| 569 | 553 | Krookodile | Ground / Dark | Stage 3 | Krokorok (level 40) | — |
| 570 | 554 | Darumaka | Fire | Stage 1 | — | Darmanitan (level 35) |
| 571 | 555 | Darmanitan | Fire | Stage 2 | Darumaka (level 35) | — |
| 572 | 556 | Maractus | Grass | Stage 1 | — | — |
| 573 | 557 | Dwebble | Bug / Rock | Stage 1 | — | Crustle (level 34) |
| 574 | 558 | Crustle | Bug / Rock | Stage 2 | Dwebble (level 34) | — |
| 575 | 559 | Scraggy | Dark / Fighting | Stage 1 | — | Scrafty (level 39) |
| 576 | 560 | Scrafty | Dark / Fighting | Stage 2 | Scraggy (level 39) | — |
| 577 | 561 | Sigilyph | Psychic / Flying | Stage 1 | — | — |
| 578 | 562 | Yamask | Ghost | Stage 1 | — | Cofagrigus (level 34); Runerigus (take damage, at Dusty Bowl or take damage, at Lumiose City) |
| 579 | 563 | Cofagrigus | Ghost | Stage 2 | Yamask (level 34) | — |
| 580 | 867 | Runerigus | Ground / Ghost | Stage 2 | Yamask (take damage, at Dusty Bowl or take damage, at Lumiose City) | — |
| 581 | 564 | Tirtouga | Water / Rock | Stage 1 | — | Carracosta (level 37) |
| 582 | 565 | Carracosta | Water / Rock | Stage 2 | Tirtouga (level 37) | — |
| 583 | 566 | Archen | Rock / Flying | Stage 1 | — | Archeops (level 37) |
| 584 | 567 | Archeops | Rock / Flying | Stage 2 | Archen (level 37) | — |
| 585 | 568 | Trubbish | Poison | Stage 1 | — | Garbodor (level 36) |
| 586 | 569 | Garbodor | Poison | Stage 2 | Trubbish (level 36) | — |
| 587 | 570 | Zorua | Dark | Stage 1 | — | Zoroark (level 30) |
| 588 | 571 | Zoroark | Dark | Stage 2 | Zorua (level 30) | — |
| 589 | 572 | Minccino | Normal | Stage 1 | — | Cinccino (use Shiny Stone) |
| 590 | 573 | Cinccino | Normal | Stage 2 | Minccino (use Shiny Stone) | — |
| 591 | 574 | Gothita | Psychic | Stage 1 | — | Gothorita (level 32) |
| 592 | 575 | Gothorita | Psychic | Stage 2 | Gothita (level 32) | Gothitelle (level 41) |
| 593 | 576 | Gothitelle | Psychic | Stage 3 | Gothorita (level 41) | — |
| 594 | 577 | Solosis | Psychic | Stage 1 | — | Duosion (level 32) |
| 595 | 578 | Duosion | Psychic | Stage 2 | Solosis (level 32) | Reuniclus (level 41) |
| 596 | 579 | Reuniclus | Psychic | Stage 3 | Duosion (level 41) | — |
| 597 | 580 | Ducklett | Water / Flying | Stage 1 | — | Swanna (level 35) |
| 598 | 581 | Swanna | Water / Flying | Stage 2 | Ducklett (level 35) | — |
| 599 | 582 | Vanillite | Ice | Stage 1 | — | Vanillish (level 35) |
| 600 | 583 | Vanillish | Ice | Stage 2 | Vanillite (level 35) | Vanilluxe (level 47) |
| 601 | 584 | Vanilluxe | Ice | Stage 3 | Vanillish (level 47) | — |
| 602 | 585 | Deerling | Normal / Grass | Stage 1 | — | Sawsbuck (level 34) |
| 603 | 586 | Sawsbuck | Normal / Grass | Stage 2 | Deerling (level 34) | — |
| 604 | 587 | Emolga | Electric / Flying | Stage 1 | — | — |
| 605 | 588 | Karrablast | Bug | Stage 1 | — | Escavalier (trade, trade for Shelmet) |
| 606 | 589 | Escavalier | Bug / Steel | Stage 2 | Karrablast (trade, trade for Shelmet) | — |
| 607 | 590 | Foongus | Grass / Poison | Stage 1 | — | Amoonguss (level 39) |
| 608 | 591 | Amoonguss | Grass / Poison | Stage 2 | Foongus (level 39) | — |
| 609 | 592 | Frillish | Water / Ghost | Stage 1 | — | Jellicent (level 40) |
| 610 | 593 | Jellicent | Water / Ghost | Stage 2 | Frillish (level 40) | — |
| 611 | 594 | Alomomola | Water | Stage 1 | — | — |
| 612 | 595 | Joltik | Bug / Electric | Stage 1 | — | Galvantula (level 36) |
| 613 | 596 | Galvantula | Bug / Electric | Stage 2 | Joltik (level 36) | — |
| 614 | 597 | Ferroseed | Grass / Steel | Stage 1 | — | Ferrothorn (level 40) |
| 615 | 598 | Ferrothorn | Grass / Steel | Stage 2 | Ferroseed (level 40) | — |
| 616 | 599 | Klink | Steel | Stage 1 | — | Klang (level 38) |
| 617 | 600 | Klang | Steel | Stage 2 | Klink (level 38) | Klinklang (level 49) |
| 618 | 601 | Klinklang | Steel | Stage 3 | Klang (level 49) | — |
| 619 | 602 | Tynamo | Electric | Stage 1 | — | Eelektrik (level 39) |
| 620 | 603 | Eelektrik | Electric | Stage 2 | Tynamo (level 39) | Eelektross (use Thunder Stone) |
| 621 | 604 | Eelektross | Electric | Stage 3 | Eelektrik (use Thunder Stone) | — |
| 622 | 605 | Elgyem | Psychic | Stage 1 | — | Beheeyem (level 42) |
| 623 | 606 | Beheeyem | Psychic | Stage 2 | Elgyem (level 42) | — |
| 624 | 607 | Litwick | Ghost / Fire | Stage 1 | — | Lampent (level 41) |
| 625 | 608 | Lampent | Ghost / Fire | Stage 2 | Litwick (level 41) | Chandelure (use Dusk Stone) |
| 626 | 609 | Chandelure | Ghost / Fire | Stage 3 | Lampent (use Dusk Stone) | — |
| 627 | 610 | Axew | Dragon | Stage 1 | — | Fraxure (level 38) |
| 628 | 611 | Fraxure | Dragon | Stage 2 | Axew (level 38) | Haxorus (level 48) |
| 629 | 612 | Haxorus | Dragon | Stage 3 | Fraxure (level 48) | — |
| 630 | 613 | Cubchoo | Ice | Stage 1 | — | Beartic (level 37) |
| 631 | 614 | Beartic | Ice | Stage 2 | Cubchoo (level 37) | — |
| 632 | 615 | Cryogonal | Ice | Stage 1 | — | — |
| 633 | 616 | Shelmet | Bug | Stage 1 | — | Accelgor (trade, trade for Karrablast) |
| 634 | 617 | Accelgor | Bug | Stage 2 | Shelmet (trade, trade for Karrablast) | — |
| 635 | 618 | Stunfisk | Ground / Electric | Stage 1 | — | — |
| 636 | 619 | Mienfoo | Fighting | Stage 1 | — | Mienshao (level 50) |
| 637 | 620 | Mienshao | Fighting | Stage 2 | Mienfoo (level 50) | — |
| 638 | 621 | Druddigon | Dragon | Stage 1 | — | — |
| 639 | 622 | Golett | Ground / Ghost | Stage 1 | — | Golurk (level 43) |
| 640 | 623 | Golurk | Ground / Ghost | Stage 2 | Golett (level 43) | — |
| 641 | 624 | Pawniard | Dark / Steel | Stage 1 | — | Bisharp (level 52) |
| 642 | 625 | Bisharp | Dark / Steel | Stage 2 | Pawniard (level 52) | Kingambit (three defeated bisharp) |
| 643 | 983 | Kingambit | Dark / Steel | Stage 3 | Bisharp (three defeated bisharp) | — |
| 644 | 626 | Bouffalant | Normal | Stage 1 | — | — |
| 645 | 627 | Rufflet | Normal / Flying | Stage 1 | — | Braviary (level 54) |
| 646 | 628 | Braviary | Normal / Flying | Stage 2 | Rufflet (level 54) | — |
| 647 | 629 | Vullaby | Dark / Flying | Stage 1 | — | Mandibuzz (level 54) |
| 648 | 630 | Mandibuzz | Dark / Flying | Stage 2 | Vullaby (level 54) | — |
| 649 | 631 | Heatmor | Fire | Stage 1 | — | — |
| 650 | 632 | Durant | Bug / Steel | Stage 1 | — | — |
| 651 | 633 | Deino | Dark / Dragon | Stage 1 | — | Zweilous (level 50) |
| 652 | 634 | Zweilous | Dark / Dragon | Stage 2 | Deino (level 50) | Hydreigon (level 64) |
| 653 | 635 | Hydreigon | Dark / Dragon | Stage 3 | Zweilous (level 64) | — |
| 654 | 636 | Larvesta | Bug / Fire | Stage 1 | — | Volcarona (level 59) |
| 655 | 637 | Volcarona | Bug / Fire | Stage 2 | Larvesta (level 59) | — |
| 656 | 638 | Cobalion | Steel / Fighting | Stage 1 | — | — |
| 657 | 639 | Terrakion | Rock / Fighting | Stage 1 | — | — |
| 658 | 640 | Virizion | Grass / Fighting | Stage 1 | — | — |
| 659 | 641 | Tornadus | Flying | Stage 1 | — | — |
| 660 | 642 | Thundurus | Electric / Flying | Stage 1 | — | — |
| 661 | 643 | Reshiram | Dragon / Fire | Stage 1 | — | — |
| 662 | 644 | Zekrom | Dragon / Electric | Stage 1 | — | — |
| 663 | 645 | Landorus | Ground / Flying | Stage 1 | — | — |
| 664 | 646 | Kyurem | Dragon / Ice | Stage 1 | — | — |
| 665 | 647 | Keldeo | Water / Fighting | Stage 1 | — | — |
| 666 | 648 | Meloetta | Normal / Psychic | Stage 1 | — | — |
| 667 | 649 | Genesect | Bug / Steel | Stage 1 | — | — |
| 668 | 650 | Chespin | Grass | Stage 1 | — | Quilladin (level 16) |
| 669 | 651 | Quilladin | Grass | Stage 2 | Chespin (level 16) | Chesnaught (level 36) |
| 670 | 652 | Chesnaught | Grass / Fighting | Stage 3 | Quilladin (level 36) | — |
| 671 | 653 | Fennekin | Fire | Stage 1 | — | Braixen (level 16) |
| 672 | 654 | Braixen | Fire | Stage 2 | Fennekin (level 16) | Delphox (level 36) |
| 673 | 655 | Delphox | Fire / Psychic | Stage 3 | Braixen (level 36) | — |
| 674 | 656 | Froakie | Water | Stage 1 | — | Frogadier (level 16) |
| 675 | 657 | Frogadier | Water | Stage 2 | Froakie (level 16) | Greninja (level 36) |
| 676 | 658 | Greninja | Water / Dark | Stage 3 | Frogadier (level 36) | — |
| 677 | 659 | Bunnelby | Normal | Stage 1 | — | Diggersby (level 20) |
| 678 | 660 | Diggersby | Normal / Ground | Stage 2 | Bunnelby (level 20) | — |
| 679 | 661 | Fletchling | Normal / Flying | Stage 1 | — | Fletchinder (level 17) |
| 680 | 662 | Fletchinder | Fire / Flying | Stage 2 | Fletchling (level 17) | Talonflame (level 35) |
| 681 | 663 | Talonflame | Fire / Flying | Stage 3 | Fletchinder (level 35) | — |
| 682 | 664 | Scatterbug | Bug | Stage 1 | — | Spewpa (level 9) |
| 683 | 665 | Spewpa | Bug | Stage 2 | Scatterbug (level 9) | Vivillon (level 12) |
| 684 | 666 | Vivillon | Bug / Flying | Stage 3 | Spewpa (level 12) | — |
| 685 | 667 | Litleo | Fire / Normal | Stage 1 | — | Pyroar (level 35) |
| 686 | 668 | Pyroar | Fire / Normal | Stage 2 | Litleo (level 35) | — |
| 687 | 669 | Flabébé | Fairy | Stage 1 | — | Floette (level 19) |
| 688 | 670 | Floette | Fairy | Stage 2 | Flabébé (level 19) | Florges (use Shiny Stone) |
| 689 | 671 | Florges | Fairy | Stage 3 | Floette (use Shiny Stone) | — |
| 690 | 672 | Skiddo | Grass | Stage 1 | — | Gogoat (level 32) |
| 691 | 673 | Gogoat | Grass | Stage 2 | Skiddo (level 32) | — |
| 692 | 674 | Pancham | Fighting | Stage 1 | — | Pangoro (level 32, with a Dark in the party) |
| 693 | 675 | Pangoro | Fighting / Dark | Stage 2 | Pancham (level 32, with a Dark in the party) | — |
| 694 | 676 | Furfrou | Normal | Stage 1 | — | — |
| 695 | 677 | Espurr | Psychic | Stage 1 | — | Meowstic (level 25) |
| 696 | 678 | Meowstic | Psychic | Stage 2 | Espurr (level 25) | — |
| 697 | 679 | Honedge | Steel / Ghost | Stage 1 | — | Doublade (level 35) |
| 698 | 680 | Doublade | Steel / Ghost | Stage 2 | Honedge (level 35) | Aegislash (use Dusk Stone) |
| 699 | 681 | Aegislash | Steel / Ghost | Stage 3 | Doublade (use Dusk Stone) | — |
| 700 | 682 | Spritzee | Fairy | Stage 1 | — | Aromatisse (trade holding Sachet) |
| 701 | 683 | Aromatisse | Fairy | Stage 2 | Spritzee (trade holding Sachet) | — |
| 702 | 684 | Swirlix | Fairy | Stage 1 | — | Slurpuff (trade holding Whipped Dream) |
| 703 | 685 | Slurpuff | Fairy | Stage 2 | Swirlix (trade holding Whipped Dream) | — |
| 704 | 686 | Inkay | Dark / Psychic | Stage 1 | — | Malamar (level 30, console upside down) |
| 705 | 687 | Malamar | Dark / Psychic | Stage 2 | Inkay (level 30, console upside down) | — |
| 706 | 688 | Binacle | Rock / Water | Stage 1 | — | Barbaracle (level 39) |
| 707 | 689 | Barbaracle | Rock / Water | Stage 2 | Binacle (level 39) | — |
| 708 | 690 | Skrelp | Poison / Water | Stage 1 | — | Dragalge (level 48) |
| 709 | 691 | Dragalge | Poison / Dragon | Stage 2 | Skrelp (level 48) | — |
| 710 | 692 | Clauncher | Water | Stage 1 | — | Clawitzer (level 37) |
| 711 | 693 | Clawitzer | Water | Stage 2 | Clauncher (level 37) | — |
| 712 | 694 | Helioptile | Electric / Normal | Stage 1 | — | Heliolisk (use Sun Stone) |
| 713 | 695 | Heliolisk | Electric / Normal | Stage 2 | Helioptile (use Sun Stone) | — |
| 714 | 696 | Tyrunt | Rock / Dragon | Stage 1 | — | Tyrantrum (level 39, in the day) |
| 715 | 697 | Tyrantrum | Rock / Dragon | Stage 2 | Tyrunt (level 39, in the day) | — |
| 716 | 698 | Amaura | Rock / Ice | Stage 1 | — | Aurorus (level 39, at night) |
| 717 | 699 | Aurorus | Rock / Ice | Stage 2 | Amaura (level 39, at night) | — |
| 718 | 701 | Hawlucha | Fighting / Flying | Stage 1 | — | — |
| 719 | 702 | Dedenne | Electric / Fairy | Stage 1 | — | — |
| 720 | 703 | Carbink | Rock / Fairy | Stage 1 | — | — |
| 721 | 704 | Goomy | Dragon | Stage 1 | — | Sliggoo (level 40) |
| 722 | 705 | Sliggoo | Dragon | Stage 2 | Goomy (level 40) | Goodra (level 50, in rain) |
| 723 | 706 | Goodra | Dragon | Stage 3 | Sliggoo (level 50, in rain) | — |
| 724 | 707 | Klefki | Steel / Fairy | Stage 1 | — | — |
| 725 | 708 | Phantump | Ghost / Grass | Stage 1 | — | Trevenant (trade) |
| 726 | 709 | Trevenant | Ghost / Grass | Stage 2 | Phantump (trade) | — |
| 727 | 710 | Pumpkaboo | Ghost / Grass | Stage 1 | — | Gourgeist (trade) |
| 728 | 711 | Gourgeist | Ghost / Grass | Stage 2 | Pumpkaboo (trade) | — |
| 729 | 712 | Bergmite | Ice | Stage 1 | — | Avalugg (level 37) |
| 730 | 713 | Avalugg | Ice | Stage 2 | Bergmite (level 37) | — |
| 731 | 714 | Noibat | Flying / Dragon | Stage 1 | — | Noivern (level 48) |
| 732 | 715 | Noivern | Flying / Dragon | Stage 2 | Noibat (level 48) | — |
| 733 | 716 | Xerneas | Fairy | Stage 1 | — | — |
| 734 | 717 | Yveltal | Dark / Flying | Stage 1 | — | — |
| 735 | 718 | Zygarde | Dragon / Ground | Stage 1 | — | — |
| 736 | 719 | Diancie | Rock / Fairy | Stage 1 | — | — |
| 737 | 720 | Hoopa | Psychic / Ghost | Stage 1 | — | — |
| 738 | 721 | Volcanion | Fire / Water | Stage 1 | — | — |
| 739 | 722 | Rowlet | Grass / Flying | Stage 1 | — | Dartrix (level 17) |
| 740 | 723 | Dartrix | Grass / Flying | Stage 2 | Rowlet (level 17) | Decidueye (level 36) |
| 741 | 724 | Decidueye | Grass / Ghost | Stage 3 | Dartrix (level 36) | — |
| 742 | 725 | Litten | Fire | Stage 1 | — | Torracat (level 17) |
| 743 | 726 | Torracat | Fire | Stage 2 | Litten (level 17) | Incineroar (level 34) |
| 744 | 727 | Incineroar | Fire / Dark | Stage 3 | Torracat (level 34) | — |
| 745 | 728 | Popplio | Water | Stage 1 | — | Brionne (level 17) |
| 746 | 729 | Brionne | Water | Stage 2 | Popplio (level 17) | Primarina (level 34) |
| 747 | 730 | Primarina | Water / Fairy | Stage 3 | Brionne (level 34) | — |
| 748 | 731 | Pikipek | Normal / Flying | Stage 1 | — | Trumbeak (level 14) |
| 749 | 732 | Trumbeak | Normal / Flying | Stage 2 | Pikipek (level 14) | Toucannon (level 28) |
| 750 | 733 | Toucannon | Normal / Flying | Stage 3 | Trumbeak (level 28) | — |
| 751 | 734 | Yungoos | Normal | Stage 1 | — | Gumshoos (level 20, in the day) |
| 752 | 735 | Gumshoos | Normal | Stage 2 | Yungoos (level 20, in the day) | — |
| 753 | 736 | Grubbin | Bug | Stage 1 | — | Charjabug (level 20) |
| 754 | 737 | Charjabug | Bug / Electric | Stage 2 | Grubbin (level 20) | Vikavolt (use Thunder Stone) |
| 755 | 738 | Vikavolt | Bug / Electric | Stage 3 | Charjabug (use Thunder Stone) | — |
| 756 | 739 | Crabrawler | Fighting | Stage 1 | — | Crabominable (use Ice Stone) |
| 757 | 740 | Crabominable | Fighting / Ice | Stage 2 | Crabrawler (use Ice Stone) | — |
| 758 | 741 | Oricorio | Fire / Flying | Stage 1 | — | — |
| 759 | 742 | Cutiefly | Bug / Fairy | Stage 1 | — | Ribombee (level 25) |
| 760 | 743 | Ribombee | Bug / Fairy | Stage 2 | Cutiefly (level 25) | — |
| 761 | 744 | Rockruff | Rock | Stage 1 | — | Lycanroc (level 25, in the day or level 25, at night) |
| 762 | 745 | Lycanroc | Rock | Stage 2 | Rockruff (level 25, in the day or level 25, at night) | — |
| 763 | 746 | Wishiwashi | Water | Stage 1 | — | — |
| 764 | 747 | Mareanie | Poison / Water | Stage 1 | — | Toxapex (level 38) |
| 765 | 748 | Toxapex | Poison / Water | Stage 2 | Mareanie (level 38) | — |
| 766 | 749 | Mudbray | Ground | Stage 1 | — | Mudsdale (level 30) |
| 767 | 750 | Mudsdale | Ground | Stage 2 | Mudbray (level 30) | — |
| 768 | 751 | Dewpider | Water / Bug | Stage 1 | — | Araquanid (level 22) |
| 769 | 752 | Araquanid | Water / Bug | Stage 2 | Dewpider (level 22) | — |
| 770 | 753 | Fomantis | Grass | Stage 1 | — | Lurantis (level 34, in the day) |
| 771 | 754 | Lurantis | Grass | Stage 2 | Fomantis (level 34, in the day) | — |
| 772 | 755 | Morelull | Grass / Fairy | Stage 1 | — | Shiinotic (level 24) |
| 773 | 756 | Shiinotic | Grass / Fairy | Stage 2 | Morelull (level 24) | — |
| 774 | 757 | Salandit | Poison / Fire | Stage 1 | — | Salazzle (level 33, female only) |
| 775 | 758 | Salazzle | Poison / Fire | Stage 2 | Salandit (level 33, female only) | — |
| 776 | 759 | Stufful | Normal / Fighting | Stage 1 | — | Bewear (level 27) |
| 777 | 760 | Bewear | Normal / Fighting | Stage 2 | Stufful (level 27) | — |
| 778 | 761 | Bounsweet | Grass | Stage 1 | — | Steenee (level 18) |
| 779 | 762 | Steenee | Grass | Stage 2 | Bounsweet (level 18) | Tsareena (knows Stomp) |
| 780 | 763 | Tsareena | Grass | Stage 3 | Steenee (knows Stomp) | — |
| 781 | 764 | Comfey | Fairy | Stage 1 | — | — |
| 782 | 765 | Oranguru | Normal / Psychic | Stage 1 | — | — |
| 783 | 766 | Passimian | Fighting | Stage 1 | — | — |
| 784 | 767 | Wimpod | Bug / Water | Stage 1 | — | Golisopod (level 30) |
| 785 | 768 | Golisopod | Bug / Water | Stage 2 | Wimpod (level 30) | — |
| 786 | 769 | Sandygast | Ghost / Ground | Stage 1 | — | Palossand (level 42) |
| 787 | 770 | Palossand | Ghost / Ground | Stage 2 | Sandygast (level 42) | — |
| 788 | 771 | Pyukumuku | Water | Stage 1 | — | — |
| 789 | 772 | Type: Null | Normal | Stage 1 | — | Silvally (high friendship) |
| 790 | 773 | Silvally | Normal | Stage 2 | Type: Null (high friendship) | — |
| 791 | 774 | Minior | Rock / Flying | Stage 1 | — | — |
| 792 | 775 | Komala | Normal | Stage 1 | — | — |
| 793 | 776 | Turtonator | Fire / Dragon | Stage 1 | — | — |
| 794 | 777 | Togedemaru | Electric / Steel | Stage 1 | — | — |
| 795 | 778 | Mimikyu | Ghost / Fairy | Stage 1 | — | — |
| 796 | 779 | Bruxish | Water / Psychic | Stage 1 | — | — |
| 797 | 780 | Drampa | Normal / Dragon | Stage 1 | — | — |
| 798 | 781 | Dhelmise | Ghost / Grass | Stage 1 | — | — |
| 799 | 782 | Jangmo-o | Dragon | Stage 1 | — | Hakamo-o (level 35) |
| 800 | 783 | Hakamo-o | Dragon / Fighting | Stage 2 | Jangmo-o (level 35) | Kommo-o (level 45) |
| 801 | 784 | Kommo-o | Dragon / Fighting | Stage 3 | Hakamo-o (level 45) | — |
| 802 | 785 | Tapu Koko | Electric / Fairy | Stage 1 | — | — |
| 803 | 786 | Tapu Lele | Psychic / Fairy | Stage 1 | — | — |
| 804 | 787 | Tapu Bulu | Grass / Fairy | Stage 1 | — | — |
| 805 | 788 | Tapu Fini | Water / Fairy | Stage 1 | — | — |
| 806 | 789 | Cosmog | Psychic | Stage 1 | — | Cosmoem (level 43) |
| 807 | 790 | Cosmoem | Psychic | Stage 2 | Cosmog (level 43) | Solgaleo (level 53); Lunala (level 53) |
| 808 | 791 | Solgaleo | Psychic / Steel | Stage 3 | Cosmoem (level 53) | — |
| 809 | 792 | Lunala | Psychic / Ghost | Stage 3 | Cosmoem (level 53) | — |
| 810 | 793 | Nihilego | Rock / Poison | Stage 1 | — | — |
| 811 | 794 | Buzzwole | Bug / Fighting | Stage 1 | — | — |
| 812 | 795 | Pheromosa | Bug / Fighting | Stage 1 | — | — |
| 813 | 796 | Xurkitree | Electric | Stage 1 | — | — |
| 814 | 797 | Celesteela | Steel / Flying | Stage 1 | — | — |
| 815 | 798 | Kartana | Grass / Steel | Stage 1 | — | — |
| 816 | 799 | Guzzlord | Dark / Dragon | Stage 1 | — | — |
| 817 | 800 | Necrozma | Psychic | Stage 1 | — | — |
| 818 | 801 | Magearna | Steel / Fairy | Stage 1 | — | — |
| 819 | 802 | Marshadow | Fighting / Ghost | Stage 1 | — | — |
| 820 | 803 | Poipole | Poison | Stage 1 | — | Naganadel (knows Dragon Pulse) |
| 821 | 804 | Naganadel | Poison / Dragon | Stage 2 | Poipole (knows Dragon Pulse) | — |
| 822 | 805 | Stakataka | Rock / Steel | Stage 1 | — | — |
| 823 | 806 | Blacephalon | Fire / Ghost | Stage 1 | — | — |
| 824 | 807 | Zeraora | Electric | Stage 1 | — | — |
| 825 | 808 | Meltan | Steel | Stage 1 | — | Melmetal (meltan candies) |
| 826 | 809 | Melmetal | Steel | Stage 2 | Meltan (meltan candies) | — |
| 827 | 810 | Grookey | Grass | Stage 1 | — | Thwackey (level 16) |
| 828 | 811 | Thwackey | Grass | Stage 2 | Grookey (level 16) | Rillaboom (level 35) |
| 829 | 812 | Rillaboom | Grass | Stage 3 | Thwackey (level 35) | — |
| 830 | 813 | Scorbunny | Fire | Stage 1 | — | Raboot (level 16) |
| 831 | 814 | Raboot | Fire | Stage 2 | Scorbunny (level 16) | Cinderace (level 35) |
| 832 | 815 | Cinderace | Fire | Stage 3 | Raboot (level 35) | — |
| 833 | 816 | Sobble | Water | Stage 1 | — | Drizzile (level 16) |
| 834 | 817 | Drizzile | Water | Stage 2 | Sobble (level 16) | Inteleon (level 35) |
| 835 | 818 | Inteleon | Water | Stage 3 | Drizzile (level 35) | — |
| 836 | 819 | Skwovet | Normal | Stage 1 | — | Greedent (level 24) |
| 837 | 820 | Greedent | Normal | Stage 2 | Skwovet (level 24) | — |
| 838 | 821 | Rookidee | Flying | Stage 1 | — | Corvisquire (level 18) |
| 839 | 822 | Corvisquire | Flying | Stage 2 | Rookidee (level 18) | Corviknight (level 38) |
| 840 | 823 | Corviknight | Flying / Steel | Stage 3 | Corvisquire (level 38) | — |
| 841 | 824 | Blipbug | Bug | Stage 1 | — | Dottler (level 10) |
| 842 | 825 | Dottler | Bug / Psychic | Stage 2 | Blipbug (level 10) | Orbeetle (level 30) |
| 843 | 826 | Orbeetle | Bug / Psychic | Stage 3 | Dottler (level 30) | — |
| 844 | 827 | Nickit | Dark | Stage 1 | — | Thievul (level 18) |
| 845 | 828 | Thievul | Dark | Stage 2 | Nickit (level 18) | — |
| 846 | 829 | Gossifleur | Grass | Stage 1 | — | Eldegoss (level 20) |
| 847 | 830 | Eldegoss | Grass | Stage 2 | Gossifleur (level 20) | — |
| 848 | 831 | Wooloo | Normal | Stage 1 | — | Dubwool (level 24) |
| 849 | 832 | Dubwool | Normal | Stage 2 | Wooloo (level 24) | — |
| 850 | 833 | Chewtle | Water | Stage 1 | — | Drednaw (level 22) |
| 851 | 834 | Drednaw | Water / Rock | Stage 2 | Chewtle (level 22) | — |
| 852 | 835 | Yamper | Electric | Stage 1 | — | Boltund (level 25) |
| 853 | 836 | Boltund | Electric | Stage 2 | Yamper (level 25) | — |
| 854 | 837 | Rolycoly | Rock | Stage 1 | — | Carkol (level 18) |
| 855 | 838 | Carkol | Rock / Fire | Stage 2 | Rolycoly (level 18) | Coalossal (level 34) |
| 856 | 839 | Coalossal | Rock / Fire | Stage 3 | Carkol (level 34) | — |
| 857 | 840 | Applin | Grass / Dragon | Stage 1 | — | Flapple (use Tart Apple); Appletun (use Sweet Apple); Dipplin (use Syrupy Apple) |
| 858 | 841 | Flapple | Grass / Dragon | Stage 2 | Applin (use Tart Apple) | — |
| 859 | 842 | Appletun | Grass / Dragon | Stage 2 | Applin (use Sweet Apple) | — |
| 860 | 1011 | Dipplin | Grass / Dragon | Stage 2 | Applin (use Syrupy Apple) | Hydrapple (knows Dragon Cheer) |
| 861 | 1019 | Hydrapple | Grass / Dragon | Stage 3 | Dipplin (knows Dragon Cheer) | — |
| 862 | 843 | Silicobra | Ground | Stage 1 | — | Sandaconda (level 36) |
| 863 | 844 | Sandaconda | Ground | Stage 2 | Silicobra (level 36) | — |
| 864 | 845 | Cramorant | Flying / Water | Stage 1 | — | — |
| 865 | 846 | Arrokuda | Water | Stage 1 | — | Barraskewda (level 26) |
| 866 | 847 | Barraskewda | Water | Stage 2 | Arrokuda (level 26) | — |
| 867 | 848 | Toxel | Electric / Poison | Baby | — | Toxtricity (level 30) |
| 868 | 849 | Toxtricity | Electric / Poison | Stage 2 | Toxel (level 30) | — |
| 869 | 850 | Sizzlipede | Fire / Bug | Stage 1 | — | Centiskorch (level 28) |
| 870 | 851 | Centiskorch | Fire / Bug | Stage 2 | Sizzlipede (level 28) | — |
| 871 | 852 | Clobbopus | Fighting | Stage 1 | — | Grapploct (knows Taunt) |
| 872 | 853 | Grapploct | Fighting | Stage 2 | Clobbopus (knows Taunt) | — |
| 873 | 854 | Sinistea | Ghost | Stage 1 | — | Polteageist (use Cracked Pot or use Chipped Pot) |
| 874 | 855 | Polteageist | Ghost | Stage 2 | Sinistea (use Cracked Pot or use Chipped Pot) | — |
| 875 | 856 | Hatenna | Psychic | Stage 1 | — | Hattrem (level 32) |
| 876 | 857 | Hattrem | Psychic | Stage 2 | Hatenna (level 32) | Hatterene (level 42) |
| 877 | 858 | Hatterene | Psychic / Fairy | Stage 3 | Hattrem (level 42) | — |
| 878 | 859 | Impidimp | Dark / Fairy | Stage 1 | — | Morgrem (level 32) |
| 879 | 860 | Morgrem | Dark / Fairy | Stage 2 | Impidimp (level 32) | Grimmsnarl (level 42) |
| 880 | 861 | Grimmsnarl | Dark / Fairy | Stage 3 | Morgrem (level 42) | — |
| 881 | 868 | Milcery | Fairy | Stage 1 | — | Alcremie (spin while holding a Sweet) |
| 882 | 869 | Alcremie | Fairy | Stage 2 | Milcery (spin while holding a Sweet) | — |
| 883 | 870 | Falinks | Fighting | Stage 1 | — | — |
| 884 | 871 | Pincurchin | Electric | Stage 1 | — | — |
| 885 | 872 | Snom | Ice / Bug | Stage 1 | — | Frosmoth (at night, high friendship) |
| 886 | 873 | Frosmoth | Ice / Bug | Stage 2 | Snom (at night, high friendship) | — |
| 887 | 874 | Stonjourner | Rock | Stage 1 | — | — |
| 888 | 875 | Eiscue | Ice | Stage 1 | — | — |
| 889 | 876 | Indeedee | Psychic / Normal | Stage 1 | — | — |
| 890 | 877 | Morpeko | Electric / Dark | Stage 1 | — | — |
| 891 | 878 | Cufant | Steel | Stage 1 | — | Copperajah (level 34) |
| 892 | 879 | Copperajah | Steel | Stage 2 | Cufant (level 34) | — |
| 893 | 880 | Dracozolt | Electric / Dragon | Stage 1 | — | — |
| 894 | 881 | Arctozolt | Electric / Ice | Stage 1 | — | — |
| 895 | 882 | Dracovish | Water / Dragon | Stage 1 | — | — |
| 896 | 883 | Arctovish | Water / Ice | Stage 1 | — | — |
| 897 | 884 | Duraludon | Steel / Dragon | Stage 1 | — | Archaludon (use Metal Alloy) |
| 898 | 1018 | Archaludon | Steel / Dragon | Stage 2 | Duraludon (use Metal Alloy) | — |
| 899 | 885 | Dreepy | Dragon / Ghost | Stage 1 | — | Drakloak (level 50) |
| 900 | 886 | Drakloak | Dragon / Ghost | Stage 2 | Dreepy (level 50) | Dragapult (level 60) |
| 901 | 887 | Dragapult | Dragon / Ghost | Stage 3 | Drakloak (level 60) | — |
| 902 | 888 | Zacian | Fairy | Stage 1 | — | — |
| 903 | 889 | Zamazenta | Fighting | Stage 1 | — | — |
| 904 | 890 | Eternatus | Poison / Dragon | Stage 1 | — | — |
| 905 | 891 | Kubfu | Fighting | Stage 1 | — | Urshifu (use Scroll of Darkness or use Scroll of Waters) |
| 906 | 892 | Urshifu | Fighting / Dark | Stage 2 | Kubfu (use Scroll of Darkness or use Scroll of Waters) | — |
| 907 | 893 | Zarude | Dark / Grass | Stage 1 | — | — |
| 908 | 894 | Regieleki | Electric | Stage 1 | — | — |
| 909 | 895 | Regidrago | Dragon | Stage 1 | — | — |
| 910 | 896 | Glastrier | Ice | Stage 1 | — | — |
| 911 | 897 | Spectrier | Ghost | Stage 1 | — | — |
| 912 | 898 | Calyrex | Psychic / Grass | Stage 1 | — | — |
| 913 | 905 | Enamorus | Fairy / Flying | Stage 1 | — | — |
| 914 | 906 | Sprigatito | Grass | Stage 1 | — | Floragato (level 16) |
| 915 | 907 | Floragato | Grass | Stage 2 | Sprigatito (level 16) | Meowscarada (level 36) |
| 916 | 908 | Meowscarada | Grass / Dark | Stage 3 | Floragato (level 36) | — |
| 917 | 909 | Fuecoco | Fire | Stage 1 | — | Crocalor (level 16) |
| 918 | 910 | Crocalor | Fire | Stage 2 | Fuecoco (level 16) | Skeledirge (level 36) |
| 919 | 911 | Skeledirge | Fire / Ghost | Stage 3 | Crocalor (level 36) | — |
| 920 | 912 | Quaxly | Water | Stage 1 | — | Quaxwell (level 16) |
| 921 | 913 | Quaxwell | Water | Stage 2 | Quaxly (level 16) | Quaquaval (level 36) |
| 922 | 914 | Quaquaval | Water / Fighting | Stage 3 | Quaxwell (level 36) | — |
| 923 | 915 | Lechonk | Normal | Stage 1 | — | Oinkologne (level 18) |
| 924 | 916 | Oinkologne | Normal | Stage 2 | Lechonk (level 18) | — |
| 925 | 917 | Tarountula | Bug | Stage 1 | — | Spidops (level 15) |
| 926 | 918 | Spidops | Bug | Stage 2 | Tarountula (level 15) | — |
| 927 | 919 | Nymble | Bug | Stage 1 | — | Lokix (level 24) |
| 928 | 920 | Lokix | Bug / Dark | Stage 2 | Nymble (level 24) | — |
| 929 | 921 | Pawmi | Electric | Stage 1 | — | Pawmo (level 18) |
| 930 | 922 | Pawmo | Electric / Fighting | Stage 2 | Pawmi (level 18) | Pawmot (level up, special condition) |
| 931 | 923 | Pawmot | Electric / Fighting | Stage 3 | Pawmo (level up, special condition) | — |
| 932 | 924 | Tandemaus | Normal | Stage 1 | — | Maushold (in battle level up, level 25) |
| 933 | 925 | Maushold | Normal | Stage 2 | Tandemaus (in battle level up, level 25) | — |
| 934 | 926 | Fidough | Fairy | Stage 1 | — | Dachsbun (level 26) |
| 935 | 927 | Dachsbun | Fairy | Stage 2 | Fidough (level 26) | — |
| 936 | 928 | Smoliv | Grass / Normal | Stage 1 | — | Dolliv (level 25) |
| 937 | 929 | Dolliv | Grass / Normal | Stage 2 | Smoliv (level 25) | Arboliva (level 35) |
| 938 | 930 | Arboliva | Grass / Normal | Stage 3 | Dolliv (level 35) | — |
| 939 | 931 | Squawkabilly | Normal / Flying | Stage 1 | — | — |
| 940 | 932 | Nacli | Rock | Stage 1 | — | Naclstack (level 24) |
| 941 | 933 | Naclstack | Rock | Stage 2 | Nacli (level 24) | Garganacl (level 38) |
| 942 | 934 | Garganacl | Rock | Stage 3 | Naclstack (level 38) | — |
| 943 | 935 | Charcadet | Fire | Stage 1 | — | Armarouge (use Auspicious Armor); Ceruledge (use Malicious Armor) |
| 944 | 936 | Armarouge | Fire / Psychic | Stage 2 | Charcadet (use Auspicious Armor) | — |
| 945 | 937 | Ceruledge | Fire / Ghost | Stage 2 | Charcadet (use Malicious Armor) | — |
| 946 | 938 | Tadbulb | Electric | Stage 1 | — | Bellibolt (use Thunder Stone) |
| 947 | 939 | Bellibolt | Electric | Stage 2 | Tadbulb (use Thunder Stone) | — |
| 948 | 940 | Wattrel | Electric / Flying | Stage 1 | — | Kilowattrel (level 25) |
| 949 | 941 | Kilowattrel | Electric / Flying | Stage 2 | Wattrel (level 25) | — |
| 950 | 942 | Maschiff | Dark | Stage 1 | — | Mabosstiff (level 30) |
| 951 | 943 | Mabosstiff | Dark | Stage 2 | Maschiff (level 30) | — |
| 952 | 944 | Shroodle | Poison / Normal | Stage 1 | — | Grafaiai (level 28) |
| 953 | 945 | Grafaiai | Poison / Normal | Stage 2 | Shroodle (level 28) | — |
| 954 | 946 | Bramblin | Grass / Ghost | Stage 1 | — | Brambleghast (level up, special condition) |
| 955 | 947 | Brambleghast | Grass / Ghost | Stage 2 | Bramblin (level up, special condition) | — |
| 956 | 948 | Toedscool | Ground / Grass | Stage 1 | — | Toedscruel (level 30) |
| 957 | 949 | Toedscruel | Ground / Grass | Stage 2 | Toedscool (level 30) | — |
| 958 | 950 | Klawf | Rock | Stage 1 | — | — |
| 959 | 951 | Capsakid | Grass | Stage 1 | — | Scovillain (use Fire Stone) |
| 960 | 952 | Scovillain | Grass / Fire | Stage 2 | Capsakid (use Fire Stone) | — |
| 961 | 953 | Rellor | Bug | Stage 1 | — | Rabsca (level up, special condition) |
| 962 | 954 | Rabsca | Bug / Psychic | Stage 2 | Rellor (level up, special condition) | — |
| 963 | 955 | Flittle | Psychic | Stage 1 | — | Espathra (level 35) |
| 964 | 956 | Espathra | Psychic | Stage 2 | Flittle (level 35) | — |
| 965 | 957 | Tinkatink | Fairy / Steel | Stage 1 | — | Tinkatuff (level 24) |
| 966 | 958 | Tinkatuff | Fairy / Steel | Stage 2 | Tinkatink (level 24) | Tinkaton (level 38) |
| 967 | 959 | Tinkaton | Fairy / Steel | Stage 3 | Tinkatuff (level 38) | — |
| 968 | 960 | Wiglett | Water | Stage 1 | — | Wugtrio (level 26) |
| 969 | 961 | Wugtrio | Water | Stage 2 | Wiglett (level 26) | — |
| 970 | 962 | Bombirdier | Flying / Dark | Stage 1 | — | — |
| 971 | 963 | Finizen | Water | Stage 1 | — | Palafin (level 38) |
| 972 | 964 | Palafin | Water | Stage 2 | Finizen (level 38) | — |
| 973 | 965 | Varoom | Steel / Poison | Stage 1 | — | Revavroom (level 40) |
| 974 | 966 | Revavroom | Steel / Poison | Stage 2 | Varoom (level 40) | — |
| 975 | 967 | Cyclizar | Dragon / Normal | Stage 1 | — | — |
| 976 | 968 | Orthworm | Steel | Stage 1 | — | — |
| 977 | 969 | Glimmet | Rock / Poison | Stage 1 | — | Glimmora (level 35) |
| 978 | 970 | Glimmora | Rock / Poison | Stage 2 | Glimmet (level 35) | — |
| 979 | 971 | Greavard | Ghost | Stage 1 | — | Houndstone (level 30, at night) |
| 980 | 972 | Houndstone | Ghost | Stage 2 | Greavard (level 30, at night) | — |
| 981 | 973 | Flamigo | Flying / Fighting | Stage 1 | — | — |
| 982 | 974 | Cetoddle | Ice | Stage 1 | — | Cetitan (use Ice Stone) |
| 983 | 975 | Cetitan | Ice | Stage 2 | Cetoddle (use Ice Stone) | — |
| 984 | 976 | Veluza | Water / Psychic | Stage 1 | — | — |
| 985 | 977 | Dondozo | Water | Stage 1 | — | — |
| 986 | 978 | Tatsugiri | Dragon / Water | Stage 1 | — | — |
| 987 | 984 | Great Tusk | Ground / Fighting | Stage 1 | — | — |
| 988 | 985 | Scream Tail | Fairy / Psychic | Stage 1 | — | — |
| 989 | 986 | Brute Bonnet | Grass / Dark | Stage 1 | — | — |
| 990 | 987 | Flutter Mane | Ghost / Fairy | Stage 1 | — | — |
| 991 | 988 | Slither Wing | Bug / Fighting | Stage 1 | — | — |
| 992 | 989 | Sandy Shocks | Electric / Ground | Stage 1 | — | — |
| 993 | 990 | Iron Treads | Ground / Steel | Stage 1 | — | — |
| 994 | 991 | Iron Bundle | Ice / Water | Stage 1 | — | — |
| 995 | 992 | Iron Hands | Fighting / Electric | Stage 1 | — | — |
| 996 | 993 | Iron Jugulis | Dark / Flying | Stage 1 | — | — |
| 997 | 994 | Iron Moth | Fire / Poison | Stage 1 | — | — |
| 998 | 995 | Iron Thorns | Rock / Electric | Stage 1 | — | — |
| 999 | 996 | Frigibax | Dragon / Ice | Stage 1 | — | Arctibax (level 35) |
| 1000 | 997 | Arctibax | Dragon / Ice | Stage 2 | Frigibax (level 35) | Baxcalibur (level 54) |
| 1001 | 998 | Baxcalibur | Dragon / Ice | Stage 3 | Arctibax (level 54) | — |
| 1002 | 999 | Gimmighoul | Ghost | Stage 1 | — | Gholdengo (gimmighoul coins) |
| 1003 | 1000 | Gholdengo | Steel / Ghost | Stage 2 | Gimmighoul (gimmighoul coins) | — |
| 1004 | 1001 | Wo-Chien | Dark / Grass | Stage 1 | — | — |
| 1005 | 1002 | Chien-Pao | Dark / Ice | Stage 1 | — | — |
| 1006 | 1003 | Ting-Lu | Dark / Ground | Stage 1 | — | — |
| 1007 | 1004 | Chi-Yu | Dark / Fire | Stage 1 | — | — |
| 1008 | 1005 | Roaring Moon | Dragon / Dark | Stage 1 | — | — |
| 1009 | 1006 | Iron Valiant | Fairy / Fighting | Stage 1 | — | — |
| 1010 | 1007 | Koraidon | Fighting / Dragon | Stage 1 | — | — |
| 1011 | 1008 | Miraidon | Electric / Dragon | Stage 1 | — | — |
| 1012 | 1009 | Walking Wake | Water / Dragon | Stage 1 | — | — |
| 1013 | 1010 | Iron Leaves | Grass / Psychic | Stage 1 | — | — |
| 1014 | 1012 | Poltchageist | Grass / Ghost | Stage 1 | — | Sinistcha (use Unremarkable Teacup or use Masterpiece Teacup) |
| 1015 | 1013 | Sinistcha | Grass / Ghost | Stage 2 | Poltchageist (use Unremarkable Teacup or use Masterpiece Teacup) | — |
| 1016 | 1014 | Okidogi | Poison / Fighting | Stage 1 | — | — |
| 1017 | 1015 | Munkidori | Poison / Psychic | Stage 1 | — | — |
| 1018 | 1016 | Fezandipiti | Poison / Fairy | Stage 1 | — | — |
| 1019 | 1017 | Ogerpon | Grass | Stage 1 | — | — |
| 1020 | 1020 | Gouging Fire | Fire / Dragon | Stage 1 | — | — |
| 1021 | 1021 | Raging Bolt | Electric / Dragon | Stage 1 | — | — |
| 1022 | 1022 | Iron Boulder | Rock / Psychic | Stage 1 | — | — |
| 1023 | 1023 | Iron Crown | Steel / Psychic | Stage 1 | — | — |
| 1024 | 1024 | Terapagos | Normal | Stage 1 | — | — |
| 1025 | 1025 | Pecharunt | Poison / Ghost | Stage 1 | — | — |
