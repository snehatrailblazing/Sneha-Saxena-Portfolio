;(()=>{
const game=!!document.querySelector('#world'),root=document.documentElement;
if(game){
 const logo=document.querySelector('header .logo');
 if(logo)logo.textContent='← Sneha Saxena';
 document.title='Starlight Village · Sneha Saxena';
}
let christmas=true;
try {christmas=localStorage.getItem('sneha-noel-v2')!=='classic'}catch{}
const override=new URL(location.href).searchParams.get('season');
if(override)christmas=override==='christmas';
const link=document.createElement('link');link.rel='stylesheet';link.href='assets/noel/switch.css?v=dec19b';document.head.append(link);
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
const style=document.createElement('link');style.rel='stylesheet';style.href='assets/noel/night.css?v=dec19b';document.head.append(style);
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
const layer=document.createElement('div');layer.className='winterFlakes';layer.setAttribute('aria-hidden','true');
const snow=document.createElement('button');snow.type='button';snow.className='snowControl';
control.append(snow);
let running=!reduced.matches;
try{
 const saved=localStorage.getItem('sneha-snow-motion');
 if(saved==='on'||saved==='off')running=saved==='on'
}catch{}
function applySnow(){
 layer.setAttribute('data-falling',String(running));
 snow.setAttribute('aria-pressed',String(running));
 snow.setAttribute('aria-label','Animated snowfall');
 snow.textContent=running?'Snow Ⅱ':'Snow ▶';
 snow.title=running?'Pause snowfall':'Start snowfall';
}
snow.onclick=()=>{
 running=!running;applySnow();
 try{localStorage.setItem('sneha-snow-motion',running?'on':'off')}catch{}
};
applySnow();
for(let i=0;i<(game?86:170);i++){
 const f=document.createElement('i'),size=[3,5,3,4,7,3,4,3,5,2,4][i%11];
 const duration=21-size*1.45+i%5;
 f.style.cssText='left:'+(i*61.803%100)+'%;width:'+size+'px;height:'+size+'px;--travel:'+duration+'s;animation-duration:var(--travel);animation-delay:var(--phase);--phase:-'+((i*.414213+.16)%1*duration)+'s;opacity:'+(size>5?.62:.82);
 layer.append(f)
}
document.body.append(layer);
})();
(()=>{
const winter=document.documentElement.classList.contains('sneha-xmas')

const $=id=>document.getElementById(id),cv=$('world'),gl=cv.getContext('webgl',{alpha:true,antialias:true}),fx=$('fx'),g=fx.getContext('2d'),map=$('map').getContext('2d')
const {sin,cos,PI,atan2,hypot,abs,max,min}=Math,T=PI*2,clamp=(n,a,b)=>max(a,min(n,b))
let seed=721,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const cream='fff0cf',plum='452947',pink=winter?'dc2437':'ef668c',gold='ffb837',wood='a65a49',leaf=winter?'478778':'52ae70',mint='76d596',hair='482a41',skin='efaa82'
let verts=[],colors={},base=[0,0,0],detail=1
const rgb=c=>colors[c]??=(c.match(/../g).map(n=>parseInt(n,16)/255))
function point(x,y,z){let [a,b,r]=base;return [a+x*cos(r)+z*sin(r),y,b+z*cos(r)-x*sin(r)]}
function tri(a,b,c,col,k=1){
 let [x,y,z]=a,u=b[0]-x,v=b[1]-y,w=b[2]-z,p=c[0]-x,q=c[1]-y,r=c[2]-z
 let A=v*r-w*q,B=w*p-u*r,C=u*q-v*p,len=hypot(A,B,C)||1
 let L=(.76+.24*(B*.84-A*.46+C*.32)/len)*k,[R,G,D]=rgb(col)
 for(let [x,y,z] of [a,b,c])verts.push(x,y,z,R*L,G*L,D*(.89*L+.11))
}
function quad(a,b,c,d,col,k){tri(a,b,c,col,k);tri(a,c,d,col,k)}
function box(x,y,z,w,h,d,col,roll=0,pitch=0){
 let v=[]
 for(let i of [-1,1])for(let j of [-1,1])for(let l of [-1,1]){
 let a=i*w/2,b=j*h/2*cos(pitch)-l*d/2*sin(pitch),c=j*h/2*sin(pitch)+l*d/2*cos(pitch)
 v.push(point(x+a*cos(roll)-b*sin(roll),y+b*cos(roll)+a*sin(roll),z+c))}
 for(let f of ['0154','2673','1375','0462','0231','4576'])quad(...Array.from(f,i=>v[i]).reverse(),col)
}
function lathe(x,y,z,w,h,d,c,rings,n,roll=0){
 let last
 for(let [Y,R] of rings){let row=[]
 for(let i=0;i<=n;i++){let a=i*T/n,X=w*R*cos(a),b=h*Y;row.push(point(x+X*cos(roll)-b*sin(roll),y+X*sin(roll)+b*cos(roll),z+d*R*sin(a)))
 if(last&&i)quad(last[i-1],row[i-1],row[i],last[i],c)}
 last=row}
}
function ball(x,y,z,w,h,d,c,n=9,r=0){
 let m=max(3,Math.floor(n*.55)),rings=[]
 for(let j=0;j<=m;j++){let a=PI*(j/m-.5);rings.push([sin(a),cos(a)])}
 lathe(x,y,z,w,h,d,c,rings,n,r)
}
function tube(x,y,z,w,h,c,t=1,n=12,r=0){lathe(x,y,z,w,h,w,c,[[-.5,0],[-.5,1],[.5,t],[.5,0]],n,r)}
function shade(x,z,w,d,y=.014){
 for(let i=0;i<12;i++){let a=i*T/12,b=a+T/12;tri(point(x,y,z),point(x+w*cos(b),y,z+d*sin(b)),point(x+w*cos(a),y,z+d*sin(a)),'527f66',1.07)}
}
function mesh(){let a=new Float32Array(verts);verts=[]
 if(!gl)return a
 let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);return {b,n:a.length/6}}
const names=['3D Modeling','Lighting','Motion Graphics','Graphic Design','Handmade Arts','Short Films'],ids=['workshop','lighting','motion','design','concept','screening'],links=['3d-modeling','lighting','motion-graphics','graphic-design','handmade-arts','short-films'],tones=['b694ff','ffaf47','48bbcf','ed769d','7ec470','937dec'],places=[],blocks=[]
const radius=62
function arch(x,y,z,r,col){box(x,y/2,z,2*r,y,.13,col);tubeFront(x,y,z,r,col)}
function tubeFront(x,y,z,r,col){for(let i=0;i<24;i++){let a=i*T/24,b=a+T/24;tri(point(x,y,z),point(x+r*cos(a),y+r*sin(a),z),point(x+r*cos(b),y+r*sin(b),z),col,1.12)}}
function bush(x,z,h){shade(x,z,h,h*.7);ball(x,h*.45,z,h*.78,h*.63,h*.62,leaf);for(let i=0;i<6;i++){let a=i*2.4;ball(x+h*.6*sin(a),h*(.55+rnd()*.44),z+h*.49*cos(a),.126,.137,.13,[cream,pink,gold][i%3],6)}}
function cottage(k){
 let c=winter?['8e263e','b54b37','1d7163','bd2c3e','2b6754','a02b35'][k]:tones[k]
 box(0,1.86,0,6,3.72,4.1,cream);box(0,.45,0,6.13,.89,4.18,c)
 for(let j of [-1,1]){
 box(j*2.92,1.85,2.06,.19,3.7,.18,wood)
 box(j*1.66,4.5,0,3.96,.44,5.1,c,-j*.55)
 if(winter){
  box(j*1.66,4.82,0,4.02,.21,5.22,'f5fbff',-j*.55)
  for(let n=0;n<10;n++){
   const u=.18+.34*n
   ball(j*u,5.21-u*.612,2.68,.092,.135,.092,['fff5aa','ec3846','ffc043'][n%3],6)
  }
  box(j*2.4,.34,3.48,.72,.68,.66,c)
  box(j*2.4,.34,3.48,.14,.7,.68,gold)
  box(j*2.4,.36,3.48,.74,.13,.68,gold)
 }
 box(j*1.66,4.35,2.54,3.96,.21,.16,cream,-j*.55)
 for(let i=0;i<11;i++)box(j*1.67,4.71,-2.38+i*.47,3.91,.08,.065,cream,-j*.55)
 box(j*1.99,1.99,2.14,1.2,1.55,.15,wood);box(j*1.99,2,2.24,1,1.32,.08,'ffda87')
 for(let m of [-1,1])box(j*1.99+m*.66,1.99,2.24,.23,1.4,.14,c)
 box(j*1.99,2,2.31,.07,1.4,.06,cream);box(j*1.99,2,2.31,1.1,.07,.06,cream)
 box(j*2,1.25,2.31,1.47,.22,.52,wood)
 for(let i=-2;i<=2;i++)ball(j*2+i*.25,1.47,2.39,.14,.17,.16,i%2?leaf:pink,6)
 bush(j*2.45,2.75,.86)
 }
 for(let z of [2.05,-2.05])tri(point(-3,3.6,z),point(3,3.6,z),point(0,5.52,z),cream,1.09)
 box(2.1,4.7,-.94,.75,2,.76,wood);box(2.1,5.7,-.94,.94,.23,.95,cream)
 arch(0,1.83,2.14,1.06,wood);arch(0,1.83,2.24,.9,c);tubeFront(0,1.98,2.35,.46,cream);tubeFront(0,1.98,2.36,.36,'7cd9eb');ball(.6,1.02,2.41,.12,.12,.12,gold)
 tubeFront(0,4.16,2.13,.63,wood);tubeFront(0,4.16,2.16,.53,'ffdf84');box(0,4.16,2.2,.07,1,.1,cream);box(0,4.16,2.2,1,.07,.1,cream)
 box(0,.11,2.56,2.55,.22,.85,'daa384')
}
const chunks=[],rails=[],hazards=[],gems=[],fans=[],clouds=[]
function chunk(x,z,r){chunks.push({x,z,r,m:mesh()})}
function scenery(){for(let p of chunks){
 let a=p.x-cam[0],b=p.z-cam[2],d=a*sin(yaw)-b*cos(yaw)
 if(d+p.r<0||abs(a*cos(yaw)+b*sin(yaw))>max(0,d)*aspect/fov+p.r*(2+aspect)||d>82+p.r)continue
 draw(p.m)
}}
function ring(r,R,h,color,n=120){
 for(let i=0;i<n;i++){let a=i*T/n,b=(i+1)*T/n
 quad(point(sin(a)*r,h,cos(a)*r),point(sin(a)*R,h,cos(a)*R),point(sin(b)*R,h,cos(b)*R),point(sin(b)*r,h,cos(b)*r),color)}
}
function lane(a,r,u=0){return [r*sin(a)+u*cos(a),-r*cos(a)+u*sin(a)]}
function at(a,r,u=0){base=[...lane(a,r,u),-a]}
function pine(X,Z,h,i,decorated=false){
 if(winter){
  for(let j=0;j<3;j++){
   const r=(.29-.047*j)*h
   tube(X,(.46+j*.21)*h,Z,r*.81,h*.4,'f3fbff',0,9)
   if(decorated)for(let k=0;k<8;k++){
    const a=k*T/8+j*.44
    ball(X+sin(a)*r*.91,(.195+j*.21)*h,Z+cos(a)*r*.91,.109,.109,.109,['ffd569','ed1e40','fff4bf'][(k+j)%3],5)
   }
  }
  if(decorated)ball(X,h*1.079,Z,.18,.22,.18,'ffcc42',6)
 }
 shade(X,Z,h*.41,h*.32);tube(X,.24*h,Z,h*.046,h*.46,wood,.7,7)
 for(let j=0;j<3;j++)tube(X,(.4+j*.21)*h,Z,(.29-.047*j)*h,h*.5,['247762','309370','62b879'][j],0,9)
}
function cherry(X,Z,h,i){
 shade(X,Z,h*.5,h*.39);tube(X,.32*h,Z,h*.06,h*.64,wood,.55,9)
 for(let j=-1;j<=1;j++){
 tube(X+j*h*.1,h*.5,Z,h*.032,h*.43,wood,.5,7,-j*.6)
 ball(X+j*.21*h,h*(j?.67:.88),Z+j*.04*h,h*.29,h*.29,h*.33,(i%3?['f297aa','ffd0cb','fbabc4']:['6fb46a','9ddb70','80c572'])[j+1],9)}
}
tube(0,-.34,0,80,.68,winter?'e5f4fc':'92cb75',1,128)
ring(27,37,.028,winter?'81bdd7':'59c9d9');ring(27,28,.034,'97e6dd');ring(36,37,.034,'97e6dd')
ring(26.3,27,.026,'f6d394');ring(37,37.7,.026,'f6d394')
ring(41,47,.022,'b69f83');ring(41.3,46.7,.026,'82788a');ring(43.91,44.09,.03,'fff3bd')
tube(0,.018,0,8,.036,'efc892',1,72);ring(7.4,7.65,.04,cream)
for(let i=0;i<175;i++){let [xx,zz]=lane(rnd()*T,28+rnd()*8);box(xx,.045,zz,.3+rnd()*1.15,.008,.046,'c0fbef')}
chunk(0,0,100)
for(let i=0;i<6;i++){
 let a=i*T/6,[X,Z]=lane(a,radius),[sx,sz]=lane(a,radius-4.3)
 places.push({x:sx,z:sz,name:names[i],got:false})
 at(a,radius);blocks.push([X,Z,3.65]);cottage(i)
 for(let m of [-1,1]){
 for(let j=0;j<8;j++)box(m*(1.9+j*.52),.53,4.5,.16,1,.18,cream)
 for(let j of [.34,.76])box(m*3.7,j,4.5,3.9,.12,.11,cream)
 }
 chunk(X,Z,7)
 at(a,0)
 for(let part=0;part<3;part++){
 for(let j=0;j<18;j++){
 let r=part*18+j+6
 if(r>=41&&r<=47)continue
 if(r>=27&&r<=37){
 box(0,.049,-r,6.6,.1,.982,j%2?'bb7958':'c68961')
 for(let m of [-1,1]){
 if(j%2)tube(m*3.19,.62,-r,.111,1.23,wood)
 box(m*3.19,1,-r,.15,.15,1.03,cream)
 }}else{
 box(0,.019,-r,5.85,.03,1.004,'e9bb88')
 for(let m of [-1,1])box(2.8*m,.041,-r,.135,.022,1,cream)
 if(j%2===0)box(0,.042,-r,.09,.016,.57,cream)
 }}
 chunk(...lane(a,part*18+14),13)}
 for(let j of [9,25,38,54]){
 for(let m of [-1,1]){let u=3.34*m
 tube(u,1.53,-j,.093,3,plum);tube(u,.245,-j,.21,.49,plum,.7)
 tube(u,2.77,-j,.32,.16,gold);tube(u,3.16,-j,.24,.64,'fff390',1.3,6);tube(u,3.67,-j,.46,.41,plum,.01,6)
 blocks.push([...lane(a,j,u),.36])
 }
 chunk(...lane(a,j),6)}
 for(let j of [14,21,32,51]){
 let moving=j===21||j===51,u=moving?0:(j===14?1:-1)*(i%2?1:-1)*1.28
 hazards.push({a,r:j,u,moving,w:moving?1.02:1.44,h:.83,phase:i+j})
 }
 for(let r of [10,17.6,25,29,35,40,48,55])gems.push({pos:lane(a,r),got:false})
 for(let side of [-1,1]){
 for(let j of [10,16,22,39,50,57,65]){
 let [tx,tz]=lane(a,j,side*(j===10?4.65:5.2+rnd()*3))
 base=[0,0,0];(winter?pine:(j%2===0?cherry:pine))(tx,tz,4+rnd()*3,i+j,true);blocks.push([tx,tz,.52]);chunk(tx,tz,6)
 }}
 let b=a+PI/6
 at(b,23);tube(0,3,0,2,6,cream,.68);tube(0,6.9,0,1.9,2.2,tones[i],0)
 for(let j=1;j<=3;j++)box(0,j*1.45,2-j*.14,.55,.75,.19,'556586')
 fans.push({p:lane(b,23),a:b});blocks.push([...lane(b,23),2.2]);chunk(...lane(b,23),9)
 for(let j=0;j<6;j++){let r=14+j*9;at(b,r);if(j===2||j===3)continue
 for(let k=0;k<6;k++){let u=(rnd()-.5)*r*.63,v=rnd()*6-3;pine(u,v,3+rnd()*6,i);blocks.push([...lane(b,r-v,u),.44])}
 chunk(...lane(b,r),r*.38+7)}
}
base=[0,0,0]
for(let i=0;i<42;i++){
 let a=i*T/42,[tx,tz]=lane(a,78+rnd()*12),h=14+rnd()*25
 tube(tx,h*.41,tz,17,h,['8bafbe','94acd6','8996c0'][i%3],.08,7)
 tube(tx,h*.826,tz,4.32,h*.19,'fff8f6',.3,7)
 ball(tx*.8,15+rnd()*9,tz*.8,9,2,6,'fffaff',8)
 chunk(tx,tz,30)
}
for(let i=0;i<72;i++){
 let a=i*T/72
 for(let j=0;j<63;j++){
 let r=6+rnd()*57,t=a+rnd()*.08,[xx,zz]=lane(t,r)
 if(r<8||abs(sin(3*t))*r<9.4||r>26&&r<38||r>40&&r<48)continue
 let h=.12+rnd()*.36
 if(!winter)for(let u of [-1,1])tri([xx-.09,0,zz],[xx+.09,0,zz],[xx+u*.19,h,zz],leaf)
 if(!winter&&j%3===0)ball(xx,h,zz,.134,.13,.139,[gold,pink,cream,'a086fb'][j%4],5)
 }chunk(...lane(a,34),31)
}
for(let j=0;j<4;j++){
 let u=j*PI/2
 box(sin(u)*1.68,cos(u)*1.68,0,.21,3.36,.18,wood,-u)
 box(sin(u)*2.2,cos(u)*2.2,.07,.68,2.25,.15,cream,-u)}
ball(0,0,.23,.45,.45,.34,gold)
const rotor=mesh()
tube(0,0,0,.27,.1,gold,1,14,PI/2)
const token=mesh()
for(let k of [-1,1]){
 box(k*.89,.32,0,.14,.62,.2,wood);box(k*.89,.09,0,.5,.13,.53,plum)}
box(0,.59,0,2,.48,.29,'ec503a')
for(let k=-2;k<3;k++)box(k*.39,.59,.001,.16,.48,.304,cream,-.36)
const barrier=mesh()
ball(0,0,0,2.1,2.51,2.1,'fa748c',14)
for(let j=0;j<8;j++)ball(1.25*cos(j*PI/4),0,1.25*sin(j*PI/4),.96,2.45,.96,j%2?'ffdc85':'ee697f',10)
tube(0,-3,0,.64,.73,wood,1.2,8);for(let m of [-1,1])tube(m*.59,-2.28,0,.042,1.1,wood)
const balloon=mesh()
// Longer, articulated proportions with a layered jacket, boots, braid and satchel.
const denim='44446b',jacket='c84068'
lathe(0,1.21,0,.246,.32,.163,jacket,[[-1,0],[-.97,1],[-.34,.79],[.43,.97],[.78,1],[1,.54]],22)
tube(0,.927,0,.232,.07,'852e55',1,22)
tube(0,1.52,0,.098,.22,skin)
ball(0,1.78,.02,.25,.313,.25,hair,24)
ball(0,1.754,-.076,.209,.269,.21,skin,24)
for(let m of [-1,1]){
 ball(m*.084,1.766,-.264,.024,.036,.019,plum,12)
 ball(m*.084,1.779,-.283,.008,.01,.006,cream,8)
 ball(m*.134,1.715,-.233,.034,.015,.015,'ed8873')
 ball(m*.17,1.88,-.173,.071,.135,.08,hair,14,m*.45)
 ball(m*.19,1.70,.08,.083,.234,.14,hair,16)
 box(m*.142,1.335,.137,.048,.29,.052,wood,-m*.13)
 box(m*.119,1.323,-.132,.048,.296,.063,wood,m*.16)
}
ball(0,1.661,-.266,.042,.009,.009,'ac4256')
ball(0,1.737,-.277,.024,.026,.019,skin)
ball(0,2.014,.013,.293,.119,.289,'d93452',28,-.14)
tube(0,1.96,0,.249,.056,'ac3455',1,30);ball(-.03,2.144,0,.043,.041,.043,jacket)
for(let i=0;i<5;i++)ball(.143+sin(i*T/5)*.048,2.003+cos(i*T/5)*.048,.25,.032,.032,.021,cream,10)
ball(.143,2,.266,.023,.023,.023,gold)
for(let i=0;i<7;i++)ball(.025*sin(i*3),1.76-i*.065,.247+.015*i,.104-i*.007,.095,.086,hair,12)
ball(0,1.334,.34,.069,.045,.055,pink)
tube(0,1.485,0,.157,.098,'ffbf55',1.2,18)
box(0,1.169,.209,.369,.38,.172,'9d4730')
box(0,1.17,.241,.351,.36,.167,'d48039')
box(0,1.25,.331,.363,.162,.031,'f7a64d');box(0,1.189,.359,.058,.106,.022,wood)
ball(0,1.175,.377,.022,.022,.011,gold)
const body=mesh()
ball(0,-.151,0,.096,.214,.103,jacket,14)
const arm=mesh()
tube(0,-.14,0,.068,.285,jacket,1.28,16);tube(0,-.275,0,.07,.055,cream,1,14);ball(0,-.354,0,.062,.087,.067,skin,12)
const forearm=mesh()
lathe(0,-.213,0,.112,.25,.126,denim,[[-1,.74],[-.45,.87],[.44,1.08],[1,.96]],16)
const leg=mesh()
tube(0,-.174,0,.072,.427,denim,1.2,16)
tube(0,-.351,0,.09,.181,'793435',1.06,16);tube(0,-.278,0,.097,.05,cream,1,16)
ball(0,-.425,-.04,.094,.076,.169,'923e36',16);box(0,-.474,-.047,.174,.046,.295,'542d39')
const boot=mesh()
function wheel(u,v,w,r){
 tube(u,v,w,r,.19,'292435',1,18,PI/2)
 for(let m of [-1,1]){
 tube(u+m*.102,v,w,r*.68,.024,'dad6c5',1,16,PI/2)
 tube(u+m*.128,v,w,r*.38,.03,plum,1,12,PI/2)
 }}
for(let m of [-1,1]){
 wheel(.886*m,.406,1.07,.39);wheel(.886*m,.406,-1.07,.39)
 box(.721*m,.846,0,.253,.46,2.85,'d7385b')
 box(.793*m,1.081,0,.122,.055,2.67,cream)
 box(.739*m,1.255,-.684,.066,.572,.071,plum,0,.32)
 box(.939*m,1.249,-.69,.236,.14,.154,'ff6780')
 box(.535*m,.804,1.738,.35,.18,.093,'ad173f')
 ball(.549*m,.811,-1.72,.15,.14,.07,'fff5aa')
 box(.503*m,.778,.595,.446,.65,.18,wood)
}
box(0,.535,0,1.67,.331,3.404,'9d2848')
box(0,.874,-1.201,1.64,.361,1.01,'fa5266')
box(0,.824,1.202,1.69,.423,1.021,'fa5266')
box(0,.516,1.781,1.76,.149,.154,cream)
box(0,.794,1.727,.417,.186,.043,cream)
box(0,1.526,-.594,1.551,.072,.068,plum)
box(0,.732,.351,.801,.173,.755,'623346')
box(0,.97,.833,.681,.661,.192,'904331')
box(0,1.027,-.452,.697,.078,.082,plum)
const car=mesh()
wheel(0,.345,-.787,.317);wheel(0,.345,.72,.317)
box(0,.358,0,.412,.127,1.477,'21998e')
ball(0,.54,.619,.331,.338,.557,'23baa9',16)
ball(0,.792,.339,.249,.126,.532,wood,14)
box(0,.737,-.586,.41,.822,.203,'42cebc',0,.18)
box(0,1.159,-.513,.845,.073,.086,plum)
ball(0,1.176,-.594,.184,.167,.113,cream)
box(0,.649,1.163,.218,.111,.069,'fa4058')
const scooter=mesh()
for(let i=0;i<10;i++){
 let pt=j=>[sin(j*PI/5)*(j%2?.27:.56),cos(j*PI/5)*(j%2?.27:.56),0]
 tri([0,0,.18],pt(i+1),pt(i),'ffcf23',1.25);tri([0,0,-.18],pt(i),pt(i+1),'ffdf51',1.3)
}
const star=mesh()
shade(0,0,.57,.38,.061);const shadow=mesh()
let W,H,aspect
function resize(){W=innerWidth;H=innerHeight;aspect=W/H;const d=gl?min(devicePixelRatio||1,1.6,1650/W):min(1,970/W,820/H);cv.width=W*d;cv.height=H*d;fx.width=W;fx.height=H;if(gl)gl.viewport(0,0,cv.width,cv.height)}
onresize=resize;resize()
let x=0,z=2.3,y=0,vy=0,yaw=0,face=0,pitch=.285,walk=0,pace=0,joyX=0,joyZ=0,cam,right,forward,up,near=-1,score=0,last=performance.now(),time=0,done=false,boost=false,particles=[],keys=new Set(),fov=1.42,dist=5.35,fxSound,muted=true,msgTimer
let program,uni={},attr,arr=[],fallback
if(gl){
 function shader(type,source){let o=gl.createShader(type);gl.shaderSource(o,source);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o}
 program=gl.createProgram()
 gl.attachShader(program,shader(gl.VERTEX_SHADER,`
 attribute vec3 position,color;
 uniform vec3 eye,right,up,forward,offset;
 uniform vec4 rot;uniform vec3 local;
 uniform vec2 scale;
 varying vec3 col;
 void main(){
 vec3 p=position;p.x*=local.x;p.xy=mat2(local.y,local.z,-local.z,local.y)*p.xy;
 p.yz=mat2(rot.z,rot.w,-rot.w,rot.z)*p.yz;
 p.xz=mat2(rot.x,-rot.y,rot.y,rot.x)*p.xz;
 p+=offset;
 vec3 v=p-eye;
 float d=dot(v,forward);
 gl_Position=vec4(dot(v,right)*scale.x,dot(v,up)*scale.y,1.0008*d-.12,d);
 col=mix(color,vec3(.94,.87,1.),smoothstep(13.,84.,d)*.89);
 }`))
 gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}`));gl.linkProgram(program);gl.useProgram(program)
 for(let n of ['eye','right','up','forward','offset','rot','scale','local'])uni[n]=gl.getUniformLocation(program,n)
 attr=['position','color'].map(n=>gl.getAttribLocation(program,n));gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0)
}else fallback=cv.getContext('2d')
function project(X,Y,Z){
 let a=X-cam[0],b=Y-cam[1],c=Z-cam[2],d=a*forward[0]+b*forward[1]+c*forward[2],k=fov*H*.5/d
 return [W*.5+(a*right[0]+c*right[2])*k,H*.5-(a*up[0]+b*up[1]+c*up[2])*k,d]}
function draw(m,X=0,Y=0,Z=0,a=0,b=0,sx=1,roll=0){
 if(gl){gl.uniform3f(uni.local,sx,cos(roll),sin(roll));gl.uniform3f(uni.offset,X,Y,Z);gl.uniform4f(uni.rot,cos(a),sin(a),cos(b),sin(b));gl.bindBuffer(gl.ARRAY_BUFFER,m.b)
 attr.forEach((n,i)=>{gl.enableVertexAttribArray(n);gl.vertexAttribPointer(n,3,gl.FLOAT,false,24,i*12)})
 gl.drawArrays(gl.TRIANGLES,0,m.n);return}
 soft(m,X,Y,Z,a,b,sx,roll)}
let pixels,zbuf,buffer,cw,ch,prevView,bg,depth
function startSoft(){
 cw=cv.width;ch=cv.height
 if(!buffer||cw!==buffer.width||ch!==buffer.height){buffer=fallback.createImageData(cw,ch);pixels=new Uint32Array(buffer.data.buffer);zbuf=new Float32Array(cw*ch)}
 pixels.fill(0);zbuf.fill(0)
}
function raster(x1,y1,q1,x2,y2,q2,x3,y3,q3,col){
 let l=max(0,Math.ceil(min(x1,x2,x3))),r=min(cw-1,Math.floor(max(x1,x2,x3))),t=max(0,Math.ceil(min(y1,y2,y3))),b=min(ch-1,Math.floor(max(y1,y2,y3)))
 if(r<l||b<t)return
 let X=x2-x1,Y=y2-y1,U=x3-x1,V=y3-y1,A=X*V-U*Y
 if(abs(A)<.0001)return
 let du=V/A,dv=-Y/A,eu=-U/A,ev=X/A
 for(let j=t;j<=b;j++){
 let u=(l-x1)*du+(j-y1)*eu,v=(l-x1)*dv+(j-y1)*ev,idx=j*cw+l
 for(let i=l;i<=r;i++,idx++,u+=du,v+=dv){
 if(u<-.00001||v<-.00001||u+v>1.00001)continue
 let q=q1+(q2-q1)*u+(q3-q1)*v
 if(q>zbuf[idx]){zbuf[idx]=q;pixels[idx]=col}
 }}
}
const tx=new Float64Array(4),ty=new Float64Array(4),tz=new Float64Array(4),px=new Float64Array(5),py=new Float64Array(5),pq=new Float64Array(5)
function soft(m,X,Y,Z,a,b,sx,roll){
 let cr=cos(roll),sr=sin(roll),co=cos(a),si=sin(a),cp=cos(b),sp=sin(b),F=ch*.5*fov
 for(let i=0;i<m.length;i+=18){
 let mask=15,far=0
 for(let j=0;j<3;j++){let n=i+j*6,xx=m[n]*sx*cr-m[n+1]*sr,vv=m[n]*sx*sr+m[n+1]*cr,ww=m[n+2],w=ww*cp+vv*sp
 let u=X+xx*co+w*si-cam[0],v=Y+vv*cp-ww*sp-cam[1],h=Z-xx*si+w*co-cam[2]
 let x=tx[j]=(u*right[0]+h*right[2])*F,y=ty[j]=-(u*up[0]+v*up[1]+h*up[2])*F,d=tz[j]=u*forward[0]+v*forward[1]+h*forward[2]
 far=max(far,d);mask&=(x<-cw*.5*d?1:0)|(x>cw*.5*d?2:0)|(y<-ch*.5*d?4:0)|(y>ch*.5*d?8:0)
 }
 if(mask||far<.07)continue
 let n=0
 for(let j=0;j<3;j++){
 let k=(j+1)%3,d=tz[j],e=tz[k]
 if(d>=.07){px[n]=cw*.5+tx[j]/d;py[n]=ch*.5+ty[j]/d;pq[n++]=1/d}
 if((e>=.07)!=(d>=.07)){let f=(.07-d)/(e-d);px[n]=cw*.5+(tx[j]+f*(tx[k]-tx[j]))/.07;py[n]=ch*.5+(ty[j]+f*(ty[k]-ty[j]))/.07;pq[n++]=1/.07}
 }
 let fog=clamp((far-13)*.0115,0,.86),w=255*(1-fog),col=0xff000000|(min(255,m[i+3]*w+237*fog))|(min(255,m[i+4]*w+218*fog)<<8)|(min(255,m[i+5]*w+255*fog)<<16)
 for(let k=2;k<n;k++)raster(px[0],py[0],pq[0],px[k-1],py[k-1],pq[k-1],px[k],py[k],pq[k],col)
 }}
function camera(){
 let h=sin(yaw),c=cos(yaw),cp=cos(pitch),sp=sin(pitch)
 right=[c,0,h];forward=[h*cp,-sp,-c*cp];up=[h*sp,cp,-c*sp]
 let range=ride?7.4:aspect<.8?6.3:5.05
 for(let [bx,bz,r] of blocks){
 let along=(bx-x)*-h+(bz-z)*c,side=abs((bx-x)*c+(bz-z)*h)
 if(along>0&&side<r+.15)range=min(range,max(2.22,along-Math.sqrt((r+.15)**2-side**2)-.12))}
 dist=abs(range-dist)<.01?range:dist+.24*(range-dist)
 cam=[x-h*dist*cp,(ride?1.45:1.13)+y*.64+dist*sp,z+c*dist*cp]
 if(gl){gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);for(let [k,v] of Object.entries({eye:cam,right,up,forward}))gl.uniform3fv(uni[k],v);gl.uniform2f(uni.scale,fov/aspect,fov)}
}
let ride=0,velocity=0,heading=0,coins=0,brake=0,noticeAt=-5,driveYaw=0
const vehicles=[null,{name:'Roadster',speed:20,steer:1.82},{name:'Scooter',speed:13,steer:2.7}]
const footHints=$('hint').innerHTML
function change(n){
 if(y>.02)return
 ride=n;heading=yaw;face=-heading;velocity=0;driveYaw=0;clear()
 $('hint').innerHTML=n?'<kbd>W</kbd> Accelerate　<kbd>S</kbd> Brake / reverse　<kbd>A D</kbd> Steer　<kbd>Space</kbd> Jump':footHints
 $('drive').textContent=n?'F · On foot':'F · Drive'
 $('readout').textContent=''
 say(n?vehicles[n].name+'  •  Accelerate, steer and jump!':'Exploring on foot')
}
function garage(){
 if(y>.02){say("Land first to switch rides");return}
 if(ride){change(0);return}
 menu(false);$('title').textContent='Choose your ride';$('copy').textContent='Call a vehicle to your location. Steer with A / D or the joystick. Use Space to hop barriers.'
 $('list').replaceChildren()
 for(let n of [1,2]){
 let b=document.createElement('button');b.textContent=n===1?'Coral Roadster  ·  Fast touring':'Mint Scooter  ·  Tight turns'
 b.onclick=()=>{$('modal').close();change(n)};$('list').append(b)}
}
$('drive').onclick=garage
function free(u,v){
 let R=hypot(u,v),margin=ride===1?.67:ride?.27:.18
 if(R>65)return false
 for(let [a,b,r] of blocks)if((u-a)**2+(v-b)**2<(r+margin)**2)return false
 for(let i=0;i<6;i++){
 let a=i*T/6,f=u*sin(a)-v*cos(a),r=abs(u*cos(a)+v*sin(a))
 if(f<0)continue
 if(R>26.8&&R<37.3&&r<3.22+margin&&r>2.95-margin)return false
 if(abs(f-57.5)<.31+margin&&r>1.5-margin&&r<5.9)return false
 }
 if(y<.83)for(let h of hazards){
 let f=u*sin(h.a)-v*cos(h.a),r=u*cos(h.a)+v*sin(h.a)
 if(abs(f-h.r)<.38+margin&&abs(r-h.u)<h.w+margin){
 if(time-noticeAt>2){say('Jump over the barrier or go around it');noticeAt=time;tone(155)}
 return false}}
 return true
}
function jump(){if(y===0){vy=ride?6.85:6.5;tone(300)}}
function update(dt){
 for(let h of hazards)if(h.moving)h.u=1.7*sin(time*1.66+h.phase)
 let turn=+keys.has('ArrowRight')-keys.has('ArrowLeft')
 let u=joyX+(+keys.has('KeyD')-keys.has('KeyA')),v=joyZ+(+(keys.has('KeyW')||keys.has('ArrowUp'))-(keys.has('KeyS')||keys.has('ArrowDown')))
 let amount=hypot(u,v),speed=dt*((keys.has('ShiftLeft')||keys.has('ShiftRight')||hypot(joyX,joyZ)>.9)?8:4.7)/max(1,amount)
 let dx,dz
 if(ride){
 let vehicle=vehicles[ride]
 let target=clamp(v,-.46,1)*vehicle.speed
 velocity+=clamp(target-velocity,-dt*20,dt*13)
 heading+=clamp(u+turn,-1,1)*vehicle.steer*dt*(velocity<-.1?-1:1)
 driveYaw*=Math.exp(-dt*2.4);yaw=heading+driveYaw;face=-heading
 dx=velocity*dt*sin(heading);dz=-velocity*dt*cos(heading)
 }else{
 yaw+=dt*2.3*turn
 dx=(u*cos(yaw)+v*sin(yaw))*speed;dz=(u*sin(yaw)-v*cos(yaw))*speed
 if(amount>.06){let a=atan2(-dx,-dz)-face;face+=atan2(sin(a),cos(a))*min(1,14*dt)}
 }
 vy-=dt*15;y=max(0,y+dt*vy);if(!y)vy=0
 if(free(x+dx,z+dz)){x+=dx;z+=dz}else if(ride)velocity=0
 else{if(free(x+dx,z))x+=dx;if(free(x,z+dz))z+=dz}
 let R=hypot(x,z)
 if(R>27&&R<37&&abs(sin(3*atan2(x,-z)))*R>9.9){
 let dir=atan2(x,-z),r=R<32?24:40
 x=r*sin(dir);z=-r*cos(dir);velocity=0;vy=y=0;tone(150);say('Splash! Take one of the six wooden bridges.')
 }
 for(let p of gems)if(!p.got&&hypot(p.pos[0]-x,p.pos[1]-z)<1.25){
 p.got=true;coins++;tone(770);burst(6);try{sessionStorage.setItem('trailCoins',JSON.stringify(gems.map(v=>v.got)))}catch{}
 if(coins===gems.length)say('All trail coins collected!')}
 let label=(ride?vehicles[ride].name+'  ·  '+Math.round(abs(velocity)*3.6)+' km/h   ·   ':'')+'◉ '+coins+' / '+gems.length
 if($('readout').textContent!==label)$('readout').textContent=label
 pace+=(min(1,amount)-pace)*min(1,12*dt);walk+=dt*(speed/dt>5?14:10)*pace
 near=-1
 places.forEach((p,i)=>{
 let d=hypot(p.x-x,p.z-z)
 if(d<2.65)near=i
 if(d<2.65&&!p.got){
 p.got=true;score++;$('score').textContent=score+' / 6';tone(450+score*70);setTimeout(()=>tone(890),140)
 burst(score===6?120:26);say(score===6?'All six stars! You completed Starlight Village.':'★ '+p.name+' star collected')
 try{sessionStorage.setItem("studioStars",JSON.stringify(places.map(p=>p.got)))}catch{};if(score===6){$('score').parentNode.firstChild.textContent='🏆';$('score').previousSibling.textContent=' Village complete ';done=true}
 }})
 let action=$('action');action.hidden=near<0
 if(near>=0&&action.dataset.index!=near){action.dataset.index=near;action.href=links[near]+'.html';action.textContent='E · Open '+names[near]+' ↗'}
}
function burst(n){for(let i=0;i<n;i++)particles.push([W/2,H*.45,(rnd()-.5)*600,-rnd()*550,1.6,tones[i%6]])}
function frame(now){
 let dt=min(.19,max(.001,(now-last)/1000));last=now;requestAnimationFrame(frame)
 if($('modal').open)return
 let steps=Math.ceil(dt/.016);for(let j=0;j<steps;j++){time+=dt/steps;update(dt/steps)}camera();if(!gl){
 startSoft()
 const view=[cw,ch,...cam,...forward].join(',')
 if(view===prevView){pixels.set(bg);zbuf.set(depth)}
 else{scenery();if(!bg||bg.length!==pixels.length){bg=new Uint32Array(pixels.length);depth=new Float32Array(pixels.length)}bg.set(pixels);depth.set(zbuf);prevView=view}
 }else scenery()
 for(let h of hazards){
 let [u,v]=lane(h.a,h.r,h.u)
 draw(barrier,u,.08,v,-h.a,0,h.w)}
 for(let p of gems)if(!p.got&&hypot(x-p.pos[0],z-p.pos[1])<42)draw(token,p.pos[0],1.09+.15*sin(time*3+p.pos[0]),p.pos[1],time*3)
 for(let f of fans)draw(rotor,f.p[0]-sin(f.a)*2.37,5.67,f.p[1]+cos(f.a)*2.37,-f.a,0,1,time*.61)
 for(let i=0;i<4;i++)draw(balloon,25*sin(i*1.56+time*.02),14+i*2+sin(time+i),-25*cos(i*1.56+time*.02))
 draw(shadow,x,.06,z,face,0,ride===1?2:1)
 let height=y+(ride?(ride===1?.134:-.095):.034+(1-cos(2*walk))*.036*pace)+.009*sin(time*3)
 if(ride)draw(ride===1?car:scooter,x,y+.058,z,face)
 function limb(m,u,v,w,b){draw(m,x+u*cos(face)+w*sin(face),height+v,z+w*cos(face)-u*sin(face),face,b)}
 draw(body,x,height,z,face)
 for(let m of [-1,1]){
 let s=m*sin(walk)*.633*pace
 let hip=ride?1.46:y>0?.46+m*.39:s
 let knee=ride?.22:y>0?hip-.91:hip-max(0,m*cos(walk))*.85*pace
 limb(leg,m*.116,.971,0,hip)
 limb(boot,m*(ride===2?.19:.116),.971-.415*cos(hip),-.415*sin(hip),knee)
 let shoulder=ride?.91:y>0?-1.15:-s*.87
 limb(arm,m*.234,1.402,0,shoulder)
 limb(forearm,m*.234,1.402-.308*cos(shoulder),-.308*sin(shoulder),ride?1.14:shoulder+.32+pace*.35)
 }
 places.forEach((p,i)=>{if(!p.got)draw(star,p.x,1.37+.17*sin(time*2.7+i),p.z,time*1.9+i)})
 if(!gl)fallback.putImageData(buffer,0,0)
 hud(dt)
}
function hud(dt){
 g.clearRect(0,0,W,H);g.textAlign='center';g.font='14px Round'
 map.clearRect(0,0,230,230);map.save();map.translate(115,115);map.rotate(-yaw);map.strokeStyle="#95e9ff";map.lineWidth=11;map.beginPath();map.arc(0,0,53,0,T);map.stroke();map.strokeStyle="#d6c7a6";map.lineWidth=5;map.beginPath();map.arc(0,0,73,0,T);map.stroke()
 for(let [i,p] of places.entries()){
 let [a,b,d]=project(p.x*1.073,6.8,p.z*1.073)
 if(d>2&&d<73&&abs(a-W/2)<W*.5-65&&b>76&&!(a>W-200&&b<210)){
 let w=g.measureText(p.name).width+32
 g.fillStyle='#fff9f1ed';g.beginPath();g.roundRect(a-w/2,b-17,w,32,16);g.fill();g.fillStyle='#422b55';g.fillText((p.got?'✓ ':'')+p.name,a,b+4)
 }
 map.strokeStyle='#ffffff77';map.lineWidth=4;map.beginPath();map.moveTo(0,0);map.lineTo(p.x*1.66,p.z*1.66);map.stroke();map.fillStyle=p.got?'#a2ffc3':'#ffdb58';map.beginPath();map.arc(p.x*1.66,p.z*1.66,9,0,T);map.fill()
 }
 map.translate(x*1.66,z*1.66);map.rotate(yaw);map.fillStyle='white';map.beginPath();map.moveTo(0,-15);map.lineTo(11,11);map.lineTo(0,6);map.lineTo(-11,11);map.fill();map.restore()
 for(let p of particles){p[0]+=p[2]*dt;p[1]+=p[3]*dt;p[3]+=620*dt;p[4]-=dt;g.fillStyle='#'+p[5];g.fillText('✦',p[0],p[1])}particles=particles.filter(p=>p[4]>0)
}
function say(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(msgTimer);msgTimer=setTimeout(()=>$('toast').hidden=true,2900)}
function tone(f){if(muted)return;let o=fxSound.createOscillator(),v=fxSound.createGain();o.frequency.value=f;o.connect(v);v.connect(fxSound.destination);v.gain.value=.095;v.gain.exponentialRampToValueAtTime(.001,fxSound.currentTime+.35);o.start();o.stop(fxSound.currentTime+.36)}
$('sound').onclick=()=>{fxSound??=new AudioContext();fxSound.resume();muted=!muted;$('sound').textContent=muted?'Sound off':'Sound on';tone(600)}
function reset(i=-1){yaw=i<0?0:i*T/6;heading=yaw;velocity=driveYaw=0;face=-yaw;x=i<0?0:sin(yaw)*49.1;z=i<0?2.3:-cos(yaw)*49.1;y=vy=0;pitch=.285;dist=5.35}
$('center').onclick=()=>reset();$('jump').onclick=jump
function clear(){keys.clear();joyX=joyZ=0;$('pad').firstElementChild.style.transform=''}
onblur=clear
onkeydown=e=>{if($('modal').open)return
 if(e.code==='KeyF'&&!e.repeat){garage();return}
 if(e.code==='Space'){e.preventDefault();if(!e.repeat)jump()}
 if(e.code==='KeyE'&&near>=0)$('action').click()
 keys.add(e.code)}
onkeyup=e=>keys.delete(e.code)
let drag
cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)}
cv.onpointermove=e=>{if(!drag)return;if(ride)driveYaw+=(e.clientX-drag[0])*.006;else yaw+=(e.clientX-drag[0])*.006;pitch=clamp(pitch+(e.clientY-drag[1])*.004,.02,.94);drag=[e.clientX,e.clientY]}
cv.onpointerup=cv.onpointercancel=()=>drag=null
const pad=$('pad')
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
pad.onpointermove=e=>{if(!pad.hasPointerCapture(e.pointerId))return;let r=pad.getBoundingClientRect(),u=e.clientX-r.left-r.width/2,v=e.clientY-r.top-r.height/2,k=max(34,hypot(u,v));joyX=u/k;joyZ=-v/k;pad.firstElementChild.style.transform='translate('+joyX*32+'px,'+(-joyZ*32)+'px)'}
pad.onlostpointercapture=clear
$('close').onclick=()=>$('modal').close()
function menu(show){
clear();$('title').textContent=show?'Visit a studio':'Starlight Village'
$('copy').textContent=show?'Fast travel to a cottage approach, then pass the last barrier to reach its star.':'Follow the six trails to collect stars and open galleries with E. Use WASD or the joystick. Drag to turn on foot. Press F to call or leave a vehicle. W accelerates, S brakes and reverses, A and D steer. Jump with Space, dodge striped barriers and cross the river on bridges. The circular road connects all six trails. Collect 48 coins for an extra challenge.'
$('list').replaceChildren()
if(show)places.forEach((p,i)=>{let btn=document.createElement('button');btn.textContent=(p.got?'✓ ':'★ ')+p.name;btn.onclick=()=>{reset(i);$('modal').close()};$('list').append(btn)})
let a=document.createElement('a');a.href='index.html#work';a.textContent='Browse portfolio directly ↗';$('list').append(a)
if(done){let b=document.createElement('button');b.textContent='Play again';b.onclick=()=>{try{sessionStorage.removeItem('studioStars');sessionStorage.removeItem('trailCoins')}catch{}location.assign('studio.html')};$('list').append(b)}
$('modal').showModal()}
$('guide').onclick=()=>menu(false);$('places').onclick=()=>menu(true)
try{const old=JSON.parse(sessionStorage.getItem('studioStars')||'[]');places.forEach((p,i)=>{if(old[i]){p.got=true;score++}});$('score').textContent=score+' / 6';if(score===6){done=true;$('score').previousSibling.textContent=' Village complete '}}catch{}
try{JSON.parse(sessionStorage.getItem('trailCoins')||'[]').forEach((v,i)=>{if(v&&gems[i]){gems[i].got=true;coins++}})}catch{}
reset(ids.indexOf(new URLSearchParams(location.search).get('room')))
requestAnimationFrame(frame)
})()
