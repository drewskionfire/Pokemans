// Fixed-foe batch for 1v1 Pocket Battle. Seeded, so repeat runs match exactly.
//
// The batch plays the real game in a headless page. The foe is fixed for every
// Pokémon: each of the others gets the same number of games, and half of them
// start with HEADS. The player always picks the move with the most PWR and clicks
// the special as soon as it is ready. Damage, misses, critical hits, the AI and turn
// order are the real code; only the timers are compressed and motion is off.
//
// Setup, once, from the repo root:
//   npm install jsdom
//
// Start the game on port 3000 from the repo root, in another terminal:
//   python3 -m http.server 3000
//
// Run all eight, 132 battles against each of the 7 foes (924 battles per Pokémon):
//   node tools/fixed-foe-batch.cjs all 132 20261210
//
// Run two of them, still at the same seed:
//   node tools/fixed-foe-batch.cjs charmander,mew 132 20261210
//
// Arguments: picks (a list, or "all") | battles per foe | seed.
// The seed defaults to 20261210. The same seed gives the same rates, because each
// battle draws its rolls from its own seeded stream. A different seed moves every
// number a little, so compare runs only at the same seed.
//
// 132 battles per foe is the standing setting: at 66 per foe the same setup swings
// by up to 5 points, which is bigger than most one-stat tuning steps.
//
// Output is one JSON line per Pokémon: wins, rate, the wins each foe took, the number
// of games that started with HEADS, critical hits, landed regular attacks, and the
// status and stage lines (burns, burn ticks, paralysis, skipped turns, sleeps, ATK
// stages).

const { JSDOM, VirtualConsole } = require('jsdom');
// The roster lives in one place, tools/roster.cjs, so the batch and the three-seed
// field tool always measure the same eight.
const { ORDER, NAME } = require('./roster.cjs');

const BASE = process.env.BATCH_BASE || 'http://127.0.0.1:3000/';
const DEFAULT_SEED = 20261210;

function tick() { return new Promise((r) => setTimeout(r, 0)); }

// The tools pick a card by the name the page shows, so tools/roster.cjs must list
// the same eight names in the same order as the picker. A cheap check of the loaded
// page: if the game gains or renames a card and the roster does not, stop here with
// the two lists side by side, instead of reading "page did not load" or a wrong rate.
function checkRoster(doc) {
  const served = Array.prototype.slice.call(doc.querySelectorAll('.pick-name')).map((e) => e.textContent.trim());
  const listed = ORDER.map((k) => NAME[k]);
  const same = served.length === listed.length && served.every((n, i) => n === listed[i]);
  if (same) return;
  throw new Error(
    'tools/roster.cjs does not match the cards the game serves.\n' +
    '  tools/roster.cjs: ' + (listed.join(', ') || '(empty)') + '\n' +
    '  the game serves:  ' + (served.join(', ') || '(none)') + '\n' +
    'Fix tools/roster.cjs so the keys, the names and the order match the picker in js/game.js, then run again.'
  );
}

async function makePage() {
  const vc = new VirtualConsole();
  vc.on('jsdomError', () => {});
  const dom = await JSDOM.fromURL(BASE + 'index.html', {
    runScripts: 'dangerously',
    resources: 'usable',
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(window) {
      const realSet = window.setTimeout.bind(window);
      window.setTimeout = function (fn, ms) {
        const args = Array.prototype.slice.call(arguments, 2);
        return realSet.apply(window, [fn, 0].concat(args));
      };
      window.matchMedia = function () {
        return { matches: true, media: '', onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent() { return false; } };
      };
      window.__q = [];
      // Seeded generator (mulberry32). Every battle gets its own stream, so a
      // repeat run with the same seed gives the same rolls, hits and misses.
      window.__mkRng = function (seed) {
        let a = seed >>> 0;
        return function () {
          a = (a + 0x6D2B79F5) >>> 0;
          let t = Math.imul(a ^ (a >>> 15), 1 | a);
          t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      };
      window.__rng = window.__mkRng(1);
      // The forced queue holds the foe seat and the coin, so those are exact; the
      // rest of the rolls come from the seeded stream.
      window.Math.random = function () {
        if (window.__q.length) return window.__q.shift();
        return window.__rng();
      };
    }
  });
  await new Promise((resolve) => {
    if (dom.window.document.readyState === 'complete') return resolve();
    dom.window.addEventListener('load', () => resolve());
  });
  for (let i = 0; i < 400; i += 1) {
    if (dom.window.document.querySelectorAll('.pick-card').length === ORDER.length) break;
  }
  checkRoster(dom.window.document);
  return dom;
}

async function runOne(pick, perFoe, seed) {
  const dom = await makePage();
  const win = dom.window;
  const doc = win.document;
  const q = (s) => doc.querySelector(s);
  const qa = (s) => Array.prototype.slice.call(doc.querySelectorAll(s));

  const cards = qa('.pick-name').map((e) => e.textContent);

  const others = ORDER.filter((k) => k !== pick);
  const log = q('#battle-log');
  let wins = 0, done = 0, special = 0, heads = 0, badFoe = 0, crits = 0, attacks = 0;
  let burns = 0, burnTicks = 0, paras = 0, paraSkips = 0, sleeps = 0, sleepSkips = 0, stages = 0;
  const foeWin = {}, foeHeads = {};
  // Watch the log as lines arrive, so a critical hit is counted before the 60-line
  // cap can trim old lines. A regular attack line reads "X used Y — N DMG"; the
  // battle intro, coin line and Squirtle's special are not regular attacks.
  const countLines = (records) => {
    records.forEach((record) => {
      Array.prototype.forEach.call(record.addedNodes, (node) => {
        if (!node.classList) return;
        if (node.classList.contains('log-crit')) crits += 1;
        else if (node.classList.contains('log-hit') &&
          node.textContent.indexOf(' used ') !== -1 &&
          node.textContent.indexOf('Watermageddon') === -1) attacks += 1;
        else if (node.classList.contains('log-burn')) {
          if (node.textContent.indexOf('is burned!') !== -1) burns += 1;
          else burnTicks += 1;
        } else if (node.classList.contains('log-para')) {
          if (node.textContent.indexOf('is paralyzed!') !== -1) paras += 1;
          else paraSkips += 1;
        } else if (node.classList.contains('log-sleep')) {
          if (node.textContent.indexOf('falls asleep!') !== -1) sleeps += 1;
          else sleepSkips += 1;
        } else if (node.classList.contains('log-stage')) stages += 1;
      });
    });
  };
  const critWatch = new win.MutationObserver(countLines);
  critWatch.observe(log, { childList: true });

  for (let i = 0; i < perFoe * others.length; i += 1) {
    const seat = i % others.length;
    const block = Math.floor(i / others.length);
    const wanted = others[seat];
    const isHeads = block % 2 === 0;
    win.__rng = win.__mkRng((seed ^ Math.imul(i + 1 + pick.length * 7919, 0x9E3779B1)) >>> 0);
    win.__q = [(seat + 0.5) / others.length, isHeads ? 0.25 : 0.75];

    if (i === 0) {
      qa('.pick-card').filter((b) => b.querySelector('.pick-name').textContent === NAME[pick])[0].click();
    } else {
      qa('.end-btn')[0].click();
    }
    const foe = q('#target-name').textContent;
    if (foe !== NAME[wanted]) badFoe += 1;
    win.__q = [];

    for (let t = 0; t < 20000; t += 1) {
      if (q('#coin-ok-btn') && !q('#coin-ok-btn').disabled) break;
      await tick();
    }
    if (q('#coin-result-text').textContent.indexOf('HEADS') !== -1) {
      heads += 1;
      foeHeads[wanted] = (foeHeads[wanted] || 0) + 1;
    }
    q('#coin-ok-btn').click();

    for (let t = 0; t < 400; t += 1) {
      for (let k = 0; k < 20000; k += 1) {
        if (q('#command-panel').classList.contains('over') || qa('.move-btn').some((b) => !b.disabled)) break;
        await tick();
      }
      if (q('#command-panel').classList.contains('over')) break;
      const sp = qa('.special-btn').filter((b) => !b.disabled)[0];
      if (sp) { special += 1; sp.click(); continue; }
      const moves = qa('.move-btn').filter((b) => !b.disabled);
      let best = null, bp = -1;
      moves.forEach((b) => {
        const m = /PWR (\d+)/.exec(b.querySelector('.move-sub').textContent);
        const p = m ? Number(m[1]) : -1;
        if (p > bp) { bp = p; best = b; }
      });
      if (!best) break;
      best.click();
    }

    const won = log.textContent.indexOf('You win the battle!') !== -1;
    if (won) { wins += 1; foeWin[wanted] = (foeWin[wanted] || 0) + 1; }
    done += 1;
  }

  await tick();
  countLines(critWatch.takeRecords());
  critWatch.disconnect();
  win.close();
  return { pick, seed, done, wins, rate: Math.round((wins / done) * 1000) / 10, special, heads, badFoe, crits, attacks, burns, burnTicks, paras, paraSkips, sleeps, sleepSkips, stages, foeWin, foeHeads };
}

(async () => {
  const arg = process.argv[2];
  const picks = !arg || arg === 'all' ? ORDER : arg.split(',');
  const perFoe = Number(process.argv[3] || 132);
  const seed = Number(process.argv[4] || DEFAULT_SEED);
  for (const p of picks) {
    const t0 = Date.now();
    let r;
    try {
      r = await runOne(p, perFoe, seed);
    } catch (e) {
      console.error(e && e.message ? e.message : String(e));
      process.exit(1);
    }
    r.seconds = Math.round((Date.now() - t0) / 100) / 10;
    console.log(JSON.stringify(r));
  }
})();
