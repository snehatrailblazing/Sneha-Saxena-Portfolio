;(()=>{
const game=!!document.querySelector('#world'),root=document.documentElement;
let christmas=true;
try {christmas=localStorage.getItem('sneha-noel-v2')!=='classic'}catch{}
const override=new URL(location.href).searchParams.get('season');
if(override)christmas=override==='christmas';
const link=document.createElement('link');link.rel='stylesheet';link.href='assets/noel/switch.css';document.head.append(link);
const control=document.createElement('div');control.className='seasonPicker';control.setAttribute('role','group');control.setAttribute('aria-label','Website theme');
for(const [id,title] of [['christmas','Christmas'],['classic','Default']]){
 const b=document.createElement('button');b.type='button';b.textContent=title;
 const chosen=christmas===(id==='christmas');
 b.setAttribute('aria-pressed',String(chosen));
 b.onclick=()=>{
  if(chosen)return;
  const url=new URL(location.href);url.searchParams.delete('season');
  try{localStorage.setItem('sneha-noel-v2',id)}catch{url.searchParams.set('season',id)}
  if(url.href===location.href)location.reload();else location.replace(url.href);
 };
 control.append(b)
}
const nav=document.querySelector('.navwrap');
if(nav)nav.insertBefore(control,nav.querySelector(':scope > .btn'));
else if(game){control.classList.add('inVillage');document.body.append(control)}
if(!christmas)return;
root.classList.add('sneha-xmas');
const style=document.createElement('link');style.rel='stylesheet';style.href='assets/noel/night.css';document.head.append(style);
if(game)document.body.classList.add('winter-play');
const room=document.querySelector('#room');
if(room){
 room.src='assets/noel/santa0.webp';room.alt='Santa with a film camera, presents and three snow-covered Christmas trees';
 const dial=document.getElementById('origin');dial.textContent='↔  Drag to rotate';dial.setAttribute('aria-label','Reset Santa to the front view');
 const model=room.closest('.model');
 const stars=document.createElement('div');stars.className='starRing';stars.setAttribute('aria-hidden','true');
 for(let i=0;i<14;i++){
 const star=document.createElement('i');star.textContent='✦';
 const theta=(i*19+135)*Math.PI/180;
 star.style.cssText='left:'+(50+47*Math.cos(theta))+'%;top:'+(53+48*Math.sin(theta))+'%;animation-delay:-'+i*.63+'s;font-size:'+(i%4*5+10)+'px';
 stars.append(star);
 }
 model.append(stars);
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(reduced.matches)return;
const layer=document.createElement('div');layer.className='winterFlakes';layer.setAttribute('aria-hidden','true');
for(let i=0;i<(game?40:84);i++){
 const flake=document.createElement('i'),scale=i%9===0?7:i%3===0?4:2;
 flake.style.cssText='left:'+(i*61.803%100)+'%;width:'+scale+'px;height:'+scale+'px;animation-duration:'+(22-scale*1.6+i%6)+'s;animation-delay:-'+(i*7.217%25)+'s;opacity:'+(scale===7?.58:.84);
 layer.append(flake)
}
document.body.append(layer);
})();
(()=>{
const g=id=>document.getElementById(id),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const obs=new IntersectionObserver(entries=>entries.forEach(v=>{if(v.isIntersecting){v.target.classList.add('reveal');obs.unobserve(v.target)}}))
document.querySelectorAll('.workgrid,.journeygrid,.reelgrid,.processgrid,.toolchips').forEach(e=>obs.observe(e))
if(!g('room'))return
document.querySelector('.navlinks a').classList.add('here')
for(let i=0;i<47;i++){
 let e=document.createElement('i');e.textContent=i%4?'✦':'✧'
 e.style.cssText='left:'+((13+73*i)%100)+'%;top:'+((18+i*43)%96)+'%;font-size:'+(8+i%6*5)+'px;animation-delay:-'+i*.43+'s'
 if(i===0||parseFloat(e.style.left)>42||parseFloat(e.style.left)<6)document.querySelector('.dust').append(e)
}
const xmas=document.documentElement.classList.contains('sneha-xmas'),limit=xmas?6:14;
const frame=k=>xmas?'assets/noel/santa'+k+'.webp':'assets/r'+k+'.webp'
let a=0,drag,loaded=false
const img=g('room'),cache=[]
function preload(){if(loaded)return;loaded=true;for(let i=1;i<=limit;i++)for(let s of [1,-1]){let im=new Image();im.src=frame(s*i);cache.push(im)}}
function angle(n){a=Math.min(limit,Math.max(-limit,n));img.src=frame(a);g('prev').disabled=a===-limit;g('next').disabled=a===limit}
img.onpointerenter=preload
img.onpointerdown=e=>{preload();drag=[e.clientX,a];img.setPointerCapture(e.pointerId)}
img.onpointermove=e=>{if(drag)angle(drag[1]+Math.round((e.clientX-drag[0])*(xmas?16:32)/img.clientWidth))}
img.onpointercancel=img.onpointerup=()=>drag=null
g('prev').onclick=()=>angle(a-(xmas?1:3));g('next').onclick=()=>angle(a+(xmas?1:3));g('origin').onclick=()=>angle(0)
})();