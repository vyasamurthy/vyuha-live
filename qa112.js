// v1.12.0 — the category frame must reach its verdict and light every row,
// including the one named NOT BUILT, which is the point of the section.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve('index.html');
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
      await p.addStyleTag({content:'html{scroll-behavior:auto !important}'});
      for(let k=0;k<3;k++){
        await p.$eval('#svcI',e=>e.scrollIntoView({block:'center'}));
        await p.waitForTimeout(350);
      }
      await p.waitForTimeout(reduced?700:7000);
      const g=await p.evaluate(()=>({
        rows:document.querySelectorAll('#svcI .svc-r').length,
        on:document.querySelectorAll('#svcI .svc-r.on').length,
        none:document.querySelectorAll('#svcI .svc-r.none').length,
        vd:(document.getElementById('svcVd')||{}).textContent||'',
        st:(document.getElementById('svcSt')||{}).textContent||'',
        shapes:document.querySelectorAll('.svcg-c').length
      }));
      const tag=`${vp.w}${reduced?' reduced':''}`;
      if(g.rows!==7) fails.push(`${tag}: ${g.rows} rows, want 7`);
      if(g.on!==7) fails.push(`${tag}: ${g.on}/7 lit`);
      if(g.none!==1) fails.push(`${tag}: ${g.none} not-built rows, want 1`);
      if(g.shapes!==6) fails.push(`${tag}: ${g.shapes} consumption shapes, want 6`);
      if(!/6 of 7 answered .+1 named as not built/.test(g.vd)) fails.push(`${tag}: verdict "${g.vd.slice(0,60)}"`);
      if(g.st!=='complete') fails.push(`${tag}: status "${g.st}"`);
      if(errs.length) fails.push(`${tag}: ${errs[0]}`);
      console.log(`  ${tag}  rows=${g.on}/${g.rows} gap=${g.none} shapes=${g.shapes}  ${g.st}  ${g.vd.slice(0,44)}`);
      await b.close();
    }
  }
  console.log(fails.length?('\n'+fails.length+' FAIL\n'+fails.join('\n')):'\nALL v1.12.0 CHECKS PASS');
  process.exit(fails.length?1:0);
})();
