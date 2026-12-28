
/* ============================================================
   23 — DERIVATION CHAIN: every figure names its arithmetic
   Engine output: vyuha.platform.walk.declare(), 5 MW brownfield.
   ============================================================ */
(function(){
  var rows=$("drvRows");if(!rows)return;
  var st=$("drvSt"),vd=$("drvVd"),why=$("drvWhy"),root=$("drvI");
  var STEPS=[
    {k:"carried",w:"What the chain carries",f:"declared, or /v1/capacity/chain",n:"5.000",u:"MW"},
    {k:"it_load",w:"IT load at a declared PUE of 1.45",f:"5 / 1.45",n:"3.448",u:"MW"},
    {k:"cabinets_exact",w:"Cabinets at 142 kW a cabinet",f:"3,448 kW / 142 kW",n:"24.284",u:"cabinets"},
    {k:"cabinets",w:"Whole cabinets, floored",f:"a part cabinet draws no power and holds no accelerator",n:"24",u:"cabinets"},
    {k:"accelerators",w:"Accelerators",f:"24 \u00d7 72 a cabinet (register: gb300-nvl72)",n:"1,728",u:"accelerators"},
    {k:"gross",w:"At the declared list price",f:"24 \u00d7 500,000",n:"12.00",u:"USD m"},
    {k:"capital",w:"Less the declared discount of 18%",f:"12,000,000 \u00d7 (1 \u2212 0.18)",n:"9.84",u:"USD m"},
    {k:"band",w:"Reported within \u00b17%",f:"a list price less a discount is not a quote",n:"\u00b10.69",u:"USD m",band:true}
  ];
  var h="";
  STEPS.forEach(function(S){
    h+='<div class="drv-r'+(S.band?" band":"")+'"><span class="drv-k">'+S.k+'</span>'+
       '<span class="drv-w">'+S.w+'<i>'+S.f+'</i></span>'+
       '<span class="drv-n">'+S.n+'<s>'+S.u+'</s></span></div>';
  });
  rows.innerHTML=h;
  var R=rows.querySelectorAll(".drv-r"),t=[],run=false;
  function go(){
    if(run)return;run=true;t.forEach(clearTimeout);t=[];
    R.forEach(function(r){r.classList.remove("on");});
    st.textContent="deriving";vd.textContent="\u2014";vd.className="vd";
    why.innerHTML="carrying the declaration down the chain\u2026";
    STEPS.forEach(function(S,i){
      t.push(setTimeout(function(){
        R[i].classList.add("on");
        if(i===STEPS.length-1){
          vd.textContent="DERIVED \u00b7 8 steps \u00b7 every one names its arithmetic";
          vd.className="vd";
          why.innerHTML="the basis is <span class=\"w\">derived, not contracted and not measured</span>\n"+
            "they owe the megawatts; the cabinets are this platform's arithmetic about them";
          st.textContent="complete";run=false;
          if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},5600));
        }
      },reduce?0:300+i*500));
    });
  }
  onView(root,go,.2);
})();

/* ============================================================
   24 — POWER LADDER: what it draws, at which boundary
   Engine output: vyuha.capacity.draw.ladder(), 1,728 accelerators.
   ============================================================ */
(function(){
  var rows=$("ldrRows");if(!rows)return;
  var st=$("ldrSt"),vd=$("ldrVd"),why=$("ldrWhy"),root=$("ldrI");
  var MAX=4.591;
  var RUNGS=[
    {k:"silicon",n:"2.419",w:"accelerators only, at their declared draw"},
    {k:"node",n:"3.149",w:"+ host processors, memory, adapters, local drives, then divided by supply efficiency"},
    {k:"rack",n:"3.480",w:"+ air movement, + loss in the rack power distribution"},
    {k:"hall",n:"3.672",w:"+ switching fabric, + storage, + management and out-of-band"},
    {k:"facility",n:"4.591",w:"\u00d7 PUE \u2014 the only step that is a ratio rather than a sum",ratio:true}
  ];
  var h="";
  RUNGS.forEach(function(S){
    h+='<div class="ldr-r'+(S.ratio?" ratio":"")+'"><span class="ldr-k">'+S.k+'</span>'+
       '<span class="ldr-b"><i></i></span>'+
       '<span class="ldr-n">'+S.n+'<s>MW</s></span></div>';
  });
  rows.innerHTML=h;
  var R=rows.querySelectorAll(".ldr-r"),t=[],run=false;
  function go(){
    if(run)return;run=true;t.forEach(clearTimeout);t=[];
    R.forEach(function(r){r.classList.remove("on");r.querySelector("i").style.width="0";});
    st.textContent="climbing";vd.textContent="\u2014";vd.className="vd";
    why.innerHTML="summing the declared terms at each boundary\u2026";
    RUNGS.forEach(function(S,i){
      t.push(setTimeout(function(){
        R[i].classList.add("on");
        R[i].querySelector("i").style.width=(parseFloat(S.n)/MAX*100).toFixed(1)+"%";
        why.innerHTML=S.k+" \u00b7 "+S.w;
        if(i===RUNGS.length-1){
          vd.textContent="2.419 MW of silicon is 3.672 MW at the hall \u00b7 a factor of 1.52";
          vd.className="vd";
          why.innerHTML="the 1.25 MW between them is <span class=\"w\">every one of it a load on a breaker</span>\n"+
            "and none of it an accelerator";
          st.textContent="complete";run=false;
          if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},5600));
        }
      },reduce?0:340+i*680));
    });
  }
  onView(root,go,.2);
})();

/* ============================================================
   25 — PROVED OR BOUNDED: three stages that stopped hedging
   ============================================================ */
(function(){
  var rows=$("prfRows");if(!rows)return;
  var st=$("prfSt"),vd=$("prfVd"),why=$("prfWhy"),root=$("prfI");
  var S=[
    {t:"Placement",
     d:"First-fit opened a host as soon as nothing earlier took the workload \u2014 right when sizes decide, wrong when conflicts do. Six constructions now run, then the emptiest host is cleared onto the others while that keeps working.",
     m:"hosts above the floor, over 220 instances: <u>168</u> \u2192 <b>2</b> \u00b7 every one proved optimal \u00b7 5 ms at 150 workloads",
     o:"OPTIMAL"},
    {t:"Maximum clique",
     d:"The conflict floor came from a greedy clique, which is a lower bound on the maximum, which is itself a lower bound on hosts. Bron\u2013Kerbosch with pivoting enumerates every maximal clique once, so the largest seen is the maximum.",
     m:"proved exactly: <u>120</u> \u2192 <b>1,000</b> workloads at a tenth density \u00b7 250 at half density",
     o:"EXACT"},
    {t:"Contracts to drop",
     d:"Disjointness reported one drop where three conflicts over {a,b}, {b,c} and {a,c} need two. The exact minimum over the conflicts found is a hitting set, settled by branch and bound.",
     m:"exact over the conflicts found \u00b7 <u>still a floor</u>, because the conflict search is capped \u2014 and the finding says so",
     o:"BOUNDED",b:true}
  ];
  var h="";
  S.forEach(function(x){
    h+='<div class="prf-r'+(x.b?" bounded":"")+'"><span class="prf-s"><b>'+x.t+'</b><i>'+x.d+'</i>'+
       '<span class="prf-m">'+x.m+'</span></span>'+
       '<span class="prf-o">'+x.o+'</span></div>';
  });
  rows.innerHTML=h;
  var R=rows.querySelectorAll(".prf-r"),t=[],run=false;
  function go(){
    if(run)return;run=true;t.forEach(clearTimeout);t=[];
    R.forEach(function(r){r.classList.remove("on");});
    st.textContent="settling";vd.textContent="\u2014";vd.className="vd";
    why.innerHTML="reaching for the exact answer where it is reachable\u2026";
    S.forEach(function(x,i){
      t.push(setTimeout(function(){
        R[i].classList.add("on");
        if(i===S.length-1){
          vd.textContent="2 proved exact \u00b7 1 still a floor, and it says which";
          vd.className="vd";
          why.innerHTML="a stage reports <span class=\"w\">which proof it holds</span>\n"+
            "an optimum reached by a completed search is not the same claim as one that met the floor";
          st.textContent="complete";run=false;
          if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},6000));
        }
      },reduce?0:340+i*900));
    });
  }
  onView(root,go,.2);
})();
