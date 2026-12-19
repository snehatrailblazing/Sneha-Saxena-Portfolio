(()=>{const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];const DEFAULT_SHOWREELS={"lighting": "https://youtu.be/b45P5GH73N8", "modeling": "https://youtu.be/CLDhbHLhHDs", "ai": "https://youtu.be/D96SstM9V_4"};const STORE='sneha-studios-v3-content';let data=window.studioContent||{projects:[]};
const save=()=>false;
const safeURL=(s,media=false)=>{try{
 if(media&&(/^(work\/[a-z0-9-]+\/[^/]+\.(jpg|jpeg|png|webp|gif|mp4|webm|ogg))$/i.test(s)||/^data:image\/(png|jpeg|webp|gif);base64,/i.test(s)))return s;
 let u=new URL(s);return ['https:','http:'].includes(u.protocol)?u.href:''
}catch{return ''}};
const e=(tag,cls,text)=>{let x=document.createElement(tag);if(cls)x.className=cls;if(text!=null)x.textContent=text;return x};let currentFilter='All';let main=$('main[data-category]');let category=main?.dataset.category;let types=main?JSON.parse(main.dataset.filters):[];let menu=$('#menu');if(menu)menu.onclick=()=>{let open=$('#navlinks').classList.toggle('open');menu.setAttribute('aria-expanded',String(open))};let dialog=e('dialog');document.body.append(dialog);const close=()=>dialog.close();const open=(title,build)=>{dialog.replaceChildren();let x=e('button','close','×');x.type='button';x.setAttribute('aria-label','Close');x.onclick=close;dialog.append(x,e('h2','',title));build(dialog);dialog.showModal()};const field=(form,label,name,type='text',value='')=>{let l=e('label','',label),input=type==='textarea'?e('textarea'):e('input');if(type!=='textarea')input.type=type;input.name=name;input.value=value||'';l.append(input);form.append(l);return input};const status=(parent,text)=>{let n=e('p','notice',text);parent.append(n);return n};const applyProfile=()=>{let c=$('#contactLink');if(c&&data.contact&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contact)){c.href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(data.contact);c.target='_blank';c.rel='noopener noreferrer';c.textContent='Email Sneha ↗'}let res=$('#resumeLink');if(res&&safeURL(data.resume)){res.href=safeURL(data.resume);res.target='_blank';res.rel='noopener';res.hidden=false}else if(res){res.hidden=true}window.studioShowreels=Object.assign({},DEFAULT_SHOWREELS,data.showreels||{});document.dispatchEvent(new Event('studio-showreels'))};
$$('[data-settings],#addProject').forEach(b=>b.remove());
function render(){let g=$('#gallery');if(!g)return;g.replaceChildren();let projects=data.projects.filter(p=>p.category===category&&(currentFilter==='All'||p.type===currentFilter));window.collection=projects;if(!projects.length){let empty=e('div','empty-gallery');empty.append(e('h3','',currentFilter==='All'?'The collection is coming soon.':'No '+currentFilter+' projects yet.'),e('p','','Try the interactive study above or explore another chapter.'));g.append(empty);return}for(let p of projects){let card=e('article','project'),media=e('div','projectmedia');let src=safeURL(p.media,true);if(src){let v=/\.(mp4|webm|ogg)(\?|$)/i.test(src)?e('video'):e('img');v.src=src;if(v.tagName==='VIDEO'){v.controls=true;v.preload='metadata'}else{v.alt=p.title;v.loading='lazy'}media.append(v);if(v.tagName==='IMG'){let zoom=e('button','zoom','Full view ↗');zoom.onclick=()=>window.presentProject(p);media.append(zoom)}}else media.append(e('span','glyph','✦'));let body=e('div','projectcontent');body.append(e('div','eyebrow',p.type||'Project'),e('h3','',p.title),e('p','',p.description||''));let row=e('div','editline'),link=safeURL(p.link);if(link){let url=new URL(link),id=url.hostname==='youtu.be'?url.pathname.slice(1):/^(www\.|m\.)?youtube\.com$/.test(url.hostname)?url.searchParams.get('v')||url.pathname.match(/^\/(?:embed|shorts)\/([\w-]{11})/)?.[1]:null;if(id&&/^[\w-]{11}$/.test(id)){let play=e('button','','▶ Watch');play.onclick=()=>open(p.title,d=>{let player=e('iframe');player.src='https://www.youtube-nocookie.com/embed/'+id;player.allowFullscreen=true;player.title=p.title;player.style.cssText='width:100%;aspect-ratio:16/9;border:0';d.append(player);d.addEventListener('close',()=>player.remove(),{once:true})});row.append(play)}}
if(link||src){
 const a=e(link?'a':'button','viewProject','View project');
 const arrow=e('span','','↗');arrow.setAttribute('aria-hidden','true');a.append(arrow);
 a.setAttribute('aria-label','View project: '+p.title+(link?' (opens in a new tab)':''));
 if(link){a.href=link;a.target='_blank';a.rel='noopener'}
 else{
  a.type='button';
  a.onclick=()=>{
   if(/\.(mp4|webm|ogg)(\?|$)/i.test(src)){
    open(p.title,d=>{const v=e('video');v.src=src;v.controls=true;v.style.width='100%';d.append(v);d.addEventListener('close',()=>v.pause(),{once:true})});
   }else if(window.presentProject)window.presentProject(p);
   else open(p.title,d=>{const img=e('img');img.src=src;img.alt=p.title;img.style.width='100%';d.append(img)});
  };
 }
 row.append(a);
}
body.append(row);card.append(media,body);g.append(card)}}
if(category){$$('[data-filter]').forEach(b=>b.onclick=()=>{currentFilter=b.dataset.filter;$$('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));render()});render()};applyProfile();})();