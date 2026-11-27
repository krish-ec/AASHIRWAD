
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

let D=clean(store.get(PAGE))||clean({...SAMPLE,id:uid(),photo:''});
function save(){const ok=store.set(PAGE,D);$('#saved').textContent=ok?'Saved in this browser':'Could not save in this browser';preview()}
function preview(){$('#pn').textContent=(D.a||'You')+' & '+(D.b||'Partner');$('#pd').textContent=[nice(D.date),D.city].filter(Boolean).join(' · ');
 $('#ph').hidden=!D.photo;if(D.photo)$('#ph').src=D.photo;
 $('#pg').replaceChildren(...D.goals.map(g=>{const r=raised(D.id,g.id),w=el('div'),row=el('div','row'),m=el('div','meter'),i=el('i');row.append(el('span','',g.title||g.type),el('span','',fm(r)+' / '+fm(g.target)));i.style.width=Math.min(100,g.target?r/g.target*100:0)+'%';m.append(i);w.append(row,m);return w}))}
function field(obj,key,label,type,max){const l=el('label','',label),i=document.createElement(type=='area'?'textarea':'input');if(type!='area')i.type=type;else i.rows=3;i.value=obj[key]||'';if(max)i.maxLength=max;if(type=='number')i.min=0;
 i.oninput=()=>{obj[key]=type=='number'?Math.max(0,+i.value||0):i.value;save()};l.append(i);return l}
function remove(list,x,what){const b=el('button','rm','Remove '+what);b.type='button';b.onclick=()=>{if(confirm('Remove this '+what+'?')){list.splice(list.indexOf(x),1);draw();save()}};return b}
function draw(){
 $('#goals').replaceChildren(...D.goals.map(g=>{const c=el('div','item'),t=el('div','two');t.append(field(g,'title',g.type+' goal','text',60),field(g,'target','Target amount (₹)','number'));c.append(t,field(g,'about','About this goal','text',160),field(g,'plan','The plan (one step per line)','area',300),remove(D.goals,g,'goal'));return c}));
 $('#events').replaceChildren(...D.events.map(v=>{const c=el('div','item'),t=el('div','two');t.append(field(v,'name','Celebration','text',40),field(v,'date','Date','date'));c.append(t,field(v,'venue','Venue','text',80),remove(D.events,v,'celebration'));return c}))}
function board(){const G=gifts(D.id),total=G.reduce((t,g)=>t+(+g.amt||0),0);
 $('#stats').replaceChildren(...[[fm(total),'received (demo)'],[G.length,'blessings'],[D.goals.length,'goals']].map(([v,k])=>{const d=el('div');d.append(el('b','',v),document.createTextNode(k));return d}));
 $('#msgs').replaceChildren(...(G.length?G.slice().reverse().map(g=>{const d=el('div','msg'),goal=D.goals.find(x=>x.id===g.goal);d.append(el('strong','',(g.name||'Anonymous')+' · '+fm(g.amt)+(goal?' · '+goal.title:'')),el('div','',g.msg||''));return d}):[el('p','hint','No blessings yet. Open the guest page and send a test one.')]))}
$$('[data-k]').forEach(i=>{i.value=D[i.dataset.k];i.oninput=()=>{D[i.dataset.k]=i.value;save()}});
$('#photo').onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image(),u=URL.createObjectURL(f);img.onload=()=>{const k=Math.min(1,700/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);D.photo=c.toDataURL('image/jpeg',.82);URL.revokeObjectURL(u);save()};img.onerror=()=>toast('That file could not be read as an image.');img.src=u};
$('#addg').onclick=e=>{const t=e.target.closest('button');if(!t)return;if(D.goals.length>=8)return toast('Eight goals is the limit.');D.goals.push({id:uid(),type:t.textContent,title:'',about:'',plan:'',target:50000});draw();save();$('#goals').lastChild.querySelector('input').focus()};
$('#adde').onclick=()=>{if(D.events.length>=10)return toast('Ten celebrations is the limit.');D.events.push({name:'',date:D.date,venue:''});draw();save()};
const enc=o=>{let s='';new TextEncoder().encode(JSON.stringify(o)).forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
$('#pub').onclick=e=>{if(!D.a.trim()||!D.b.trim())return toast('Add both names first.');if(!D.goals.some(g=>g.title.trim()&&g.target>0))return toast('Add at least one goal with a name and amount.');
 save();const url=new URL('give.html#d='+enc({...D,photo:''}),location.href).href;$('#link').value=url;$('#open').href=url;$('#wa').href='https://wa.me/?text='+encodeURIComponent('Bless our new beginning: '+url);$('#out').hidden=false;const r=e.target.getBoundingClientRect();shower(r.left+r.width/2,r.top,['#4c7a34','#e9c77b','#8a3b12'])};
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#link').value);toast('Link copied.')}catch{$('#link').select();toast('Select and copy the link.')}};
addEventListener('storage',()=>{board();preview()});addEventListener('pageshow',()=>{board();preview()});
draw();board();preview();reveal();cursor(['#6b2a0c','#4c7a34']);
