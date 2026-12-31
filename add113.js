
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
