// Build a copy of the site with room for N roster entries, so the pick grid can
// be tested at card counts the real roster does not reach yet.
const fs = require('fs');
const path = require('path');

const root = '/workspace/chats/91f63578d9e5dcb0f167ea69';
const base = { Vaporeon: 12, Golduck: 13, Lapras: 14, Seadra: 15, Poliwrath: 16, Slowbro: 17, Tentacruel: 18, Dewgong: 19, Kingler: 20 };
const src = fs.readFileSync(path.join(root, 'js/game.js'), 'utf8');
const anchor = "  };\n\n  /* =========================================================\n     SPRITE ART";
const at = src.indexOf(anchor);
if (at < 0) { throw new Error('roster anchor not found'); }

const head = '        { name: \'Water Gun\', type: \'Water\', power: 35, accuracy: 1 },\n' +
  '        { name: \'Scratch\', type: \'Colorless\', power: 30, accuracy: 1 },\n' +
  '        { name: \'Aqua Tail\', type: \'Water\', power: 52, accuracy: 0.95 },\n' +
  '        { name: \'Quick Attack\', type: \'Colorless\', power: 25, accuracy: 1, priority: 1 }\n' +
  '      ]\n    },\n';

function entry(name, n) {
  return '\n    probe' + n + ': {\n' +
    "      id: 'squirtle',\n" +
    "      name: '" + name + "',\n" +
    "      type: 'Water',\n" +
    "      portraitBg: 'linear-gradient(145deg, #e8f4ff, #8ec5f0)',\n" +
    '      maxHp: 290,\n' +
    '      attack: 26,\n' +
    '      moves: [\n' + head;
}

for (const [name, n] of Object.entries(base)) {
  const extra = [];
  for (let i = 12; i <= n; i += 1) {
    const nm = Object.keys(base).find((k) => base[k] === i);
    extra.push(entry(nm, i));
  }
  const out = src.slice(0, at) + ',' + extra.join('') + src.slice(at);
  const dir = '/tmp/probe' + n;
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(path.join(dir, 'css'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'js'), { recursive: true });
  fs.copyFileSync(path.join(root, 'index.html'), path.join(dir, 'index.html'));
  fs.copyFileSync(path.join(root, 'css/styles.css'), path.join(dir, 'css/styles.css'));
  fs.copyFileSync(path.join(root, 'js/sprites.js'), path.join(dir, 'js/sprites.js'));
  fs.writeFileSync(path.join(dir, 'js/game.js'), out);
  console.log('probe' + n, 'built');
}
