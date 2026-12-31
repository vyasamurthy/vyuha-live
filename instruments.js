/* VYUHA — site instruments.
   Every figure shown is either verified from the repository (layer names,
   module count, render output, precedence order) or an explicitly illustrative
   derivation. No measured coefficient values appear here. */
(function(){"use strict";
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function $(i){return document.getElementById(i);}
function onView(el,fn,th){if(!el)return;
  var o=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){fn();o.unobserve(e.target);}});},{threshold:th||.3});
  o.observe(el);}
function vis(el){if(!el)return false;var r=el.getBoundingClientRect();
  return r.bottom>0&&r.top<innerHeight;}

/* ============================================================
   0 — THE AI FACTORY WORKFLOW
   Fourteen stages from the money being raised to the iron being
   retired, matching platform.relay. Elapsed
   times are the enterprise pattern, labelled as such on the panel.
   ============================================================ */
(function(){
  var host=$("wfRows"),btn=$("wfBtn"),st=$("wfSt");
  if(!host) return;

  var W=[
    {n:"1",k:"FUND",q:"What capital is available, when, and what is each movement bound by?",
     o:"CFO, treasury",t:"a model and a term sheet &middot; weeks",c:0,
     v:"capital raised, collateral standing, maturity wall, pre-delivery gap"},
    {n:"2",k:"PLAN",q:"Which accelerator, what capacity, on ground that can carry it?",
     o:"AI platform",t:"spreadsheet &middot; weeks",c:0,
     v:"funded pool, chosen accelerator, target capacity &mdash; from dated coefficients, refused on an undated one"},
    {n:"3",k:"PROCURE",q:"What is on order against the programme, read both ways?",
     o:"procurement",t:"order book in email &middot; weeks",c:0,
     v:"accepted serials, accepted on, bill of materials"},
    {n:"4",k:"BUILD",q:"What is the schedule, and what facts do its durations rest on?",
     o:"infrastructure engineering",t:"bespoke project &middot; months",c:1,
     v:"energized on, binding link, hall density, rack positions"},
    {n:"5",k:"COMMISSION",q:"What has to pass, and what does a failure take with it?",
     o:"commissioning agent",t:"witness sheets &middot; ad hoc",c:1,
     v:"commissioned on, stack versions, fabric topology, burn-in result"},
    {n:"6",k:"OFFER",q:"What can the fleet be sold as, and in what units?",
     o:"product",t:"a price list &middot; ad hoc",c:0,
     v:"published profiles, consumption modes, isolation posture"},
    {n:"7",k:"SELL",q:"What has been promised, and may the next promise be made?",
     o:"sales",t:"CRM &middot; no capacity check",c:1,
     v:"promise book, firm backlog, entitlements"},
    {n:"8",k:"ALLOCATE",q:"Who gets what, against what they were told?",
     o:"platform operations",t:"quota by negotiation",c:1,
     v:"quota tree, fairshare settlement, admitted demand"},
    {n:"9",k:"PLACE",q:"Where does each workload land, and how far is that from the floor?",
     o:"scheduler",t:"first fit, unexamined",c:1,
     v:"placement decision, queue manifest, placed on nodes &mdash; proved optimal or the floor it sits above"},
    {n:"10",k:"SERVE",q:"What is served, how fast, and is it still the qualified model?",
     o:"platform operations",t:"dashboards &middot; continuous",c:1,
     v:"served model, measured latency and throughput, serving window"},
    {n:"11",k:"ASSURANCE",q:"What is still true, and what has quietly stopped being true?",
     o:"nobody",t:"does not happen",c:0,gap:true,
     v:"qualification standing, decision age, error budget"},
    {n:"12",k:"ACCOUNT",q:"What may be invoiced, and do the promises cohere?",
     o:"FinOps",t:"showback &middot; contested",c:1,
     v:"metered consumption, invoiceable lines, evidence pack"},
    {n:"13",k:"ADJUDICATE",q:"What changed, how far does it reach, and what should be relieved?",
     o:"nobody",t:"does not happen",c:0,gap:true,
     v:"reconciliation and admissibility &mdash; a dated diff against the last decision"},
    {n:"14",k:"RENEW",q:"What is the iron worth against what is still owed on it?",
     o:"CFO, asset management",t:"a depreciation schedule",c:0,
     v:"residual value, outstanding obligation, retire or renew"}
  ];;

  host.innerHTML=W.map(function(x){
    return '<div class="wf-r'+(x.gap?" gap":"")+'">'+
      '<span class="wf-n">'+x.n+'</span>'+
      '<span class="wf-q"><i>'+x.k+'</i>'+x.q+'</span>'+
      '<span class="wf-o">'+x.o+'</span>'+
      '<span class="wf-t">'+x.t+
        '<i class="'+(x.c?"has":"non")+'">'+(x.c?"platform category exists":"no software")+'</i></span>'+
      '<span class="wf-v">'+x.v+'</span></div>';}).join("");

  var rowsEl=[].slice.call(host.querySelectorAll(".wf-r")),timers=[];
  function run(){
    timers.forEach(clearTimeout); timers=[];
    rowsEl.forEach(function(r){r.classList.remove("on");r.classList.remove("lit");});
    st.textContent="TRACING"; st.className="st mono";
    var step=reduce?0:260;
    rowsEl.forEach(function(r,i){
      timers.push(setTimeout(function(){ r.classList.add("on"); },200+i*step));
    });
    /* second sweep lights the VYUHA column */
    var after=200+rowsEl.length*step+(reduce?0:420);
    rowsEl.forEach(function(r,i){
      timers.push(setTimeout(function(){
        r.classList.add("lit");
        if(i===rowsEl.length-1){ st.textContent="STAGE 9 HAS NO OWNER"; st.className="st mono bad"; }
      },after+i*(reduce?0:150)));
    });
  }
  btn.addEventListener("click",run);
  onView($("wf"),run,.15);
})();

/* ============================================================
   0b — THE HAND-OFF
   Claims, stages and the arc geometry mirror the engine's own
   Handoffs surface. No vendor is named: the claims are attributed
   by category, which is the stronger telling.
   ============================================================ */
(function(){
  var svg=$("hoArc"),btn=$("hoBtn"),st=$("hoSt"),nm=$("hoName"),
      bC=$("hoClaim"),bK=$("hoCost"),bF=$("hoFind");
  if(!svg) return;

  var STAGES=["PLAN","PROCURE","COMMISSION","OFFER","SELL","ALLOCATE",
              "PLACE","SERVE","ACCOUNT","ADJUDICATE","RENEW"];
  var CLAIMS=[
    {h:"Five times the utilisation", by:"an orchestration layer", from:5, to:6,
     claim:"Idle capacity is lent out, quotas borrow from each other, and the same fleet carries several times the work.",
     cost:"A fuller pool is a more fragmented one. Every additional workload placed leaves a partial node behind it, and a gang that needs four devices together stops fitting long before the pool is full. The utilisation figure rises the whole way down.",
     find:"A quota of eight across eight nodes holding one free device each is eight deserved and nothing placeable. The arrangement has an author two stages upstream, and the utilisation number does not fall when it happens."},
    {h:"Up to five times the revenue per GPU", by:"a service control plane", from:4, to:9,
     claim:"Raw capacity becomes packaged, metered, sellable services, and each accelerator earns several times what renting it by the hour earned.",
     cost:"Earning more per accelerator means promising more against each one. Every module checks its own promise against the pool and passes; nothing multiplies them out, so the book is discovered oversold on the Monday every promise is called at once rather than on the day it was signed.",
     find:"Six surfaces, six yeses, one pool, and a conjunction that belongs to none of them. The shortfall has no owner, which is why nothing reports it until a customer does."},
    {h:"Thirty times lower cost per token", by:"an inference runtime", from:7, to:4,
     claim:"Quantisation, batching and speculative decoding cut what a token costs to produce by an order of magnitude.",
     cost:"The cheapest of those settings changes the weights. The endpoint keeps its name, its URL and its version and starts returning different text, so the cost falls against a promise that was made about a different artifact.",
     find:"Every evaluation that qualified the model ran on weights no longer being served. The platform recorded a configuration change; what happened was a substitution under a stable identity."}
  ];
  var WORDS=["no","one","two","three","four","five","six","seven","eight","nine","ten"];

  var X0=8,BW=98,GAP=8,Y=44,H=46;
  function x(i){return X0+i*(BW+GAP);}
  function mid(i){return x(i)+BW/2;}

  function draw(c){
    var back=c.to<c.from, ay=back?Y-28:Y+H+28, out="";
    for(var i=0;i<STAGES.length;i++){
      var cls=c?(i===c.from?" src":(i===c.to?" dst":"")):"";
      out+='<rect class="ho-bx'+cls+'" x="'+x(i)+'" y="'+Y+'" width="'+BW+'" height="'+H+'"/>'+
           '<text class="ho-n" x="'+(x(i)+9)+'" y="'+(Y+17)+'">'+
             (i<9?"0":"")+(i+1)+'</text>'+
           '<text class="ho-k'+cls+'" x="'+(x(i)+9)+'" y="'+(Y+34)+'">'+STAGES[i]+'</text>';
    }
    var x1=mid(c.from),x2=mid(c.to),
        d="M "+x1+" "+(back?Y:Y+H)+" C "+x1+" "+ay+", "+x2+" "+ay+", "+x2+" "+(back?Y:Y+H),
        len=Math.abs(x2-x1)+Math.abs(ay-(back?Y:Y+H))*2;
    out+='<path class="ho-path" style="--L:'+len.toFixed(0)+'" d="'+d+'"/>';
    var dist=Math.abs(c.to-c.from),
        cap=(back?"backward":"forward")+", "+(WORDS[dist]||dist)+" stage"+(dist===1?"":"s")+
            "  →  lands on "+(c.to<9?"0":"")+(c.to+1)+" "+STAGES[c.to];
    out+='<text class="ho-cap" x="'+X0+'" y="'+(back?14:166)+'">'+cap+'</text>';
    svg.innerHTML=out;
  }

  var idx=-1,timers=[];
  function show(c){
    timers.forEach(clearTimeout); timers=[];
    draw(c);
    nm.innerHTML="HAND-OFF &middot; "+c.h.toUpperCase()+", CLAIMED BY "+c.by.toUpperCase();
    st.textContent="TRACING"; st.className="st mono";
    bC.querySelector("p").textContent=c.claim;
    bK.querySelector("p").textContent=c.cost;
    bF.querySelector("p").textContent=c.find;
    [bC,bK,bF].forEach(function(b){b.classList.remove("on");});
    timers.push(setTimeout(function(){
      var pth=svg.querySelector(".ho-path"),cap=svg.querySelector(".ho-cap");
      if(pth) pth.classList.add("go"); if(cap) cap.classList.add("go");
    },reduce?0:120));
    [bC,bK,bF].forEach(function(b,i){
      timers.push(setTimeout(function(){
        b.classList.add("on");
        if(i===2){ st.textContent="CONSTRAINT RELOCATED"; st.className="st mono bad"; }
      },(reduce?0:360)+i*(reduce?0:620)));
    });
  }
  function next(){ idx=(idx+1)%CLAIMS.length; show(CLAIMS[idx]); }
  btn.addEventListener("click",next);
  onView($("ho"),next,.2);
})();

/* ============================================================
   1 — THE DERIVATION CHAIN
   ============================================================ */
(function(){
  var rail=$("chRail"),out=$("chOut"),btn=$("chBtn"),st=$("chSt");
  if(!rail) return;

  var N=[
    {l:"token<br>profile",      v:"2.4k / 310"},
    {l:"KV<br>geometry",        v:"160 KiB/tok"},
    {l:"HBM<br>resident",       v:"98 GiB"},
    {l:"decode<br>throughput",  v:"2.6k tok/s"},
    {l:"accelerator<br>count",  v:"160 devices"},
    {l:"power<br>envelope",     v:"308 kW"},
    {l:"rack<br>count",         v:"7 racks"},
    {l:"energization<br>date",  v:"Q3 2027"},
    {l:"jurisdictional<br>admissibility", v:"2 of 5"},
    {l:"Pareto set<br>of placements", v:"2 placements"}
  ];
  var LOG=[
    ['Claims triage, 70B class, FP8. <span class="g">180k user actions/hour</span> at peak.',
     '<span class="m">  agentic fan-out applied: 2.05M inferences/hour, not 180k.</span>'],
    ['GQA, 80 layers, 8 KV heads. <span class="g">160 KiB of KV per token</span>, FP8.',
     '<span class="m">  geometry read from the generation table, not interpolated.</span>'],
    ['70 GiB weights + 28 GiB KV at 64-way concurrency = <span class="g">98 GiB resident</span>.',
     '<span class="m">  two devices minimum. The memory floor is geometry, not a guess.</span>'],
    ['Decode is bandwidth-bound: <span class="g">2.6k output tok/s</span> per replica.',
     '<span class="m">  coefficient dated. An undated coefficient would halt here.</span>'],
    ['176.7k tok/s required at peak &rarr; 68 replicas &rarr; <span class="g">160 devices</span>.',
     '<span class="m">  20 nodes of 8. Headroom carried explicitly, not assumed.</span>'],
    ['204 kW IT + fabric, storage, management &rarr; <span class="g">308 kW facility</span>.',
     '<span class="m">  this is the link every sizing tool stops short of.</span>'],
    ['At this facility’s usable rack density: <span class="g">7 racks</span>, 5 compute + 2 fabric.',
     ''],
    ['308 kW must be energized by <span class="g">Q3 2027</span>.',
     '<span class="bad">  3 of 5 candidate placements excluded here. Announced ≠ rentable.</span>'],
    ['ITAR scope and data residency arbitrated at LEGALITY.',
     '<span class="bad">  1 further candidate excluded. The cheapest one. Cost did not enter.</span>'],
    ['<span class="ok">2 admissible placements</span>, each with what it surrenders.',
     '<span class="m">  snapshot sg-2026-11-20. Replays bit-identically.</span>']
  ];

  rail.innerHTML=N.map(function(n){
    return '<div class="cn"><span class="cn-d"></span><span class="cn-l">'+n.l+
           '</span><span class="cn-v"></span></div>';}).join("");
  var cells=[].slice.call(rail.querySelectorAll(".cn"));

  var timers=[],running=false;
  function clearAll(){timers.forEach(clearTimeout);timers=[];
    cells.forEach(function(c){c.className="cn";
      c.querySelector(".cn-v").textContent="";});}

  function run(){
    if(running) return; running=true; clearAll();
    out.innerHTML=""; st.textContent="DERIVING"; st.className="st mono";
    var step=reduce?0:760;
    N.forEach(function(n,i){
      timers.push(setTimeout(function(){
        if(i>0) cells[i-1].className="cn done";
        cells[i].className="cn on"+(i===7||i===8?" stop":"");
        cells[i].querySelector(".cn-v").innerHTML=n.v;
        LOG[i].forEach(function(line){ if(line) out.innerHTML+=line+"\n"; });
        out.scrollTop=out.scrollHeight;
        if(i===N.length-1){
          cells[i].className="cn done";
          st.textContent="2 ADMISSIBLE"; st.className="st mono ok";
          running=false;
        }
      },300+i*step));
    });
  }
  btn.addEventListener("click",run);
  onView($("ch"),run,.25);
})();

/* ============================================================
   2 — THREE-VALUED ADJUDICATION
   Precedence verified in backend/tests/lab: LEGALITY > PHYSICS >
   DELIVERABILITY > ECONOMICS > PREFERENCE, arbitrated not summed.
   ============================================================ */
(function(){
  var pre=$("adjPre"),rows=$("adjRows"),vbox=$("adjV"),btn=$("adjBtn"),st=$("adjSt"),nm=$("adjName");
  if(!rows) return;

  var CLASSES=["LEGALITY","PHYSICS","DELIVERABILITY","ECONOMICS","PREFERENCE"];

  var CAND=[
    {name:"candidate A &middot; domestic campus, confirmed interconnection",
     checks:[
       {c:0,n:"data residency &mdash; regulated records",v:"PASS"},
       {c:0,n:"export control scope &mdash; ITAR",v:"PASS"},
       {c:1,n:"power envelope 308 kW",v:"PASS"},
       {c:1,n:"fabric topology &amp; rail alignment",v:"PASS"},
       {c:2,n:"energized by Q3 2027",v:"PASS"},
       {c:2,n:"silicon available at quantity",v:"PASS"},
       {c:3,n:"blended 36-month cost",v:"PASS"},
       {c:4,n:"operator preference",v:"PASS"}],
     decide:4,verdict:"PASS",chip:"pass",
     why:"Admissible. It is not the cheapest candidate in the set, and the set it is being compared against is only the candidates that closed at all."},

    {name:"candidate B &middot; offshore campus, 31% lower blended cost",
     checks:[
       {c:0,n:"data residency &mdash; regulated records",v:"VIOLATION"},
       {c:0,n:"export control scope &mdash; ITAR",v:"VIOLATION"},
       {c:1,n:"power envelope 308 kW",v:"PASS"},
       {c:1,n:"fabric topology &amp; rail alignment",v:"PASS"},
       {c:2,n:"energized by Q3 2027",v:"PASS"},
       {c:2,n:"silicon available at quantity",v:"PASS"},
       {c:3,n:"blended 36-month cost",v:"PASS"},
       {c:4,n:"operator preference",v:"PASS"}],
     decide:0,verdict:"VIOLATION",chip:"viol",
     why:"Excluded at LEGALITY. The 31% cost advantage is never evaluated, because there is no score anywhere in the engine on which a cost saving and a residency breach could be traded."},

    {name:"candidate C &middot; domestic campus, interconnection study open",
     checks:[
       {c:0,n:"data residency &mdash; regulated records",v:"PASS"},
       {c:0,n:"export control scope &mdash; ITAR",v:"UNEVALUABLE"},
       {c:1,n:"power envelope 308 kW",v:"PASS"},
       {c:1,n:"fabric topology &amp; rail alignment",v:"PASS"},
       {c:2,n:"energized by Q3 2027",v:"UNEVALUABLE"},
       {c:2,n:"silicon available at quantity",v:"PASS"},
       {c:3,n:"blended 36-month cost",v:"PASS"},
       {c:4,n:"operator preference",v:"PASS"}],
     decide:0,verdict:"UNEVALUABLE",chip:"unev",
     why:"Two checks could not be evaluated, so neither passed. Personnel-screening scope is a determination for an empowered official; the interconnection study is incomplete. Both clear when recorded with who determined it, when, and in what scope &mdash; never by a flag."}
  ];

  pre.innerHTML=CLASSES.map(function(c,i){
    return '<div class="adj-step" data-c="'+i+'">'+(i+1)+'. '+c+'</div>';}).join("");
  var steps=[].slice.call(pre.querySelectorAll(".adj-step"));

  var idx=-1,timers=[],busy=false;
  function clearAll(){timers.forEach(clearTimeout);timers=[];
    steps.forEach(function(s){s.className="adj-step";});}

  function render(k){
    if(busy) return; busy=true; clearAll();
    var C=CAND[k];
    rows.innerHTML=C.checks.map(function(x){
      return '<div class="adj-r" data-c="'+x.c+'"><span class="nm">'+x.n+
             '</span><span class="vd">pending</span></div>';}).join("");
    var rr=[].slice.call(rows.querySelectorAll(".adj-r"));
    nm.innerHTML="ADJUDICATION &middot; "+C.name.toUpperCase();
    vbox.innerHTML='<span class="mono" style="color:#79839F;font-size:11px">arbitrating\u2026</span>';
    st.textContent="ARBITRATING"; st.className="st mono";

    var gap=reduce?0:560,shown=0;
    CLASSES.forEach(function(_,ci){
      if(ci>C.decide) return;
      timers.push(setTimeout(function(){
        steps.forEach(function(s){s.classList.remove("on");});
        steps[ci].classList.add("on");
        var hit=false;
        rr.forEach(function(r){
          if(+r.dataset.c!==ci) return;
          var x=C.checks[rr.indexOf(r)];
          r.classList.add("lit");
          var vd=r.querySelector(".vd");
          vd.textContent=x.v.toLowerCase();
          vd.className="vd "+(x.v==="PASS"?"pass":x.v==="VIOLATION"?"viol":"unev");
          if(x.v!=="PASS") hit=true;
        });
        steps[ci].classList.remove("on");
        steps[ci].classList.add(hit?"hit":"pass");
        shown++;
        if(ci===C.decide){
          timers.push(setTimeout(function(){
            vbox.innerHTML='<span class="chip '+C.chip+'">'+C.verdict+'</span>'+
                           '<span class="adj-why">'+C.why+'</span>';
            st.textContent=C.verdict;
            st.className="st mono "+(C.chip==="pass"?"ok":C.chip==="viol"?"bad":"");
            busy=false;
          },reduce?0:420));
        }
      },260+ci*gap));
    });
    if(C.decide<CLASSES.length-1){
      timers.push(setTimeout(function(){
        for(var i=C.decide+1;i<CLASSES.length;i++)
          steps[i].style.opacity=".4";
      },260+(C.decide+1)*gap));
    } else { steps.forEach(function(s){s.style.opacity="";}); }
  }
  function next(){ steps.forEach(function(s){s.style.opacity="";});
    idx=(idx+1)%CAND.length; render(idx); }
  btn.addEventListener("click",next);
  onView($("adj"),next,.25);
})();

/* ============================================================
   3 — ENERGIZATION GATE
   ============================================================ */
(function(){
  var grid=$("enGrid"),btn=$("enBtn"),st=$("enSt");
  if(!grid) return;

  var SCALE=30, NEED=10;   /* months from now */
  var S=[
    {n:"domestic campus A",s:"confirmed interconnection",m:6, conf:true, v:"ADMISSIBLE",k:"in"},
    {n:"domestic campus B",s:"announced, not confirmed", m:8, conf:false,v:"EXCLUDED", k:"out"},
    {n:"offshore campus C", s:"confirmed interconnection",m:9, conf:true, v:"ADMISSIBLE",k:"in"},
    {n:"domestic colo D",   s:"confirmed, queue position 41",m:25,conf:true,v:"EXCLUDED",k:"out"},
    {n:"domestic campus E", s:"study incomplete",         m:0, conf:false,v:"UNEVALUABLE",k:""}
  ];

  grid.innerHTML=S.map(function(x){
    return '<div class="en-row"><span class="site">'+x.n+'<i>'+x.s+'</i></span>'+
      '<span class="en-bar"><span class="en-fill'+(x.conf?" conf":"")+'"></span>'+
      '<span class="en-need" style="left:'+(NEED/SCALE*100)+'%"></span></span>'+
      '<span class="vd">pending</span></div>';}).join("")+
    '<div class="en-row en-axis"><span class="site"></span><span class="en-bar en-ticks">'+
      [0,6,12,18,24,30].map(function(m){return '<i style="left:'+(m/SCALE*100)+'%">'+
        (m?"+"+m+"mo":"now")+'</i>';}).join("")+
    '</span><span class="vd"></span></div>';

  var fills=[].slice.call(grid.querySelectorAll(".en-fill")),
      vds=[].slice.call(grid.querySelectorAll(".en-row:not(.en-axis) .vd")),
      timers=[];

  function run(){
    timers.forEach(clearTimeout); timers=[];
    st.textContent="GATING"; st.className="st mono";
    fills.forEach(function(f){f.style.width="0";});
    vds.forEach(function(v){v.textContent="pending";v.className="vd";});
    S.forEach(function(x,i){
      timers.push(setTimeout(function(){
        fills[i].style.width=(x.m?Math.min(100,x.m/SCALE*100):4)+"%";
        timers.push(setTimeout(function(){
          vds[i].textContent=x.v.toLowerCase();
          vds[i].className="vd "+x.k;
          if(i===S.length-1){ st.textContent="2 OF 5 ADMISSIBLE"; st.className="st mono bad"; }
        },reduce?0:760));
      },200+i*(reduce?0:300)));
    });
  }
  btn.addEventListener("click",run);
  onView($("en"),run,.25);
})();

/* ============================================================
   4 — AGENT AMPLIFICATION
   Illustrative fan-out draw. The architectural claim is that the
   quantity is a distribution, not that it has a particular mean.
   ============================================================ */
(function(){
  var A=$("ampA"),B=$("ampB"),DA=$("ampDA"),DB=$("ampDB"),
      R=$("ampRatio"),btn=$("ampBtn"),st=$("ampSt");
  if(!A) return;

  function draw(){ /* skewed: planning turns + tools + retries + summarise */
    var plan=2+Math.floor(Math.random()*3),
        tools=2+Math.floor(Math.random()*7),
        retry=Math.random()<.38?1+Math.floor(Math.random()*3):0,
        sub=Math.random()<.3?3+Math.floor(Math.random()*6):0;
    return plan+tools*2+retry+sub+1;
  }
  function dots(host,n,cls,done){
    host.innerHTML="";
    var i,els=[];
    for(i=0;i<n;i++){var d=document.createElement("span");
      d.className="amp-dot"+(cls&&i%3===1?" tool":"");host.appendChild(d);els.push(d);}
    if(reduce){els.forEach(function(d){d.classList.add("on");});if(done)done();return;}
    els.forEach(function(d,j){setTimeout(function(){d.classList.add("on");
      if(j===els.length-1&&done)done();},j*52);});
  }
  var t=[];
  function run(){
    t.forEach(clearTimeout); t=[];
    var n=draw();
    st.textContent="SAMPLING"; st.className="st mono";
    A.textContent="1"; B.textContent="0"; R.innerHTML="&mdash;";
    dots(DA,1,false,null);
    var c=0,iv=null;
    dots(DB,n,true,function(){
      st.textContent=n+"×"; st.className="st mono bad";
      R.innerHTML='this draw: <span style="color:#F7B948">'+n+'×</span> &nbsp;&middot;&nbsp; '+
        'fan-out is a distribution, so an estate is sized against a tail, not a mean';
    });
    iv=setInterval(function(){ c+=Math.max(1,Math.ceil(n/14));
      if(c>=n){c=n;clearInterval(iv);} B.textContent=c; },reduce?0:52);
    if(reduce){clearInterval(iv);B.textContent=n;}
  }
  btn.addEventListener("click",run);
  onView($("amp"),run,.3);
})();

/* ============================================================
   5 — LAB FABRIC STACK
   Layers and descriptions are the repository's own module table.
   Render output pinned per lab by the engine's own site-claims test:
   the reference serving lab renders 90, the confirmed design lab 103.
   ============================================================ */
(function(){
  var host=$("lfStack"),out=$("lfOut"),btn=$("lfBtn"),st=$("lfSt");
  if(!host) return;

  var L=[
    {l:"L0",m:"vyuha-infra",   d:"machine pools, validated OS image, RDMA fabric, facility access control"},
    {l:"L0.5",m:"vyuha-infra", d:"host facts a GPU node needs before a cluster exists \u2014 the layer Terraform hands back without and Helm cannot reach"},
    {l:"L1",m:"vyuha-cluster", d:"OpenShift or Kubernetes, CNI with Multus, storage classes, Argo CD app-of-apps"},
    {l:"L2",m:"vyuha-nvidia",  d:"GPU Operator, driver, toolkit, device plugin, MIG manager, DCGM, NIM"},
    {l:"L3",m:"vyuha-tenancy", d:"per-tenant namespace, quota, default-deny network policy, RBAC, priority class"},
    {l:"L4",m:"vyuha-govern",  d:"admission policy, hash-chained audit ledger, image policy, personnel control"},
    {l:"L5",m:"vyuha-meter",   d:"consumption pipeline, chargeback or showback statement with attribution bands"},
    {l:"L6",m:"vyuha-portal",  d:"developer portal, instance-shape catalog, approval and quota flow"},
    {l:"L7",m:"vyuha-workload",d:"weight staging, replica shape and the serving window a restart has to pay for"},
    {l:"obs",m:"vyuha-workload",d:"metrics stack the layers above declare against rather than assume"}
  ];
  // Modules that render no layer. vyuha-serving used to sit here as though
  // it were a third; it is L7 above, and listing it twice was the same
  // error as omitting L0.5 and observability.
  var X=[
    {m:"vyuha-blueprint",d:"the declarative definition, its parser and the reconciler"},
    {m:"vyuha-gateway",  d:"the per-inference-call egress decision, hash-chained"}
  ];

  host.innerHTML=L.map(function(x){
    return '<div class="lf-l"><span class="ly">'+x.l+'</span><span class="mo">'+x.m+
           '</span><span class="d">'+x.d+'</span></div>';}).join("")+
    X.map(function(x){
    return '<div class="lf-l"><span class="ly">&mdash;</span><span class="mo">'+x.m+
           '</span><span class="d">'+x.d+'</span></div>';}).join("");

  var rowsEl=[].slice.call(host.querySelectorAll(".lf-l")),timers=[];
  /* column-reverse: L0 renders at the bottom, so animate in DOM order */
  function run(){
    timers.forEach(clearTimeout); timers=[];
    rowsEl.forEach(function(r){r.classList.remove("on");});
    out.innerHTML=""; st.textContent="RECONCILING"; st.className="st mono";
    rowsEl.forEach(function(r,i){
      timers.push(setTimeout(function(){
        r.classList.add("on");
        if(i===rowsEl.length-1){
          timers.push(setTimeout(function(){
            out.innerHTML='<b>90 files written to ./lab-repo</b> &nbsp;&middot;&nbsp; '+
              'reference serving lab &nbsp;&middot;&nbsp; '+
              'Terraform, manifests, pinned Helm values, Argo app-of-apps &nbsp;&middot;&nbsp; '+
              'second reconciler pass empty';
            st.textContent="CONVERGED"; st.className="st mono ok";
          },reduce?0:420));
        }
      },240+i*(reduce?0:300)));
    });
  }
  btn.addEventListener("click",run);
  onView($("lf"),run,.2);
})();

/* ============================================================
   10 — BATCH ADMISSION (partition, reservation, walltime)
   Four deterministic submissions. Figures are illustrative; the
   checks and their order are the engine's.
   ============================================================ */
(function(){
  var host=$("bqChk");if(!host)return;
  var st=$("bqSt"),vd=$("bqVd"),why=$("bqWhy"),root=$("bq");
  var F={gang:$("bqGang"),wt:$("bqWt"),part:$("bqPart"),acct:$("bqAcct")};
  var S=[
    {gang:"4 nodes × 8 · all measured",wt:"06:00:00",part:"gpu-a100 · UP · ceiling 24:00:00",acct:"prod",
     c:[["partition state is <b>UP</b>","ok"],
        ["walltime <b>06:00</b> within ceiling <b>24:00</b>","ok"],
        ["account <b>prod</b> on the partition list","ok"],
        ["gang of 32 placeable on 4 measured nodes","ok"],
        ["ends 8h before reservation <b>maint-win</b> opens","ok"]],
     v:"ADMISSIBLE",k:"pass",
     w:"submittable · the engine emits the batch script; <span class=\"g\">slurmctld still runs the queue</span>"},
    {gang:"4 nodes × 8 · all measured",wt:"48:00:00",part:"gpu-a100 · UP · ceiling 24:00:00",acct:"prod",
     c:[["partition state is <b>UP</b>","ok"],
        ["walltime <b>48:00</b> exceeds ceiling <b>24:00</b>","no"]],
     v:"VIOLATION · rejected at submission",k:"viol",
     w:"not queued, <span class=\"r\">rejected</span> · a partition ceiling is refused at submission rather than held"},
    {gang:"2 nodes × 8 · all measured",wt:"none declared",part:"gpu-a100 · UP · ceiling 24:00:00",acct:"research",
     c:[["partition state is <b>UP</b>","ok"],
        ["account <b>research</b> on the partition list","ok"],
        ["gang of 16 placeable on 2 measured nodes","ok"],
        ["no walltime — <b>cannot be adjudicated against a reservation</b>","un"]],
     v:"UNEVALUABLE",k:"unev",
     w:"not fine, not infinite — <span class=\"w\">unknown</span> · the site cannot say whether its reservations will be honoured"},
    {gang:"6 nodes × 8 · all measured",wt:"12:00:00",part:"gpu-h100 · DRAIN · ceiling 24:00:00",acct:"prod",
     c:[["partition state is <b>DRAIN</b>","no"],
        ["12 nodes report <b>free</b> and nothing new will start","no"]],
     v:"VIOLATION · partition draining",k:"viol",
     w:"the same trap as a draining node, <span class=\"r\">caught at partition level too</span> · free is not available"}
  ];
  var i=-1,t=[],run=false;
  function clear(){t.forEach(clearTimeout);t=[];}
  function go(){
    if(run)return;run=true;clear();
    i=(i+1)%S.length;var s=S[i];
    F.gang.textContent=s.gang;F.wt.textContent=s.wt;
    F.part.textContent=s.part;F.acct.textContent=s.acct;
    st.textContent="adjudicating";
    vd.textContent="—";vd.className="vd";why.innerHTML="evaluating submission…";
    var h="";s.c.forEach(function(c){
      h+='<div class="bq-r"><span>'+c[0]+'</span><span class="bq-t '+c[1]+'">'+
         (c[1]==="ok"?"satisfied":c[1]==="no"?"refused":"unknown")+'</span></div>';});
    host.innerHTML=h;
    var rows=host.querySelectorAll(".bq-r");
    rows.forEach(function(r,k){t.push(setTimeout(function(){r.classList.add("on");},
      reduce?0:300+k*520));});
    t.push(setTimeout(function(){
      vd.textContent=s.v;vd.className="vd "+s.k;
      why.innerHTML=s.w;st.textContent="complete";run=false;
      if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},4200));
    },reduce?0:300+rows.length*520+280));
  }
  onView(root,go,.2);
})();

/* ============================================================
   11 — CONSEQUENCE: the second pass over an admitted schedule
   ============================================================ */
(function(){
  var host=$("cqRows");if(!host)return;
  var st=$("cqSt"),pre=$("cqPre"),why=$("cqWhy"),root=$("cq");
  var S=[
    {pre:'scheduler returned <span class="g">ADMITTED</span> · 3 placements · 1 eviction of a job declaring <b>preemptible</b>',
     r:[["OBLIGATION","tenant floor <b>64</b> accelerators, penalty attached; after the eviction the tenant holds <b>58</b>","no","breach"],
        ["ELECTRICAL","rack bus at <b>71%</b> of its boundary after the placement","ok","within"]],
     w:"the job consented. <span class=\"r\">The tenant did not.</span>\nthe flag is in a pod spec and the floor is in a contract · remedy is commercial, so the operator decides"},
    {pre:'scheduler returned <span class="g">ADMITTED</span> · 12 free devices found in rack R4',
     r:[["OBLIGATION","no floor applies to this account","ok","none"],
        ["ELECTRICAL","rack bus already at <b>94%</b> of its boundary; the placement adds <b>9%</b>","no","breach"]],
     w:"the devices were found and <span class=\"r\">the breaker decides</span>\na placement is a claim on accelerators; an electrical boundary is a claim on the building"},
    {pre:'scheduler returned <span class="g">ADMITTED</span> · 1 placement on an unprofiled workload',
     r:[["OBLIGATION","obligation set could not be established for this account","un","not found"],
        ["ELECTRICAL","workload never profiled — no draw to add to the bus","un","unknown"]],
     w:"<span class=\"w\">not carryable</span> · no promise was <b>found</b> is not the same finding as no promise <b>exists</b>\nand only one of the two is safe to act on"}
  ];
  var i=-1,t=[],run=false;
  function go(){
    if(run)return;run=true;t.forEach(clearTimeout);t=[];
    i=(i+1)%S.length;var s=S[i];
    pre.innerHTML=s.pre;st.textContent="second pass";why.innerHTML="carrying the schedule out…";
    var h="";s.r.forEach(function(r){
      h+='<div class="cq-r"><span class="cq-l">'+r[0]+'</span><span class="cq-b">'+r[1]+
         '</span><span class="cq-v '+r[2]+'">'+r[3]+'</span></div>';});
    host.innerHTML=h;
    var rows=host.querySelectorAll(".cq-r");
    rows.forEach(function(r,k){t.push(setTimeout(function(){r.classList.add("on");},
      reduce?0:420+k*760));});
    t.push(setTimeout(function(){
      why.innerHTML=s.w;st.textContent="complete";run=false;
      if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},4600));
    },reduce?0:420+rows.length*760+300));
  }
  onView(root,go,.2);
})();

/* ============================================================
   12 — ENERGY DERIVATION, three-valued
   Watt-hour figures are illustrative. The refusals are the
   engine's, and every one of them is tested.
   ============================================================ */
(function(){
  var host=$("mtRows");if(!host)return;
  var st=$("mtSt"),vd=$("mtVd"),why=$("mtWhy"),root=$("mt");
  var S=[
    {r:[["VISIBILITY","bare metal · per-device series readable","ok"],
        ["WINDOW","<b>stated</b> · 300.0 s stamped by the harness","ok"],
        ["SERIES","301 samples · widest gap <b>1.0 s</b> within ceiling","ok"],
        ["DERIVATION","trapezoidal integration over the stated window","ok"]],
     v:"PASS · energy derived",k:"pass",
     w:"<span class=\"g\">obtainable</span> · derivation recorded alongside the figure, so the arithmetic is inspectable later"},
    {r:[["VISIBILITY","bare metal · per-device series readable","ok"],
        ["WINDOW","<b>stated</b> · 300.0 s stamped by the harness","ok"],
        ["SERIES","287 samples · widest gap <b>4.1 s</b> exceeds the ceiling","no"]],
     v:"UNEVALUABLE · hole in the series",k:"unev",
     w:"the integral is <span class=\"w\">not attempted across the gap</span>\nthe ceiling comes from the vendors' own stated collection interval, not from a tuning pass"},
    {r:[["VISIBILITY","bare metal · accumulator readable","ok"],
        ["READINGS","2 readings · second is higher · <b>resolution published</b>","ok"],
        ["DERIVATION","difference <b>× per-device resolution</b>, not the raw accumulator","ok"]],
     v:"PASS · energy derived",k:"pass",
     w:"<span class=\"g\">the accumulator is not energy on its own</span> · the resolution is read per device, never assumed\nscaling differs by part, so a hardcoded multiplier is right on one generation and quietly wrong on the next"},
    {r:[["VISIBILITY","bare metal · accumulator readable","ok"],
        ["READINGS","2 readings · second is higher · <b>resolution absent</b>","no"],
        ["DERIVATION","not convertible — refused rather than multiplied by a guess","no"]],
     v:"UNEVALUABLE · published without its resolution",k:"unev",
     w:"a reading the exporter <span class=\"w\">never published</span> and a reading published <span class=\"w\">without its resolution</span> have different remedies\ncollapsing them sends the reader to look for a scrape that did happen"},
    {r:[["VISIBILITY","<b>guest VM</b> · activity readable, energy counter not","no"],
        ["WINDOW","stated · 300.0 s","ok"],
        ["SERIES","which series a guest can read is not settled by the published table","no"]],
     v:"UNEVALUABLE · unknown, not impossible",k:"unev",
     w:"schedulable and <span class=\"w\">not billable for what it drew</span> — a commercial fact, not a telemetry one\nrefused on uncertainty rather than on impossibility; one scrape from inside a guest settles it"}
  ];
  var i=-1,t=[],run=false;
  function go(){
    if(run)return;run=true;t.forEach(clearTimeout);t=[];
    i=(i+1)%S.length;var s=S[i];
    st.textContent="deriving";vd.textContent="—";vd.className="vd";
    why.innerHTML="reading the series…";
    var h="";s.r.forEach(function(r){
      h+='<div class="en-r"><span class="en-k">'+r[0]+'</span><span class="en-b">'+r[1]+
         '</span><span class="en-t '+r[2]+'">'+(r[2]==="ok"?"ok":"refused")+'</span></div>';});
    host.innerHTML=h;
    var rows=host.querySelectorAll(".en-r");
    rows.forEach(function(r,k){t.push(setTimeout(function(){r.classList.add("on");},
      reduce?0:340+k*600));});
    t.push(setTimeout(function(){
      vd.textContent=s.v;vd.className="vd "+s.k;
      why.innerHTML=s.w;st.textContent="complete";run=false;
      if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},4400));
    },reduce?0:340+rows.length*600+300));
  }
  onView(root,go,.2);
})();

/* ============================================================
   13 — RE-ATTESTATION of a released right
   ============================================================ */
(function(){
  var rail=$("attRail");if(!rail)return;
  var st=$("attSt"),vd=$("attVd"),why=$("attWhy"),root=$("att");
  var STATES=[
    {k:"14 OCT · ISSUED",n:"STANDING",d:"Capacity stood behind the right at the moment it was cut, and the fingerprint records what.",t:"tradeable",c:"tr"},
    {k:"02 NOV · RE-ATTESTED",n:"STANDING",d:"A node failed and was replaced inside the shed order. Exposure unchanged against issue.",t:"tradeable",c:"tr"},
    {k:"21 NOV · RE-ATTESTED",n:"IMPAIRED",d:"Exposure has grown since issue. The shortfall is still reclaimable, and notice owed to tenants has not yet overtaken the notice the holder was promised.",t:"tradeable",c:"tr"},
    {k:"03 DEC · RE-ATTESTED",n:"VOID",d:"Notice owed to tenants now exceeds the notice promised to the holder. On a firm right there is no mechanism to make the shortfall good.",t:"not tradeable",c:"nt"}
  ];
  var h="";
  STATES.forEach(function(S){
    h+='<div class="att-s"><span class="att-k">'+S.k+'</span>'+
       '<span class="att-n">'+S.n+'</span><span class="att-d">'+S.d+'</span>'+
       '<span class="att-t '+S.c+'">'+S.t+'</span></div>';
  });
  rail.innerHTML=h;
  var CELLS=rail.querySelectorAll(".att-s"),t=[],run=false;

  function go(){
    if(run)return;run=true;t.forEach(clearTimeout);t=[];
    CELLS.forEach(function(c){c.className="att-s";});
    st.textContent="re-attesting";vd.textContent="—";vd.className="vd";
    why.innerHTML="walking the right forward through the estate…";
    STATES.forEach(function(S,i){
      t.push(setTimeout(function(){
        CELLS[i].classList.add("on");
        if(S.n!=="STANDING")CELLS[i].classList.add("hit");
        if(i===STATES.length-1){
          vd.textContent="VOID · the holder learns before the recall, not during it";
          vd.className="vd viol";
          why.innerHTML="impaired is <span class=\"w\">deliberately tradeable</span> — a market that can only price good and worthless cannot price\n"+
            "every attestation is recorded whether it passed or failed, and the refusal rate is published";
          st.textContent="complete";run=false;
          if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},5200));
        }
      },reduce?0:420+i*1150));
    });
  }
  onView(root,go,.18);
})();

/* ============================================================
   14 — FIRM BACKLOG, and why it refuses to total
   ============================================================ */
(function(){
  var rows=$("bkRows");if(!rows)return;
  var st=$("bkSt"),vd=$("bkVd"),why=$("bkWhy"),root=$("bk");
  var BOOK=[
    {c:"Counterparty A",s:"committed tier · terms on file",n:"ceiling 320 · firm 280",v:"firm",k:"firm"},
    {c:"Counterparty B",s:"committed tier · terms on file",n:"ceiling 180 · firm 180",v:"firm",k:"firm"},
    {c:"Counterparty C",s:"on-demand · terms on file",n:"ceiling 240 · firm 0",v:"draw-only",k:"firm"},
    {c:"Counterparty D",s:"committed tier · <b>no terms recorded</b>",n:"ceiling 300 · firm —",v:"not read",k:"none"}
  ];
  var t=[],run=false;
  function go(){
    if(run)return;run=true;t.forEach(clearTimeout);t=[];
    st.textContent="reading the book";vd.textContent="—";vd.className="vd";
    why.innerHTML="summing what is underwritten, not what may be drawn…";
    var h="";
    BOOK.forEach(function(b){
      h+='<div class="bk-r"><span class="bk-c">'+b.c+'<i>'+b.s+'</i></span>'+
         '<span class="bk-n">'+b.n+'</span>'+
         '<span class="bk-v '+b.k+'">'+b.v+'</span></div>';
    });
    rows.innerHTML=h;
    var R=rows.querySelectorAll(".bk-r");
    R.forEach(function(r,i){t.push(setTimeout(function(){r.classList.add("on");},reduce?0:340+i*560));});
    t.push(setTimeout(function(){
      vd.textContent="UNEVALUABLE · firm backlog, whole total";
      vd.className="vd unev";
      why.innerHTML="460 of the book is readable and <span class=\"w\">that number is not reported</span>\n"+
        "a partial firm backlog is a smaller number presented as the whole — in the one direction that flatters";
      st.textContent="complete";run=false;
      if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},5000));
    },reduce?0:340+BOOK.length*560+360));
  }
  onView(root,go,.2);
})();

/* ============================================================
   15 — THE ARC: fourteen stages, and whether the chain is continuous
   ============================================================ */
(function(){
  var rail=$("arcRail");if(!rail)return;
  var st=$("arcSt"),vd=$("arcVd"),why=$("arcWhy"),root=$("arcI");
  var V=[
    {v:"01",n:"Fund",d:"What is available, when, and what each movement is bound by.",q:0},
    {v:"02",n:"Plan",d:"Ground, platform and the capacity the chain can carry.",q:0},
    {v:"03",n:"Procure",d:"The order book against the programme, read both ways.",q:0},
    {v:"04",n:"Build",d:"The schedule, joined to the facts its durations rest on.",q:0},
    {v:"05",n:"Commission",d:"What has to pass, and what a failure takes with it.",q:0},
    {v:"06",n:"Offer",d:"What the fleet can be sold as, and in what units.",q:0},
    {v:"07",n:"Sell",d:"What has been promised, and whether the next may be.",q:0},
    {v:"08",n:"Allocate",d:"Who gets what, against what they were told.",q:0},
    {v:"09",n:"Place",d:"Where each workload lands, and how far that is from the floor.",q:0},
    {v:"10",n:"Serve",d:"What is served, how fast, and whether it is still the qualified model.",q:0},
    {v:"11",n:"Assurance",d:"What is still true, and what has quietly stopped being true.",q:0},
    {v:"12",n:"Account",d:"What may be invoiced, and whether the promises cohere.",q:0},
    {v:"13",n:"Adjudicate",d:"What changed, where it reaches, and what to relieve.",q:0},
    {v:"14",n:"Renew",d:"What the iron is worth against what is still owed on it.",q:0}
  ];;
  var h="";
  V.forEach(function(S){
    h+='<div class="arc-c"><span class="arc-v">'+S.v+'</span>'+
       '<span class="arc-n">'+S.n+'</span><span class="arc-d">'+S.d+'</span>'+
       '<span class="arc-q">one standing</span></div>';
  });
  rail.innerHTML=h;
  var C=rail.querySelectorAll(".arc-c"),t=[],run=false;
  function go(){
    if(run)return;run=true;t.forEach(clearTimeout);t=[];
    C.forEach(function(c){c.className="arc-c";});
    st.textContent="grouping";vd.textContent="\u2014";vd.className="vd";
    why.innerHTML="walking the arc, stage by stage\u2026";
    V.forEach(function(S,i){
      t.push(setTimeout(function(){
        C[i].classList.add("on");
        if(i===V.length-1){
          vd.textContent="14 stages \u00b7 46 facts \u00b7 0 chain breaks";
          vd.className="vd";
          why.innerHTML="every required input is <span class=\"w\">emitted by an earlier stage or declared at its own</span>\n"+
            "and every adjacent pair is joined by at least one fact \u2014 read off the specification, not off a run";
          st.textContent="complete";run=false;
          if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},5400));
        }
      },reduce?0:300+i*520));
    });
  }
  onView(root,go,.2);
})();

/* ============================================================
   16 — STRANDED: allocated is not producible
   ============================================================ */
(function(){
  var rows=$("sdRows");if(!rows)return;
  var st=$("sdSt"),vd=$("sdVd"),why=$("sdWhy"),root=$("sdI");
  var R=[
    {c:"Running",s:"gang complete, work in flight",n:"61 dev",t:"earning",k:"earn"},
    {c:"Held below quorum",s:"gang of 8, four arrived, none can start",n:"22 dev",t:"stranded",k:"held"},
    {c:"Mutual hold",s:"two jobs each holding what the other needs",n:"17 dev",t:"stranded",k:"held"},
    {c:"Idle",s:"unallocated, available to admit against",n:"0 dev",t:"idle",k:""}
  ];
  var t=[],run=false;
  function go(){
    if(run)return;run=true;t.forEach(clearTimeout);t=[];
    st.textContent="reading";vd.textContent="\u2014";vd.className="vd";
    why.innerHTML="reading what the allocator reports\u2026";
    var h="";
    R.forEach(function(b){
      h+='<div class="sd-r'+(b.k==="held"?" hit":"")+'"><span class="sd-c">'+b.c+'<i>'+b.s+'</i></span>'+
         '<span class="sd-n">'+b.n+'</span>'+
         '<span class="sd-t '+b.k+'">'+b.t+'</span></div>';
    });
    rows.innerHTML=h;
    var E=rows.querySelectorAll(".sd-r");
    E.forEach(function(r,i){t.push(setTimeout(function(){r.classList.add("on");},reduce?0:320+i*600));});
    t.push(setTimeout(function(){
      vd.textContent="reported utilisation 100% \u00b7 producible 61%";
      vd.className="vd viol";
      why.innerHTML="39 of 100 devices are allocated, earning nothing and <span class=\"w\">counted as busy</span>\n"+
        "zero idle and a positive stranded figure is not a fully engaged site";
      st.textContent="complete";run=false;
      if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},5200));
    },reduce?0:320+R.length*600+380));
  }
  onView(root,go,.2);
})();

/* ============================================================
   17 — ERROR BUDGET: the window that refuses to be one number
   ============================================================ */
(function(){
  var rail=$("bdRail");if(!rail)return;
  var st=$("bdSt"),vd=$("bdVd"),why=$("bdWhy"),root=$("bdI");
  var W=[
    {k:"SEPTEMBER",b:"99.97%",s:"Target 99.95. Budget spent 41%, burn well inside the window.",g:"within budget",c:"ok"},
    {k:"OCTOBER",b:"99.91%",s:"Target 99.95. Burn rate 3.1\u00d7 over the trailing window.",g:"warn \u00b7 burning",c:"warn"},
    {k:"NOVEMBER",b:"\u2014",s:"Target 99.95. 41% of the window has a measurement behind it; the rest has nothing behind it at all.",g:"unevaluable \u00b7 blind",c:"blind"}
  ];
  var h="";
  W.forEach(function(S){
    h+='<div class="bd-c'+(S.c==="blind"?" blind":"")+'"><span class="bd-k">'+S.k+'</span>'+
       '<span class="bd-b">'+S.b+'</span><span class="bd-g '+S.c+'">'+S.g+'</span>'+
       '<span class="bd-s">'+S.s+'</span></div>';
  });
  rail.innerHTML=h;
  var C=rail.querySelectorAll(".bd-c"),t=[],run=false;
  function go(){
    if(run)return;run=true;t.forEach(clearTimeout);t=[];
    C.forEach(function(c,i){c.className="bd-c"+(W[i].c==="blind"?" blind":"");});
    st.textContent="assessing";vd.textContent="\u2014";vd.className="vd";
    why.innerHTML="assessing the target against what was observed\u2026";
    W.forEach(function(S,i){
      t.push(setTimeout(function(){
        C[i].classList.add("on");
        if(i===W.length-1){
          vd.textContent="UNEVALUABLE \u00b7 severity BLIND";
          vd.className="vd viol";
          why.innerHTML="a quiet month and a dead collector read <span class=\"w\">identically</span> on every other surface in this market\n"+
            "the window carries measured seconds apart from elapsed seconds, so the third case has somewhere to go";
          st.textContent="complete";run=false;
          if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},5400));
        }
      },reduce?0:340+i*900));
    });
  }
  onView(root,go,.2);
})();


/* 18 · silicon — countable() and its three refusals ----------------- */
(function(){
  var root=document.getElementById("silI"),rail=document.getElementById("silRail"),
      st=document.getElementById("silSt"),vd=document.getElementById("silVd"),
      why=document.getElementById("silWhy");
  if(!root||!rail)return;

  var ROWS=[
    {k:"400 whole devices",
     w:"one mode, every count stated",
     o:"400 units", ok:true,
     why:"one mode, every count stated \u00b7 a total means something"},
    {k:"1 partitioned + 399 whole",
     w:"units under two modes are not the same unit",
     o:"REFUSED", ok:false,
     why:"the set spans two modes \u00b7 a total across them describes nothing"},
    {k:"400 time-sliced, count unstated",
     w:"mode declared, slice capacity never recorded",
     o:"REFUSED", ok:false,
     why:"mode declared, count not \u00b7 and no model table ships to guess it from"},
    {k:"400 devices, mode undeclared",
     w:"the common case in an inherited estate",
     o:"REFUSED", ok:false,
     why:"no mode stated \u00b7 the number would be a guess wearing a number's clothes"}
  ];

  var cells=[];
  ROWS.forEach(function(r){
    var d=document.createElement("div");
    d.className="sil-r";
    d.innerHTML='<div class="sil-k"></div><div class="sil-w"></div><div class="sil-o"></div>';
    d.children[0].textContent=r.k;
    d.children[1].textContent=r.w;
    d.children[2].textContent="pending";
    rail.appendChild(d); cells.push(d);
  });

  var TERM="1 of 4 inventories totals \u00b7 three refusals, each with a reason";
  function row(i){
    cells[i].className="sil-r on "+(ROWS[i].ok?"ok":"no");
    cells[i].children[2].textContent=ROWS[i].o;
  }
  function settle(){
    for(var k=0;k<cells.length;k++)row(k);
    if(st)st.textContent="4 of 4";
    if(vd)vd.textContent="A refusal with a reason attached is a worse number and a better fact.";
    if(why)why.textContent=TERM;
  }
  var i=0,t=null;
  function step(){
    if(!vis(root)){t=setTimeout(step,600);return;}
    row(i);
    if(st)st.textContent=(i+1)+" of 4";
    if(why)why.textContent=ROWS[i].why;
    i++;
    if(i<cells.length){t=setTimeout(step,900);}
    else{
      if(vd)vd.textContent="A refusal with a reason attached is a worse number and a better fact.";
      if(why)why.textContent=TERM;
    }
  }
  function go(){ if(reduce){settle();return;}
    if(st)st.textContent="counting"; t=setTimeout(step,340); }
  onView(root,go,.2);
})();

/* 19 · inverse solve — nameplate to sellable ------------------------ */
(function(){
  var root=document.getElementById("invI"),rail=document.getElementById("invRail"),
      st=document.getElementById("invSt"),vd=document.getElementById("invVd"),
      why=document.getElementById("invWhy");
  if(!root||!rail)return;

  /* the engine's own output for one illustrative site */
  var ROWS=[
    {k:"nameplate",       n:4096, lost:0,    o:"PASS",
     w:"installed accelerators as the operator states them"},
    {k:"not energized",   n:4096, lost:0,    o:"PASS",
     w:"energized before this date"},
    {k:"committed",       n:2896, lost:1200, o:"PASS",
     w:"1200 already sold to somebody else"},
    {k:"thermally short", n:2896, lost:0,    o:"UNEVALUABLE",
     w:"no part recorded, so the design-day derate cannot be assessed"},
    {k:"gate-blocked",    n:2896, lost:0,    o:"UNEVALUABLE",
     w:"no water position recorded, and nothing was taken away for it"}
  ];

  var cells=[];
  ROWS.forEach(function(r){
    var d=document.createElement("div");
    d.className="inv-r";
    d.innerHTML='<div class="inv-k"></div><div class="inv-n"></div>'+
                '<div class="inv-w"></div><div class="inv-o"></div>';
    d.children[0].textContent=r.k;
    d.children[1].textContent="\u2014";
    d.children[2].textContent=r.w;
    d.children[3].textContent="pending";
    rail.appendChild(d); cells.push(d);
  });

  var TERM="2 rungs unevaluable \u00b7 nothing recorded, not nothing wrong";
  function row(i){
    var r=ROWS[i],c=cells[i];
    c.className="inv-r on"+(r.o==="UNEVALUABLE"?" unev":"");
    c.children[1].innerHTML="";
    c.children[1].appendChild(document.createTextNode(String(r.n)));
    if(r.lost){var em=document.createElement("i");em.textContent="\u2212"+r.lost;
      c.children[1].appendChild(em);}
    c.children[3].textContent=r.o;
  }
  function finish(){
    if(st)st.textContent="upper bound";
    if(vd)vd.innerHTML='<b>2,896 is an upper bound, not an answer.</b> '+
      'A lone figure at the bottom invites the "we have N GPUs" reading this exists to replace.';
    if(why)why.textContent=TERM;
  }
  function settle(){ for(var k=0;k<cells.length;k++)row(k); finish(); }
  var i=0,t=null;
  function step(){
    if(!vis(root)){t=setTimeout(step,600);return;}
    row(i);
    if(st)st.textContent="rung "+(i+1)+" of 5";
    if(why)why.textContent=ROWS[i].o==="UNEVALUABLE"
      ? "unevaluable \u00b7 "+ROWS[i].k+" \u00b7 took nothing away"
      : "assessed \u00b7 "+ROWS[i].k;
    i++;
    if(i<cells.length){t=setTimeout(step,850);} else finish();
  }
  function go(){ if(reduce){settle();return;}
    if(st)st.textContent="profiling"; t=setTimeout(step,340); }
  onView(root,go,.2);
})();

/* 20 · capability register by state ---------------------------------- */
(function(){
  var root=document.getElementById("bndI"),rail=document.getElementById("bndRail"),
      st=document.getElementById("bndSt"),vd=document.getElementById("bndVd"),
      why=document.getElementById("bndWhy");
  if(!root||!rail)return;

  // The register carries a state per capability and no phase, so a
  // per-verb count would have to be invented. These are its two states,
  // and the third cell is the one the register does not have.
  var P=[["BUILT",170],["NOT BUILT",2],["ASPIRATIONAL",0]];
  var MAX=172;

  var cells=[];
  P.forEach(function(r){
    var d=document.createElement("div");
    d.className="bnd-c";
    d.innerHTML='<span class="bnd-v"></span><span class="bnd-n"></span>'+
                '<span class="bnd-b"><i></i></span>';
    d.children[0].textContent=r[0];
    d.children[1].textContent=r[1];
    rail.appendChild(d); cells.push(d);
  });

  var TERM="172 capabilities \u00b7 170 built \u00b7 2 refused on purpose";
  function row(i){
    cells[i].className="bnd-c on";
    cells[i].querySelector(".bnd-b i").style.width=(P[i][1]/MAX*100)+"%";
  }
  function finish(){
    if(st)st.textContent="3 states, one of them empty";
    if(vd)vd.innerHTML='<b>Nothing unassigned, and nothing aspirational.</b> '+
      'Two states only, and the two that are not built are boundaries that survived building the thing beside them.';
    if(why)why.textContent=TERM;
  }
  function settle(){ for(var k=0;k<cells.length;k++)row(k); finish(); }
  var i=0,t=null;
  function step(){
    if(!vis(root)){t=setTimeout(step,600);return;}
    row(i);
    if(st)st.textContent=(i+1)+" of 3";
    if(why)why.textContent=P[i][0].toLowerCase()+" \u00b7 "+P[i][1]+" capabilit"+(P[i][1]===1?"y":"ies");
    i++;
    if(i<cells.length){t=setTimeout(step,420);} else finish();
  }
  function go(){ if(reduce){settle();return;}
    if(st)st.textContent="reading"; t=setTimeout(step,340); }
  onView(root,go,.2);
})();


/* 21 · the design day — thermal feedback over 24 hours --------------
   Inlet temperature follows a diurnal shape. The accelerators needed to hold
   ONE throughput target follow the engine's measured derate curve, and the
   facility load follows the larger count. The dashed trace is what a site
   believes when no curve has been recorded: the engine returns UNEVALUABLE
   and hands the nameplate count back unchanged.                        */
(function(){
  var root=document.getElementById("ddI"),cv=document.getElementById("ddCv"),
      read=document.getElementById("ddRead"),st=document.getElementById("ddSt"),
      vd=document.getElementById("ddVd"),why=document.getElementById("ddWhy");
  if(!root||!cv||!cv.getContext)return;
  var ctx=cv.getContext("2d"),W=cv.width,H=cv.height;

  /* engine output, PUE 1.25, 120 kW/rack, target held at 1000 nameplate */
  var TABLE=[[30,1000,744,6],[32,1042,775,7],[34,1087,808,7],[36,1163,865,7],
             [38,1266,942,8],[40,1409,1048,9],[42,1613,1200,10]];
  var RATED=30, NAMEPLATE=1000;

  function lerpRow(t){
    if(t<=TABLE[0][0])return TABLE[0].slice();
    if(t>=TABLE[TABLE.length-1][0])return TABLE[TABLE.length-1].slice();
    for(var i=0;i<TABLE.length-1;i++){
      var a=TABLE[i],b=TABLE[i+1];
      if(t>=a[0]&&t<=b[0]){
        var u=(t-a[0])/(b[0]-a[0]);
        return [t, a[1]+(b[1]-a[1])*u, a[2]+(b[2]-a[2])*u, a[3]+(b[3]-a[3])*u];
      }
    }
    return TABLE[0].slice();
  }
  /* a day: cool before dawn, peak mid-afternoon */
  function inletAt(h){
    /* cool before dawn, peak at 15:00, falling back after sunset */
    var x=(h-15)/(h<15?8.5:6.5);
    return 42 - 12*Math.min(1,x*x);
  }

  var PAD={l:66,r:66,t:34,b:46};
  var PW=W-PAD.l-PAD.r, PH=H-PAD.t-PAD.b;
  function X(h){ return PAD.l + h/24*PW; }
  function YP(n){ return PAD.t + PH - (n-900)/(1700-900)*PH; }   /* parts axis */
  function YT(c){ return PAD.t + PH - (c-28)/(44-28)*PH; }       /* temp axis  */

  function css(n){ return getComputedStyle(document.documentElement)
                     .getPropertyValue(n).trim(); }

  function frame(hNow){
    var GOLD=css("--gold")||"#F09018", GOLDL=css("--gold-lt")||"#F7B948",
        CRIT=css("--crit-lt")||"#FF7A68", INK=css("--navy-ink")||"#0B1029",
        RULE="rgba(246,247,251,.10)", MUTE="#69739A", BONE="#E4E8F5";
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle=INK; ctx.fillRect(0,0,W,H);

    /* grid and hour ticks */
    ctx.strokeStyle=RULE; ctx.lineWidth=1;
    for(var h=0;h<=24;h+=3){
      ctx.beginPath(); ctx.moveTo(X(h),PAD.t); ctx.lineTo(X(h),PAD.t+PH); ctx.stroke();
    }
    ctx.font="500 20px 'IBM Plex Mono', monospace"; ctx.fillStyle=MUTE;
    ctx.textAlign="center";
    for(h=0;h<=24;h+=6){ ctx.fillText((h<10?"0":"")+h+":00", X(h), PAD.t+PH+30); }

    /* the nameplate line — what an unmeasured site believes */
    ctx.save();
    ctx.strokeStyle=MUTE; ctx.lineWidth=2.5; ctx.setLineDash([10,8]);
    ctx.beginPath(); ctx.moveTo(PAD.l,YP(NAMEPLATE)); ctx.lineTo(PAD.l+PW,YP(NAMEPLATE));
    ctx.stroke(); ctx.restore();
    ctx.textAlign="left"; ctx.fillStyle=MUTE;
    ctx.font="500 19px 'IBM Plex Mono', monospace";
    ctx.fillText("no curve recorded \u2192 1000, all day", PAD.l+10, YP(NAMEPLATE)-14);

    /* temperature trace */
    ctx.strokeStyle=GOLD; ctx.lineWidth=2; ctx.globalAlpha=.55;
    ctx.beginPath();
    for(h=0;h<=hNow;h+=0.2){ var y=YT(inletAt(h)); if(h===0)ctx.moveTo(X(h),y); else ctx.lineTo(X(h),y); }
    ctx.stroke(); ctx.globalAlpha=1;

    /* parts-needed trace, filled */
    ctx.beginPath();
    ctx.moveTo(X(0),PAD.t+PH);
    for(h=0;h<=hNow;h+=0.2){ ctx.lineTo(X(h),YP(lerpRow(inletAt(h))[1])); }
    ctx.lineTo(X(hNow),PAD.t+PH); ctx.closePath();
    var g=ctx.createLinearGradient(0,PAD.t,0,PAD.t+PH);
    g.addColorStop(0,"rgba(255,122,104,.26)"); g.addColorStop(1,"rgba(255,122,104,0)");
    ctx.fillStyle=g; ctx.fill();

    ctx.strokeStyle=CRIT; ctx.lineWidth=3.5; ctx.lineJoin="round";
    ctx.beginPath();
    for(h=0;h<=hNow;h+=0.2){ var yy=YP(lerpRow(inletAt(h))[1]); if(h===0)ctx.moveTo(X(h),yy); else ctx.lineTo(X(h),yy); }
    ctx.stroke();

    /* playhead */
    var row=lerpRow(inletAt(hNow));
    ctx.strokeStyle="rgba(246,247,251,.30)"; ctx.lineWidth=1.5;
    ctx.beginPath(); ctx.moveTo(X(hNow),PAD.t); ctx.lineTo(X(hNow),PAD.t+PH); ctx.stroke();
    ctx.beginPath(); ctx.arc(X(hNow),YP(row[1]),8,0,Math.PI*2);
    ctx.fillStyle=CRIT; ctx.fill();
    ctx.strokeStyle=INK; ctx.lineWidth=3; ctx.stroke();
    ctx.beginPath(); ctx.arc(X(hNow),YT(inletAt(hNow)),6,0,Math.PI*2);
    ctx.fillStyle=GOLDL; ctx.fill();
    ctx.strokeStyle=INK; ctx.lineWidth=3; ctx.stroke();

    /* axis labels */
    ctx.font="500 19px 'IBM Plex Mono', monospace";
    ctx.textAlign="left"; ctx.fillStyle=CRIT;
    ctx.fillText("accelerators", PAD.l-50, PAD.t-12);
    ctx.textAlign="right"; ctx.fillStyle=GOLDL;
    ctx.fillText("inlet \u00b0C", PAD.l+PW+50, PAD.t-12);
    ctx.font="500 17px 'IBM Plex Mono', monospace";
    ctx.textAlign="right"; ctx.fillStyle=MUTE;
    [1600,1400,1200,1000].forEach(function(v){ ctx.fillText(v, PAD.l-12, YP(v)+6); });
    ctx.textAlign="left";
    [42,38,34,30].forEach(function(v){ ctx.fillText(v+"\u00b0", PAD.l+PW+12, YT(v)+6); });

    /* the peak, once the day has gone past it */
    if(hNow>15.2){
      var pr=lerpRow(inletAt(15));
      ctx.save();
      ctx.strokeStyle="rgba(255,122,104,.40)"; ctx.lineWidth=1.5; ctx.setLineDash([5,5]);
      ctx.beginPath(); ctx.moveTo(X(15),YP(pr[1])); ctx.lineTo(X(15),PAD.t+PH); ctx.stroke();
      ctx.restore();
      ctx.fillStyle=CRIT; ctx.textAlign="center";
      ctx.font="500 18px 'IBM Plex Mono', monospace";
      ctx.fillText("peak 1613", X(15), YP(pr[1])-18);
    }
  }

  var CELLS=[["inlet","\u00b0C"],["accelerators","to hold the target"],
             ["facility load","kW"],["racks","at 120 kW"]];
  var cells=[];
  CELLS.forEach(function(c){
    var d=document.createElement("div"); d.className="dd-c";
    d.innerHTML='<span class="dd-k"></span><span class="dd-n">&mdash;</span><span class="dd-s"></span>';
    d.children[0].textContent=c[0]; d.children[2].textContent=c[1];
    read.appendChild(d); cells.push(d);
  });

  function paint(h){
    var inl=inletAt(h), row=lerpRow(inl);
    frame(h);
    var hot=inl>RATED+0.5;
    cells[0].children[1].textContent=inl.toFixed(1);
    cells[0].children[1].className="dd-n"+(hot?" hot":"");
    cells[1].children[1].textContent=Math.round(row[1]);
    cells[1].children[1].className="dd-n"+(row[1]>NAMEPLATE+1?" bad":"");
    cells[2].children[1].textContent=Math.round(row[2]);
    cells[2].children[1].className="dd-n"+(row[2]>750?" bad":"");
    cells[3].children[1].textContent=Math.round(row[3]);
    cells[3].children[1].className="dd-n"+(row[3]>6?" bad":"");
    if(st)st.textContent=(h<10?"0":"")+Math.floor(h)+":"+
      (Math.floor((h%1)*60)<10?"0":"")+Math.floor((h%1)*60);
    if(why)why.textContent=hot
      ? "inlet "+inl.toFixed(1)+" \u00b0C \u00b7 "+(inl-RATED).toFixed(1)+
        " above rated \u00b7 "+(Math.round(row[1])-NAMEPLATE)+" parts added to hold the same target"
      : "inlet "+inl.toFixed(1)+" \u00b0C \u00b7 at or below rated \u00b7 nameplate holds";
  }

  var TERM="peak 42.0 \u00b0C \u00b7 1613 parts \u00b7 1200 kW \u00b7 613 parts and 456 kW "+
           "bought by the weather, for the same delivered work";
  function finish(){
    /* the day is drawn whole, but the readouts rest on the peak, which is
       what the verdict below them is about */
    var pr=lerpRow(inletAt(15));
    cells[0].children[1].textContent="42.0"; cells[0].children[1].className="dd-n hot";
    cells[1].children[1].textContent=Math.round(pr[1]); cells[1].children[1].className="dd-n bad";
    cells[2].children[1].textContent=Math.round(pr[2]); cells[2].children[1].className="dd-n bad";
    cells[3].children[1].textContent=Math.round(pr[3]); cells[3].children[1].className="dd-n bad";
    if(st)st.textContent="24h \u00b7 at peak 15:00";
    if(vd)vd.innerHTML='<b>Sixty-one per cent more accelerators, and sixty-one per cent more power.</b> '+
      'Neither half is visible from the other side of the room, and the dashed line is what the '+
      'site reports while both are happening.';
    if(why)why.textContent=TERM;
  }

  var t=null,raf=null,h=0;
  function tick(ts){
    if(!vis(root)){ raf=null; t=setTimeout(function(){ raf=requestAnimationFrame(tick); },600); return; }
    h+=0.17;
    if(h>=24){ h=24; paint(h); finish(); return; }
    paint(h);
    raf=requestAnimationFrame(tick);
  }
  function go(){
    if(reduce){ paint(24); finish(); return; }
    if(st)st.textContent="00:00";
    paint(0);
    t=setTimeout(function(){ raf=requestAnimationFrame(tick); },420);
  }
  onView(root,go,.2);
})();


/* 22 · the market residual — live offers against available capacity ---
   Engine output for one illustrative market: ratio 1.96, live 9600 against
   a residual of 4900, two offers excluded with reasons, and no operator
   named because arithmetic cannot say which offers close.               */
(function(){
  var root=document.getElementById("mkI"),cv=document.getElementById("mkCv"),
      xw=document.getElementById("mkX"),st=document.getElementById("mkSt"),
      vd=document.getElementById("mkVd"),why=document.getElementById("mkWhy");
  if(!root||!cv||!cv.getContext)return;
  var ctx=cv.getContext("2d"),W=cv.width,H=cv.height;

  var RESIDUAL=4900, LIVE=9600, RATIO=1.96, OWED=4700;
  /* ten live offers, in the order the engine counted them */
  var OFFERS=[900,1100,1400,800,1000,900,700,1200,600,1000];
  var EXCLUDED=[
    ["signed","it is a commitment and is already counted in the block's committed figure. Counting it here too would be the double count this check exists to refuse."],
    ["lapsed","the offer is not live and has no claim on anything."]
  ];

  var PAD={l:60,r:60,t:92,b:50};
  var PW=W-PAD.l-PAD.r;
  var SCALE=PW/(LIVE*1.04);                 /* the bar must fit the overflow */
  function wOf(n){ return n*SCALE; }

  function css(n){ return getComputedStyle(document.documentElement)
                     .getPropertyValue(n).trim(); }

  function draw(shown, ratioNow){
    var GOLD=css("--gold")||"#F09018", GOLDL=css("--gold-lt")||"#F7B948",
        CRIT=css("--crit-lt")||"#FF7A68", OK=css("--ok-lt")||"#5BD1AE",
        INK=css("--navy-ink")||"#0B1029", MUTE="#69739A";
    ctx.clearRect(0,0,W,H); ctx.fillStyle=INK; ctx.fillRect(0,0,W,H);

    var barY=PAD.t+38, barH=72;

    /* the capacity that exists */
    ctx.fillStyle="rgba(91,209,174,.13)";
    ctx.fillRect(PAD.l,barY,wOf(RESIDUAL),barH);
    ctx.strokeStyle=OK; ctx.lineWidth=2;
    ctx.strokeRect(PAD.l+1,barY+1,wOf(RESIDUAL)-2,barH-2);

    ctx.font="500 19px 'IBM Plex Mono', monospace"; ctx.textAlign="left";
    ctx.fillStyle=OK;
    ctx.fillText("available  4,900", PAD.l, barY-14);

    /* offers, stacked in counting order */
    var x=PAD.l, total=0;
    for(var i=0;i<shown;i++){
      var n=OFFERS[i], w=wOf(n);
      var over = (total+n) > RESIDUAL;
      ctx.fillStyle = over ? "rgba(255,122,104,.30)" : "rgba(246,247,251,.13)";
      ctx.fillRect(x+1.5,barY+9,w-3,barH-18);
      ctx.strokeStyle = over ? CRIT : "rgba(246,247,251,.34)";
      ctx.lineWidth=1.5;
      ctx.strokeRect(x+1.5,barY+9,w-3,barH-18);
      total+=n; x+=w;
    }

    /* the line where capacity runs out */
    ctx.save();
    ctx.strokeStyle=OK; ctx.lineWidth=2.5; ctx.setLineDash([7,6]);
    ctx.beginPath(); ctx.moveTo(PAD.l+wOf(RESIDUAL),barY-30);
    ctx.lineTo(PAD.l+wOf(RESIDUAL),barY+barH+34); ctx.stroke(); ctx.restore();

    /* what is offered so far */
    ctx.fillStyle = total>RESIDUAL ? CRIT : "#E4E8F5";
    ctx.textAlign="left";
    ctx.font="500 21px 'IBM Plex Mono', monospace";
    ctx.fillText("live offers  "+total.toLocaleString(), PAD.l, barY+barH+40);

    if(total>RESIDUAL){
      ctx.fillStyle=CRIT; ctx.textAlign="right";
      ctx.font="500 19px 'IBM Plex Mono', monospace";
      ctx.fillText("owed and not existing  "+(total-RESIDUAL).toLocaleString(),
                   PAD.l+PW, barY+barH+40);
    }

    /* the ratio, counting up */
    ctx.textAlign="right";
    ctx.font="500 52px 'IBM Plex Mono', monospace";
    ctx.fillStyle = ratioNow>=1 ? CRIT : "#E4E8F5";
    ctx.fillText(ratioNow.toFixed(2)+"\u00d7", PAD.l+PW, barY-46);
    ctx.font="500 17px 'IBM Plex Mono', monospace"; ctx.fillStyle=MUTE;
    ctx.fillText("offered to available", PAD.l+PW, barY-20);
  }

  var rows=[];
  EXCLUDED.forEach(function(e){
    var d=document.createElement("div"); d.className="mk-r";
    d.innerHTML="<b></b><span></span>";
    d.children[0].textContent="EXCLUDED \u00b7 "+e[0];
    d.children[1].textContent=e[1];
    xw.appendChild(d); rows.push(d);
  });

  var TERM="2 blocks \u00b7 10 live offers counted, 2 excluded \u00b7 no operator named";
  function finish(){
    draw(OFFERS.length, RATIO);
    rows.forEach(function(r){ r.className="mk-r on"; });
    if(st)st.textContent="1.96\u00d7";
    if(vd)vd.innerHTML='<b>If every live offer were signed, 4,700 accelerators '+
      'would be owed and not exist.</b> Each operator\u2019s own book is defensible. '+
      'The market\u2019s is not, and nobody holds it.';
    if(why)why.textContent=TERM;
  }

  var i=0,t=null,shownTotal=0;
  function step(){
    if(!vis(root)){ t=setTimeout(step,600); return; }
    i++;
    shownTotal+=OFFERS[i-1];
    draw(i, Math.min(RATIO, shownTotal/RESIDUAL));
    if(st)st.textContent="offer "+i+" of 10";
    if(why)why.textContent = shownTotal>RESIDUAL
      ? "offer "+i+" \u00b7 past the capacity that exists \u00b7 every book still balances"
      : "offer "+i+" \u00b7 within available capacity";
    if(i<OFFERS.length){ t=setTimeout(step,420); } else finish();
  }
  function go(){
    if(reduce){ finish(); return; }
    draw(0,0);
    if(st)st.textContent="counting";
    t=setTimeout(step,420);
  }
  onView(root,go,.2);
})();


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


/* ============================================================
   26 — THE CATEGORY FRAME: the register read in the market's
   own vocabulary. Rows come from platform.capabilities; the
   row the register does not answer is shown, not dropped.
   ============================================================ */
(function(){
  var rows=$("svcRows");if(!rows)return;
  var st=$("svcSt"),vd=$("svcVd"),why=$("svcWhy"),root=$("svcI");
  var S=[
    {k:"Multi-tenancy and governance",
     w:"Tenants hold quotas on partitioned GPUs \u2014 MIG, time-slicing or fractional \u2014 each with its own API server and etcd, and a VPC and subnet of its own, so separation sits below the policy layer rather than on top of it.",
     e:"Multi-tenancy and GPU partitioning \u00b7 Virtual cluster per tenant \u00b7 Tenant network segmentation",s:"BUILT"},
    {k:"Infrastructure orchestration",
     w:"Terraform, Helm and manifests emitted, planned and applied with a run record and a check that a second pass changes nothing. Bare metal, SLURM and virtual machines adjudicated alongside Kubernetes rather than beside it.",
     e:"Cluster provisioning and operation \u00b7 Estates that are not Kubernetes",s:"BUILT"},
    {k:"Self-service access",
     w:"Engineers request capacity from a catalog of shapes without filing a ticket, and the request is adjudicated against the quota tree rather than against whoever reads it first.",
     e:"Self-service developer portal \u00b7 Departments, projects, and what they deliver",s:"BUILT"},
    {k:"Packaging capacity as SKUs",
     w:"Published profiles and consumption modes, priced against rates that carry a term, with the isolation posture of each stated rather than implied.",
     e:"Offer stage \u00b7 published profiles, consumption modes, isolation posture",s:"BUILT"},
    {k:"Metering and billing",
     w:"Per-tenant consumption metered and priced, shown back or billed, and prepared for an external billing platform with what could not be sourced named rather than estimated.",
     e:"Cost showback and chargeback \u00b7 Reaching the system that issues the invoice",s:"BUILT"},
    {k:"Inference and serving",
     w:"Model versions registered and promoted, traffic reaching them through a managed endpoint, scaling with demand and to zero when there is none, with token routing against per-team budgets.",
     e:"Model catalog and endpoint promotion \u00b7 Endpoint autoscaling",s:"BUILT"},
    {k:"Notebooks and workbenches",
     w:"Not in the register. Governed notebook environments are a real line on every evaluation in this category and nothing here answers it, so it is listed rather than quietly left off the table.",
     e:"no capability answers this",s:"NOT BUILT",none:true}
  ];
  var h="";
  S.forEach(function(x){
    h+='<div class="svc-r'+(x.none?" none":"")+'"><span class="svc-k">'+x.k+'</span>'+
       '<span class="svc-w">'+x.w+'<i>'+x.e+'</i></span>'+
       '<span class="svc-s">'+x.s+'</span></div>';
  });
  rows.innerHTML=h;
  var R=rows.querySelectorAll(".svc-r"),t=[],run=false;
  function go(){
    if(run)return;run=true;t.forEach(clearTimeout);t=[];
    R.forEach(function(r){r.classList.remove("on");});
    st.textContent="reading";vd.textContent="\u2014";vd.className="vd";
    why.innerHTML="reading the register against the category's own list\u2026";
    S.forEach(function(x,i){
      t.push(setTimeout(function(){
        R[i].classList.add("on");
        why.innerHTML=x.k.toLowerCase()+" \u00b7 "+(x.none?"nothing answers it":"answered");
        if(i===S.length-1){
          vd.textContent="6 of 7 answered \u00b7 1 named as not built";
          vd.className="vd";
          why.innerHTML="a category a platform cannot answer is <span class=\"w\">listed, not dropped</span>\n"+
            "an evaluation finds the gap anyway, and finds it later, in front of the buyer";
          st.textContent="complete";run=false;
          if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},6400));
        }
      },reduce?0:300+i*620));
    });
  }
  onView(root,go,.2);
})();


/* ============================================================
   27 — THE FOUR LAYERS: what each one owns.
   The execution and physical rows name systems VYUHA emits to
   and reads from, not systems it contains.
   ============================================================ */
(function(){
  var rows=$("plnRows");if(!rows)return;
  var st=$("plnSt"),vd=$("plnVd"),why=$("plnWhy"),root=$("plnI");
  var L=[
    {k:"Demand and commercial intent",o:"what the business wants",
     w:"Workload requirements, service-level objectives, the capital that has been raised and the commitments already made to customers. Intent, not yet a decision.",
     t:["workload requirements","SLOs","capital and budget","customer commitments"]},
    {k:"VYUHA intelligence plane",o:"what is admissible",core:true,
     w:"Characterises the workload, sizes it against physics rather than preference, tests whether the capacity and the power chain can carry it, adjudicates the constraints in precedence order, and keeps the evidence behind each decision so it can be made again later.",
     t:["workload characterisation","physics-constrained sizing","capacity and power feasibility","constraint adjudication","economic optimisation","governance","provenance and evidence","continuous re-adjudication"]},
    {k:"Infrastructure execution",o:"what applies the decision",
     w:"The systems that turn an adjudicated placement into applied state. VYUHA emits to these and reads back from them. It replaces none of them.",
     t:["declarative blueprints","reconciliation","infrastructure as code","Kubernetes and OpenShift","GPU orchestration","scheduling","GitOps"]},
    {k:"Physical and operational",o:"where the power goes",
     w:"The layer that cannot be reconciled by trying again. A rack is where it is, a transformer carries what it carries, and an energization date arrives when it arrives.",
     t:["accelerators","compute","networking","storage","power and cooling","telemetry"]}
  ];
  var h="";
  L.forEach(function(x){
    var t=x.t.map(function(v){return "<span>"+v+"</span>";}).join("");
    h+='<div class="pln-r'+(x.core?" core":"")+'">'+
       '<div class="pln-h"><span class="pln-k">'+x.k+'</span><span class="pln-o">'+x.o+'</span></div>'+
       '<div class="pln-w">'+x.w+'</div><div class="pln-t">'+t+'</div></div>';
  });
  rows.innerHTML=h;
  var R=rows.querySelectorAll(".pln-r"),t=[],run=false;
  function go(){
    if(run)return;run=true;t.forEach(clearTimeout);t=[];
    R.forEach(function(r){r.classList.remove("on");});
    st.textContent="stacking";vd.textContent="\u2014";vd.className="vd";
    why.innerHTML="reading the stack downward\u2026";
    L.forEach(function(x,i){
      t.push(setTimeout(function(){
        R[i].classList.add("on");
        why.innerHTML=x.k.toLowerCase()+" \u00b7 "+x.o;
        if(i===L.length-1){
          vd.textContent="4 layers \u00b7 1 of them had no owner";
          vd.className="vd";
          why.innerHTML="the plane decides <span class=\"w\">what is admissible, achievable and worth doing</span>\n"+
            "and hands the survivors down to systems that already know how to apply them";
          st.textContent="complete";run=false;
          if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},6400));
        }
      },reduce?0:300+i*760));
    });
  }
  onView(root,go,.2);
})();

/* ============================================================
   28 — CONSTRAINT PRECEDENCE: which argument wins.
   Five classes and their glosses are the engine's own. The
   comparison is made through the engine, never by reading the
   numbers: two modules number this ladder in opposite
   directions and a finding moved between them would invert it.
   ============================================================ */
(function(){
  var rows=$("admRows");if(!rows)return;
  var st=$("admSt"),vd=$("admVd"),why=$("admWhy"),root=$("admI");
  var P=[
    {n:"1",cls:"LEGALITY",w:"jurisdiction, regulatory admissibility"},
    {n:"2",cls:"PHYSICS",w:"memory, throughput, SLO feasibility"},
    {n:"3",cls:"DELIVERABILITY",w:"energization, capacity, lead time"},
    {n:"4",cls:"ECONOMICS",w:"TCO, unit economics, option value"},
    {n:"5",cls:"PREFERENCE",w:"carbon, vendor preference, tidiness"}
  ];
  var h="";
  P.forEach(function(x){
    h+='<div class="adm-r"><span class="adm-n">'+x.n+'</span>'+
       '<span class="adm-k">'+x.cls+'</span>'+
       '<span class="adm-w">'+x.w+'</span>'+
       '<span class="adm-b"></span></div>';
  });
  rows.innerHTML=h;
  var R=rows.querySelectorAll(".adm-r"),t=[],run=false;
  function go(){
    if(run)return;run=true;t.forEach(clearTimeout);t=[];
    R.forEach(function(r){r.classList.remove("on");r.querySelector(".adm-b").style.width="0";});
    st.textContent="ordering";vd.textContent="\u2014";vd.className="vd";
    why.innerHTML="strongest class first\u2026";
    P.forEach(function(x,i){
      t.push(setTimeout(function(){
        R[i].classList.add("on");
        R[i].querySelector(".adm-b").style.width=((P.length-i)/P.length*100).toFixed(0)+"%";
        why.innerHTML=x.cls.toLowerCase()+" \u00b7 "+x.w;
        if(i===P.length-1){
          vd.textContent="LEGALITY > PHYSICS > DELIVERABILITY > ECONOMICS > PREFERENCE";
          vd.className="vd";
          why.innerHTML="a ladder, <span class=\"w\">not a weighting</span>\n"+
            "no cost saving is large enough to outvote a jurisdictional constraint";
          st.textContent="complete";run=false;
          if(!reduce)t.push(setTimeout(function(){if(vis(root))go();else run=false;},6000));
        }
      },reduce?0:300+i*560));
    });
  }
  onView(root,go,.2);
})();
})();

