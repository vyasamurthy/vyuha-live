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
  for (const id of ['silI', 'invI', 'bndI', 'arcI', 'ddI', 'mkI']) {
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
      ddSt: t('ddSt').trim(), ddWhy: t('ddWhy').trim(), ddVd: t('ddVd').trim(),
      ddCells: [...document.querySelectorAll('#ddRead .dd-n')].map(e => e.textContent.trim()),
      ddPainted: (() => { const c = document.getElementById('ddCv');
        if (!c) return 0; const d = c.getContext('2d').getImageData(0,0,c.width,c.height).data;
        let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++; return n; })(),
      mkSt: t('mkSt').trim(), mkWhy: t('mkWhy').trim(), mkVd: t('mkVd').trim(),
      mkRows: document.querySelectorAll('#mkX .mk-r.on').length,
      mkPainted: (() => { const c = document.getElementById('mkCv');
        if (!c) return 0; const d = c.getContext('2d').getImageData(0,0,c.width,c.height).data;
        let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++; return n; })(),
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
  // The register carries two states and no phase, so the rail is BUILT,
  // NOT BUILT and the empty third cell the register does not have.
  ck('register 3 states, all lit', r.bndCells === 3 && r.bndOn === 3, [r.bndCells, r.bndOn]);
  ck('register terminal verdict', /172 capabilities/.test(r.bndWhy) && /170 built/.test(r.bndWhy)
     && /2 refused/.test(r.bndWhy), r.bndWhy);
  ck('arc reports the chain is continuous',
     /14 stages/.test(r.arcVd) && /46 facts/.test(r.arcVd) && /0 chain breaks/.test(r.arcVd), r.arcVd);
  ck('sil-r rule reachable', r.silDisp === 'grid', r.silDisp);
  ck('inv-r rule reachable', r.invDisp === 'grid', r.invDisp);
  ck('bnd-c rule reachable', r.bndDisp === 'block', r.bndDisp);
  // the design day: the readouts must rest on the engine's peak row
  ck('design day runs the full 24h', /24h/.test(r.ddSt), r.ddSt);
  ck('design day rests on the peak', r.ddCells.join('|') === '42.0|1613|1200|10', r.ddCells);
  ck('design day verdict', /more accelerators/.test(r.ddVd), r.ddVd.slice(0, 50));
  ck('design day canvas painted', r.ddPainted > 100000, r.ddPainted);
  ck('design day names the cost', /bought by the weather/.test(r.ddWhy), r.ddWhy.slice(0, 60));
  // the market residual
  ck('market reaches 1.96x', r.mkSt === '1.96\u00d7', r.mkSt);
  ck('market 2 exclusions shown', r.mkRows === 2, r.mkRows);
  ck('market names nobody', /no operator named/.test(r.mkWhy), r.mkWhy);
  ck('market verdict', /owed and not exist/.test(r.mkVd), r.mkVd.slice(0, 60));
  ck('market canvas painted', r.mkPainted > 40000, r.mkPainted);
  ck('no horizontal overflow', r.overflow === false);

  await ctx.close();
}

(async () => {
  const b = await chromium.launch();
  await run(b, 1440, 900, false);
  await run(b, 430, 932, false);
  await run(b, 1440, 900, true);
  await b.close();
  console.log('\n' + (fails ? fails + ' CHECK(S) FAILED' : 'ALL INSTRUMENT CHECKS PASS'));
  process.exit(fails ? 1 : 0);
})();
