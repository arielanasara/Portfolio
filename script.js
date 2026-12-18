const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
// theme
$("#theme").onclick=()=>{const d=document.documentElement,l=getComputedStyle(d).colorScheme==="light";d.dataset.theme=l?"dark":"light";col()};
// hero title split
$("#name").innerHTML=[..."Ariel Raka"].map((c,i)=>c===" "?" ":`<span class="l ${i>5?"it":""}" style="--i:${i}" aria-hidden="true">${c}</span>`).join("");
// marquee
const kw=["Plant genetics","Seed technology","Sustainable agriculture","Photography","Digital editing"];
$("#mq").innerHTML=(kw.map(k=>k+"<b>✦</b>").join("")).repeat(4);
// competitions
const C=[["Gadjah Mada Agro Expo","3rd Place","Designed and developed ‘Go-Block’, an innovative construction block made from recycled palm bunches.","cert1.pdf"],["Academy Business Plan","Top 12 Finalist","Developed an interactive and user-friendly financial management application.","cert2.pdf"],["Agriculture Kadiri Islamic University Competition","2nd Runner-Up","Designed ‘WAVY’, an automated and monitored screenhouse control system.","cert3.pdf"],["IDEAS UGM batch 11","Finalist","Developed ‘RubberLink’, a blockchain-based transaction software for rubber trading.","cert4.pdf"]];
const acc=$("#acc");
acc.innerHTML=C.map((c,i)=>`<button class="card ${i?"":"open"}" aria-expanded="${!i}" data-pdf="${c[3]}" data-t="${c[0]}"><div><div class="n">0${i+1}</div></div><div><div class="aw">${c[1]}</div><h3>${c[0]}</h3><p class="more">${c[2]}<br><span class="vc">View certificate ↗</span></p></div></button>`).join("");
$$(".card").forEach(b=>{const o=()=>$$(".card").forEach(x=>{x.classList.toggle("open",x===b);x.setAttribute("aria-expanded",x===b)});b.onclick=()=>b.classList.contains("open")?openCert(b.dataset.pdf,b.dataset.t):o();b.onmouseenter=()=>matchMedia("(hover:hover)").matches&&o()});
// tabs
$$(".tabs button").forEach(b=>b.onclick=()=>{$$(".tabs button").forEach(x=>x.setAttribute("aria-selected",x===b));$$(".tile").forEach(t=>t.classList.toggle("hide",b.dataset.f!=="all"&&t.dataset.c!==b.dataset.f))});
// copy
$$("[data-copy]").forEach(b=>b.onclick=async()=>{const s=$("small",b),t=s.textContent;try{await navigator.clipboard.writeText(b.dataset.copy);s.textContent="Copied ✓"}catch(e){s.textContent=b.dataset.copy}setTimeout(()=>s.textContent=t,1800)});
// reveal, counters, nav highlight
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");io.unobserve(e.target);$$("[data-n]",e.target).forEach(n=>{const to=+n.dataset.n;let v=0;const t=setInterval(()=>{n.textContent=++v;if(v>=to)clearInterval(t)},rm?1:200)})}),{threshold:.15});
$$(".rv").forEach((e,i)=>{e.style.setProperty("--d",(i%4)*.08+"s");io.observe(e)});
const so=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&$$("#links a").forEach(a=>a.classList.toggle("on",a.hash==="#"+e.target.id))),{rootMargin:"-45% 0px -50% 0px"});
$$("section").forEach(s=>so.observe(s));
// progress + glow
addEventListener("scroll",()=>$("#bar").style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)})`,{passive:true});
if(matchMedia("(hover:hover)").matches)addEventListener("pointermove",e=>$("#glow").style.transform=`translate(${e.clientX}px,${e.clientY}px)`);
// tilt
if(!rm)$$(".tilt").forEach(t=>{t.onpointermove=e=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg) scale(1.02)`};t.onpointerleave=()=>t.style.transform=""});
// seed particles: drift, attracted to pointer, link when close
const cv=$("#cv"),g=cv.getContext("2d");let W,H,P=[],m={x:-999,y:-999},ac="#c6f432";
const col=()=>setTimeout(()=>ac=getComputedStyle(document.documentElement).getPropertyValue("--acc").trim(),50);col();
const fit=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(80,W/14|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:Math.random()*2+1}))};
fit();addEventListener("resize",fit);
$("#hero").addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});
(function loop(){g.clearRect(0,0,W,H);g.fillStyle=g.strokeStyle=ac;
for(const p of P){const dx=m.x-p.x,dy=m.y-p.y,d=Math.hypot(dx,dy);if(d<200&&!rm){p.vx+=dx/d*.02;p.vy+=dy/d*.02}
p.vx*=.99;p.vy*=.99;p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H;
g.globalAlpha=.7;g.beginPath();g.ellipse(p.x,p.y,p.r*1.6,p.r,Math.atan2(p.vy,p.vx),0,7);g.fill();
for(const q of P){const l=Math.hypot(p.x-q.x,p.y-q.y);if(l<110){g.globalAlpha=(1-l/110)*.25;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}}}
if(!rm||!loop.d){loop.d=1;requestAnimationFrame(loop)}})();
// videography: Google Drive video in a pop-up
const VID="https://drive.google.com/file/d/1R_HEkiOWSBrtgjZ_ZLfXjHktC9hjNj_z/view?usp=sharing";
const vm=$("#vidm"),vf=$("#vidf"),vtile=$("#vidTile");let vfocus;
const openVid=()=>{vfocus=document.activeElement;vf.src=`https://drive.google.com/file/d/${VID}/preview`;vm.classList.add("open");document.body.style.overflow="hidden";$(".cvm-x",vm).focus()};
const closeVid=()=>{vm.classList.remove("open");document.body.style.overflow="";setTimeout(()=>vf.src="about:blank",800);vfocus&&vfocus.focus()};
vtile.addEventListener("click",openVid);
vtile.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openVid()}});
$(".cvm-x",vm).onclick=closeVid;
vm.addEventListener("click",e=>{if(e.target===vm||e.target.classList.contains("cvm-bg"))closeVid()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&vm.classList.contains("open"))closeVid()});
// CV viewer
const cvm=$("#cvm"),cvb=$("#cvBtn"),cvx=$(".cvm-x");
const openCV=()=>{cvm.classList.add("open");document.body.style.overflow="hidden";cvx.focus()};
const closeCV=()=>{cvm.classList.remove("open");document.body.style.overflow="";cvb.focus()};
cvb.onclick=openCV;
cvx.onclick=closeCV;
cvm.addEventListener("click",e=>{if(e.target===cvm||e.target.classList.contains("cvm-bg"))closeCV()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&cvm.classList.contains("open"))closeCV()});
// hover sound: plays when the cursor touches a link, button, card or tile
const snd=new Audio("cursor_sound.mp3");snd.volume=.4;snd.preload="auto";
const HOV="a,button,.card,.tile";
let lastEl=null;
addEventListener("pointerover",e=>{
  if(e.pointerType!=="mouse")return;
  const t=e.target.closest(HOV);
  if(!t||t===lastEl)return;
  lastEl=t;
  snd.currentTime=0;snd.play().catch(()=>{});
});
addEventListener("pointerout",e=>{if(!lastEl?.contains(e.relatedTarget))lastEl=null});
// certificate viewer
const cm=$("#certm"),cf=$("#certf"),ca=$("#certa");let lastFocus;
const openCert=(f,t)=>{lastFocus=document.activeElement;cf.src=f+"#toolbar=0&navpanes=0";cf.title=t;ca.href=f;cm.classList.add("open");document.body.style.overflow="hidden";$(".cvm-x",cm).focus()};
const closeCert=()=>{cm.classList.remove("open");document.body.style.overflow="";setTimeout(()=>cf.src="about:blank",800);lastFocus&&lastFocus.focus()};
$(".cvm-x",cm).onclick=closeCert;
cm.addEventListener("click",e=>{if(e.target===cm||e.target.classList.contains("cvm-bg"))closeCert()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&cm.classList.contains("open"))closeCert()});
// academic projects (cards and preview are built from this list)
const GH="https://github.com/tidaktauaku17-svg/";
const D=[["Tomato",25,90,3,59],["Potato",58,149,5,118],["Pepper",38,171,3,185],["S. pennellii",21,68,2,49],["N. attenuata",24,51,3,58]]; // name, TNL, CNL, RNL, Other
const tot=d=>d[1]+d[2]+d[3]+d[4],mxT=Math.max(...D.map(tot)),CL=["var(--mut)","#7cc4ff","#ff7a59","var(--acc)"];
const TMR=[["TM ≥ 0.5",98.5],["TM ≥ 0.7",95.6],["TM ≥ 0.8",76.3],["TM ≥ 0.9",26.4]];
const PJ=[
{tag:"Computational · public data only",repo:"nlr-project",
 title:"Evolution of the NLR disease-resistance gene family in Solanaceae",
 desc:"How has the NLR gene family expanded or contracted across tomato, potato, pepper, a wild tomato relative and a wild tobacco, and which subfamilies drive the differences? Built from NCBI RefSeq data, with no wet lab work.",
 chips:["HMMER","MAFFT","FastTree","OrthoFinder","Snakemake"],
 viz:()=>`<div class="bars">${D.map((d,i)=>`<button class="bar" data-i="${i}" aria-label="${d[0]}: ${tot(d)} NB-ARC proteins"><span class="stack" style="--i:${i};height:${tot(d)/mxT*100}%">${[d[4],d[3],d[1],d[2]].map((v,k)=>`<i style="flex:${v} 1 0;background:${CL[k]}"></i>`).join("")}</span></button>`).join("")}</div><div class="names">${D.map(d=>`<span>${d[0]}</span>`).join("")}</div><p class="read">Hover a bar to see the counts.</p><div class="lg"><span style="--c:var(--acc)">CNL</span><span style="--c:#ff7a59">TNL</span><span style="--c:#7cc4ff">RNL</span><span style="--c:var(--mut)">Other</span></div>`,
 q:"A comparison of NLR (NB-ARC-containing) genes across five Solanaceae species, using only public NCBI RefSeq data.",
 stats:[["5","Solanaceae species"],["1,180","NB-ARC proteins found"],["72%","of potato NLRs in clusters"]],
 finds:["CNLs outnumber TNLs in every species.","A few large orthogroups drive much of the variation. Two pepper-biased orthogroups hold 54 and 48 pepper NLRs, against 2 to 9 in the other species.","Potato has the highest clustering (72%) and the largest cluster, with 15 NLRs."],
 steps:["Retrieve proteomes and annotations from NCBI Datasets, longest isoform per gene","Find NLRs with HMMER and the Pfam NB-ARC model","Classify as TNL, CNL, RNL or Other using TIR, Rx_N and RPW8 models","Align NB-ARC regions with MAFFT and trimAl, build a tree with FastTree","Group genes into orthogroups with OrthoFinder","Detect clusters: NLRs within 200 kb of each other"],
 figs:[["Counts","counts.png","NB-ARC proteins per species and class"],["Orthogroups","heatmap.png","Top orthogroups: NLR counts per species"],["NB-ARC tree","tree.png","NB-ARC phylogeny built with FastTree and displayed in iTOL"]],
 limits:"These are first-pass candidates. Counts depend on each genome’s annotation, and tomato and potato come out lower than published surveys. The README lists all limitations.",
 repro:"git clone https://github.com/tidaktauaku17-svg/nlr-project.git\ncd nlr-project\nconda env create -f environment.yml\nconda activate nlr\nsnakemake -s workflow/Snakefile --cores 4 --rerun-triggers mtime"},
{tag:"Computational · predicted structures · public data only",repo:"nlrstruck",
 title:"Structure-based comparison of NLR proteins in Solanaceae",
 desc:"Do NLR immune receptors share a fold even when their sequences differ? A family-wide comparison of AlphaFold-predicted NB-ARC structures from tomato, potato, pepper and tobacco, using Foldseek and set against a sequence tree.",
 chips:["AlphaFold","Foldseek","HMMER","MAFFT","Python"],
 viz:()=>`<p class="vt">Share of protein pairs with a similar NB-ARC fold</p><div class="hb">${TMR.map((r,i)=>`<div class="hrow" style="--i:${i}"><span>${r[0]}</span><div><i style="--w:${r[1]}%"></i></div><b>${r[1]}%</b></div>`).join("")}</div><p class="read">1,166 NB-ARC cores, all pairs compared with Foldseek. Median TM-score 0.85.</p>`,
 q:"Do NLR immune receptors from Solanaceae share a fold even when their sequences differ, and does structure group them differently from a sequence tree?",
 stats:[["1,166","NB-ARC cores analysed"],["76%","of pairs with TM ≥ 0.8"],["0.71","structure vs tree distance (Spearman)"]],
 finds:["H1, supported: the NB-ARC core fold is conserved. 95.6% of pairs have TM ≥ 0.7, and species are mixed within the large clusters.","H2, consistent: the N-terminal (median TM 0.70) and ARC/LRR regions (0.74) vary more than the NB-ARC core of the same pairs (0.89 and 0.88).","H3, not supported: structure largely follows sequence at the clade level. Structural distance tracks distance on the sequence tree, but the two disagree at fine resolution."],
 steps:["Fetch NB-ARC (Pfam PF00931) proteins from UniProt for tomato, potato, pepper and tobacco","Download AlphaFold models and keep the confident ones (pLDDT of at least 70)","Trim each structure to the NB-ARC core with HMMER","Compare every pair with Foldseek and score the folds with TM-score","Cluster by structure and compare with a MAFFT and FastTree sequence tree","Test the N-terminal and ARC/LRR regions separately"],
 figs:[["TM-score matrix","Tm clustermap.png","Pairwise TM-score matrix of the 1,166 NB-ARC cores, clustered by average linkage"],["Structure vs sequence","Tm vs identity.png","TM-score against sequence identity inside the structural alignment"],["Structure vs tree","Struct vs tree.png","Structural distance (1 - TM) against distance on the NB-ARC core tree"]],
 limits:"These are predicted single-chain structures, so nothing here says anything about function, activation or resistance. AlphaFold predictions are derived from sequence, so structure and sequence are not independent measures. The README lists all limitations.",
 repro:"conda env create -f environment.yml\nconda activate nlrstruct\n# then run the scripts in numeric order"}];

$("#pjList").innerHTML=PJ.map((p,i)=>`<div class="pj rv${i%2?" alt":""}" data-i="${i}"><div><span class="tag">${p.tag}</span><h3>${p.title}</h3><p>${p.desc}</p><div class="chips">${p.chips.map(c=>`<span>${c}</span>`).join("")}</div><div class="pj-a"><button class="btn p">Preview project</button><a class="btn" href="${GH+p.repo}" target="_blank" rel="noopener">GitHub ↗</a></div></div><div>${p.viz()}</div></div>`).join("");
$$("#pjList .rv").forEach((e,i)=>{e.style.setProperty("--d",i*.1+"s");io.observe(e)});

const showBar=b=>{const d=D[+b.dataset.i];b.closest(".pj").querySelector(".read").textContent=`${d[0]}: ${tot(d)} NB-ARC proteins. CNL ${d[2]}, TNL ${d[1]}, RNL ${d[3]}, Other ${d[4]}.`};
$("#pjList").addEventListener("pointerover",e=>{const b=e.target.closest(".bar");b&&showBar(b)});
$("#pjList").addEventListener("focusin",e=>{const b=e.target.closest(".bar");b&&showBar(b)});

const pm=$("#pjm");let pjFocus;
const openPj=i=>{const p=PJ[i];pjFocus=document.activeElement;
 $("#pjBody").innerHTML=`<span class="tag">${p.tag}</span><h3>${p.title}</h3><p>${p.q}</p><div class="stats">${p.stats.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div><h4>Key findings</h4><ul class="kf">${p.finds.map(f=>`<li>${f}</li>`).join("")}</ul><h4>Pipeline</h4><ol class="steps">${p.steps.map((s,k)=>`<li><b>0${k+1}</b>${s}</li>`).join("")}</ol><h4>Figures</h4><div class="ft">${p.figs.map((f,k)=>`<button aria-selected="${!k}" data-k="${k}">${f[0]}</button>`).join("")}</div><img id="pjImg" class="pjimg" src="${p.figs[0][1]}" alt="${p.figs[0][2]}"><p class="cap" id="pjCap">${p.figs[0][2]}</p><h4>Honest limits</h4><p>${p.limits}</p><h4>Reproduce</h4><pre class="rd">${p.repro}</pre>`;
 $$(".ft button",pm).forEach(b=>b.onclick=()=>{$$(".ft button",pm).forEach(x=>x.setAttribute("aria-selected",x===b));const f=p.figs[+b.dataset.k];$("#pjImg").src=f[1];$("#pjImg").alt=f[2];$("#pjCap").textContent=f[2]});
 $("#pjGit").href=GH+p.repo;pm.scrollTop=0;pm.classList.add("open");document.body.style.overflow="hidden";$(".cvm-x",pm).focus()};
const closePj=()=>{pm.classList.remove("open");document.body.style.overflow="";pjFocus&&pjFocus.focus()};
$("#pjList").addEventListener("click",e=>{const c=e.target.closest(".pj");if(c&&!e.target.closest("a,.bar"))openPj(+c.dataset.i)});
$(".cvm-x",pm).onclick=closePj;
pm.addEventListener("click",e=>{if(e.target===pm||e.target.classList.contains("cvm-bg"))closePj()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&pm.classList.contains("open"))closePj()});
// skills
const SK=[
["Adobe After Effects","Motion graphics","video","aftereffect.jpg"],
["Adobe Premiere Pro","Video editing","video","premiere.png"],
["CapCut","Video editing","video","capcut.png"],
["Adobe Lightroom","Photo editing","photo","lightroom.png"],
["Canva","Graphic design","design","canva.png"],
["Microsoft Excel","Data and spreadsheets","code","excel.png"],
["VS Code","Coding","code","vscode.png"],
["Python","Programming","code","python.png"]];
$("#skGrid").innerHTML=SK.map(s=>`<div class="sk rv" data-c="${s[2]}"><img src="${s[3]}" alt="${s[0]} logo"><div><b>${s[0]}</b><small>${s[1]}</small></div></div>`).join("");
$$("#skGrid .rv").forEach((e,i)=>{e.style.setProperty("--d",(i%4)*.08+"s");io.observe(e)});
$$("#skGrid .sk").forEach(c=>c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}));
$$(".ft.sf button").forEach(b=>b.onclick=()=>{$$(".ft.sf button").forEach(x=>x.setAttribute("aria-selected",x===b));$$(".sk").forEach(c=>c.classList.toggle("hide",b.dataset.f!=="all"&&c.dataset.c!==b.dataset.f))});