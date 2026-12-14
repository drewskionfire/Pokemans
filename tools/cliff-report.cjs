// Cliff report for 1v1 Pocket Battle. It changes no game file.
//
// It reads the real numbers out of js/game.js (the data blocks are plain objects),
// rebuilds the damage rule, and asks one question for each of the 132 ordered
// pairs: how many hits does each side need at its mean damage, and what happens
// when one point of damage arrives or one move misses?
//
// Run from the repo root:
//   node tools/cliff-report.cjs            // the flagged pairs and a summary
//   node tools/cliff-report.cjs --all      // all 132 ordered pairs, one line each
//   node tools/cliff-report.cjs --place    // the HP band for 10 hits at 60 DMG, its middle and its top
//
// The model, so the numbers can be checked:
// - Each side uses its strongest move (the same rule the fixed-foe batch uses).
// - Damage is the mean over the 0.92 to 1.08 roll: power + round(attack * 0.35),
//   plus the weakness bonus, minus the resist and Heatproof.
// - Sitrus Berry and Leftovers are on. Their heals come from ITEMS in js/game.js.
// - The hit counts and the +1 flag use no turn-order bonus, so they describe the
//   body pair. The race for the miss flag uses the real rule: Analytic is +4 for
//   the side that moves second, and the coin picks the order.
// - The low-HP trio (Blaze, Torrent, Overgrow) needs a fight under 30% HP, and
//   Squirtle's special needs a fight under 25% HP. Both are out of this model.
// - No crits, no status, no stat stages. There are none in the game.
//
// A "+1" flag means one more or one less point of damage changes the number of
// hits to knock out, so a one-point tuning step crosses a whole hit.
// A "miss" flag means one missed move by either side changes the winner of a
// start, so the pair is decided by one die roll and no stat step can make it safe.

'use strict';

const fs = require('fs');
const path = require('path');
const { ORDER } = require('./roster.cjs');

const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'js/game.js'), 'utf8');

// ---------- read the data blocks out of js/game.js ----------

function readLiteral(start) {
  const first = SRC[start];
  if (first !== '{' && first !== '[') {
    let j = start;
    while (j < SRC.length && SRC[j] !== ';' && SRC[j] !== '\n') j += 1;
    return SRC.slice(start, j);
  }
  const stack = [first];
  let quote = null;
  for (let j = start + 1; j < SRC.length; j += 1) {
    const c = SRC[j];
    if (quote) {
      if (c === '\\') { j += 1; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (c === "'" || c === '"' || c === '`') { quote = c; continue; }
    if (c === '/' && SRC[j + 1] === '/') {
      while (j < SRC.length && SRC[j] !== '\n') j += 1;
      continue;
    }
    if (c === '/' && SRC[j + 1] === '*') {
      j += 2;
      while (j < SRC.length && !(SRC[j] === '*' && SRC[j + 1] === '/')) j += 1;
      j += 1;
      continue;
    }
    if (c === '{' || c === '[') stack.push(c);
    else if (c === '}' || c === ']') {
      const open = stack.pop();
      if ((open === '{' && c !== '}') || (open === '[' && c !== ']')) {
        throw new Error('unbalanced data block in js/game.js at offset ' + j);
      }
      if (stack.length === 0) return SRC.slice(start, j + 1);
    }
  }
  throw new Error('unterminated data block in js/game.js at offset ' + start);
}

function readBlock(name) {
  const re = new RegExp('^\\s*const\\s+' + name + '\\s*=\\s*', 'm');
  const m = re.exec(SRC);
  if (!m) throw new Error('js/game.js has no const ' + name);
  const start = m.index + m[0].length;
  return new Function('return (' + readLiteral(start) + ');')();
}

const WEAKNESS_BONUS = readBlock('WEAKNESS_BONUS');
const RESIST_CUT = readBlock('RESIST_CUT');
const RESIST_FROM = readBlock('RESIST_FROM');
const WEAKNESS_TO = readBlock('WEAKNESS_TO');
const WEAK_BONUS_FOR = readBlock('WEAK_BONUS_FOR');
const EXTRA_WEAK_TO = readBlock('EXTRA_WEAK_TO');
const ABILITIES = readBlock('ABILITIES');
const ITEMS = readBlock('ITEMS');
const ROSTER = readBlock('ROSTER');

// The tool and the game must measure the same twelve, in the same order.
const keys = Object.keys(ROSTER);
if (keys.length !== ORDER.length || keys.some((k, i) => k !== ORDER[i])) {
  throw new Error(
    'js/game.js ROSTER order does not match tools/roster.cjs:\n' +
    '  game:  ' + keys.join(', ') + '\n' +
    '  tools: ' + ORDER.join(', ')
  );
}

// ---------- the game's damage and item rules ----------

function weaknessValue(defenderType, moveType) {
  const chain = WEAKNESS_TO[defenderType] || null;
  const extra = EXTRA_WEAK_TO[defenderType] || [];
  if (chain !== moveType && extra.indexOf(moveType) === -1) return 0;
  const tuned = (WEAK_BONUS_FOR[defenderType] || {})[moveType];
  return tuned === undefined ? WEAKNESS_BONUS : tuned;
}

function resistCut(defender, move) {
  const list = RESIST_FROM[defender.type] || [];
  return list.indexOf(move.type) !== -1 ? RESIST_CUT : 0;
}

function abilityOf(mon) {
  return ABILITIES[mon.ability] || null;
}

function abilityCut(defender, move) {
  const ab = abilityOf(defender);
  return ab && ab.cut && ab.cut.type === move.type ? ab.cut.amount : 0;
}

// Only Analytic is counted: +4 on the turn the holder moves second. The low-HP
// boosts and Flash Fire need a state the report does not model.
function abilityBoost(attacker, second) {
  const ab = abilityOf(attacker);
  return ab && ab.second && second ? ab.second : 0;
}

function strongestMove(mon) {
  return mon.moves.reduce((best, move) => (move.power > best.power ? move : best));
}

function damageFor(attacker, defender, second) {
  const move = strongestMove(attacker);
  const base = move.power + Math.round(attacker.attack * 0.35);
  const bonus = weaknessValue(defender.type, move.type);
  const cut = resistCut(defender, move);
  const guard = abilityCut(defender, move);
  const boost = abilityBoost(attacker, second);
  const flat = Math.max(1, base + bonus + boost - cut - guard);
  return {
    move,
    base,
    bonus,
    cut: cut + guard,
    mean: flat,
    low: Math.max(1, Math.round(base * 0.92) + bonus + boost - cut - guard),
    high: Math.max(1, Math.round(base * 1.08) + bonus + boost - cut - guard)
  };
}

function itemOf(mon) {
  return ITEMS[mon.item] || null;
}

// One attacker against one defender at a fixed damage a hit, with the items.
// Returns the number of hits the attacker needs, or null if the bar never empties.
function killAttacks(dmg, defender) {
  if (dmg < 1) return null;
  const it = itemOf(defender);
  const berry = Boolean(it && it.below && it.heal);
  const leftovers = Boolean(it && !it.below && it.heal);
  let used = false;
  let hp = defender.maxHp;
  for (let n = 1; n <= 200; n += 1) {
    hp -= dmg;
    if (hp <= 0) return n;
    if (berry && !used && hp <= defender.maxHp * 0.5) {
      hp = Math.min(defender.maxHp, hp + it.heal);
      used = true;
    }
    if (leftovers) hp = Math.min(defender.maxHp, hp + it.heal);
  }
  return null;
}

// How far the mean damage is from the next hit boundary, in whole points.
// hard = a change of 1 would cross; gap = 2 or more points of slack.
function boundary(dmg, defender, hits) {
  let less = 0;
  let more = 0;
  while (less < 100 && killAttacks(dmg - less - 1, defender) === hits) less += 1;
  while (more < 100 && killAttacks(dmg + more + 1, defender) === hits) more += 1;
  return { less, more };
}

// The HP band that makes a body need exactly HITS hits from a flat DMG hit, with
// its item counted, plus the middle and the top of that band. `--place` prints it
// for every body. The top is the HP where the next hit count starts at +1, so a
// smaller weakness hit still needs HITS hits there.
function placeBodies() {
  const DMG = 60;
  const HITS = 10;
  console.log('Placement at ' + DMG + ' DMG: the HP band that needs exactly ' + HITS + ' hits, item counted.');
  console.log('The top of the band keeps a +5 weakness hit on ' + HITS + ' hits and makes a +10 hit ' + (HITS - 1) + '.');
  ORDER.forEach((k) => {
    const mon = ROSTER[k];
    const hitsAt = (hp) => killAttacks(DMG, Object.assign({}, mon, { maxHp: hp }));
    let lo = null;
    let hi = null;
    for (let hp = 1; hp <= 1600; hp += 1) {
      const hits = hitsAt(hp);
      if (hits === HITS) {
        if (lo === null) lo = hp;
        hi = hp;
      } else if (lo !== null) {
        break;
      }
    }
    if (lo === null) {
      console.log(mon.name + ': no ' + HITS + '-hit band up to 1600 HP.');
      return;
    }
    const middle = Math.round((lo + hi) / 2);
    const where = mon.maxHp === hi ? ', at the top' : mon.maxHp === middle ? ', at the middle' : '';
    console.log(mon.name + ' (' + (ITEMS[mon.item] ? ITEMS[mon.item].name : 'no item') + '): ' +
      lo + '-' + hi + ' HP -> middle ' + middle + ', top ' + hi + ' (now ' + mon.maxHp + where + ')');
    const check = (dmg) => killAttacks(dmg, Object.assign({}, mon, { maxHp: hi }));
    console.log('   at ' + hi + ': plain ' + check(DMG) + ' hits, +5 ' + check(DMG + 5) +
      ' hits, +10 ' + check(DMG + 10) + ' hits.');
  });
}

// A whole fight at mean damage, in a chosen order, with an optional first miss
// for either side. Returns 'a', 'd' or null.
function fight(a, d, aFirst, aMiss, dMiss) {
  const dmgA = damageFor(a, d, !aFirst);
  const dmgD = damageFor(d, a, aFirst);
  const itA = ITEMS[a.item] || {};
  const itD = ITEMS[d.item] || {};
  let hpA = a.maxHp;
  let hpD = d.maxHp;
  let berryA = Boolean(itA.below && itA.heal);
  let berryD = Boolean(itD.below && itD.heal);
  const leftA = Boolean(!itA.below && itA.heal);
  const leftD = Boolean(!itD.below && itD.heal);
  let attacksA = 0;
  let attacksD = 0;
  const order = aFirst ? ['a', 'd'] : ['d', 'a'];

  for (let turn = 0; turn < 100; turn += 1) {
    for (const side of order) {
      if (hpA <= 0 || hpD <= 0) break;
      const isA = side === 'a';
      const miss = isA ? aMiss && attacksA === 0 : dMiss && attacksD === 0;
      if (isA) attacksA += 1;
      else attacksD += 1;
      if (miss) continue;
      if (isA) {
        hpD -= dmgA.mean;
        if (hpD <= 0) return 'a';
        if (berryD && hpD <= d.maxHp * 0.5) {
          hpD = Math.min(d.maxHp, hpD + itD.heal);
          berryD = false;
        }
      } else {
        hpA -= dmgD.mean;
        if (hpA <= 0) return 'd';
        if (berryA && hpA <= a.maxHp * 0.5) {
          hpA = Math.min(a.maxHp, hpA + itA.heal);
          berryA = false;
        }
      }
    }
    if (hpA <= 0 || hpD <= 0) break;
    if (leftA && hpA < a.maxHp) hpA = Math.min(a.maxHp, hpA + itA.heal);
    if (leftD && hpD < d.maxHp) hpD = Math.min(d.maxHp, hpD + itD.heal);
  }
  return null;
}

// ---------- the report ----------

function sign(bonus) {
  return bonus > 0 ? '+' + bonus : '0';
}

function hitText(name, dmg, hits, foe) {
  const b = boundary(dmg.mean, foe, hits);
  const edge = b.less === 0 || b.more === 0 ? 'EDGE' : 'gap ' + Math.min(b.less, b.more);
  return name + ' ' + hits + ' hits at ' + dmg.mean +
    (dmg.bonus ? ' (weak ' + sign(dmg.bonus) + ')' : '') +
    (dmg.cut ? ' (cut -' + dmg.cut + ')' : '') +
    ' [' + edge + ']';
}

function analyse(a, d) {
  const dmgA = damageFor(a, d, false);
  const dmgD = damageFor(d, a, false);
  const hitsA = killAttacks(dmgA.mean, d);
  const hitsD = killAttacks(dmgD.mean, a);
  const edgeA = boundary(dmgA.mean, d, hitsA);
  const edgeD = boundary(dmgD.mean, a, hitsD);
  const pointA = edgeA.less === 0 || edgeA.more === 0;
  const pointD = edgeD.less === 0 || edgeD.more === 0;

  const starts = [
    { first: 'a', label: a.name + ' first', winner: fight(a, d, true, false, false) },
    { first: 'd', label: d.name + ' first', winner: fight(a, d, false, false, false) }
  ];
  const misses = [];
  for (const st of starts) {
    if (!st.winner) continue;
    for (const side of ['a', 'd']) {
      const w = fight(a, d, st.first === 'a', side === 'a', side === 'd');
      if (w && w !== st.winner) {
        misses.push(st.label + ': ' + (side === 'a' ? a.name : d.name) + ' misses once -> ' +
          (w === 'a' ? a.name : d.name) + ' wins');
      }
    }
  }

  return { a, d, dmgA, dmgD, hitsA, hitsD, edgeA, edgeD, pointA, pointD, starts, misses };
}

function shortLine(r) {
  return r.a.name + ' vs ' + r.d.name +
    ' | ' + hitText(r.a.name, r.dmgA, r.hitsA, r.d) +
    ' | ' + hitText(r.d.name, r.dmgD, r.hitsD, r.a) +
    ' | wins: ' + r.starts.map((s) => (s.winner === 'a' ? r.a.name : r.d.name) + ' if ' + s.label).join(', ');
}

function edgeText(r, side) {
  const name = side === 'a' ? r.a.name : r.d.name;
  const foe = side === 'a' ? r.d : r.a;
  const dmg = side === 'a' ? r.dmgA : r.dmgD;
  const hits = side === 'a' ? r.hitsA : r.hitsD;
  const e = side === 'a' ? r.edgeA : r.edgeD;
  const bits = [];
  if (e.more === 0) bits.push('at +1 it is ' + killAttacks(dmg.mean + 1, foe) + ' hits');
  if (e.less === 0) bits.push('at -1 it is ' + killAttacks(dmg.mean - 1, foe) + ' hits');
  return name + ' ' + hits + ' hits at ' + dmg.mean + ' (' + bits.join(', ') + ')';
}

// The smallest number of points that moves a hit count, over both sides.
function slack(r) {
  return Math.min(r.edgeA.less, r.edgeA.more, r.edgeD.less, r.edgeD.more);
}

function main() {
  if (process.argv.includes('--place')) {
    placeBodies();
    return;
  }
  const all = process.argv.includes('--all');
  const rows = [];
  for (const ak of ORDER) {
    for (const dk of ORDER) {
      if (ak === dk) continue;
      rows.push(analyse(ROSTER[ak], ROSTER[dk]));
    }
  }

  const point = rows.filter((r) => r.pointA || r.pointD);
  const miss = rows.filter((r) => r.misses.length);
  const clean = rows.filter((r) => !r.pointA && !r.pointD && !r.misses.length);

  console.log('Cliff report. No game file changes.');
  console.log('12 bodies, ' + rows.length + ' ordered pairs. Strongest move each side, mean damage, items on.');
  console.log('Hit counts and +1: no turn-order bonus. Miss race: Analytic +4 for the side that moves second.');
  console.log('Out: low-HP boosts, Squirtle special, crits. A miss = that side misses its first move.');
  console.log('');
  console.log('Pairs: ' + rows.length + ' | one point crosses: ' + point.length +
    ' | one miss flips: ' + miss.length + ' | neither: ' + clean.length);

  const buckets = [0, 0, 0, 0];
  rows.forEach((r) => { buckets[Math.min(3, slack(r))] += 1; });
  console.log('Slack to the next hit boundary, both sides: 0 points=' + buckets[0] +
    ', 1=' + buckets[1] + ', 2=' + buckets[2] + ', 3 or more=' + buckets[3]);
  console.log('A slack of 0 means a change of one DMG moves a hit count.');
  console.log('');

  console.log('== Bars at 60 DMG, item counted ==');
  ORDER.forEach((k) => {
    const mon = ROSTER[k];
    console.log(mon.name + ': ' + killAttacks(60, mon) + ' hits at ' + mon.maxHp + ' HP (' +
      (ITEMS[mon.item] ? ITEMS[mon.item].name : 'no item') + ').');
  });
  console.log('');

  console.log('== One point of DMG crosses a hit boundary (' + point.length + ') ==');
  point.forEach((r) => {
    const lines = [];
    if (r.pointA) lines.push(edgeText(r, 'a'));
    if (r.pointD) lines.push(edgeText(r, 'd'));
    console.log(r.a.name + ' vs ' + r.d.name + ': ' + lines.join('; ') + '.');
    const rest = r.pointA ? r.edgeD : r.edgeA;
    const name = r.pointA ? r.d.name : r.a.name;
    const hits = r.pointA ? r.hitsD : r.hitsA;
    console.log('   the other side: ' + name + ' ' + hits + ' hits, ' +
      Math.min(rest.less, rest.more) + ' points of slack.');
  });
  console.log('');

  console.log('== One miss flips the winner (' + miss.length + ') ==');
  miss.forEach((r) => {
    console.log(r.a.name + ' vs ' + r.d.name + ' | ' + r.misses.join(' | '));
  });
  console.log('');

  if (clean.length) {
    console.log('== No +1 and no miss flag (' + clean.length + ') ==');
    clean.forEach((r) => console.log(shortLine(r)));
    console.log('');
  }

  if (all) {
    console.log('== All ' + rows.length + ' ordered pairs ==');
    rows.forEach((r) => console.log(shortLine(r)));
  }
}

main();
