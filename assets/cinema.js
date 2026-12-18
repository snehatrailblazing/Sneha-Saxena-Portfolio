(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
const projection=$('.projection'),screen=$('#reelScreen'),theater=$('#theater'),scenes=$('#scenes'),playing=$('#playing')
const preview=screen.innerHTML,previewChapters=scenes.innerHTML
const fallback={lighting:'assets/lab/sun.webp',modeling:'assets/lab/0.webp',ai:'assets/dusk.webp'}
const labels={lighting:'Lighting Showreel',modeling:'3D Showreel',ai:'AI Showreel'}
let selected='',list=[]
const watch=document.createElement('a');watch.className='reel-watch';watch.target='_blank';watch.rel='noopener noreferrer';watch.hidden=true;scenes.after(watch)
function urlInfo(value){
 try {const u=new URL(value);if(!['http:','https:'].includes(u.protocol))return null
 const host=u.hostname.toLowerCase();let id=host==='youtu.be'?u.pathname.split('/')[1]:(/^(www\.|m\.)?youtube\.com$/.test(host)||host==='www.youtube-nocookie.com')?(u.searchParams.get('v')||u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/)?.[1]):null
 return {url:u.href,id:/^[\w-]{11}$/.test(id||'')?id:null,mp4:/\.(mp4|webm|ogg)$/i.test(u.pathname)}
 }catch{return null}
}
function playReel(item){
 screen.replaceChildren()
 if(item.id){
  const player=document.createElement('iframe');player.title=item.title;player.src='https://www.youtube-nocookie.com/embed/'+item.id+'?autoplay=1&rel=0&playsinline=1'
  player.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';player.allowFullscreen=true;player.referrerPolicy='strict-origin-when-cross-origin';screen.append(player)
 }else if(item.mp4){
  let v=document.createElement('video');v.src=item.url;v.controls=true;v.playsInline=true;screen.append(v);v.play().catch(()=>{})
 }else{
  const a=document.createElement('a');a.className='btn light';a.href=item.url;a.target='_blank';a.rel='noopener';a.textContent='Watch '+item.title+' ↗';screen.append(a)
 }
}
function choose(item,start=false){
 selected=item.key;playing.textContent=item.title.toUpperCase();watch.href=item.url;watch.textContent=item.id?'Watch on YouTube ↗':'Open video ↗';watch.hidden=false
 scenes.querySelectorAll('button').forEach(b=>{let on=b.dataset.reel===selected;b.classList.toggle('lit',on);b.setAttribute('aria-pressed',String(on))})
 if(start){playReel(item);return}
 screen.replaceChildren()
 let cover=document.createElement('img');cover.className='reel-poster';cover.alt='';cover.src=item.id?'https://i.ytimg.com/vi/'+item.id+'/hqdefault.jpg':fallback[item.key]
 cover.onerror=()=>{cover.onerror=null;cover.src=fallback[item.key]}
 let button=document.createElement('button');button.className='reel-play';button.setAttribute('aria-label','Play '+item.title);button.innerHTML='<span aria-hidden="true">▶</span>'
 screen.append(cover,button);button.onclick=()=>playReel(item)
 if(!reduce)screen.animate([{opacity:.4},{opacity:1}],{duration:500})
}
function renderReels(){
 const data=window.studioShowreels||{}
 list=Object.keys(labels).flatMap(key=>{let item=urlInfo(data[key]);return item?[{key,title:labels[key],...item}]:[]})
 if(!list.length){
  watch.hidden=true;selected='';scenes.classList.remove('reel-tabs');screen.innerHTML=preview;scenes.innerHTML=previewChapters;playing.textContent='●　STUDIO PREVIEW'
  const video=screen.querySelector('video'),cover=$('#curtain'),cuts=$$('#scenes button')
  if(video&&cover){const play=t=>{video.currentTime=t;cover.hidden=true;video.play().catch(()=>{})};cover.onclick=()=>play(0);video.onended=()=>cover.hidden=false;video.onplay=()=>cover.hidden=true;cuts.forEach(b=>b.onclick=()=>play(+b.dataset.time));video.ontimeupdate=()=>{let now=cuts.filter(b=>+b.dataset.time<=video.currentTime).pop();cuts.forEach(b=>b.classList.toggle('lit',b===now))}}
  return
 }
 scenes.classList.add('reel-tabs');scenes.replaceChildren()
 for(let item of list){
  let b=document.createElement('button');b.dataset.reel=item.key;b.setAttribute('aria-pressed','false')
  let thumb=document.createElement('img');thumb.alt='';thumb.src=item.id?'https://i.ytimg.com/vi/'+item.id+'/mqdefault.jpg':fallback[item.key];thumb.onerror=()=>{thumb.onerror=null;thumb.src=fallback[item.key]}
  let title=document.createElement('span');title.textContent=item.title;b.append(thumb,title);b.onclick=()=>choose(item,true);scenes.append(b)
 }
 choose(list.find(item=>item.key===selected)||list[0])
}
document.addEventListener('studio-showreels',renderReels);renderReels()
function cinema(on){
 projection.classList.toggle('wide',on);document.body.classList.toggle('dim',on);theater.textContent=on?'Exit cinema　×':'Cinema mode　⛶'
 for(let n of $$('header,footer,main>section:not(#showreel),.billing'))n.inert=on
 theater.focus({preventScroll:true})
}
theater.onclick=()=>cinema(!projection.classList.contains('wide'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&projection.classList.contains('wide'))cinema(false)})
const tools=[
['Blender','Bl','#f29a54','Model & render','Build a camera from simple shapes, then turn it under soft studio lights.','3d-modeling','3D Modeling','lab/0'],
['Maya','Ma','#59ccca','Animation','Set key poses, then refine the timing between them.','motion-graphics','Motion Graphics','r13'],
['3ds Max','3D','#7acbdc','Environment design','Block out the room, place furniture and check how the space reads from above.','3d-modeling','3D Modeling','studio-hero'],
['ZBrush','Zb','#c7bde0','Digital sculpting','Shape a character’s silhouette before adding small details to the surface.','3d-modeling','3D Modeling','kitty'],
['Substance Painter','Pt','#b5da83','Texturing','Set painted metal, soft rubber and glass apart with colour and roughness.','3d-modeling','3D Modeling','lab/3'],
['After Effects','Ae','#c7aaff','Motion design','Animate the lettering, adjust the easing and bring the title into focus.','motion-graphics','Motion Graphics','lab/night'],
['Photoshop','Ps','#85c9ff','Colour & image','Blend separate layers and balance warm highlights against cool shadows.','graphic-design','Graphic Design','dusk'],
['Illustrator','Ai','#ffbc72','Vector design','Build repeating shapes and lettering that stay crisp at any size.','graphic-design','Graphic Design','design'],
['Premiere Pro','Pr','#caa8fa','Film editing','Find the rhythm of a sequence by cutting to movement and music.','short-films','Short Films','dusk'],
['Nuke','Nu','#ffdb6c','Compositing','Combine light, shadow and reflection passes into one shot.','lighting','Lighting','lab/sun'],
['Figma','Fi','#ff98ad','Interface design','Plan how visitors move from the studio to a project and back.','graphic-design','Graphic Design','studio-hero'],
['Traditional art materials','✎','#efad98','Handmade art','Build depth with overlapping sheets, cut edges and the shadows between them.','handmade-arts','Handmade Arts','concept']]
function group(parent,list,select){
 let buttons=list.map((row,i)=>{let b=document.createElement('button');b.textContent=row[0];if(row[2]&&parent==='.kit'){let icon=document.createElement('span');icon.textContent=row[1];icon.style.background=row[2];b.prepend(icon)}
 b.onclick=()=>{buttons.forEach((v,k)=>v.setAttribute('aria-pressed',k===i));select(row,i)}
 $(parent).append(b);return b});buttons[0].click();return buttons
}
function appear(node){if(!reduce)node.animate([{opacity:.15,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:400,easing:'ease-out'})}
group('.kit',tools,([name,code,tint,type,txt,url,link,pic],i)=>{
 $('#software').textContent=name;$('#purpose').textContent=txt;$('#use').textContent='Explore '+link+' ↗';$('#use').href=url+'.html';$('#type').textContent=type
 let sample=$('#sample');sample.style.backgroundColor=tint+'55';sample.style.backgroundImage='url(assets/'+pic+'.webp)';sample.style.backgroundSize=['r13','kitty','studio-hero'].includes(pic)?'contain':'cover'
 sample.className=i===8?'strip':i===5?'typeMotion':''
 sample.textContent=i===5?'Motion.':'';appear(sample);appear($('.label'))
})
const chapters=[
['Studio','My little studio','r0','Hi, I’m Sneha Saxena, an animation and visual effects student. I love designing, making films and building imaginative worlds.','I made this studio to bring my digital and handmade work together. Every door leads to a different part of my practice.'],
['Form','Finding the shape','lab/2','A camera starts with a box and a handful of circles. I like the moment those simple shapes begin to feel like an object I could pick up.','A rounded corner, a tiny dial, a gold rim around the lens. Those are the details that give a model character.'],
['Light','A change of mood','lab/night','Lighting is my specialisation. I love how a familiar object can feel completely different when the light changes.','A pink edge and a cool blue shadow can take the same little camera from a sunny desk to a midnight film set.'],
['Film','The story continues','dusk','Film brings these interests together. A silhouette, the colour of the sky and the pause before a cut can all tell part of the story.','I’m exploring that rhythm through 2D animation, 3D worlds and live action.']]
let index=0
const tabs=group('.bookmarks',chapters,([name,cap,img,first,second],i)=>{
 index=i;$('#memory').src='assets/'+img+'.webp';$('#memory').alt=cap;$('#caption').textContent=cap;$('#count').textContent='0'+(i+1)+'　/　04'
 $('#story').replaceChildren(...[first,second].map(s=>{let p=document.createElement('p');p.textContent=s;return p}));appear($('#story'));appear($('#memory'))
})
$('#backPage').onclick=()=>tabs[(index+3)%4].click();$('#nextPage').onclick=()=>tabs[(index+1)%4].click()
let x;$('.print').onpointerdown=e=>{x=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}
$('.print').onpointerup=e=>{if(Math.abs(x-e.clientX)>30)tabs[(index+(x>e.clientX?1:3))%4].click()}
let observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){appear(e.target);observer.unobserve(e.target)}}))
$$('.billing,.kit,.spec,#story').forEach(e=>observer.observe(e))
})()
