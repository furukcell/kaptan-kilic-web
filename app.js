const $=i=>document.getElementById(i),fx=$('fx'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,items=[];
function add(el,x,y,w,v,blur){el.style.cssText=`left:${x}%;top:${y}%;width:${w}px;`+(blur?`filter:blur(${blur}px);z-index:3`:'');fx.append(el);items.push({el,v,i:items.length})}
[[4,14,90,1.1,0],[76,22,64,.7,0],[-8,68,170,2,5],[78,66,110,1.5,2],[62,6,44,.5,1],[18,82,60,.9,0]].forEach(c=>{const e=new Image();e.src='limon.webp';e.className='l';e.alt='';add(e,...c)});
for(let i=0;i<22;i++){const e=document.createElement('i');e.className='d';const w=6+(i*7)%17;add(e,(i*37)%96,(i*53)%100,w,.6+(i%5)*.35,0);e.style.height=w*1.2+'px'}
const D=[['Izgara çipura',FIYAT.cipura,'#16587f'],['Kılıç şiş',FIYAT.kilic,'#8a4a2c'],['Izgara ahtapot',FIYAT.ahtapot,'#7a2e45'],['Kalamar tava',FIYAT.kalamar,'#8a6a1f'],['Karides güveç',FIYAT.karides,'#a03d28']],P=document.querySelectorAll('.p');
const clamp=v=>Math.min(1,Math.max(0,v));
let cur=0,shown=-1;
const vd=$('vid');vd.muted=true;const pv=()=>vd.paused&&vd.play().catch(()=>{});pv();['touchstart','scroll','click'].forEach(e=>addEventListener(e,pv,{passive:true}));
function fit(){const w=innerWidth,h=innerHeight,m=w<800,r=document.documentElement.style;
r.setProperty('--pw',(m?Math.min(w*.88,h*.5):Math.min(w*.5,h*.72))+'px');
r.setProperty('--cw',(m?Math.min(w*.8,h*.4):Math.min(w*.46,h*.7))+'px')}
fit();addEventListener('resize',fit);
D.forEach(([n,p])=>$('list').insertAdjacentHTML('beforeend',`<li><span>${n}</span><span>${p} ₺</span></li>`));
const open_=v=>{$('ov').hidden=!v;$('btn').textContent=v?'✕':'☰';$('btn').setAttribute('aria-expanded',v);$('btn').setAttribute('aria-label',v?'Menüyü kapat':'Menüyü aç')};
$('btn').onclick=()=>open_($('ov').hidden);$('ov').onclick=e=>{if(e.target.tagName=='A')open_(false)};
function frame(t){
const m=document.querySelector('main'),pr=clamp(scrollY/(m.offsetHeight-innerHeight));
cur+=(pr-cur)*.1;
const pos=cur*(D.length-1);
P.forEach((el,i)=>{const d=i-pos,a=Math.abs(d),s=clamp((a-.2)/.6),x=Math.sign(d)*s*s*(3-2*s)*135;
el.style.visibility=a<1?'visible':'hidden';
el.style.transform=`translate(-50%,-50%) translateX(${x}vw) rotate(${-d*220}deg) scale(${1.06-Math.min(a,1)*.16})`});
const k=Math.round(pos);
if(k!==shown){shown=k;$('s').style.backgroundColor=D[k][2];$('n').textContent=D[k][0];$('f').textContent=D[k][1]+' ₺'}
if(!still)items.forEach(({el,v,i})=>{const H=innerHeight*1.3,base=el.offsetTop;
let y=((base-cur*H*2.2*v-t*.008*v)%H+H)%H-innerHeight*.15;
el.style.transform=`translate(${Math.sin(t/1400+i)*12}px,${y-base}px) rotate(${el.className=='l'?cur*300*v+t*.01+i*40:0}deg)`});
requestAnimationFrame(frame)}
requestAnimationFrame(frame);
const BS=JSON.parse(`{"ahtapot": [[522, 342], [558, 342], [522, 306], [558, 306], [522, 378], [558, 378], [486, 306], [522, 270], [486, 378], [486, 270], [522, 414], [558, 414], [600, 342], [600, 306], [486, 414], [594, 414], [600, 270], [522, 600], [558, 600], [600, 414], [414, 342], [414, 306], [486, 600], [594, 600], [414, 378], [600, 600], [630, 600], [414, 414], [522, 486], [558, 486], [378, 342], [378, 306], [486, 486], [594, 486], [378, 378], [414, 600], [666, 600], [600, 486], [630, 486], [378, 414], [522, 522], [558, 522], [486, 522], [594, 522], [414, 486], [666, 486], [378, 600], [702, 600], [342, 378], [600, 522], [630, 522], [342, 414], [378, 486], [702, 486], [522, 558], [558, 558], [414, 522], [666, 522], [342, 600], [738, 600], [486, 558], [594, 558], [600, 558], [630, 558], [306, 414], [378, 522], [702, 522], [342, 486], [738, 486], [414, 558], [666, 558], [306, 600], [522, 594], [558, 594], [486, 594], [594, 594], [342, 522], [738, 522], [600, 594], [630, 594], [378, 558], [702, 558], [306, 486], [774, 486], [414, 594], [666, 594], [522, 630], [558, 630], [342, 558], [738, 558], [306, 522], [774, 522], [486, 630], [594, 630], [378, 594], [702, 594], [600, 630], [630, 630], [414, 630], [666, 630], [774, 558], [342, 594], [738, 594], [810, 522], [522, 666], [558, 666], [486, 666], [594, 666], [378, 630], [702, 630], [600, 666], [630, 666], [774, 594], [810, 558], [414, 666], [666, 666], [342, 630], [738, 630], [522, 702], [558, 702], [378, 666], [702, 666], [486, 702], [594, 702], [810, 594], [774, 630], [600, 702], [630, 702], [342, 666], [738, 666], [414, 702], [666, 702], [810, 630], [378, 702], [702, 702], [522, 738], [558, 738], [774, 666], [486, 738], [594, 738], [600, 738], [630, 738], [738, 702], [414, 738], [666, 738], [702, 738], [522, 774], [558, 774], [486, 774], [594, 774], [600, 774], [630, 774], [414, 774], [666, 774], [522, 810], [558, 810], [486, 810], [594, 810], [630, 810]], "kalamar": [[234, 558], [270, 558], [306, 558], [342, 558], [378, 558], [198, 522], [234, 522], [414, 558], [270, 522], [306, 522], [234, 486], [342, 522], [600, 558], [270, 486], [378, 522], [306, 486], [234, 600], [270, 600], [342, 486], [234, 414], [414, 522], [306, 600], [270, 414], [378, 486], [342, 600], [306, 414], [270, 378], [306, 378], [342, 414], [378, 600], [414, 486], [600, 522], [486, 558], [342, 378], [378, 414], [414, 600], [342, 342], [378, 378], [600, 486], [414, 414], [378, 342], [414, 378], [600, 600], [414, 342], [600, 414], [486, 522], [600, 378], [600, 342], [486, 486], [486, 600], [486, 414], [486, 378], [522, 378], [522, 414], [522, 600], [522, 486], [558, 378], [558, 414], [522, 522], [558, 600], [630, 342], [594, 414], [666, 306], [558, 486], [630, 378], [666, 342], [594, 600], [702, 306], [630, 414], [666, 378], [702, 342], [738, 306], [738, 342], [702, 378], [666, 414], [630, 600], [594, 486], [558, 522], [522, 558], [738, 378], [702, 414], [666, 600], [774, 378], [630, 486], [738, 414], [774, 414], [594, 522], [666, 486], [702, 486], [630, 522], [666, 522], [558, 558], [702, 522], [594, 558], [630, 558], [666, 558], [702, 558], [738, 558], [702, 594], [666, 594], [630, 594], [594, 594], [738, 630], [702, 630], [558, 594], [666, 630], [774, 666], [738, 666], [630, 630], [702, 666], [774, 702], [738, 702], [666, 666], [594, 630], [774, 738], [702, 702], [738, 738], [630, 666], [666, 702], [702, 738], [738, 774], [522, 594], [558, 630], [594, 666], [630, 702], [666, 738], [702, 774], [666, 774], [630, 738], [594, 702], [666, 810], [630, 774], [558, 666], [594, 738], [630, 810], [594, 774], [558, 702], [594, 810], [522, 630], [558, 738], [594, 846], [558, 774], [558, 810], [522, 666], [522, 702], [522, 738], [522, 774], [522, 810], [522, 846], [486, 846], [486, 810], [486, 774], [486, 738], [486, 702], [486, 666], [600, 846], [600, 810], [600, 774], [486, 630], [600, 738], [414, 810], [600, 702], [414, 774], [378, 810], [414, 738], [600, 666], [378, 774], [414, 702], [378, 738], [342, 774], [486, 594], [600, 630], [414, 666], [378, 702], [342, 738], [306, 738], [342, 702], [378, 666], [306, 702], [414, 630], [342, 666], [270, 702], [306, 666], [378, 630], [270, 666], [600, 594], [342, 630], [306, 630], [270, 630], [234, 630], [414, 594], [378, 594], [342, 594], [306, 594], [270, 594], [234, 594]], "karides": [[306, 486], [342, 486], [378, 486], [414, 486], [306, 600], [342, 600], [600, 486], [378, 600], [306, 414], [342, 414], [414, 600], [378, 414], [342, 378], [378, 378], [414, 414], [600, 600], [486, 486], [414, 378], [600, 414], [414, 342], [414, 306], [600, 378], [486, 600], [600, 342], [600, 306], [486, 414], [486, 378], [486, 342], [486, 306], [522, 306], [522, 342], [522, 378], [522, 414], [522, 600], [558, 306], [558, 342], [522, 486], [558, 378], [594, 306], [558, 414], [594, 342], [594, 378], [630, 342], [558, 600], [594, 414], [630, 378], [666, 378], [630, 414], [594, 600], [666, 414], [558, 486], [630, 600], [702, 414], [666, 600], [594, 486], [702, 600], [738, 600], [630, 486], [666, 486], [702, 486], [738, 486], [702, 522], [666, 522], [630, 522], [594, 522], [558, 522], [702, 558], [666, 558], [738, 594], [630, 558], [702, 594], [666, 594], [594, 558], [702, 630], [630, 594], [666, 630], [522, 522], [558, 558], [594, 594], [630, 630], [630, 666], [594, 630], [630, 702], [558, 594], [594, 666], [594, 702], [558, 630], [594, 738], [558, 666], [558, 702], [522, 558], [522, 594], [522, 630], [522, 666], [522, 702], [522, 738], [486, 738], [486, 702], [486, 666], [486, 630], [600, 738], [600, 702], [486, 594], [600, 666], [414, 702], [600, 630], [486, 558], [414, 666], [600, 594], [414, 630], [378, 666], [378, 630], [414, 594], [600, 558], [342, 630], [378, 594], [342, 594], [414, 558], [306, 594], [378, 558], [342, 558], [486, 522], [306, 558], [600, 522], [414, 522], [378, 522], [342, 522], [306, 522]]}`),cb=[];
[765,715,660,605,550,495,440,395,360].forEach((x,i)=>(i%2?[615,520,430]:[430,525,620]).forEach(y=>cb.push([x,y])));
const E=[{n:'Izgara çipura',d:'Bütün çipura, roka, limon, zeytinyağı ve taze kekik',p:FIYAT.cipura,bg:'#0f4a52',i:0,r:40,e:'cipura-kilcik.webp',box:[134, 125, 934, 889],b:cb},
{n:'Izgara ahtapot',d:'Közlenmiş ahtapot, roka, kırmızı soğan, çeri domates ve kızarmış ekmek',p:FIYAT.ahtapot,bg:'#5a2233',i:2,e:'ahtapot-bos.webp',box:[83, 84, 941, 940],b:BS.ahtapot,r:40,lab:'ahtapot-maske.png',nl:14},
{n:'Kalamar tava',d:'Çıtır kalamar halkaları, tarator sos ve limon',p:FIYAT.kalamar,bg:'#6b4f14',i:3,e:'kalamar-bos.webp',box:[122, 122, 902, 902],b:BS.kalamar,r:40,lab:'kalamar-maske.png',nl:15},
{n:'Karides güveç',d:'Tereyağlı, sarımsaklı karides güveç',p:FIYAT.karides,bg:'#7a2e1c',i:4,e:'karides-bos.webp',box:[116, 116, 908, 909],b:BS.karides,r:40,lab:'karides-maske.png',nl:9}];
const top_=document.createElement('canvas'),tg=top_.getContext('2d');top_.width=top_.height=900;const sp_=document.createElement('canvas'),sg=sp_.getContext('2d');sp_.width=sp_.height=900;
E.forEach(o=>{
const s=document.createElement('div');s.className='menu';
s.innerHTML=`<div class="eat"><canvas width="900" height="900" role="img" aria-label="Kaydırdıkça yenen ${o.n}"></canvas><div><h2>${o.n}</h2><p>${o.d}</p><p class="pr">${o.p} ₺</p><p>Kaydır, afiyet olsun</p></div></div>`;
$('eats').append(s);o.s=s;o.cv=s.querySelector('canvas');o.g=o.cv.getContext('2d');o.img=new Image();o.img.src=o.e;o.eaten=0;
if(o.lab){o.li=new Image();o.li.onload=()=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');x.drawImage(o.li,0,0);const d=x.getImageData(0,0,600,600).data;o.L=new Uint8Array(360000);for(let i=0;i<360000;i++)o.L[i]=d[i*4];o.mc=document.createElement('canvas');o.mc.width=o.mc.height=600;o.mx=o.mc.getContext('2d');o.md=o.mx.createImageData(600,600)};o.li.src=o.lab}
const [x0,y0,x1,y1]=o.box,W=x1-x0,H=y1-y0,N=Math.max(W,H),k=900/N;
o.pts=o.b.map(([x,y])=>[(x-x0+(N-W)/2)*k,(y-y0+(N-H)/2)*k]);o.k=k});
function eat(){
E.forEach(o=>{const r=o.s.getBoundingClientRect();
if(r.top>innerHeight||r.bottom<0)return;
const p=clamp(-r.top/(r.height-innerHeight));o.eaten+=(p-o.eaten)*.12;
const full=P[o.i],g=o.g,q=o.eaten;if(!full.complete||!o.img.complete)return;
tg.globalCompositeOperation='source-over';tg.clearRect(0,0,900,900);tg.drawImage(full,0,0,900,900);
if(o.lab){if(!o.L)return;const n=clamp((q-.06)/.84)*o.nl,lut=new Uint8Array(256).fill(255),D=o.md.data,act=[];
for(let l=1;l<=o.nl;l++){const t=clamp(n-(l-1));if(t>0)lut[l]=0;if(t>0&&t<1)act.push([l,t])}
if(!o.cx){o.cx=new Float32Array(256);o.cy=new Float32Array(256);const c=new Float32Array(256);for(let i=0;i<360000;i++){const l=o.L[i];if(l){o.cx[l]+=i%600;o.cy[l]+=(i/600|0);c[l]++}}for(let l=1;l<256;l++)if(c[l]){o.cx[l]=o.cx[l]/c[l]*1.5;o.cy[l]=o.cy[l]/c[l]*1.5}}
for(let i=0;i<360000;i++){const l=o.L[i];D[i*4]=D[i*4+1]=D[i*4+2]=0;D[i*4+3]=l?lut[l]:255}
o.mx.putImageData(o.md,0,0);tg.globalCompositeOperation='destination-in';tg.imageSmoothingEnabled=true;tg.drawImage(o.mc,0,0,900,900);
g.clearRect(0,0,900,900);g.drawImage(o.img,0,0,900,900);
g.globalAlpha=1-clamp((q-.9)/.08);g.drawImage(top_,0,0);g.globalAlpha=1;
act.forEach(([l,t])=>{const e=t*t*(3-2*t);for(let i=0;i<360000;i++){D[i*4+3]=o.L[i]==l?255:0}
o.mx.putImageData(o.md,0,0);sg.globalCompositeOperation='source-over';sg.clearRect(0,0,900,900);sg.drawImage(full,0,0,900,900);
sg.globalCompositeOperation='destination-in';sg.drawImage(o.mc,0,0,900,900);
g.save();g.globalAlpha=1-e;g.translate(o.cx[l],o.cy[l]);const sc=1-.45*e;g.scale(sc,sc);g.translate(-o.cx[l],-o.cy[l]);g.drawImage(sp_,0,0);g.restore()});
if(!still)o.cv.style.transform=`rotate(${(q-.5)*100}deg)`;return}
tg.globalCompositeOperation='destination-out';
const n=clamp((q-.08)/.8)*o.pts.length,R=(o.r||30)*o.k/.88*(o.r?1.1:1);
for(let i=0;i<Math.ceil(n);i++){const s=Math.min(1,n-i),[x,y]=o.pts[i];tg.beginPath();
for(let j=0;j<5;j++){const a=j*1.3+i,cx=x+Math.cos(a)*R*.7*s,cy=y+Math.sin(a)*R*.7*s;tg.moveTo(cx+R*.6*s,cy);tg.arc(cx,cy,R*.6*s,0,7)}
tg.moveTo(x+R*s,y);tg.arc(x,y,R*s,0,7);tg.fill()}
g.clearRect(0,0,900,900);g.drawImage(o.img,0,0,900,900);
g.globalAlpha=1-clamp((q-.88)/.08);g.drawImage(top_,0,0);g.globalAlpha=1;
if(!still)o.cv.style.transform=`rotate(${(q-.5)*100}deg)`});
requestAnimationFrame(eat)}
eat();
