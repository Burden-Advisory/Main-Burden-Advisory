{

const $=i=>document.getElementById(i);
/* ---------- paperwork ---------- */
const L=(n,y=8,g=24)=>Array.from({length:n},(_,k)=>`<path d="M0 ${y+k*g}h${[252,226,244,190,236,150][k%6]}"/>`).join('');
const T=y=>`<path d="M1 ${y}h250v132H1zM1 ${y+33}h250M1 ${y+66}h250M1 ${y+99}h250M96 ${y}v132M176 ${y}v132"/>`;
const art={
 lines:L(11),table:L(3)+T(88)+L(2,248),
 plan:'<path stroke-width="5" d="M4 4h244v176H4zM104 4v70M104 112v68M104 112h60M196 112h52"/><path d="M104 74a38 38 0 0 1 38 38M4 200h244M4 194v12M248 194v12"/>'+L(2,238),
 chart:L(2)+'<path d="M2 60v140h248"/><path stroke-width="22" d="M36 200v-46M82 200v-78M128 200v-58M174 200v-104M220 200v-122"/>'+L(2,236),
 sign:L(7)+'<path d="M0 262h140"/><path stroke-width="4" d="M8 250c20-44 32-40 24-8s20-34 30-20-4 26 14 10 22-10 44-6"/>',
 form:'<path d="M1 1h250v44H1zM1 58h118v44H1zM133 58h118v44H133zM1 115h250v84H1zM1 214h20v20H1zM1 248h20v20H1z"/><path d="M34 224h150M34 258h110"/>'};
const docs=[['Invoice','table'],['Drawing submittal','plan'],['Policy renewal','form'],['Meeting notes','lines'],['Proposal','sign'],['Timesheet','table'],['Portfolio review','chart'],['Request for proposal','lines'],['Certificate','sign'],['Change order','plan'],['Budget','chart'],['Client request','form']];
const N=docs.length,F=N-1,stage=$('stage'),lc=['#8d949b','#b39a62','#ece8df'];
stage.insertAdjacentHTML('beforeend',docs.map(([t,a],i)=>`<div class="sheet" aria-hidden="true"><i style="background:${lc[i%3]}"></i><div><strong>${t}</strong><svg viewBox="0 0 252 282" fill="none" stroke="#101315" stroke-width="2.5" stroke-opacity=".62">${art[a]}</svg></div>${i==F?'<em style="left:46px;top:98px;transform:rotate(-4deg)">retyped from email</em><em style="left:60px;top:214px;transform:rotate(3deg)">which version<br>is this??</em><em style="left:128px;top:318px;transform:rotate(-6deg)">ask again Fri</em><div class="ok" style="inset:auto 22px 18px;padding:12px 0 0">Signed off and handed over</div>':''}</div>`).join('')
 +['Microsoft 365','Automation','AI, with oversight'].map(t=>`<div class="lane">${t}</div>`).join(''));
const S=[...stage.querySelectorAll('.sheet')],tint=S.map(s=>s.firstChild),lanes=[...stage.querySelectorAll('.lane')],caps=[...stage.querySelectorAll('.cap')],ems=[...stage.querySelectorAll('em')],ok=stage.querySelector('.ok'),still=matchMedia('(prefers-reduced-motion:reduce)');
/* x,y as a share of the picture area, tilt z/x/y, size */
const mess=[[-.62,-.7,-24,20,-28,.8],[.1,-.86,14,-24,18,.74],[.74,-.74,-12,18,30,.9],[-.86,.02,18,-12,34,.86],[.92,.0,22,14,-32,1],[-.3,-.24,-9,26,10,.96],[.42,-.2,28,-18,-14,.92],[-.7,.72,-16,-22,20,1.1],[.72,.76,-26,20,-16,1.12],[.04,.86,10,24,12,1],[-.16,.4,34,-14,-20,.98],[.3,.34,-11,10,14,1.14]];
let K=[],lanePos=[];
function plan(){
 const W=stage.clientWidth,H=stage.clientHeight,m=W<=760;
 // on phones the picture starts below the longest caption so text never sits on the paper
 const top=m?Math.min(H*.66,Math.max(...caps.map(c=>c.offsetTop+c.offsetHeight))+28):0;
 const A=m?{x:W/2,y:(top+H)/2,w:W-24,h:H-top-10}:{x:W*.7,y:H*.54,w:Math.min(W*.54,860),h:H*.8};
 const s0=Math.min(A.w*.3/300,A.h*.36/390)*(m?1.05:1.15);
 const s1=Math.min(1,A.h*.94/390,A.w*.8/300);
 const cw=A.w/4,ch=A.h/3,s2=Math.min(cw*.88/300,ch*.92/390);
 const lw=A.w/3,s3=Math.min(lw*.9/300,A.h*.6/390),dy=(A.h*.88-390*s3)/3,y0=A.y-A.h*.4+195*s3;
 const s4=Math.min(.92,A.w*.56/300,A.h*.62/390);
 // keep the opening pile to the right of the headline (desktop)
 const L=m?0:caps[0].offsetLeft+caps[0].offsetWidth+24+190*s0;
 const R=Math.max(L+80,W-70),px=q=>m?A.x+q*A.w*.54:(L+R)/2+q*(R-L)/2;
 lanePos=[0,1,2].map(k=>[A.x+(k-1)*lw,A.y-A.h*.4-(m?14:20),lw-8]);
 K=docs.map((_,i)=>{const q=mess[i],r=(i/4|0),c=i%4;return[
  [px(q[0]),A.y+q[1]*A.h*.52,q[2],q[3],q[4],s0*q[5],0],
  i==F?[A.x,A.y,-3,0,0,s1,0]:[m?A.x+q[0]*A.w*.72:Math.max(L,A.x+q[0]*A.w*.72),A.y+q[1]*A.h*.74,q[2]*1.5,q[3],q[4],s0*q[5]*.9,0],
  [A.x+(c-1.5)*cw,A.y+(r-1)*ch,0,0,0,s2,0],
  [A.x+(i%3-1)*lw,y0+(i/3|0)*dy,0,0,0,s3,0],
  [A.x,A.y+A.h*.13,-36,56,0,s4,i*(m?13:20)]]});
}
const cl=x=>x<0?0:x>1?1:x,ease=x=>x*x*x*(x*(x*6-15)+10);
let cur=0,want=0,raf=0;
function draw(p){
 const k=Math.min(3,Math.floor(p)),f=p-k;
 S.forEach((el,i)=>{
  const t=ease(cl((f-.3-(i/N)*.16)/.5)),a=K[i][k],b=K[i][k+1],v=a.map((n,j)=>n+(b[j]-n)*t);
  el.style.transform=`translate(${v[0]}px,${v[1]}px) rotateX(${v[3]}deg) rotateY(${v[4]}deg) rotateZ(${v[2]}deg) translateZ(${v[6]}px) scale(${v[5]})`;
  tint[i].style.opacity=k<2?0:k==2?t:1;
 });
 caps.forEach((c,j)=>{const o=cl((.5-Math.abs(p-j))/.13);c.style.opacity=o;c.style.visibility=o?'visible':'hidden';c.style.pointerEvents=o>.6?'auto':'none'});
 const lo=cl((.34-Math.abs(p-3))/.14);lanes.forEach((l,j)=>{const q=lanePos[j];l.style.width=q[2]+'px';l.style.transform=`translate(${q[0]-q[2]/2}px,${q[1]}px) translateY(-100%)`;l.style.opacity=lo});
 const n=cl((2-p)/.4);ems.forEach(e=>e.style.opacity=n);ok.style.opacity=cl((p-3.5)/.3);
}
function tick(){raf=0;const d=want-cur;if(still.matches||Math.abs(d)<.0008)cur=still.matches?Math.round(want):want;else{cur+=d*.16;raf=requestAnimationFrame(tick)}draw(cur)}
function onScroll(){const r=$('top').getBoundingClientRect();want=cl(-r.top/(r.height-stage.clientHeight))*4;if(!raf)raf=requestAnimationFrame(tick)}
const ro=new ResizeObserver(()=>{plan();onScroll();draw(cur)});ro.observe(stage);
addEventListener('scroll',onScroll,{passive:true});plan();onScroll();


/* ---------- engagement methodology ---------- */
$('rows').innerHTML=[['Discover','Understand existing systems, business processes and operational challenges.',1,3,'var(--slate)'],['Design','Identify practical solutions, requirements, risks and implementation priorities.',2,4,'var(--brass)'],['Implement','Deliver agreed, scoped solutions where capabilities have been validated.',3,6,'var(--bone)'],['Enable','Document solutions, support adoption and establish clear operational handoff.',5,7,'#6b5a35']].map(r=>`<div class="row"><section><h3>${r[0]}</h3><p>${r[1]}</p></section><div aria-hidden="true"><span style="grid-column:${r[2]}/${r[3]};--c:${r[4]}"></span></div></div>`).join('');
}
{const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)');
/* ---------- firms ---------- */
$('reel').innerHTML=[['Wealth management and financial services','Turning client meetings into notes, tasks and follow-up.','Meeting notes and agenda','Workflow and permissions','The adviser approves','#b39a62','#101315'],['Accounting firms','Chasing clients for the same missing documents, every season.','Uploads and email threads','Intake and reminders','The preparer reviews','#ece8df','#101315'],['Engineering firms','Keeping submittal and RFI logs current across live projects.','Submittals, RFIs, transmittals','Logging and routing','The project manager confirms','#23282c','#ece8df'],['Recruiting firms','Candidate and client details scattered across inboxes and spreadsheets.','Resumes, roles, notes','One shared record','The recruiter decides','#8d949b','#101315'],['Consulting firms','Rebuilding proposals and project setup from scratch each time.','Past work and project requests','Templates and setup steps','The engagement lead signs off','#181c1f','#ece8df']].map(f=>`<article class="firm" style="--c:${f[5]};--k:${f[6]}"><h3>${f[0]}</h3><p class="q">${f[1]}</p><dl><dt>Comes in</dt><dd>${f[2]}</dd><dt>Where technology helps</dt><dd>${f[3]}</dd><dt>Who stays in charge</dt><dd>${f[4]}</dd></dl></article>`).join('');
const go=d=>$('reel').scrollBy({left:d*$('reel').firstChild.offsetWidth,behavior:still.matches?'auto':'smooth'});
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);$('reel').onkeydown=e=>{if(e.key=='ArrowRight'||e.key=='ArrowLeft'){e.preventDefault();go(e.key=='ArrowRight'?1:-1)}};
}
