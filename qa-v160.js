/* v1.6.0: re-attestation rail, firm-backlog refusal, and the two corrected
   metering claims — the corrections are asserted in the DOM, not just in the
   build, because a gate on the source says nothing about what rendered. */
const {chromium}=require('playwright');
const path=require('path');
const URL='file://'+path.join(__dirname,'index.html');
const VPS=[[1680,1000],[1440,900],[1180,820],[900,1000],[768,1024],[430,932],[360,780]];
const NOISE=/ERR_TUNNEL|fonts\.g|ERR_NAME|ERR_PROXY|ERR_CONNECTION|ERR_BLOCKED/;

async function walk(pg){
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
  const body=document.body.innerText;
  return {
    sw:document.documentElement.scrollWidth, cw:document.documentElement.clientWidth,
    dupes:(()=>{const seen={},d=[];document.querySelectorAll('[id]').forEach(e=>{
      if(seen[e.id])d.push(e.id);seen[e.id]=1;});return d;})(),
    revealLeft:[...document.querySelectorAll('.reveal')].filter(e=>!e.classList.contains('in')).length,
    // attestation
    attCells:n('#attRail .att-s'), attOn:n('#attRail .att-s.on'), attHit:n('#attRail .att-s.hit'),
    attVd:txt('attVd'), attCls:(document.getElementById('attVd')||{className:''}).className,
    attWhy:txt('attWhy').length,
    // book
    bkRows:n('#bkRows .bk-r'), bkOn:n('#bkRows .bk-r.on'),
    bkVd:txt('bkVd'), bkCls:(document.getElementById('bkVd')||{className:''}).className,
    bkWhy:txt('bkWhy').length, bkNone:n('#bkRows .bk-v.none'),
    // the corrections, as rendered
    hasMicrojoules:/Accumulated microjoules|Two readings are enough/.test(body),
    hasCarvedUp:/carved up|permanently unevaluable while it is sold/.test(body),
    saysWithdrawn:/conclusion is withdrawn/i.test(body),
    saysResolution:/times the resolution|per-device resolution/i.test(body),
    // static
    idleRows:n('#book table.tb tbody tr'),
    releaseReasons:n('#instrument .lyr-r'),
    bareTb:n('table.tb')-n('.tbwrap table.tb'),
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
    await pg.waitForTimeout(13000);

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
          bad.push(el.tagName.toLowerCase()+(el.id?'#'+el.id:'.'+String(el.className||'').split(' ')[0]));
        }
      });
      return [...new Set(bad)].slice(0,8);
    },w);

    const s=await pg.evaluate(state);
    const ok = s.sw<=s.cw+1 && over.length===0 && errs.length===0 &&
               s.dupes.length===0 && s.revealLeft===0 &&
               s.attCells===4 && s.attOn===4 && s.attHit===2 &&
               /VOID/.test(s.attVd) && /viol/.test(s.attCls) && s.attWhy>60 &&
               s.bkRows===4 && s.bkOn===4 && s.bkNone===1 &&
               /UNEVALUABLE/.test(s.bkVd) && /unev/.test(s.bkCls) && s.bkWhy>60 &&
               !s.hasMicrojoules && !s.hasCarvedUp && s.saysWithdrawn && s.saysResolution &&
               s.idleRows===5 && s.releaseReasons===3 && s.bareTb===0;
    if(!ok)fail++;
    console.log(`${ok?'PASS':'FAIL'} ${w}x${h}  sw=${s.sw}/${s.cw} dupes=${s.dupes.length} reveal-left=${s.revealLeft}`);
    console.log(`     attest=${s.attOn}/4 (${s.attHit} non-standing) "${s.attVd.slice(0,34)}"  `+
                `book=${s.bkOn}/4 (${s.bkNone} unread) "${s.bkVd.slice(0,28)}"`);
    console.log(`     corrections: microjoules=${s.hasMicrojoules} carved-up=${s.hasCarvedUp} `+
                `withdrawn=${s.saysWithdrawn} resolution=${s.saysResolution}  `+
                `idle=${s.idleRows} reasons=${s.releaseReasons} bare-tb=${s.bareTb}`);
    if(over.length)console.log('     overflow: '+over.join(' | '));
    if(errs.length)console.log('     errors: '+errs.join(' | '));
    await pg.close();
  }

  const pg=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const e2=[];
  pg.on('pageerror',e=>e2.push(e.message));
  pg.on('console',m=>{if(m.type()==='error'&&!NOISE.test(m.text()))e2.push(m.text());});
  await pg.goto(URL,{waitUntil:'load'});
  await walk(pg);
  await pg.waitForTimeout(2500);
  const r=await pg.evaluate(state);
  const rmok=r.revealLeft===0 && r.attOn===4 && r.bkOn===4 &&
             /VOID/.test(r.attVd) && /UNEVALUABLE/.test(r.bkVd) && e2.length===0;
  if(!rmok)fail++;
  console.log(`${rmok?'PASS':'FAIL'} reduced-motion  attest=${r.attOn}/4 book=${r.bkOn}/4 errs=${e2.length}`);
  if(e2.length)console.log('     errors: '+e2.join(' | '));
  await pg.close();

  await b.close();
  console.log(fail?`\n${fail} FAILING CHECK(S)`:'\nALL v1.6.0 CHECKS PASS');
  process.exit(fail?1:0);
})();
