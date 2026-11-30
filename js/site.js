(function(){
'use strict';
const V = [{"label":"Sedan","b":[15,54,702,279],"w":[{"t":"front","p":[[251,84],[261,78],[270,73],[280,68],[290,64],[304,59],[312,57],[321,55],[332,53],[343,52],[354,51],[365,50],[363,58],[361,67],[359,75],[357,84],[355,92],[354,100],[342,101],[329,102],[317,103],[306,103],[293,104],[281,105],[270,105],[258,105],[257,95]]},{"t":"rear","p":[[382,49],[394,50],[405,50],[416,51],[428,52],[438,53],[448,55],[458,58],[467,63],[476,69],[486,76],[486,88],[479,90],[471,92],[457,95],[447,96],[437,96],[428,97],[418,97],[408,98],[398,98],[388,99],[378,99],[379,88],[380,76],[381,63]]}]},{"label":"SUV","b":[19,430,674,290],"w":[{"t":"front","p":[[263,81],[273,75],[283,69],[293,64],[303,59],[315,55],[327,52],[336,51],[346,50],[355,49],[364,49],[362,58],[360,68],[359,76],[357,84],[356,92],[355,102],[346,102],[336,103],[326,104],[317,104],[307,105],[297,106],[288,106],[278,107],[274,96],[272,87]]},{"t":"rear","p":[[385,47],[395,47],[405,47],[415,47],[425,47],[436,47],[446,47],[456,47],[466,48],[476,48],[486,48],[499,54],[509,60],[515,65],[522,70],[529,75],[530,82],[525,89],[516,91],[507,92],[499,93],[491,93],[480,93],[469,94],[458,95],[446,96],[435,96],[423,97],[412,98],[401,99],[390,99],[378,100],[380,90],[382,80],[383,66],[384,57]]}]},{"label":"Pickup","b":[713,835,700,284],"w":[{"t":"front","p":[[228,85],[233,78],[240,73],[248,68],[255,64],[262,60],[270,56],[279,53],[287,51],[295,50],[304,49],[319,49],[318,58],[317,67],[317,75],[316,83],[315,93],[313,102],[303,103],[294,103],[284,104],[274,104],[265,104],[255,105],[246,105],[236,105],[232,94]]},{"t":"rear","p":[[345,48],[357,48],[369,48],[381,48],[393,48],[404,48],[415,48],[414,59],[415,70],[415,82],[418,94],[409,97],[399,99],[390,100],[381,100],[371,101],[362,101],[352,101],[343,101],[344,88],[344,74],[343,61]]}]},{"label":"Coupe","b":[1421,1232,702,282],"w":[{"t":"rear","p":[[447,93],[457,91],[466,93],[474,95],[483,98],[491,100],[500,103],[496,113],[489,119],[479,121],[469,122],[461,122],[452,123],[442,124],[432,125],[432,115],[435,106],[439,99]]},{"t":"front","p":[[302,114],[308,107],[315,99],[323,95],[330,92],[338,89],[346,87],[358,84],[370,83],[382,86],[395,86],[406,83],[417,84],[430,86],[442,88],[438,97],[435,106],[432,115],[430,125],[419,125],[407,126],[395,126],[383,126],[371,127],[359,127],[347,128],[336,128],[323,128],[311,129],[311,121],[307,114]]}]}];
const S = 0.5;
const FILMS = {
  ceramic: {name:'Black FX3 ceramic', c:[6,10,28], shades:[[5,66,79],[15,64,79],[20,61,79],[30,57,79],[35,56,79],[42,54,79],[45,52,79],[55,50,79],[65,49,86]]},
  carbon: {name:'Carbon FX', c:[22,16,8], shades:[[5,42,0],[15,41,0],[20,40,0],[30,37,0],[35,37,0],[43,33,0],[50,30,0]]}
};
const NAMES = {5:'Limo',15:'Dark',20:'Med dark',25:'Darkest legal',30:'Medium',35:'Med light',42:'Light',43:'Light',45:'Light',50:'Light',55:'Very light',65:'Ultra light'};
const img = new Image();
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function trace(ctx, p){ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();}
function tint(ctx, p, vlt, film){
  const c = FILMS[film].c, t = vlt/100;
  ctx.save(); trace(ctx,p);
  ctx.globalCompositeOperation='multiply';
  ctx.fillStyle='rgb('+c.map(x=>Math.round(x+(255-x)*t)).join(',')+')'; ctx.fill();
  if (vlt<=35){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=(1-t)*.3;ctx.fillStyle='rgb('+c.join(',')+')';ctx.fill();}
  ctx.restore();
}
function draw(cv, v, front, rear, film, split){
  if (!img.complete || !img.naturalWidth) return;
  const b=v.b, W=cv.clientWidth||600, H=Math.round(W*b[3]/b[2]), d=Math.min(2,devicePixelRatio||1);
  cv.width=Math.round(W*d); cv.height=Math.round(H*d); cv.style.height=H+'px';
  const ctx=cv.getContext('2d'), k=W*d/b[2];
  ctx.setTransform(k,0,0,k,0,0);
  const base=()=>ctx.drawImage(img,b[0]*S,b[1]*S,b[2]*S,b[3]*S,0,0,b[2],b[3]);
  base();
  for (const w of v.w){const vlt=w.t==='front'?front:rear; if(vlt!=null) tint(ctx,w.p,vlt,film);}
  if (split>0){ctx.save();ctx.beginPath();ctx.rect(0,0,b[2]*split,b[3]);ctx.clip();base();ctx.restore();
    ctx.fillStyle='#fff';ctx.fillRect(b[2]*split-1.5,0,3,b[3]);}
}

/* hero */
const heroCv=document.getElementById('heroCv'), heroRange=document.getElementById('heroRange');
const drawHero=()=>{if(heroCv) draw(heroCv,V[0],30,15,'ceramic',heroRange.value/100);};
if(heroRange) heroRange.addEventListener('input',drawHero);

/* simulator */
const LEGAL_FRONT=25; // Texas: front side windows 25% or lighter
const st={v:0,film:'ceramic',front:null,rear:null};
const vehSeg=document.getElementById('vehSeg'), filmSeg=document.getElementById('filmSeg'), simCv=document.getElementById('simCv'), simRange=document.getElementById('simRange');
function chipRow(el, zone){
  const base=FILMS[st.film].shades.map(s=>s[0]);
  const opts=[null,...(zone==='front'?[LEGAL_FRONT,...base.filter(v=>v>LEGAL_FRONT)]:base)];
  el.innerHTML=opts.map(o=>{const on=st[zone]===o, a=o==null?0:(1-o/100)*.9+.05;
    return '<button type="button" data-z="'+zone+'" data-o="'+(o==null?'':o)+'" aria-pressed="'+on+'">'+(o==null?'None':o+'%')+'<i style="background:rgba(30,40,48,'+a+')"></i><small>'+(o==null?'':NAMES[o])+'</small></button>';}).join('');
}
function drawSim(){
  if(!simCv) return;
  draw(simCv,V[st.v],st.front,st.rear,st.film,simRange.value/100);
  const f=FILMS[st.film].name, z=v=>v==null?'no tint':v+'% tint';
  simCv.setAttribute('aria-label',V[st.v].label+' with '+z(st.front)+' on the front windows and '+z(st.rear)+' on the rear windows, '+f+(simRange.value>0?', '+simRange.value+'% shown without tint':''));
}
function renderSim(){
  if(!simCv) return;
  vehSeg.innerHTML=V.map((v,i)=>'<button type="button" data-v="'+i+'" aria-pressed="'+(st.v===i)+'">'+v.label+'</button>').join('');
  filmSeg.innerHTML=Object.keys(FILMS).map(k=>'<button type="button" data-f="'+k+'" aria-pressed="'+(st.film===k)+'">'+FILMS[k].name+'</button>').join('');
  chipRow(document.getElementById('frontChips'),'front'); chipRow(document.getElementById('rearChips'),'rear');
  const pick=st.rear!=null?st.rear:st.front, sh=FILMS[st.film].shades.find(s=>s[0]===pick);
  document.getElementById('sIR').textContent=sh?(sh[2]?sh[2]+'%':'n/a'):'-';
  document.getElementById('sTS').textContent=sh?sh[1]+'%':'-';
  drawSim();
}
const simBox=document.querySelector('.sim');
if(simBox) simBox.addEventListener('click',e=>{
  const t=e.target.closest('button'); if(!t) return;
  const key=t.dataset.v!=null?'[data-v="'+t.dataset.v+'"]':t.dataset.f?'[data-f="'+t.dataset.f+'"]':'[data-z="'+t.dataset.z+'"][data-o="'+t.dataset.o+'"]', had=document.activeElement===t;
  if(t.dataset.v!=null) st.v=+t.dataset.v;
  else if(t.dataset.f){st.film=t.dataset.f; const ok=FILMS[st.film].shades.map(s=>s[0]); if(st.front!==LEGAL_FRONT&&(!ok.includes(st.front)||st.front<LEGAL_FRONT)) st.front=null; if(!ok.includes(st.rear)) st.rear=null;}
  else if(t.dataset.z){st[t.dataset.z]=t.dataset.o===''?null:+t.dataset.o;}
  renderSim();
  if(had){const n=simBox.querySelector(key); if(n) n.focus();}
});
if(simRange) simRange.addEventListener('input',drawSim);

/* shades and gallery */
const shadesEl=document.getElementById('shades');
if(shadesEl) shadesEl.innerHTML=FILMS.ceramic.shades.map(s=>'<div><i style="--sw:rgba(20,26,32,'+((1-s[0]/100)*.92).toFixed(2)+')"></i><b>'+s[0]+'%</b><br>'+NAMES[s[0]]+'</div>').join('');
const filters=document.getElementById('filters');
if(filters) filters.addEventListener('click',e=>{const b=e.target.closest('button'); if(!b) return;
  filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  document.querySelectorAll('#gallery figure').forEach(f=>f.hidden=!(b.dataset.f==='all'||f.dataset.cat===b.dataset.f));});

/* design switch */
let activeSec='home';
const sw=document.querySelector('.switch');
function setDesign(t){
  document.documentElement.setAttribute('data-theme',t);
  sw.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));
  try{localStorage.setItem('ts-design',t)}catch(e){}
  requestAnimationFrame(()=>{drawHero();drawSim();});
}
const ONE_PAGE='classic.html', PAGE_FOR={home:'./',services:'services.html',simulator:'tint-simulator.html',work:'our-work.html',about:'about.html',contact:'about.html#contact'};
const pageKey=()=>({'services.html':'services','tint-simulator.html':'simulator','our-work.html':'work','about.html':location.hash==='#contact'?'contact':'about'})[location.pathname.split('/').pop()]||'home';
sw.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  const t=b.dataset.t, one=document.body.classList.contains('onepage');
  // Classic lives on its own one-page file; Clean and Bold use the separate pages
  if(one!==(t==='c')){try{localStorage.setItem('ts-design',t)}catch(_){} location.replace(one?(PAGE_FOR[activeSec]||'./'):ONE_PAGE+'#'+pageKey()); return;}
  setDesign(t);
});
sw.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===document.documentElement.getAttribute('data-theme')));

/* contact form */
const form=document.getElementById('contactForm');
if(form){
  const note=document.getElementById('formNote'), btn=form.querySelector('button[type=submit]');
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(form.website && form.website.value){note.textContent='Thanks, we got your message.';form.reset();return;}
    if(!form.phone.value.trim() && !form.email.value.trim()){note.textContent='Please add a phone number or email so we can reply.';return;}
    const url=form.getAttribute('action');
    if(form.dataset.ready!=='yes' || !url){note.textContent='Online messages aren’t switched on yet. Please call us at 903-753-7456.';return;}
    btn.disabled=true; note.textContent='Sending…';
    fetch(url,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}})
      .then(r=>{if(!r.ok) throw new Error(r.status); form.reset(); note.textContent='Thanks! We got your message and will get back to you soon.';})
      .catch(()=>{note.textContent='Sorry, your message didn’t send. Please call us at 903-753-7456.';})
      .finally(()=>{btn.disabled=false;});
  });
}
/* page setup */
const yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();
if(simCv) renderSim();
if(heroCv||simCv){
  const ro=new ResizeObserver(()=>{drawHero();drawSim();});
  if(heroCv) ro.observe(heroCv);
  if(simCv) ro.observe(simCv);
  img.onload=()=>{drawHero();drawSim(); if(heroCv&&!reduce){let t0=null;const step=n=>{t0=t0||n;const k=Math.min(1,(n-t0)/1200);heroRange.value=Math.round(100-50*(1-(1-k)**3));drawHero();if(k<1)requestAnimationFrame(step);};requestAnimationFrame(step);}};
  img.src='img/cars.jpg';
}

/* one-page Classic: the tab for the section on screen is highlighted */
if(document.body.classList.contains('onepage')){
  const head=document.querySelector('header'), navEl=document.querySelector('header nav');
  const tabs=[...navEl.querySelectorAll('a[href^="#"]')];
  const secs=tabs.map(a=>document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  const pad=()=>{document.documentElement.style.scrollPaddingTop=(head.offsetHeight+2)+'px';};
  let lockUntil=0;
  const show=id=>{
    activeSec=id;
    tabs.forEach(a=>{
      if(a.getAttribute('href')==='#'+id){
        a.setAttribute('aria-current','true');
        if(navEl.scrollWidth>navEl.clientWidth){const r=a.getBoundingClientRect(), n=navEl.getBoundingClientRect(); navEl.scrollLeft+=(r.left-n.left)-(n.width-r.width)/2;}
      } else a.removeAttribute('aria-current');
    });
  };
  const spy=()=>{
    if(Date.now()<lockUntil||!secs.length) return;
    const line=head.offsetHeight+(innerHeight-head.offsetHeight)*.35; let id=secs[0].id;
    secs.forEach(s=>{if(s.getBoundingClientRect().top<=line) id=s.id;});
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4) id=secs[secs.length-1].id;
    if(id!==activeSec) show(id);
  };
  navEl.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'); if(!a) return; show(a.getAttribute('href').slice(1)); lockUntil=Date.now()+1000; setTimeout(spy,1050);});
  addEventListener('scroll',spy,{passive:true});
  addEventListener('resize',()=>{pad();spy();});
  pad(); spy();
  const start=location.hash.slice(1); let moved=false;
  ['wheel','touchstart','keydown'].forEach(ev=>addEventListener(ev,()=>{moved=true;},{passive:true,once:true}));
  const land=()=>{const t=start&&document.getElementById(start); if(t&&!moved){t.scrollIntoView({behavior:'instant',block:'start'}); spy();}};
  addEventListener('load',land); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(land);
}

})();
