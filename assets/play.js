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
let a=0,drag,loaded=false
const img=g('room'),cache=[]
function preload(){if(loaded)return;loaded=true;for(let i=1;i<=14;i++)for(let s of [1,-1]){let im=new Image();im.src='assets/r'+s*i+'.webp';cache.push(im)}}
function angle(n){a=Math.min(14,Math.max(-14,n));img.src='assets/r'+a+'.webp';g('prev').disabled=a===-14;g('next').disabled=a===14}
img.onpointerenter=preload
img.onpointerdown=e=>{preload();drag=[e.clientX,a];img.setPointerCapture(e.pointerId)}
img.onpointermove=e=>{if(drag)angle(drag[1]+Math.round((e.clientX-drag[0])*32/img.clientWidth))}
img.onpointercancel=img.onpointerup=()=>drag=null
g('prev').onclick=()=>angle(a-3);g('next').onclick=()=>angle(a+3);g('origin').onclick=()=>angle(0)
})();