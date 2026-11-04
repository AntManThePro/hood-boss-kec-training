
const APPS = [
  {id:"academy",name:"Hood Boss Academy",label:"TECH - TRAINING",host:"Netlify",kind:"app",aud:"tech",url:"https://hbacademy.netlify.app/",blurb:"The class. Start there."},
  {id:"playbook",name:"Field Tech Playbook",label:"TECH - ON THE JOB",host:"Netlify",kind:"app",aud:"tech",url:"https://hb-field-playbook.netlify.app/",blurb:"Field checkboxes. Tap the boxes as you shoot."},
  {id:"mtpguide",name:"MyTechPix Guide",label:"TECH - PHOTOS",host:"Netlify",kind:"app",aud:"tech",url:"https://mytechpix-guide-for-techs.netlify.app/",blurb:"How to shoot Blue / Green / Red on the phone"},
  {id:"q10",name:"HB-Q10 Field Proof",label:"TECH - STANDARD",host:"Netlify",kind:"app",aud:"tech",url:"https://hb-cect-orientation.netlify.app/",blurb:"What the photos have to prove"},
  {id:"safety",name:"KEC Safety Meeting",label:"TECH - SAFETY",host:"Netlify",kind:"app",aud:"tech",url:"https://hood-boss-monthly-meeting.netlify.app/",blurb:"General safety meeting plate"},
  {id:"mtp",name:"My Tech Pix app",label:"TECH - PLATFORM",host:"Company",kind:"ref",aud:"tech",url:"https://mytechpix.com/kec-app/",blurb:"Live photo portal used on jobs"},
  {id:"fp",name:"FieldPulse",label:"TECH - PLATFORM",host:"Company",kind:"ref",aud:"tech",url:"https://www.fieldpulse.com/",blurb:"Work orders and checkout"},
  {id:"nfpa",name:"NFPA 96",label:"TECH - CODE",host:"Official",kind:"off",aud:"tech",url:"https://www.nfpa.org/product/nfpa-96-standard/p0096code",blurb:"Ventilation control standard"},
  {id:"osha",name:"OSHA",label:"TECH - SAFETY",host:"Official",kind:"off",aud:"tech",url:"https://www.osha.gov/",blurb:"Ladder, PPE, electrical baseline"},
];
const APP_BY = Object.fromEntries(APPS.map(a=>[a.id,a]));
// Technician site only. Manager tools are intentionally not listed here:
// a public file cannot gate them, and manager sites need their own sign-in
// before their links are shared again, privately.
function visibleApps(){ return APPS.slice(); }
function allowedId(id){ return !!APP_BY[id]; }
const MODULE_APPS = {
  orientation:["academy","q10","nfpa"], shop:["playbook","safety","osha"], arrival:["playbook","mtpguide","mtp","academy"],
  cleaning:["playbook","academy"], "fan-roof":["playbook","osha"], mytechpix:["playbook","mtpguide","mtp","q10"],
  deficiencies:["playbook","mtp"], closeout:["playbook","fp","mtp"], quiz:["academy","q10"], signoff:["academy"],
  "route-ownership":["playbook","fp"], "advanced-readiness":["playbook"], "system-cleaning":["playbook","academy"],
  "roof-special":["playbook","osha"], "proof-discipline":["mtp","playbook","q10"], "callback-prevention":["playbook","mtp"],
  "field-judgment":["playbook","osha"], "self-audit":["playbook","mtp"], "route-plan":["playbook"],
  "lead-readiness":["playbook","osha"], "site-brief":["playbook","mtp"], "crew-control":["playbook"],
  "quality-gates":["playbook","mtp"], "lead-docs":["mtp","fp"], "lead-escalation":["playbook"], operations:["fp"],
  "qa-intake":["mtp","q10"], "photo-audit":["playbook","mtp","q10"], "cleaning-audit":["playbook","academy"],
  "deficiency-audit":["playbook","mtp"], "property-safety":["osha","playbook"], integrity:["q10","mtp"],
  scoring:["q10"], "qa-coaching":["academy"], "field-validation":["academy","playbook"]
};
const PATH_APPS = { "new-tech":["academy","playbook","mtpguide"], "experienced-tech":["playbook","mtp"], "team-lead":["playbook","mtp"], "qa-inspector":["playbook","mtp","q10"] };
const SECTION_HINTS = [
  {re:/photo|mytechpix|blue|green|red|gallery|evidence/i, ids:["playbook","mtp"]},
  {re:/deficien|access panel/i, ids:["playbook","mtp"]},
  {re:/fan|roof|ladder|hinge/i, ids:["playbook","osha"]},
  {re:/quiz|sign-off|sign off|knowledge/i, ids:["academy"]},
  {re:/score|pass \/ fail|automatic fail/i, ids:["q10"]},
  {re:/fieldpulse|revenue|checkout/i, ids:["fp"]}
];
function appChip(id){
  const a=APP_BY[id]; if(!a || !allowedId(id)) return "";
  const cls=a.kind==="ref"?"ref":a.kind==="off"?"off":"";
  return '<a class="chip '+cls+'" href="'+esc(a.url)+'" target="_blank" rel="noopener noreferrer"><i class="dot"></i>'+esc(a.name)+'</a>';
}
function relatedHTML(mid){
  let ids=[...new Set([...(MODULE_APPS[mid]||[]), ...(PATH_APPS[activePath]||[])])];
  ids=ids.filter(allowedId);
  if(!ids.length) return "";
  const mine=ids.filter(id=>APP_BY[id]&&APP_BY[id].kind==="app");
  const refs=ids.filter(id=>APP_BY[id]&&APP_BY[id].kind!=="app");
  return '<div class="rel"><div class="rel-label">'+"TECH TOOLS"+'</div>'+mine.map(appChip).join("")+(refs.length?'<div class="rel-label">JOB PLATFORM / STANDARD</div>':'')+refs.map(appChip).join("")+'</div>';
}
function sectionHintHTML(title){
  const ids=[];
  SECTION_HINTS.forEach(h=>{ if(h.re.test(title||"")) h.ids.forEach(id=>{if(!ids.includes(id) && allowedId(id)) ids.push(id)}) });
  if(!ids.length) return "";
  return '<div class="sec-links">'+ids.slice(0,4).map(appChip).join("")+'</div>';
}
function renderAppDrop(){
  const host=document.getElementById("appList");
  if(!host) return;
  const groups=[["TECH APPS","app","tech"],["JOB PLATFORMS","ref"],["STANDARDS","off"]];
  host.innerHTML=groups.map(([label,kind,aud])=>{
    const items=visibleApps().filter(a=>a.kind===kind && (!aud || a.aud===aud));
    if(!items.length) return "";
    return '<div class="dd-group">'+label+'</div>'+items.map(a=>'<a class="dd-item" data-filter="'+esc(a.name+' '+a.blurb)+'" href="'+esc(a.url)+'" target="_blank" rel="noopener noreferrer"><strong>'+esc(a.name)+'</strong><small>'+esc(a.label||'')+' - '+esc(a.blurb)+'</small></a>').join("");
  }).join("");
}
function renderHeroHub(){
  const host=document.getElementById("heroHub");
  if(!host) return;
  const featured=["academy","playbook","mtpguide","safety"];
  host.innerHTML=featured.filter(id=>APP_BY[id] && allowedId(id)).map(id=>{
    const a=APP_BY[id];
    return '<a href="'+esc(a.url)+'" target="_blank" rel="noopener noreferrer"><b>'+esc(a.name)+'</b><span>'+esc(a.blurb)+'</span></a>';
  }).join("");
}
function copyStack(){
  const rows=visibleApps().map(a=>a.label+'\t'+a.name+'\t'+a.host+'\t'+a.url);
  const text=["LABEL\tNAME\tHOST\tURL"].concat(rows).join("\n");
  const done=function(){ closeMenus(); toast("Tool URLs copied"); };
  if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(done).catch(function(){fallbackCopy(text,done);}); }
  else fallbackCopy(text,done);
}
function fallbackCopy(text,done){ const ta=document.createElement("textarea"); ta.value=text; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy")}catch(_){} ta.remove(); done(); }
function renderAll(){
  renderPathDrop(); renderModuleDrop(); renderModulesNav(); renderMain(); updateStats(); renderAppDrop(); renderHeroHub();
  const side=document.querySelector(".sidebar");
  if(side && matchMedia("(max-width:980px)").matches && !side.dataset.ready){
    side.classList.add("rail-shut"); side.dataset.ready="1";
    const b=document.getElementById("railToggle"); if(b) b.textContent="Modules";
  }
}
function bootFX(){
  const c=document.getElementById("fx"); if(!c || !c.getContext) return;
  const x=c.getContext("2d");
  const pts=Array.from({length:48},function(){return {x:Math.random(),y:Math.random(),v:(.15+Math.random()*.35)*.0004,a:Math.random()*Math.PI*2};});
  function resize(){c.width=innerWidth;c.height=innerHeight}
  addEventListener("resize",resize,{passive:true}); resize();
  (function loop(){ x.clearRect(0,0,c.width,c.height); pts.forEach(function(p){ p.a+=0.002; p.x=(p.x+Math.cos(p.a)*p.v+1)%1; p.y=(p.y+Math.sin(p.a)*p.v+1)%1; x.fillStyle="rgba(0,255,135,.22)"; x.fillRect(p.x*c.width,p.y*c.height,1.4,1.4); }); requestAnimationFrame(loop); })();
}
document.addEventListener("click",function(e){ if(!e.target.closest || !e.target.closest(".dd")) closeMenus(); });
document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeMenus(); });
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",function(){renderAll();bootFX();},{once:true});
else {renderAll();bootFX();}
