// v1.10.0 — the three new instruments must reach a terminal verdict, and
// the rows must actually light. Asserted on verdict text, not on "cells
// appeared": a panel that renders and never settles looks identical.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve('index.html');
const WANT=[
  {id:'derive',inst:'drvI',rows:'.drv-r',n:8,vd:'drvVd',st:'drvSt',re:/DERIVED .+8 steps/},
  {id:'ladder',inst:'ldrI',rows:'.ldr-r',n:5,vd:'ldrVd',st:'ldrSt',re:/2\.419 MW of silicon is 3\.672 MW at the hall/},
  {id:'proof', inst:'prfI',rows:'.prf-r',n:3,vd:'prfVd',st:'prfSt',re:/2 proved exact .+1 still a floor/}
];
(async()=>{
  let fails=[];
  for(const reduced of [false,true]){
    for(const vp of (reduced?[{w:1440,h:900}]:[{w:1440,h:900},{w:430,h:932}])){
      const b=await chromium.launch();
      const c=await b.newContext({viewport:{width:vp.w,height:vp.h},
        reducedMotion:reduced?'reduce':'no-preference'});
      const p=await c.newPage();
      const errs=[];p.on('pageerror',e=>errs.push(String(e)));
      await p.goto(URL,{waitUntil:'load'});
      // smooth scrolling races fixed waits, so force it off in the test only
      await p.addStyleTag({content:'html{scroll-behavior:auto !important}'});
      for(const w of WANT){
        // scroll the INSTRUMENT into view, not the section: a panel below
        // the fold is correctly paused and will never start.
        for(let k=0;k<3;k++){
          await p.$eval('#'+w.inst,e=>e.scrollIntoView({block:'center'}));
          await p.waitForTimeout(350);
        }
        await p.waitForTimeout(reduced?700:7000);
        const got=await p.evaluate(x=>{
          const r=document.querySelectorAll('#'+x.inst+' '+x.rows);
          let on=0;r.forEach(e=>{if(e.classList.contains('on'))on++;});
          return {rows:r.length,on,vd:(document.getElementById(x.vd)||{}).textContent||'',
                  st:(document.getElementById(x.st)||{}).textContent||''};
        },w);
        const tag=`${w.id} ${vp.w}${reduced?' reduced':''}`;
        if(got.rows!==w.n) fails.push(`${tag}: ${got.rows} rows, want ${w.n}`);
        if(got.on!==w.n) fails.push(`${tag}: ${got.on}/${w.n} lit`);
        if(!w.re.test(got.vd)) fails.push(`${tag}: verdict "${got.vd.slice(0,70)}"`);
        if(got.st!=='complete') fails.push(`${tag}: status "${got.st}"`);
        console.log(`  ${tag}  rows=${got.on}/${got.rows}  ${got.st}  ${got.vd.slice(0,52)}`);
      }
      if(errs.length) fails.push(`${vp.w}${reduced?' reduced':''}: ${errs[0]}`);
      await b.close();
    }
  }
  console.log(fails.length?('\n'+fails.length+' FAIL\n'+fails.join('\n')):'\nALL v1.10.0 INSTRUMENT CHECKS PASS');
  process.exit(fails.length?1:0);
})();
