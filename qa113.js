/* qa113 — the v1.13.0 instruments on terminal verdicts.
 *
 * Both instruments loop, so the assertion is on the terminal state rather
 * than on a frame: the stack has settled at four layers and the ladder at
 * five classes in the engine's order. Checked wide, narrow and under
 * reduced motion, because reduced motion skips the stagger and lands on the
 * same verdict by a different path.
 */
const { chromium } = require('playwright');
const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, 'index.html');

const VIEWPORTS = [
  { w: 1440, h: 980, label: '1440' },
  { w: 430,  h: 932, label: '430'  },
];

let fails = 0;
function check(label, cond, detail) {
  if (cond) { console.log('  pass  ' + label); }
  else { fails++; console.log('  FAIL  ' + label + (detail ? '  \u2014 ' + detail : '')); }
}

async function run(browser, vp, reduce) {
  const tag = vp.label + (reduce ? ' reduced' : '');
  console.log('\n' + tag);
  const ctx = await browser.newContext({
    viewport: { width: vp.w, height: vp.h },
    reducedMotion: reduce ? 'reduce' : 'no-preference',
  });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.goto(FILE, { waitUntil: 'load' });

  for (const id of ['plane', 'admit']) {
    await page.locator('#' + id).scrollIntoViewIfNeeded();
    await page.waitForTimeout(reduce ? 400 : 4200);
  }

  const st = await page.evaluate(() => {
    const q = s => document.querySelector(s);
    const n = s => document.querySelectorAll(s).length;
    return {
      plnRows:  n('#plnRows .pln-r'),
      plnOn:    n('#plnRows .pln-r.on'),
      plnCore:  n('#plnRows .pln-r.core'),
      plnVd:    (q('#plnVd') || {}).textContent || '',
      admRows:  n('#admRows .adm-r'),
      admOn:    n('#admRows .adm-r.on'),
      admVd:    (q('#admVd') || {}).textContent || '',
      admOrder: [...document.querySelectorAll('#admRows .adm-k')].map(e => e.textContent),
      admBars:  [...document.querySelectorAll('#admRows .adm-b')].map(e => e.style.width),
    };
  });

  check('four layers rendered',            st.plnRows === 4, 'got ' + st.plnRows);
  check('all four lit',                    st.plnOn === 4, 'lit ' + st.plnOn);
  check('exactly one is the plane itself', st.plnCore === 1, 'core ' + st.plnCore);
  check('stack verdict names the ownerless layer',
        /4 layers .+1 of them had no owner/.test(st.plnVd), st.plnVd);

  check('five precedence classes',         st.admRows === 5, 'got ' + st.admRows);
  check('all five lit',                    st.admOn === 5, 'lit ' + st.admOn);
  check('ladder in the engine order',
        st.admOrder.join('>') === 'LEGALITY>PHYSICS>DELIVERABILITY>ECONOMICS>PREFERENCE',
        st.admOrder.join('>'));
  check('ladder verdict states the precedence',
        st.admVd.indexOf('LEGALITY > PHYSICS > DELIVERABILITY > ECONOMICS > PREFERENCE') === 0,
        st.admVd);
  check('bars descend with standing',
        st.admBars.every(w => w && parseInt(w) > 0) &&
        parseInt(st.admBars[0]) > parseInt(st.admBars[4]),
        st.admBars.join(','));

  check('no page errors', errs.length === 0, errs.join(' | '));
  await ctx.close();
}

(async () => {
  const browser = await chromium.launch();
  for (const vp of VIEWPORTS) await run(browser, vp, false);
  await run(browser, VIEWPORTS[0], true);
  await browser.close();
  console.log('\n' + (fails === 0
    ? 'ALL v1.13.0 INSTRUMENT CHECKS PASS'
    : fails + ' CHECK(S) FAILED'));
  process.exit(fails === 0 ? 0 : 1);
})();
