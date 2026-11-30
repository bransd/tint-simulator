(function(){
'use strict';
const V = [{"label":"Sedan","b":[15,54,702,279],"w":[{"t":"front","p":[[251,84],[261,78],[270,73],[280,68],[290,64],[304,59],[312,57],[321,55],[332,53],[343,52],[354,51],[365,50],[363,58],[361,67],[359,75],[357,84],[355,92],[354,100],[342,101],[329,102],[317,103],[306,103],[293,104],[281,105],[270,105],[258,105],[257,95]]},{"t":"rear","p":[[382,49],[394,50],[405,50],[416,51],[428,52],[438,53],[448,55],[458,58],[467,63],[476,69],[486,76],[486,88],[479,90],[471,92],[457,95],[447,96],[437,96],[428,97],[418,97],[408,98],[398,98],[388,99],[378,99],[379,88],[380,76],[381,63]]}]}];
const S = 0.5;
const FILMS = {
  ceramic: {name:'Black FX3 ceramic', c:[6,10,28], shades:[[5,66,79],[15,64,79],[20,61,79],[30,57,79],[35,56,79],[42,54,79],[45,52,79],[55,50,79],[65,49,86]]},
  carbon: {name:'Carbon FX', c:[22,16,8], shades:[[5,42,0],[15,41,0],[20,40,0],[30,37,0],[35,37,0],[43,33,0],[50,30,0]]}
};
const NAMES = {5:'Limo',15:'Dark',20:'Med dark',30:'Medium',35:'Med light',42:'Light',43:'Light',45:'Light',50:'Light',55:'Very light',65:'Ultra light'};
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

/* shades and gallery */
const shadesEl=document.getElementById('shades');
if(shadesEl) shadesEl.innerHTML=FILMS.ceramic.shades.map(s=>'<div><i style="--sw:rgba(20,26,32,'+((1-s[0]/100)*.92).toFixed(2)+')"></i><b>'+s[0]+'%</b><br>'+NAMES[s[0]]+'</div>').join('');
const filters=document.getElementById('filters');
if(filters) filters.addEventListener('click',e=>{const b=e.target.closest('button'); if(!b) return;
  filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  document.querySelectorAll('#gallery figure').forEach(f=>f.hidden=!(b.dataset.f==='all'||f.dataset.cat===b.dataset.f));});

/* design switch */
const sw=document.querySelector('.switch');
function setDesign(t){
  document.documentElement.setAttribute('data-theme',t);
  sw.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));
  try{localStorage.setItem('ts-design',t)}catch(e){}
  requestAnimationFrame(drawHero);
}
sw.addEventListener('click',e=>{const b=e.target.closest('button'); if(b) setDesign(b.dataset.t);});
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
if(heroCv){
  new ResizeObserver(()=>drawHero()).observe(heroCv);
  img.onload=()=>{drawHero(); if(!reduce){let t0=null;const step=n=>{t0=t0||n;const k=Math.min(1,(n-t0)/1200);heroRange.value=Math.round(100-50*(1-(1-k)**3));drawHero();if(k<1)requestAnimationFrame(step);};requestAnimationFrame(step);}};
  img.src='img/cars.jpg';
}

})();
