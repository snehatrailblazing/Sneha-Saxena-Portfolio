(()=>{
const $=s=>document.querySelector(s),cat=$('main').dataset.category,stage=$('#stage'),deck=$('#deck'),lab=$('.lab'),home=lab.parentElement
const el=(tag,parent,txt='')=>{let a=document.createElement(tag);a.textContent=txt;parent.append(a);return a}
const btn=(txt,fn,parent=deck)=>{let b=el('button',parent,txt);b.onclick=fn;return b}
let view=el('dialog',document.body);view.className='viewer'
function open(title){view.replaceChildren();let bar=el('div',view);bar.className='bar';el('b',bar,title);btn('Close ×',()=>view.close(),bar);if(!view.open)view.showModal();return bar}
view.onclose=()=>{if(view.contains(lab)){home.append(lab);$('#expand').hidden=false;$('#expand').focus()}view.replaceChildren()}
$('#expand').onclick=()=>{open($('h1').textContent+' · Studio demo');view.append(lab);$('#expand').hidden=true}
window.presentProject=p=>{
 let arr=window.collection.filter(q=>/^(work\/|data:image|https?:)/i.test(q.media||'')&&!/\.(mp4|webm|ogg)(\?|$)/i.test(q.media)),i=arr.indexOf(p)
 let bar=open(p.title)
 if(arr.length>1)for(let d of [-1,1])btn(d<0?'← Prev':'Next →',()=>window.presentProject(arr[(i+d+arr.length)%arr.length]),bar)
 let img=el('img',view);img.src=p.media;img.alt=p.title;img.onclick=()=>img.classList.toggle('big')
 if(p.description)el('p',view,p.description)
}
const notes={
workshop:['Start with the silhouette. The lens, grip and viewfinder should read clearly even in a flat grey render.','Small bevels catch narrow strips of light. Look for them around the dials and lens rings.','Turn the camera to watch the highlights move across the metal, glass and painted surfaces.'],
lighting:['Compare the same camera at noon and dusk. Notice where your eye goes first in each version.','A smaller key light sharpens the edge of a shadow. A rim light separates the camera from its background.','Watch the bright metal trim. A controlled highlight keeps the gold visible without losing its colour.'],
motion:['Sketch the opening, the widest pose and the return. These three frames define the rhythm.','Scrub slowly through a loop. Look at how the gaps between the rings change as the shape turns.','Play at half speed to check the seam. A smooth loop returns at the same speed and angle.'],
design:['Decide what someone should read from across a room. Give that element the strongest contrast.','Compare palettes while keeping the grid fixed. Notice how the colour of the record shifts the focus.','Check the poster at thumbnail size and in full view. The title should hold up at both scales.'],
concept:['Choose a limited range of papers, from a pale sky to a deep foreground.','Build from back to front. Each cut edge needs enough overlap to hide the bottom of the previous sheet.','Light from one side to reveal the gaps between layers. A shallow angle makes longer shadows.'],
screening:['Give a tiny boat a destination. A single warm light can tell the audience where to look.','Let the near waves move faster than the distant headland to create depth.','Watch the crossing in full view. Notice how the lighthouse beam marks time.']
}
document.querySelectorAll('.processcard').forEach((card,i)=>{
 let p=card.querySelector('p');p.textContent=notes[cat][i];p.hidden=true;card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-expanded','false')
 card.onclick=()=>{p.hidden=!p.hidden;card.setAttribute('aria-expanded',!p.hidden)}
 card.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();card.click()}}
})
function intro(label,hint){stage.setAttribute('aria-label',label);$('#instruction').textContent=hint}
function range(max,start,fn,drag=true){
 let r=el('input',deck);r.type='range';r.min=0;r.max=max;r.value=start;r.setAttribute('aria-label',$('#instruction').textContent);r.oninput=()=>fn(+r.value)
 if(drag){stage.classList.add('drag');let initial
 stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);initial=[e.clientX,+r.value];stage.onpointermove(e)}
 stage.onpointermove=e=>{if(!initial)return;let b=stage.getBoundingClientRect();r.value=cat==='workshop'?(initial[1]+Math.round(30*(e.clientX-initial[0])/b.width)+2400)%24:max*(e.clientX-b.left)/b.width;r.oninput()}
 stage.onlostpointercapture=()=>initial=null}
 return r
}
function choices(list,fn,start=0){
 let all=list.map((t,i)=>btn(t,()=>{all.forEach((b,k)=>{b.classList.toggle('on',i===k);b.setAttribute('aria-pressed',i===k)});fn(i)}));all[start].click()
}
function loop(seconds,draw,film=false){
 let running=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!film,speed=1,t=0,last=performance.now()
 let play=btn('',()=>{if(t>=1)t=0;running=!running;sync()})
 let r=range(1000,t*1000,v=>{t=v/1000;running=false;sync()}),out=el('output',deck)
 let rate=btn('1×',()=>{speed=speed===1?.5:speed===.5?2:1;rate.textContent=speed+'×'})
 function sync(){play.textContent=running?'Ⅱ Pause':t>=1?'↻ Replay':'▶ Play';r.value=t*1000;out.textContent=(t*seconds).toFixed(1)+' s';draw(t)}
 function tick(now){if(running&&!document.hidden){t+=Math.min(.07,(now-last)/1000)*speed/seconds;if(t>=1){if(film){t=1;running=false}else t%=1}sync()}last=now;requestAnimationFrame(tick)}sync();requestAnimationFrame(tick)
}
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const svg=content=>stage.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600">'+content+'</svg>'
const img=n=>{let a=el('img',stage);a.alt='';a.src='assets/lab/'+n+'.webp';return a}
if(cat==='workshop'){
 intro('Pink and gold 35 mm camera on a turntable','Drag the camera to rotate 360°')
 let a=img(0),cache=[],load=()=>{if(cache.length)return;for(let i=0;i<24;i++){let im=new Image();im.src='assets/lab/'+i+'.webp';cache.push(im)}}
 lab.addEventListener('pointerenter',load,{once:true})
 let spin=false,timer,play=btn('▶ Spin',()=>{load();spin=!spin;play.textContent=spin?'Ⅱ Pause':'▶ Spin';clearInterval(timer);if(spin)timer=setInterval(()=>set((+r.value+1)%24),145)})
 function set(i){r.value=i;a.src='assets/lab/'+i+'.webp';out.textContent=i*15+'°'}
 let r=range(23,0,i=>{load();if(spin)play.click();set(i)}),out=el('output',deck,'0°')
 btn('Reset',()=>{if(spin)play.click();set(0)})
}
if(cat==='lighting'){
 intro('Compare rendered studio light on the same camera','Drag the divider to compare with daylight')
 img(0);let after=img('night'),line=el('div',stage);line.className='split'
 function split(v){line.style.left=v+'%';after.style.clipPath='inset(0 0 0 '+v+'%)'}
 choices(['Golden hour','Neon night'],i=>{after.src='assets/lab/'+(i?'night':'sun')+'.webp';split(46);let r=deck.querySelector('input');if(r)r.value=46},1)
 range(100,46,split)
}
if(cat==='motion'){
 intro('A kinetic sculpture of looping metallic ribbons','Scrub the loop or change playback speed')
 svg(`<defs><radialGradient id="back"><stop stop-color="#7a549c"/><stop offset="1" stop-color="#231534"/></radialGradient><linearGradient id="metal" x2=".8" y2="1"><stop stop-color="#9ed7ff"/><stop offset=".22" stop-color="#fff7e1"/><stop offset=".44" stop-color="#ff8da4"/><stop offset=".64" stop-color="#9936c1"/><stop offset=".82" stop-color="#c999fd"/><stop offset="1" stop-color="#fbe4ff"/></linearGradient></defs><rect width="900" height="600" fill="url(#back)"/><g fill="none" stroke="url(#metal)" stroke-width="11">${repeat(36,i=>'<ellipse rx="212" ry="98"/>')}</g><text x="38" y="555" font-family="Book" font-size="49" fill="#fff4dc">Orbit.</text><text x="851" y="552" text-anchor="end" fill="white" letter-spacing="5">LOOP   /   01</text>`)
 let rings=stage.querySelectorAll('ellipse')
 loop(6,t=>rings.forEach((r,i)=>{let a=t*2*Math.PI+i*Math.PI/18;r.setAttribute('transform',`translate(${450+81*Math.cos(a)} ${300+63*Math.sin(2*a)}) rotate(${i*5+360*t+35*Math.sin(a)}) scale(1 ${.97+.5*Math.sin(a)})`)}))
}
if(cat==='design'){
 intro('Music festival poster with a vinyl record','Choose a colour edition')
 choices(['Persimmon','Lagoon','Lilac'],i=>{
 let [bg,paper,ink,spot]=[['#deb7a9','#ff683f','#311c35','#ffe6ac'],['#78afa8','#a7edcc','#103b48','#ff966f'],['#bdafd3','#b398f8','#341755','#faff75']][i]
 svg(`<defs><linearGradient id="sheen" x2=".7" y2="1"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".34" stop-color="#fff" stop-opacity=".28"/><stop offset=".55" stop-opacity="0"/><stop offset=".8" stop-color="#fff" stop-opacity=".24"/><stop offset="1" stop-opacity="0"/></linearGradient></defs><rect width="900" height="600" fill="${bg}"/><g style="filter:drop-shadow(12px 20px 14px #321e4844)" transform="rotate(8 589 300)"><circle cx="589" cy="300" r="236" fill="#18131f"/>${repeat(55,k=>`<circle cx="589" cy="300" r="${93+k*2.5}" fill="none" stroke="#ffffff26"/>`)}<circle cx="589" cy="300" r="236" fill="url(#sheen)"/><circle cx="589" cy="300" r="88" fill="${spot}"/><circle cx="589" cy="300" r="9" fill="${ink}"/></g><g transform="rotate(-6 340 300)" style="filter:drop-shadow(9px 12px 9px #25182955)" fill="${ink}"><rect x="98" y="58" width="484" height="484" fill="${paper}"/><text x="124" y="99" letter-spacing="4" font-weight="bold">SNEHA STUDIOS　 •　 VOL. 01</text><path d="M124 115H554M124 484H554" stroke="${ink}" stroke-width="2"/><g transform="translate(340 366)" fill="${spot}">${repeat(24,k=>`<ellipse rx="16" ry="122" transform="rotate(${k*7.5})"/>`)}</g><text x="118" y="243" font-family="Book" font-weight="bold" font-size="144" letter-spacing="-9">Stereo</text><circle cx="340" cy="366" r="39"/><text x="124" y="519" letter-spacing="5">SIDE A　 /　 AFTERGLOW</text></g>`)
 })
}
if(cat==='concept'){
 intro('Layered cut paper forest with a cabin and sun','Slide to assemble the paper landscape')
 const trees=(x,y,h)=>`<path transform="translate(${x} ${y}) scale(${h/100})" d="M-4 0V-19H-29L-12 -45H-23L-9 -69H-17L0 -110L18 -69H10L24 -45H13L30 -19H4V0Z"/>`
 svg(`<defs><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" stitchTiles="stitch"/></filter></defs><rect width="900" height="600" fill="#ffdbb9"/><g class="cut"><circle cx="552" cy="211" r="118" fill="#fff6c8"/><path fill="#fff8e9" d="M98 180q60 -64 110 -41q48 -78 125 2q46 -5 80 39Z M608 246q24 -42 63 -34q58 -78 128 8q40 -6 75 26Z"/></g><g class="cut" fill="#f29b83"><path d="M0 306L160 203L211 249L315 162L571 358L771 146L900 260V600H0Z"/><path fill="#fff2d9" d="M242 223L315 162L402 229L337 205L312 220L293 197ZM697 224L771 146L864 228L779 201L760 217L748 195Z"/></g><g class="cut" fill="#b86078"><path d="M0 260 Q240 269 500 395Q699 234 900 312V620H0Z"/>${repeat(22,i=>trees(15+i*42,369+31*Math.sin(i*.75),66+i%3*14))}</g><g class="cut" fill="#684c76"><path d="M0 389Q205 446 476 397T900 371V620H0Z"/>${repeat(8,i=>trees(i*43,431,116+i%4*26))}${repeat(6,i=>trees(657+i*47,395,94+i%3*44))}<path d="M409 401V331L490 267L568 331V405Z" fill="#f58b54"/><path d="M381 337L490 247L529 281V254H549V297L596 337H565L490 276L409 337Z"/><path d="M470 408V345H509V408Z"/><path d="M426 346h26v27h-26zM526 346h25v27h-25z" fill="#fff6a3"/></g><g class="cut" fill="#293f59"><path d="M0 378Q314 519 517 460T900 405V630H0Z"/>${trees(104,473,357)}${trees(217,491,238)}${trees(806,477,357)}${trees(714,476,206)}</g><g class="cut" fill="#14283d"><path d="M0 459Q344 571 900 485V600H0Z"/>${repeat(10,i=>trees(i*98,572,65+Math.abs(i-5)*23))}</g><rect width="900" height="600" filter="url(#grain)" opacity=".26" style="mix-blend-mode:multiply"/>`)
 let cuts=stage.querySelectorAll('.cut')
 function show(n){cuts.forEach((g,i)=>{g.style.transform='translateY('+Math.max(0,i+1-n/100)*112+'%)';g.style.filter='drop-shadow(0 -4px 7px #561e354a)'});out.textContent=Math.ceil(n/100)+' / 6'}
 let replay=btn('↻ Build',()=>{let start=performance.now();cancelAnimationFrame(frame);function next(now){r.value=Math.min(600,(now-start)*.125);show(+r.value);if(r.value<600)frame=requestAnimationFrame(next)}frame=requestAnimationFrame(next)})
 let frame,r=range(600,600,n=>{cancelAnimationFrame(frame);show(n)}),out=el('output',deck);show(600)
}
if(cat==='screening'){
 intro('Homebound, an animated paper boat crossing a moonlit harbour','Homebound  ·  12-second animated study')
 svg(`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#151735"/><stop offset=".52" stop-color="#79548b"/><stop offset=".72" stop-color="#ee947f"/></linearGradient><radialGradient id="moon"><stop stop-color="#ffffdb"/><stop offset=".49" stop-color="#ffeebd"/><stop offset=".5" stop-color="#ffdf9466"/><stop offset="1" stop-color="#ffe9bf00"/></radialGradient></defs><rect width="900" height="600" fill="url(#sky)"/>${repeat(104,i=>`<circle cx="${i*293%900}" cy="${i*i*47%288}" r="${i%3*.65+.65}" fill="#fff6cd" opacity=".8"/>`)}<circle cx="312" cy="215" r="158" fill="url(#moon)"/><path fill="#553e6a" d="M0 257L190 327L232 310L473 380L670 300L900 358V450H0Z"/><path fill="#252446" d="M0 324L280 393L618 354L714 310L900 296V430H0Z"/><path fill="#f5cabb" d="M701 330L715 205H744L758 322Z"/><path fill="#af5062" d="M710 241L745 212L749 242L706 274ZM704 295L752 257L755 286L701 328Z"/><path fill="#281e40" d="M698 211V201H707V172L729 148L753 172V201H762V211Z"/><path id="beam" fill="#ffe8aa55" d="M729 186L-280 100V330Z"/><rect x="714" y="175" width="31" height="24" fill="#fff0b1"/><circle cx="729" cy="187" r="30" fill="url(#moon)"/><rect y="385" width="900" height="215" fill="#343664"/><g id="glints" fill="#f9b696">${repeat(30,i=>`<rect x="${250+i*157%115}" y="${390+i*5}" width="${i*37%89+8}" height="3" rx="2"/>`)}</g><g id="boat"><path fill="#fff4ce" d="M-82 -41L10 -17L79 -42L46 0H-44Z"/><path fill="#ef9777" d="M-44 0L8 -64L43 -2Z"/><path fill="#ffdab0" d="M8 -64L43 -2L4 -16Z"/></g>${repeat(3,i=>`<path class="wave" fill="${['#252653','#181f45','#131630'][i]}" d="M-300 ${479+i*37}${repeat(10,()=> 'q45 -21 90 0t90 0')}V630H-300Z"/>`)}<g id="end" opacity="0"><rect width="900" height="600" fill="#181630dd"/><text x="450" y="320" text-anchor="middle" fill="#ffedbd" font-family="Book" font-size="85">Homebound</text></g><path stroke="#100f20" stroke-width="104" d="M0 0H900M0 600H900"/></svg>`)
 loop(12,t=>{let a=t*Math.PI*2;$('#boat').setAttribute('transform',`translate(${94+610*t} ${483-71*t+6*Math.sin(5*a)}) scale(${1.15-.73*t}) rotate(${7*Math.sin(5*a)})`);$('#beam').setAttribute('transform','rotate('+16*Math.cos(a*2)+' 729 186)');$('#glints').setAttribute('transform','translate('+9*Math.sin(5*a)+' 0)');stage.querySelectorAll('.wave').forEach((p,i)=>p.setAttribute('transform','translate('+(-t*90*(i+1))+' 0)'));$('#end').style.opacity=Math.max(0,Math.min(1,(t-.85)*10))},true)
}
})()
