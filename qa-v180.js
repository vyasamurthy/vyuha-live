/* v1.8.0 — the three new instruments must reach their terminal verdicts at
   desktop, at phone, and under reduced motion, and their CSS must be live. */
const {chromium} = require('playwright');
const PAGE = 'file:///home/claude/vyuha-live/index.html';
let fails = 0;
function ck(l, c, g) {
  if (!c) { fails++; console.log('  FAIL ' + l + (g !== undefined ? '  got: ' + JSON.stringify(g) : '')); }
  else console.log('  ok   ' + l);
}

async function run(b, w, h, reduce) {
  const ctx = await b.newContext({
    viewport: {width: w, height: h},
    reducedMotion: reduce ? 'reduce' : 'no-preference'
  });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto(PAGE);
  // the page sets scroll-behavior:smooth, so scrollIntoView animates and a
  // fixed wait races it. The page itself drops to auto under reduced motion;
  // the test does the same so a scroll lands before the instrument is read.
  await p.addStyleTag({content: 'html{scroll-behavior:auto !important}'});

  // scroll each INSTRUMENT into view, not its section: the panels sit below
  // the prose and correctly stay paused while off screen.
  for (const id of ['silI', 'invI', 'bndI', 'arcI']) {
    // reveals above the panel change height as they fire, so scroll, let it
    // settle, and scroll again before timing anything.
    for (let k = 0; k < 3; k++) {
      await p.evaluate(s => {
        const el = document.getElementById(s);
        if (el) el.scrollIntoView({block: 'center'});
      }, id);
      await p.waitForTimeout(350);
    }
    await p.waitForTimeout(reduce ? 900 : 5600);
  }

  const r = await p.evaluate(() => {
    const t = i => (document.getElementById(i) || {}).textContent || '';
    const disp = s => {
      const el = document.querySelector(s);
      return el ? getComputedStyle(el).display : null;
    };
    return {
      silRows: document.querySelectorAll('#silRail .sil-r').length,
      silOn: document.querySelectorAll('#silRail .sil-r.on').length,
      silNo: document.querySelectorAll('#silRail .sil-r.on.no').length,
      silWhy: t('silWhy').trim(), silVd: t('silVd').trim(),
      invRows: document.querySelectorAll('#invRail .inv-r').length,
      invOn: document.querySelectorAll('#invRail .inv-r.on').length,
      invUnev: document.querySelectorAll('#invRail .inv-r.on.unev').length,
      invVd: t('invVd').trim(), invWhy: t('invWhy').trim(),
      bndCells: document.querySelectorAll('#bndRail .bnd-c').length,
      bndOn: document.querySelectorAll('#bndRail .bnd-c.on').length,
      bndWhy: t('bndWhy').trim(),
      arcVd: t('arcVd').trim(),
      silDisp: disp('.sil-r'), invDisp: disp('.inv-r'), bndDisp: disp('.bnd-c'),
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
    };
  });

  console.log('\n== ' + w + 'x' + h + (reduce ? ' reduced' : '') + ' ==');
  ck('no page errors', errs.length === 0, errs);
  ck('silicon 4 rows, all lit', r.silRows === 4 && r.silOn === 4, [r.silRows, r.silOn]);
  ck('silicon 3 refusals', r.silNo === 3, r.silNo);
  ck('silicon terminal verdict', /three refusals/.test(r.silWhy), r.silWhy);
  ck('silicon states the trade', /better fact/.test(r.silVd), r.silVd.slice(0, 50));
  ck('inverse 5 rungs, all lit', r.invRows === 5 && r.invOn === 5, [r.invRows, r.invOn]);
  ck('inverse 2 unevaluable', r.invUnev === 2, r.invUnev);
  ck('inverse keeps the caveat', /upper bound, not an answer/.test(r.invVd), r.invVd.slice(0, 60));
  ck('inverse terminal verdict', /nothing recorded/.test(r.invWhy), r.invWhy);
  ck('register 9 phases, all lit', r.bndCells === 9 && r.bndOn === 9, [r.bndCells, r.bndOn]);
  ck('register terminal verdict', /84 built/.test(r.bndWhy) && /2 refused/.test(r.bndWhy), r.bndWhy);
  ck('arc says 86 capabilities', /86 capabilities/.test(r.arcVd), r.arcVd);
  ck('sil-r rule reachable', r.silDisp === 'grid', r.silDisp);
  ck('inv-r rule reachable', r.invDisp === 'grid', r.invDisp);
  ck('bnd-c rule reachable', r.bndDisp === 'block', r.bndDisp);
  ck('no horizontal overflow', r.overflow === false);

  await ctx.close();
}

(async () => {
  const b = await chromium.launch();
  await run(b, 1440, 900, false);
  await run(b, 430, 932, false);
  await run(b, 1440, 900, true);
  await b.close();
  console.log('\n' + (fails ? fails + ' CHECK(S) FAILED' : 'ALL v1.8.0 CHECKS PASS'));
  process.exit(fails ? 1 : 0);
})();
