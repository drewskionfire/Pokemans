// Three-seed field check for 1v1 Pocket Battle.
//
// One seed can mislead: the same field printed a 4.6 point spread at seed
// 20261210 and a 7.6 point spread at seed 987654. This tool runs every Pokémon
// at three seeds and prints each spread, plus the Pikachu/Squirtle pair with
// both sides added together. Never read a pair from one batch: that batch shows
// only one side of it.
//
// It calls tools/fixed-foe-batch.cjs, so the seed, the battles and the play
// style stay the same as the standing measurement.
//
// Start the game on port 3000 from the repo root, in another terminal:
//   python3 -m http.server 3000
//
// Run it:
//   node tools/three-seed-field.cjs
//
// Arguments: battles per foe | seeds (a list).
//   node tools/three-seed-field.cjs 66 20261210,424242
// The defaults are 132 battles per foe (the standing setting) and the three
// seeds used for the balance notes.
//
// Set THREE_SEED_JOBS to change how many picks run at once. The default is 4.
// A full run with 16 bodies takes about 50 minutes on four workers, so start it in
// the background and read the log when it ends.

const { spawn } = require('child_process');
const path = require('path');
// The same roster the batch uses, from tools/roster.cjs.
const { ORDER, NAME } = require('./roster.cjs');

const BATCH = path.join(__dirname, 'fixed-foe-batch.cjs');
const DEFAULT_SEEDS = [20261210, 424242, 987654];
const PAIR = ['pikachu', 'squirtle'];

function runPick(pick, perFoe, seed) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [BATCH, pick, String(perFoe), String(seed)], {
      cwd: path.dirname(__dirname),
      env: process.env
    });
    let out = '';
    let err = '';
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    child.on('close', (code) => {
      const line = out.trim().split('\n').filter((l) => l.startsWith('{')).pop();
      if (code !== 0 || !line) {
        resolve({ pick, seed, error: err.trim() || 'batch gave no result' });
        return;
      }
      try {
        resolve(JSON.parse(line));
      } catch (e) {
        resolve({ pick, seed, error: 'bad batch output' });
      }
    });
  });
}

async function runAll(jobs, limit) {
  const results = [];
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, jobs.length) }, async () => {
    while (next < jobs.length) {
      const job = jobs[next];
      next += 1;
      results.push(await runPick(job.pick, job.perFoe, job.seed));
    }
  });
  await Promise.all(workers);
  return results;
}

function pct(wins, games) {
  return Math.round((wins / games) * 1000) / 10;
}

// One side of the pair only. A batch shows how often Pikachu beat Squirtle and
// how often Squirtle beat each of its foes; the other side of the pair comes
// from turning Squirtle's loss to Pikachu into a Pikachu win. The games against
// one foe are perFoe, not the whole batch, so take that count as the argument.
function pairFrom(pikachu, squirtle, perFoe) {
  const pikaWins = pikachu.foeWin.squirtle || 0;
  const squirtleWins = squirtle.foeWin.pikachu || 0;
  return {
    pikachu: pikaWins + (perFoe - squirtleWins),
    games: perFoe * 2
  };
}

(async () => {
  const perFoe = Number(process.argv[2] || 132);
  const seeds = process.argv[3] ? process.argv[3].split(',').map(Number) : DEFAULT_SEEDS;
  const jobs = [];
  seeds.forEach((seed) => ORDER.forEach((pick) => jobs.push({ pick, perFoe, seed })));

  console.log('field: ' + seeds.length + ' seeds, ' + perFoe + ' battles per foe, ' + jobs.length + ' batch runs');
  console.log('');
  let results;
  try {
    results = await runAll(jobs, Number(process.env.THREE_SEED_JOBS || 4));
  } catch (e) {
    console.error(e && e.message ? e.message : String(e));
    process.exit(1);
  }
  // A broken roster stops the run at the first job, with the message from the
  // batch, so no partial field is printed as if it were a result.
  const stopped = results.find((r) => r.error && r.error.indexOf('tools/roster.cjs') !== -1);
  if (stopped) {
    console.error(stopped.error);
    process.exit(1);
  }

  const spreadList = [];
  let pairWinsAll = 0;
  let pairGamesAll = 0;

  for (const seed of seeds) {
    const rows = results.filter((r) => r.seed === seed);
    const bad = rows.filter((r) => r.error);
    if (bad.length) {
      bad.forEach((r) => console.log(r.pick + ' at seed ' + seed + ': ' + r.error));
      continue;
    }
    const byPick = {};
    rows.forEach((r) => { byPick[r.pick] = r; });
    const sorted = ORDER.map((p) => byPick[p]).sort((a, b) => b.rate - a.rate);
    const spread = Math.round((sorted[0].rate - sorted[sorted.length - 1].rate) * 10) / 10;
    spreadList.push(spread);

    console.log('seed ' + seed + '  spread ' + spread.toFixed(1));
    console.log('  ' + sorted.map((r) => NAME[r.pick] + ' ' + r.rate.toFixed(1)).join(' · '));

    const pair = pairFrom(byPick[PAIR[0]], byPick[PAIR[1]], perFoe);
    pairWinsAll += pair.pikachu;
    pairGamesAll += pair.games;
    console.log('  pair Pikachu vs Squirtle, both sides: ' + pct(pair.pikachu, pair.games).toFixed(1) + '% (' + pair.pikachu + '/' + pair.games + ')');
    console.log('');
  }

  if (spreadList.length) {
    const mean = Math.round((spreadList.reduce((a, b) => a + b, 0) / spreadList.length) * 10) / 10;
    console.log('mean spread over ' + spreadList.length + ' seeds: ' + mean.toFixed(1) + ' (' + spreadList.map((s) => s.toFixed(1)).join(' / ') + ')');
  }
  if (pairGamesAll) {
    console.log('pair pooled over ' + seeds.length + ' seeds: ' + pct(pairWinsAll, pairGamesAll).toFixed(1) + '% (' + pairWinsAll + '/' + pairGamesAll + ')');
  }
})();
