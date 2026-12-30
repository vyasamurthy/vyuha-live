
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
