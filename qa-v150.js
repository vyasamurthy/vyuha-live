/* v1.5.0 instruments: batch admission, consequence, metering.
   The existing qa.js covers the v1.4.0 surfaces; this covers the new ones
   plus overflow at every width, since three new grids were added. */
const {chromium}=require('playwright');
const path=require('path');
const URL='file://'+path.join(__dirname,'index.html');
const VPS=[[1680,1000],[1440,900],[1180,820],[900,1000],[768,1024],[430,932],[360,780]];
const NOISE=/ERR_TUNNEL|fonts\.g|ERR_NAME|ERR_PROXY|ERR_CONNECTION|ERR_BLOCKED/;

async function walk(pg){
  // 126 .reveal elements on one IntersectionObserver: its callbacks are
  // batched per frame, so a fast walk outruns the flush and leaves elements
  // looking unrevealed when a real visitor would see them. Step smaller and
  // re-read scrollHeight each time rather than caching it.
  await pg.evaluate(async()=>{
    document.documentElement.style.scrollBehavior='auto';
    let y=0;
    while(y<document.documentElement.scrollHeight){
      window.scrollTo({top:y,behavior:'instant'});
      await new Promise(r=>setTimeout(r,200));
      y+=260;
    }
    window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});
    await new Promise(r=>setTimeout(r,900));
    window.scrollTo({top:0,behavior:'instant'});
  });
}

const state=()=>{
  const txt=i=>((document.getElementById(i)||{}).textContent||'').trim();
  const n=s=>document.querySelectorAll(s).length;
  return {
    sw:document.documentElement.scrollWidth, cw:document.documentElement.clientWidth,
    dupes:(()=>{const seen={},d=[];document.querySelectorAll('[id]').forEach(e=>{
      if(seen[e.id])d.push(e.id);seen[e.id]=1;});return d;})(),
    // batch admission
    bqSt:txt('bqSt'), bqVd:txt('bqVd'), bqGang:txt('bqGang'),
    bqRows:n('#bqChk .bq-r'), bqOn:n('#bqChk .bq-r.on'),
    bqTag:(document.getElementById('bqVd')||{className:''}).className,
    bqWhy:txt('bqWhy').length,
    // consequence
    cqSt:txt('cqSt'), cqRows:n('#cqRows .cq-r'), cqOn:n('#cqRows .cq-r.on'),
    cqPre:txt('cqPre').length, cqWhy:txt('cqWhy').length,
    // metering
    mtSt:txt('mtSt'), mtVd:txt('mtVd'),
    mtRows:n('#mtRows .en-r'), mtOn:n('#mtRows .en-r.on'),
    mtTag:(document.getElementById('mtVd')||{className:''}).className,
    mtWhy:txt('mtWhy').length,
    dialCards:n('.dial>div'), dialItems:n('.dial-l li'),
    ncpRows:n('#evidence table.tb tbody tr'),
    quotes:n('blockquote'),
    revealLeft:[...document.querySelectorAll('.reveal')].filter(e=>!e.classList.contains('in')).length,
  };
};

(async()=>{
  const b=await chromium.launch();
  let fail=0;
  for(const [w,h] of VPS){
    const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
    const errs=[];
    pg.on('console',m=>{if(m.type()==='error'&&!NOISE.test(m.text()))errs.push('console: '+m.text());});
    pg.on('pageerror',e=>errs.push('pageerror: '+e.message));
    await pg.goto(URL,{waitUntil:'load'});
    await walk(pg);
    await pg.waitForTimeout(12000);

    const over=await pg.evaluate(vw=>{
      const bad=[];
      document.querySelectorAll('*').forEach(el=>{
        const r=el.getBoundingClientRect();
        if(r.width===0&&r.height===0)return;
        if(el.ownerSVGElement)return;
        if(r.right>vw+1.5||r.left<-1.5){
          const cs=getComputedStyle(el);
          if(cs.position==='fixed'||cs.position==='absolute')return;
          for(let p=el.parentElement;p;p=p.parentElement){
            const ov=getComputedStyle(p).overflowX;
            if(ov==='auto'||ov==='scroll')return;
          }
          bad.push(el.tagName.toLowerCase()+(el.id?'#'+el.id:'.'+String(el.className||'').split(' ')[0])+
            ' r='+Math.round(r.right));
        }
      });
      return [...new Set(bad)].slice(0,8);
    },w);

    const s=await pg.evaluate(state);
    const settled=v=>v&&v!=='—'&&v!=='—';
    const ok = s.sw<=s.cw+1 && over.length===0 && errs.length===0 && s.dupes.length===0 &&
               s.revealLeft===0 &&
               s.bqRows>=2 && s.bqOn===s.bqRows && settled(s.bqVd) && /pass|viol|unev/.test(s.bqTag) &&
               s.bqWhy>40 && settled(s.bqGang) &&
               s.cqRows===2 && s.cqOn===2 && s.cqPre>40 && s.cqWhy>40 &&
               s.mtRows>=3 && s.mtOn===s.mtRows && settled(s.mtVd) && /pass|unev/.test(s.mtTag) &&
               s.mtWhy>40 &&
               s.dialCards===2 && s.dialItems===6 && s.ncpRows===5 && s.quotes===2;
    if(!ok)fail++;
    console.log(`${ok?'PASS':'FAIL'} ${w}x${h}  sw=${s.sw}/${s.cw} dupes=${s.dupes.length} reveal-left=${s.revealLeft}`);
    console.log(`     batch=${s.bqSt} "${s.bqVd}" (${s.bqOn}/${s.bqRows})  `+
                `conseq=${s.cqSt} (${s.cqOn}/${s.cqRows})  meter=${s.mtSt} "${s.mtVd}" (${s.mtOn}/${s.mtRows})`);
    console.log(`     dial=${s.dialCards}/${s.dialItems} ncp=${s.ncpRows} quotes=${s.quotes}`);
    if(over.length)console.log('     overflow: '+over.join(' | '));
    if(errs.length)console.log('     errors: '+errs.join(' | '));
    await pg.close();
  }

  // reduced motion: every row must be settled immediately
  const pg=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const e2=[];
  pg.on('pageerror',e=>e2.push(e.message));
  pg.on('console',m=>{if(m.type()==='error'&&!NOISE.test(m.text()))e2.push(m.text());});
  await pg.goto(URL,{waitUntil:'load'});
  await walk(pg);
  await pg.waitForTimeout(2500);
  const r=await pg.evaluate(state);
  const rmok=r.revealLeft===0 && r.bqOn===r.bqRows && r.cqOn===r.cqRows &&
             r.mtOn===r.mtRows && r.bqVd!=='—' && r.mtVd!=='—' && e2.length===0;
  if(!rmok)fail++;
  console.log(`${rmok?'PASS':'FAIL'} reduced-motion  batch=${r.bqOn}/${r.bqRows} conseq=${r.cqOn}/${r.cqRows} `+
              `meter=${r.mtOn}/${r.mtRows} errs=${e2.length}`);
  if(e2.length)console.log('     errors: '+e2.join(' | '));
  await pg.close();

  await b.close();
  console.log(fail?`\n${fail} FAILING CHECK(S)`:'\nALL v1.5.0 CHECKS PASS');
  process.exit(fail?1:0);
})();
