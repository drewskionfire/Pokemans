// Measure the pick screen in a headless Chromium at several window sizes.
// Reports the heading top, the type chain bottom and the panel bottom, in px.
const { chromium } = require('/tmp/pw/node_modules/playwright');

const sizes = JSON.parse(process.env.SIZES || 'null') || [[360, 640], [1024, 700], [390, 844]];
const ports = process.argv.slice(2).map((a) => {
  const [port, count] = a.split(':');
  return { port: Number(port), count: Number(count) };
});

(async () => {
  const browser = await chromium.launch({
    args: ['--no-sandbox', '--font-render-hinting=none'],
    executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1148/chrome-linux/chrome',
  });
  for (const { port, count } of ports) {
    for (const [w, h] of sizes) {
      const page = await browser.newPage({ viewport: { width: w, height: h } });
      await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'load' });
      await page.waitForSelector('.pick-card');
      const m = await page.evaluate(() => {
        const shell = document.querySelector('#game-shell').getBoundingClientRect();
        const screen = document.querySelector('#select-screen');
        const title = document.querySelector('#select-title').getBoundingClientRect();
        const chain = document.querySelector('.select-footer-note').getBoundingClientRect();
        const cards = [...document.querySelectorAll('.pick-card')].map((c) => c.getBoundingClientRect());
        const tops = [...new Set(cards.map((c) => Math.round(c.top)))];
        const rows = tops.length;
        const grid = document.querySelector('#pick-grid');
        const cls = grid.className;
        return {
          shellTop: Math.round(shell.top), shellBottom: Math.round(shell.bottom),
          titleTop: Math.round(title.top), chainBottom: Math.round(chain.bottom),
          cardH: Math.round(cards[0].height), cardW: Math.round(cards[0].width), rows,
          lastRowCount: cards.filter((c) => Math.round(c.top) === tops[tops.length - 1]).length,
          gridScroll: grid.scrollHeight, gridClient: grid.clientHeight,
          screenScroll: screen.scrollHeight, screenClient: screen.clientHeight,
          cls,
        };
      });
      const clipTop = m.titleTop < m.shellTop + 2;
      const clipBottom = m.chainBottom > m.shellBottom - 1;
      console.log(
        `${count} cards @ ${w}x${h}: heading ${m.titleTop - m.shellTop} / chain ${m.chainBottom} / panel ${m.shellBottom}` +
        ` | card ${m.cardW}x${m.cardH} rows ${m.rows} last ${m.lastRowCount}` +
        ` | grid ${m.gridScroll}/${m.gridClient} screen ${m.screenScroll}/${m.screenClient}` +
        ` | ${clipTop ? 'CLIP-TOP' : 'top ok'} ${clipBottom ? 'CLIP-CHAIN' : 'chain ok'}` +
        ` | ${m.cls}`
      );
      await page.close();
    }
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
