// The roster that the measurement tools share, so the list lives in one place.
//
// ORDER is the picker order in js/game.js, and NAME is the display name of each
// key. js/game.js has no module exports, so the tools cannot read the roster
// from it; this file is the one copy both tools use. Add a Pokémon here and both
// tools measure it.

const ORDER = ['charmander', 'squirtle', 'machop', 'mew', 'pikachu', 'bulbasaur', 'tyranitar', 'steelix', 'vulpix', 'oddish', 'psyduck', 'gengar', 'sandshrew', 'snorunt', 'misdreavus', 'snubbull'];

const NAME = {
  charmander: 'Charmander',
  squirtle: 'Squirtle',
  machop: 'Machop',
  mew: 'Mew',
  pikachu: 'Pikachu',
  bulbasaur: 'Bulbasaur',
  tyranitar: 'Tyranitar',
  steelix: 'Steelix',
  vulpix: 'Vulpix',
  oddish: 'Oddish',
  psyduck: 'Psyduck',
  gengar: 'Gengar',
  sandshrew: 'Sandshrew',
  snorunt: 'Snorunt',
  misdreavus: 'Misdreavus',
  snubbull: 'Snubbull'
};

module.exports = { ORDER, NAME };
