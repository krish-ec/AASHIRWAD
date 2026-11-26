
const ICONS=["<svg viewBox=\"0 0 80 80\" aria-hidden=\"true\"><circle cx=\"40\" cy=\"40\" r=\"38\" fill=\"#7d1236\"/><g fill=\"none\" stroke=\"#ffd23f\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 46L62 24L48 60L39 47ZM39 47L62 24\"/></g></svg>", "<svg viewBox=\"0 0 80 80\" aria-hidden=\"true\"><circle cx=\"40\" cy=\"40\" r=\"38\" fill=\"#7d1236\"/><g fill=\"none\" stroke=\"#ffd23f\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19 40L40 22L61 40M25 37V58H55V37M35 58V46H45V58\"/></g></svg>", "<svg viewBox=\"0 0 80 80\" aria-hidden=\"true\"><circle cx=\"40\" cy=\"40\" r=\"38\" fill=\"#7d1236\"/><g fill=\"none\" stroke=\"#ffd23f\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"18\" y=\"31\" width=\"44\" height=\"28\" rx=\"4\"/><path d=\"M31 31V23H49V31M18 43H62\"/></g></svg>", "<svg viewBox=\"0 0 80 80\" aria-hidden=\"true\"><circle cx=\"40\" cy=\"40\" r=\"38\" fill=\"#7d1236\"/><g fill=\"none\" stroke=\"#ffd23f\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M40 60V36M40 44Q22 44 22 26Q40 26 40 44M40 38Q58 38 58 20Q40 20 40 38M28 60H52\"/></g></svg>"];

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],fm=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
if(still)root.classList.add('still');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),R=(a,b)=>a+Math.random()*(b-a);
const COL=['#ff9f1c','#ffd23f','#d6246e','#b3122f','#fff3dc'];
let mx=innerWidth/2,my=innerHeight/2,hx=mx,hy=my,last=0;

/* gates */
let opened=false;
function open(){if(opened)return;opened=true;$('#gate').classList.add('open');$('#hero').classList.add('go');
 $$('h1 .w').forEach((w,i)=>w.style.transitionDelay=.5+i*.12+'s');
 if(!still)[.2,.5,.8].forEach((x,i)=>setTimeout(()=>burst(innerWidth*x,innerHeight*.3,60),600+i*250));
 setTimeout(()=>$('#gate').classList.add('gone'),1600)}
$('#enter').onclick=open;setTimeout(open,4500);

/* cursor */
if(matchMedia('(pointer:fine)').matches&&!still){root.classList.add('fancy');
 addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;$('#cur').style.transform=`translate(${mx}px,${my}px)`;
  const n=performance.now();if(n-last>45){last=n;FP.push({x:mx,y:my,vx:R(-.6,.6),vy:R(0,1),g:.03,r:0,s:R(2,4),c:COL[Math.random()*2|0],l:.7,d:.025,k:'d'})}});
 document.addEventListener('pointerover',e=>$('#halo').classList.toggle('h',!!e.target.closest('a,button,summary,input,textarea,.gc,.ev')));
 addEventListener('pointerdown',e=>{if(!e.target.closest('input,textarea'))burst(e.clientX,e.clientY,14,5)})}

/* petals + sparks */
const fx=$('#fx'),fc=fx.getContext('2d');let FP=[];
function burst(x,y,n=100,p=10){if(still)return;for(let i=0;i<n;i++){const a=R(0,7),s=R(2,p);FP.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-p*.4,g:.2,r:R(0,6),s:R(5,11),c:COL[i%5],l:1,d:.012,k:'p'})}}

/* goals + give */
const G=[{t:'Honeymoon Fund',d:'Santorini sunsets and slow mornings.',g:150000,c:82500},{t:'Dream Home Fund',d:'The first key, the first doorway.',g:500000,c:215000},{t:'Business Fund',d:'A little studio of our own.',g:200000,c:64000},{t:'Future Savings',d:'A quiet cushion for the years ahead.',g:100000,c:91000}];
let sel=0,amt=1001,anon=false;
function goals(){$('#gl').innerHTML=G.map((g,i)=>`<div class="gc rv">${ICONS[i]}<h3>${g.t}</h3><p>${g.d}</p><div class="bar"><i></i></div><div class="m"><span><b>${fm(g.c)}</b> raised</span><span>of ${fm(g.g)}</span></div></div>`).join('')}
goals();
const fill=(c,i)=>{c.querySelector('.bar i').style.width=Math.min(100,G[i].c/G[i].g*100)+'%';c.querySelector('.m b').textContent=fm(G[i].c)};
$$('.gc').forEach(c=>{c.addEventListener('pointermove',e=>{if(still)return;const r=c.getBoundingClientRect();c.style.transform=`perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*12}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*10}deg) translateY(-6px)`});c.addEventListener('pointerleave',()=>c.style.transform='')});
const N=24;
$('#diyas').innerHTML=Array.from({length:N},(_,i)=>{const a=i/N*Math.PI*2-Math.PI/2,x=200+170*Math.cos(a),y=206+170*Math.sin(a);
 return `<g class="diya" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="f"><circle cy="-8" r="17" fill="#ff9f1c" opacity=".22"/><path class="flick" d="M0 0C-8-6-4-14 0-21C4-14 8-6 0 0Z" fill="#ffd23f"/></g><path d="M-13 0Q0 17 13 0Z" fill="#c9701b"/></g>`}).join('')+'<circle cx="200" cy="200" r="130" fill="none" stroke="#e9b94966" stroke-dasharray="2 9"/>';
$('#tabs').innerHTML=G.map((g,i)=>`<button data-i="${i}">${g.t.split(' ')[0]}</button>`).join('');
$('#chips').innerHTML=[501,1001,2501].map(a=>`<button data-a="${a}">${fm(a)}</button>`).join('');
function ring(){const g=G[sel],r=g.c/g.g,lit=Math.round(Math.min(1,r)*N);$$('.diya').forEach((d,i)=>{d.querySelector('.f').style.transitionDelay=i*.04+'s';d.classList.toggle('lit',i<lit)});
 $('#rt').textContent=Math.round(r*100)+'%';$('#rl').textContent=g.t;
 $$('#tabs button').forEach((b,i)=>b.classList.toggle('on',i==sel));$$('#chips button').forEach(b=>b.classList.toggle('on',+b.dataset.a==amt))}
$('#tabs').onclick=e=>{if(e.target.dataset.i){sel=+e.target.dataset.i;ring()}};
$('#chips').onclick=e=>{if(e.target.dataset.a){amt=+e.target.dataset.a;$('#amt').value='';ring()}};
$('#amt').oninput=e=>{amt=+e.target.value||0;ring()};
$('#an').onclick=()=>{anon=!anon;$('#an').setAttribute('aria-pressed',anon)};
let tt;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3800)}
$('#send').onclick=e=>{if(!(amt>=1))return toast('Please choose an amount first.');
 G[sel].c+=amt;ring();fill($$('.gc')[sel],sel);const r=e.target.getBoundingClientRect();burst(r.left+r.width/2,r.top,130);
 const m=$('#msg').value.trim();if(m){const d=document.createElement('div');d.textContent='“'+m+'” — '+(anon?'Anonymous':$('#nm').value.trim()||'A well-wisher');$('#wall').prepend(d);$('#msg').value=''}
 toast(`Demo blessing of ${fm(amt)} for ${G[sel].t}${anon?' · anonymous':''}. No real payment was made.`)};

const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');const i=$$('.gc').indexOf(t);if(i>-1)fill(t,i);io.unobserve(t)}),{threshold:.15});
$$('.rv').forEach(e=>io.observe(e));
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){ring();o.disconnect()}},{threshold:.3}).observe($('.ringw'));ring();$$('.diya').forEach(d=>d.classList.remove('lit'));

/* scroll scenes */
const HS=$$('.hz-scroll'),mand=$('#mandvo'),parts=$$('.part'),cap=$('#mcap');
const CAPS=['Scroll, and the celebration takes shape.','First the stage, where two families meet.','Four pillars, carrying the blessings of elders.','A roof of red and gold domes.','Marigold garlands, strung flower by flower.','Bells and a hundred little lights.','The couple takes their place under the mandvo.','The sacred fire is lit. Shubh Lagna!'];
let stage=-1;
function size(){if(still)return;HS.forEach(s=>{const t=s.querySelector('.track');s.dist=Math.max(0,t.scrollWidth-innerWidth);s.style.height=innerHeight+s.dist*1.1+innerHeight*.3+'px'});mand.style.height=innerHeight*4.2+'px'}
const prog=el=>clamp(-el.getBoundingClientRect().top/(el.offsetHeight-innerHeight));
function onScroll(){$('#nav').classList.toggle('s',scrollY>40);if(still)return;
 HS.forEach(s=>{const p=clamp((prog(s)-.05)/.9);s.querySelector('.track').style.transform=`translateX(${-p*s.dist}px)`;s.querySelector('.prog i').style.transform=`scaleX(${p})`});
 const k=Math.floor(clamp(prog(mand)/.85)*parts.length+.001);
 if(k!==stage){parts.forEach((g,i)=>g.classList.toggle('on',i<k));cap.textContent=CAPS[k];if(k===parts.length&&stage>-1){const r=$('#mscene').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.3,140)}stage=k}
 const y=Math.min(scrollY,innerHeight);$('#palace').style.transform=`translateY(${y*.12}px)`;$('.hz').style.transform=`translateY(${y*.25}px)`}
if(still){parts.forEach(g=>g.classList.add('on'));cap.textContent=CAPS[7]}

/* sky: stars, lanterns, fireworks */
function sizeC(c){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);c.width=r.width*d;c.height=r.height*d;const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);c.w=r.width;c.h=r.height;return x}
const sky=$('#sky'),boom=$('#boom');let sc,bc,stars=[],lan=[],fwS=[],fwF=[];
function resize(){sc=sizeC(sky);bc=sizeC(boom);fx.width=innerWidth;fx.height=innerHeight;
 stars=Array.from({length:90},()=>({x:R(0,sky.w),y:R(0,sky.h*.65),s:R(.4,1.5),p:R(0,7)}));
 lan=Array.from({length:sky.w<700?7:14},()=>({x:R(0,sky.w),y:R(0,sky.h),s:R(7,15),v:R(.2,.6),p:R(0,7)}));size();onScroll()}
function firework(list,w,h){const x=R(w*.08,w*.92),y=R(h*.12,h*.5),c=COL[Math.random()*3|0];for(let i=0;i<46;i++){const a=i/46*7,s=i%2?R(2.4,2.8):R(1.2,1.6);list.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,c,l:1})}}
function sparks(c,list){for(const p of list){p.x+=p.vx;p.y+=p.vy;p.vx*=.975;p.vy=p.vy*.975+.02;p.l-=.013;c.globalAlpha=Math.max(0,p.l);c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,1.8,0,7);c.fill()}c.globalAlpha=1;return list.filter(p=>p.l>0)}
const seen=new Set();const vis=new IntersectionObserver(es=>es.forEach(e=>seen[e.isIntersecting?'add':'delete'](e.target.id)));['hero','garba','foot'].forEach(i=>vis.observe($('#'+i)));

/* garba */
const dn=$$('.dn'),ringG=$('#ring'),garbo=$('#garbo');let ang=0,boost=0,ly=scrollY;
addEventListener('pointermove',e=>{if(e.target.closest('#garba'))boost=Math.min(4,boost+Math.abs(e.movementX)*.02)});
function raas(t){const list=dn.map((d,i)=>{const a=ang+i/dn.length*Math.PI*2,x=380+300*Math.cos(a),y=290+115*Math.sin(a),s=.85+.3*(Math.sin(a)+1)/2;
  d.setAttribute('transform',`translate(${x.toFixed(1)} ${(y-Math.abs(Math.sin(t/220+i))*9).toFixed(1)}) scale(${s.toFixed(2)}) rotate(${(Math.sin(t/260+i*2)*9).toFixed(1)})`);return{d,y}});
 /* paint back-to-front so dancers pass behind the garbo */
 list.push({d:garbo,y:292});list.sort((a,b)=>a.y-b.y);if(list.some((o,i)=>ringG.children[i]!==o.d))list.forEach(o=>ringG.appendChild(o.d))}

let T=0,pt=0;
function loop(t){const dt=Math.min(3,(t-pt)/16.7)||1;pt=t;T++;
 hx+=(mx-hx)*.18;hy+=(my-hy)*.18;$('#halo').style.transform=`translate(${hx}px,${hy}px)`;
 boost=boost*.95+Math.min(1,Math.abs(scrollY-ly)*.01);ly=scrollY;
 if(seen.has('hero')){sc.clearRect(0,0,sky.w,sky.h);
  for(const s of stars){sc.globalAlpha=.4+.4*Math.sin(T*.03+s.p);sc.fillStyle='#fff3dc';sc.fillRect(s.x,s.y,s.s,s.s)}
  for(const l of lan){l.y-=l.v*dt;l.x+=Math.sin(T*.01+l.p)*.3;if(l.y<-40){l.y=sky.h+30;l.x=R(0,sky.w)}
   const s=l.s;sc.globalAlpha=.16;sc.fillStyle='#ff9f1c';sc.beginPath();sc.arc(l.x,l.y,s*2,0,7);sc.fill();sc.globalAlpha=.85;sc.beginPath();sc.moveTo(l.x-s*.55,l.y-s*.7);sc.quadraticCurveTo(l.x,l.y-s*1.2,l.x+s*.55,l.y-s*.7);sc.lineTo(l.x+s*.4,l.y+s*.6);sc.lineTo(l.x-s*.4,l.y+s*.6);sc.fill();sc.fillStyle='#fff3a0';sc.fillRect(l.x-s*.2,l.y+s*.35,s*.4,s*.25)}
  if(T%110===1)firework(fwS,sky.w,sky.h);fwS=sparks(sc,fwS)}
 if(seen.has('foot')){bc.clearRect(0,0,boom.w,boom.h);if(T%38===0)firework(fwF,boom.w,boom.h);fwF=sparks(bc,fwF)}
 if(seen.has('garba')){ang+=.004*(1+boost)*dt;raas(t)}
 if(T%40===0&&FP.length<200)FP.push({x:R(0,innerWidth),y:-20,vx:R(-.5,.5),vy:R(.8,1.5),g:0,r:R(0,6),s:R(6,10),c:COL[Math.random()*4|0],l:1,d:.0016,k:'p'});
 fc.clearRect(0,0,fx.width,fx.height);FP=FP.filter(p=>p.l>0&&p.y<fx.height+30);
 for(const q of FP){q.vy+=q.g*dt;q.vx*=.99;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=.04;q.l-=q.d*dt;fc.save();fc.translate(q.x,q.y);fc.rotate(q.r);fc.globalAlpha=clamp(q.l*1.4,0,.9);fc.fillStyle=q.c;fc.beginPath();
  if(q.k=='d')fc.arc(0,0,q.s/2,0,7);else fc.ellipse(0,0,q.s*(.35+.25*Math.abs(Math.sin(q.r*2))),q.s*.8,0,0,7);fc.fill();fc.restore()}
 requestAnimationFrame(loop)}
addEventListener('scroll',onScroll,{passive:true});
let lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{if(innerWidth!==lw||Math.abs(innerHeight-lh)>120){lw=innerWidth;lh=innerHeight;resize()}else size()});
resize();document.fonts&&document.fonts.ready.then(()=>{size();onScroll()});
raas(0);if(!still)requestAnimationFrame(loop);
