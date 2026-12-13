// Builds docs/reference/pokedex-order.md from PokéAPI. Not part of the game.
const fs = require('fs');

const RAW = 'https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv/';
const API = 'https://pokeapi.co/api/v2/';

async function get(url, tries = 4) {
  for (let i = 0; i < tries; i += 1) {
    try {
      const r = await fetch(url);
      if (r.ok) return r;
      if (r.status === 404) return null;
    } catch (e) { /* retry */ }
    await new Promise((res) => setTimeout(res, 400 * (i + 1)));
  }
  throw new Error('failed: ' + url);
}

function parseCsv(text) {
  const lines = text.trim().split('\n');
  const head = lines[0].split(',');
  return lines.slice(1).map((l) => {
    const cells = l.split(',');
    const row = {};
    head.forEach((h, i) => { row[h] = cells[i]; });
    return row;
  });
}

const SPECIAL = {
  'nidoran-f': 'Nidoran♀', 'nidoran-m': 'Nidoran♂', 'farfetchd': "Farfetch'd",
  'sirfetchd': "Sirfetch'd", 'mr-mime': 'Mr. Mime', 'mime-jr': 'Mime Jr.',
  'mr-rime': 'Mr. Rime', 'ho-oh': 'Ho-Oh', 'porygon-z': 'Porygon-Z',
  'type-null': 'Type: Null', 'jangmo-o': 'Jangmo-o', 'hakamo-o': 'Hakamo-o',
  'kommo-o': 'Kommo-o', 'flabebe': 'Flabébé', 'wo-chien': 'Wo-Chien',
  'chien-pao': 'Chien-Pao', 'ting-lu': 'Ting-Lu', 'chi-yu': 'Chi-Yu',
  'great-tusk': 'Great Tusk', 'scream-tail': 'Scream Tail', 'brute-bonnet': 'Brute Bonnet',
  'flutter-mane': 'Flutter Mane', 'slither-wing': 'Slither Wing', 'sandy-shocks': 'Sandy Shocks',
  'iron-treads': 'Iron Treads', 'iron-bundle': 'Iron Bundle', 'iron-hands': 'Iron Hands',
  'iron-jugulis': 'Iron Jugulis', 'iron-moth': 'Iron Moth', 'iron-thorns': 'Iron Thorns',
  'roaring-moon': 'Roaring Moon', 'iron-valiant': 'Iron Valiant', 'walking-wake': 'Walking Wake',
  'iron-leaves': 'Iron Leaves', 'gouging-fire': 'Gouging Fire', 'raging-bolt': 'Raging Bolt',
  'iron-boulder': 'Iron Boulder', 'iron-crown': 'Iron Crown', 'wo-chien ': 'Wo-Chien'
};

function dedupe(list) {
  return list.filter((v, i) => v && list.indexOf(v) === i);
}

function nice(name) {
  if (SPECIAL[name]) return SPECIAL[name];
  return name.split('-').map((w, i) => {
    const small = ['of', 'the', 'and', 'in', 'at', 'to'];
    if (i > 0 && small.includes(w)) return w;
    return w.charAt(0).toUpperCase() + w.slice(1);
  }).join(' ');
}

// Conditions that spell out a regional form next to the base form. Keep the base path.
const OVERRIDE = {
  Sandslash: 'level 22',
  Raticate: 'level 20',
  Ninetales: 'use Fire Stone',
  Marowak: 'level 28',
  Electrode: 'level 30',
  Slowbro: 'level 37',
  Persian: 'level 28',
  Raichu: 'use Thunder Stone',
  Exeggutor: 'use Leaf Stone',
  Leafeon: 'use Leaf Stone',
  Glaceon: 'use Ice Stone',
  Sylveon: 'high friendship, knows a Fairy move',
  Overqwil: 'use Barb Barrage in the strong style',
  Milotic: 'high beauty or trade holding Prism Scale',
  Basculegion: 'level up after taking recoil damage',
  Alcremie: 'spin while holding a Sweet',
  Meowstic: 'level 25',
  Oinkologne: 'level 18'
};

function howFor(list, speciesName) {
  const kept = list.filter((d) => d && d.trigger);
  const names = kept.map((d) => d.trigger.name);
  let pick = kept;
  if (names.includes('use-item')) {
    pick = kept.filter((d) => d.trigger.name === 'use-item');
  }
  const levelUps = kept.filter((d) => d.trigger.name === 'level-up' && d.min_level);
  if (levelUps.length) {
    // One level per game. Keep the highest, which is the level in the main series.
    const top = Math.max.apply(null, levelUps.map((d) => Number(d.min_level)));
    pick = levelUps.filter((d) => Number(d.min_level) === top);
  }
  const out = dedupe(pick.map(how));
  if (speciesName && OVERRIDE[speciesName]) return [OVERRIDE[speciesName]];
  return out;
}

function how(d) {
  const bits = [];
  const trig = d.trigger ? d.trigger.name : 'level-up';
  if (trig === 'use-item') {
    bits.push('use ' + (d.item ? nice(d.item.name) : 'item'));
  } else if (trig === 'trade') {
    bits.push(d.held_item ? 'trade holding ' + nice(d.held_item.name) : 'trade');
  } else if (trig !== 'level-up') {
    bits.push(trig.replace(/-/g, ' '));
  }
  if (d.min_level) bits.push('level ' + d.min_level);
  if (d.known_move) bits.push('knows ' + nice(d.known_move.name));
  if (d.known_move_type) bits.push('knows a ' + nice(d.known_move_type.name) + ' move');
  if (d.location) bits.push('at ' + nice(d.location.name));
  if (d.held_item && trig !== 'trade') bits.push('holding ' + nice(d.held_item.name));
  if (d.time_of_day) bits.push(d.time_of_day === 'day' ? 'in the day' : 'at night');
  if (d.min_happiness) bits.push('high friendship');
  if (d.min_affection) bits.push('high affection');
  if (d.min_beauty) bits.push('high beauty');
  if (d.gender === 1) bits.push('female only');
  if (d.gender === 2) bits.push('male only');
  if (d.needs_overworld_rain) bits.push('in rain');
  if (d.turn_upside_down) bits.push('console upside down');
  if (d.relative_physical_stats === 1) bits.push('ATK > DEF');
  if (d.relative_physical_stats === -1) bits.push('ATK < DEF');
  if (d.relative_physical_stats === 0) bits.push('ATK = DEF');
  if (d.party_species) bits.push('with ' + nice(d.party_species.name) + ' in the party');
  if (d.party_type) bits.push('with a ' + nice(d.party_type.name) + ' in the party');
  if (d.trade_species) bits.push('trade for ' + nice(d.trade_species.name));
  if (!bits.length) return trig === 'level-up' ? 'level up, special condition' : 'special condition';
  return bits.join(', ');
}

(async () => {
  const [speciesCsv, pokemonCsv, typesCsv, pokemonTypesCsv] = await Promise.all([
    get(RAW + 'pokemon_species.csv').then((r) => r.text()),
    get(RAW + 'pokemon.csv').then((r) => r.text()),
    get(RAW + 'types.csv').then((r) => r.text()),
    get(RAW + 'pokemon_types.csv').then((r) => r.text())
  ]);

  const species = parseCsv(speciesCsv).filter((r) => Number(r.id) <= 1025);
  const byId = new Map(species.map((r) => [Number(r.id), r]));
  const idByName = new Map(species.map((r) => [r.identifier, Number(r.id)]));
  const babies = new Set(species.filter((r) => r.is_baby === '1').map((r) => Number(r.id)));

  const typeName = new Map(parseCsv(typesCsv).map((r) => [r.id, r.identifier]));
  const defaultPokemon = new Map();
  parseCsv(pokemonCsv).forEach((r) => {
    if (r.is_default === '1') defaultPokemon.set(Number(r.species_id), Number(r.id));
  });
  const typesByPokemon = new Map();
  parseCsv(pokemonTypesCsv).forEach((r) => {
    const k = Number(r.pokemon_id);
    if (!typesByPokemon.has(k)) typesByPokemon.set(k, []);
    typesByPokemon.get(k).push({ slot: Number(r.slot), name: typeName.get(r.type_id) });
  });

  function typesOf(speciesId) {
    const p = defaultPokemon.get(speciesId);
    const list = (typesByPokemon.get(p) || []).sort((a, b) => a.slot - b.slot);
    return list.map((t) => nice(t.name)).join(' / ') || '?';
  }

  // Every evolution chain, fetched one at a time with a small pool.
  const chainList = await get(API + 'evolution-chain?limit=600').then((r) => r.json());
  const urls = chainList.results.map((r) => r.url);
  const chains = [];
  let next = 0;
  await Promise.all(Array.from({ length: 12 }, async () => {
    while (next < urls.length) {
      const u = urls[next]; next += 1;
      const r = await get(u);
      chains.push((await r.json()).chain);
    }
  }));

  // species id -> { base, parent(name/how), children([{name, how}]), depth }
  const info = new Map();
  function walk(node, depth, parent) {
    const sid = idByName.get(node.species.name);
    const details = node.evolution_details || [];
    info.set(sid, {
      depth,
      parentName: parent ? parent.name : null,
      parentHow: parent ? howFor(details, nice(node.species.name)).join(' or ') : null,
      children: node.evolves_to.map((c) => ({
        name: c.species.name,
        how: howFor(c.evolution_details || [], nice(c.species.name)).join(' or ')
      })),
      childrenIds: node.evolves_to.map((c) => idByName.get(c.species.name)),
      baseId: null
    });
    node.evolves_to.forEach((c) => walk(c, depth + 1, node.species));
  }
  chains.forEach((c) => {
    walk(c, 0, null);
    const baseId = idByName.get(c.species.name);
    // stamp the family base on every member
    const stack = [c];
    while (stack.length) {
      const n = stack.pop();
      const sid = idByName.get(n.species.name);
      if (info.has(sid)) info.get(sid).baseId = baseId;
      n.evolves_to.forEach((c2) => stack.push(c2));
    }
  });

  const done = new Set();
  const rows = [];
  const missing = [];
  for (let dex = 1; dex <= 1025; dex += 1) {
    const sp = byId.get(dex);
    if (!sp) { missing.push(dex); continue; }
    const meta = info.get(dex);
    const baseId = meta ? meta.baseId : dex;
    if (done.has(baseId)) continue;
    // family order: base first, then depth-first by dex number
    const family = [];
    (function collect(id) {
      const m = info.get(id);
      family.push(id);
      done.add(id);
      if (m) {
        const kids = [...m.childrenIds].filter((k) => k).sort((a, b) => a - b);
        kids.forEach(collect);
      }
    })(baseId);
    family.forEach((id) => {
      const m = info.get(id);
      const depth = m ? m.depth : 0;
      const stage = babies.has(id) ? 'Baby'
        : depth === 0 ? 'Stage 1' : depth === 1 ? 'Stage 2' : 'Stage 3';
      const name = nice(byId.get(id).identifier);
      const from = m && m.parentName
        ? nice(m.parentName) + (m.parentHow ? ' (' + m.parentHow + ')' : '')
        : '—';
      const to = m && m.children.length
        ? m.children.map((c) => nice(c.name) + ' (' + c.how + ')').join('; ')
        : '—';
      rows.push([rows.length + 1, id, name, typesOf(id), stage, from, to]);
    });
  }

  const IN_GAME = ['Bulbasaur', 'Squirtle', 'Machop', 'Mew', 'Pikachu', 'Charmander', 'Tyranitar', 'Steelix'];
  const lines = rows.map(([order, dex, name, type, stage, from, to]) =>
    '| ' + order + ' | ' + dex + ' | ' + (IN_GAME.includes(name) ? '**' + name + '**' : name) +
    ' | ' + type + ' | ' + stage + ' | ' + from + ' | ' + to + ' |');
  fs.writeFileSync('/tmp/pokedex-table.md', lines.join('\n') + '\n');
  fs.writeFileSync('/tmp/pokedex-rows.json', JSON.stringify({ rows, missing }));
  console.log('rows', rows.length, 'missing dex', missing.join(',') || 'none');
})();
