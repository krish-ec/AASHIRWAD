
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fm=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const uid=()=>Math.random().toString(36).slice(2,9);
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const PAGE='aashirvaad.page',gk=id=>'aashirvaad.gifts.'+id;
const SAMPLE={id:'sample',a:'Aanya',b:'Dev',date:'2027-02-14',city:'Ahmedabad',story:'We met over cutting chai, argued about garba steps, and have been choosing each other ever since.',photo:'',
goals:[{id:'g1',type:'Honeymoon',title:'Honeymoon in Kerala',about:'Backwaters, tea hills and slow mornings.',plan:'Flights\nHouseboat for two nights\nMunnar stay',target:150000},
{id:'g2',type:'Home',title:'Our first home',about:'The first key, the first doorway.',plan:'Down payment\nKitchen set-up',target:500000},
{id:'g3',type:'Business',title:'A little design studio',about:'A small space of our own.',plan:'Equipment\nFirst months of rent',target:200000}],
events:[{name:'Mehndi',date:'2027-02-12',venue:'Family home'},{name:'Garba Night',date:'2027-02-13',venue:'Party lawn'},{name:'Wedding',date:'2027-02-14',venue:'Riverside mandap'}]};
/* anything from a link or storage is untrusted: coerce every field */
function clean(d){if(!d||typeof d!='object')return null;const s=(v,n)=>String(v??'').slice(0,n);
 return{id:s(d.id,20).replace(/\W/g,'')||uid(),a:s(d.a,40),b:s(d.b,40),date:s(d.date,10),city:s(d.city,60),story:s(d.story,600),
 photo:/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.photo)?d.photo:'',
 goals:(Array.isArray(d.goals)?d.goals:[]).slice(0,8).map(g=>({id:s(g.id,20).replace(/\W/g,'')||uid(),type:s(g.type,20),title:s(g.title,60),about:s(g.about,160),plan:s(g.plan,300),target:Math.max(0,Math.min(1e9,+g.target||0))})),
 events:(Array.isArray(d.events)?d.events:[]).slice(0,10).map(e=>({name:s(e.name,40),date:s(e.date,10),venue:s(e.venue,80)}))}}
const gifts=id=>{const g=store.get(gk(id));return Array.isArray(g)?g:[]};
const raised=(id,goal)=>gifts(id).filter(g=>g.goal===goal).reduce((t,g)=>t+(+g.amt||0),0);
const nice=d=>{const x=new Date(d+'T00:00');return isNaN(x)?'':x.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})};
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3600)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
const reveal=()=>$$('.rv:not(.in)').forEach(e=>io.observe(e));
/* cursor + falling bits */
const fx=$('#fx'),fc=fx.getContext('2d');let FP=[],running=false;
const fit=()=>{fx.width=innerWidth;fx.height=innerHeight};fit();addEventListener('resize',fit);
function bit(x,y,vx,vy,g,s,c,d){FP.push({x,y,vx,vy,g,s,c,d,l:1,r:Math.random()*6});if(!running){running=true;requestAnimationFrame(tick)}}
function tick(){fc.clearRect(0,0,fx.width,fx.height);FP=FP.filter(p=>p.l>0&&p.y<fx.height+20);for(const p of FP){p.vy+=p.g;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=.05;p.l-=p.d;fc.save();fc.translate(p.x,p.y);fc.rotate(p.r);fc.globalAlpha=Math.max(0,Math.min(1,p.l*1.5));fc.fillStyle=p.c;fc.beginPath();fc.ellipse(0,0,p.s/2,p.s,0,0,7);fc.fill();fc.restore()}if(FP.length)requestAnimationFrame(tick);else running=false}
function shower(x,y,cols,n=90){if(still)return;for(let i=0;i<n;i++){const a=Math.random()*7,s=2+Math.random()*8;bit(x,y,Math.cos(a)*s,Math.sin(a)*s-4,.18,3+Math.random()*5,cols[i%cols.length],.011)}}
function cursor(cols){if(!matchMedia('(pointer:fine)').matches||still)return;document.documentElement.classList.add('fancy');let last=0;
 addEventListener('pointermove',e=>{$('#cur').style.transform=`translate(${e.clientX}px,${e.clientY}px)`;if(performance.now()-last>60){last=performance.now();bit(e.clientX,e.clientY+8,(Math.random()-.5),.5,.02,2.5,cols[Math.random()*cols.length|0],.03)}});
 document.addEventListener('pointerover',e=>$('#cur').classList.toggle('h',!!e.target.closest('a,button,summary,label')))}

function fromLink(){const m=location.hash.match(/^#d=([\w-]+)$/);if(!m)return null;try{const b=atob(m[1].replace(/-/g,'+').replace(/_/g,'/'));return clean(JSON.parse(new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0)))))}catch{return null}}
const mine=clean(store.get(PAGE)),linked=fromLink();
const D=linked||mine||clean(SAMPLE);if(linked&&mine&&mine.id===linked.id)D.photo=mine.photo;
let sel=D.goals[0]?.id,memory=gifts(D.id);
const sum=id=>memory.filter(g=>g.goal===id).reduce((t,g)=>t+(+g.amt||0),0);
$('#names').textContent=(D.a||'Bride')+' & '+(D.b||'Groom');document.title='Bless '+$('#names').textContent+' · Aashirvaad';
$('#hd').textContent=[nice(D.date),D.city].filter(Boolean).join(' · ')+(!linked&&!mine?' (sample couple)':'');
$('#story').textContent=D.story;if(D.photo){$('#photo').src=D.photo;$('#photo').hidden=false}
function count(){const ms=new Date(D.date+'T00:00')-Date.now();if(!(ms>0))return $('#cd').replaceChildren();$('#cd').replaceChildren(...[[ms/864e5,'days'],[ms/36e5%24,'hours'],[ms/6e4%60,'mins']].map(([v,k])=>{const d=el('div');d.append(el('b','',Math.floor(v)),document.createTextNode(k));return d}))}count();setInterval(count,30000);
$('#evs').hidden=!D.events.length;$('#time').replaceChildren(...D.events.map(e=>{const d=el('div','ev rv');d.append(el('h3','',e.name),el('div','',[nice(e.date),e.venue].filter(Boolean).join(' · ')));return d}));
function pick(id){sel=id;$('#goal').value=id;$$('.goal').forEach(c=>{const on=c.dataset.id===id;c.classList.toggle('on',on);c.querySelector('.btn').textContent=on?'Chosen':'Choose this'})}
$('#goals').replaceChildren(...D.goals.map(g=>{const c=el('article','goal rv'),i=el('div','in2'),ul=el('ul'),m=el('div','meter'),b=el('button','btn','Choose this');c.dataset.id=g.id;g.plan.split('\n').filter(x=>x.trim()).forEach(x=>ul.append(el('li','',x)));m.append(el('i'));b.type='button';b.onclick=()=>{pick(g.id);$('#bless').scrollIntoView()};
 i.append(el('h3','',g.title||g.type),el('p','',g.about),ul,m,el('small'),b);c.append(el('div','zari'),i);return c}));
$('#goal').replaceChildren(...D.goals.map(g=>new Option(g.title||g.type,g.id)));$('#goal').onchange=e=>pick(e.target.value);
function meters(){$$('.goal').forEach((c,i)=>{const g=D.goals[i],r=sum(g.id);c.querySelector('.meter i').style.width=Math.min(100,g.target?r/g.target*100:0)+'%';c.querySelector('small').textContent=fm(r)+' of '+fm(g.target)+' (demo)'})}
function wall(){const w=memory.filter(g=>g.msg).slice().reverse();$('#wall').replaceChildren(...(w.length?w.map(g=>{const d=el('div','leafcard');d.append(el('p','','“'+g.msg+'”'),el('small','','— '+(g.name||'Anonymous')));return d}):[el('p','','Be the first to leave a blessing.')]))}
const chip=()=>$$('#chips button').forEach(b=>b.classList.toggle('on',b.dataset.a===$('#amt').value));
$('#chips').replaceChildren(...[501,1001,2501,5001].map(a=>{const b=el('button','',fm(a));b.type='button';b.dataset.a=a;b.onclick=()=>{$('#amt').value=a;chip()};return b}));$('#amt').oninput=chip;
$('#form').onsubmit=e=>{e.preventDefault();const amt=Math.floor(+$('#amt').value);if(!sel)return toast('This couple has not added a goal yet.');if(!(amt>=1&&amt<=1e7))return toast('Please enter an amount between ₹1 and ₹1,00,00,000.');
 memory.push({goal:sel,amt,name:$('#anon').checked?'':$('#nm').value.trim(),msg:$('#msg').value.trim()});store.set(gk(D.id),memory);
 $$('.lamp').forEach(l=>l.classList.add('lit'));[.2,.5,.8].forEach((x,i)=>setTimeout(()=>shower(innerWidth*x,innerHeight*.4,['#fffdf2','#ffd23f','#e8590c'],70),i*200));
 meters();wall();$('#msg').value='';toast('Demo blessing of '+fm(amt)+' recorded. No real payment was made.')};
const line=()=>{const t=$('#time'),r=t.getBoundingClientRect();t.style.setProperty('--p',still?1:Math.max(0,Math.min(1,(innerHeight*.8-r.top)/(r.height||1))))};addEventListener('scroll',line,{passive:true});line();
addEventListener('hashchange',()=>location.reload());
if(sel)pick(sel);wall();reveal();new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){meters();o.disconnect()}}).observe($('#goals'));meters();
cursor(['#e8a21a','#e8590c']);
if(!still)setInterval(()=>{if(!document.hidden)bit(Math.random()*innerWidth,-10,(Math.random()-.5),1+Math.random(),0,5,['#fffdf2','#ffd23f','#e8a21a'][Math.random()*3|0],.002)},500);
