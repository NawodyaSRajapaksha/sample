const $=i=>document.getElementById(i),el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const hash=t=>{let h=5381;for(const c of t)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

// S.n = දවසේ අලුත් කාඩ් (S.nk = විෂයෙන් විෂයට), S.s = විෂය, S.m = MCQ හොඳම ලකුණු, S.c[id] = [box, ඊළඟ දිනය, පළමු දිනය]
let tab='cards';const KEY='albio1';let S={n:20,c:{}},canSave=true;
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.c)S=o;localStorage.setItem(KEY,JSON.stringify(S))}catch(e){canSave=false}
S.m??={};const put=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){canSave=false}};

// දත්ත: හැම විෂයකටම units = [{u, name, en, d:[{g, c:[කාඩ්]}]}] සහ prac = [{g, L:[{name, c}]}]
const UN={c:['පරමාණුක ව්‍යුහය','ව්‍යුහය සහ බන්ධන','රසායනික ගණනය','පදාර්ථයේ වායු අවස්ථාව','ශක්ති විද්‍යාව','s, p සහ d ගොනු','කාබනික රසායනයේ මූලික සංකල්ප','හයිඩ්‍රොකාබන සහ ඇල්කිල් හේලයිඩ','ඔක්සිජන් අඩංගු කාබනික සංයෝග','නයිට්‍රජන් අඩංගු කාබනික සංයෝග','චාලක රසායනය','සමතුලිතතාව','විද්‍යුත් රසායනය','කර්මාන්ත රසායනය සහ පරිසර දූෂණය'],
  p:['මිනුම්','යාන්ත්‍ර විද්‍යාව','දෝලන සහ තරංග','තාප භෞතිකය','ගුරුත්වාකර්ෂණ ක්ෂේත්‍රය','ස්ථිති විද්‍යුතය','චුම්බක ක්ෂේත්‍රය','ධාරා විද්‍යුතය','ඉලෙක්ට්‍රොනික විද්‍යාව','පදාර්ථයේ යාන්ත්‍රික ගුණ','පදාර්ථය සහ විකිරණය']};
// "U6 s ගොනුව" වගේ කාණ්ඩ නමකින් ඒකකය හොයාගන්නවා
const byGroup=(G,x)=>{const m=new Map();G.forEach(([t,L])=>{const [,n,g]=t.match(/^U(\d+) (.*)$/),u=+n;if(!m.has(u))m.set(u,{u,name:UN[x][u-1],en:'',d:[]});m.get(u).d.push({g,c:L.map(([q,a,sw,id])=>({g,q,a,sw,id:id||x+hash(t+q)}))})});return [...m.values()]};
BIO.sort((a,b)=>a.u-b.u).forEach(u=>u.d=u.decks.map(([g,L])=>({g,c:L.map(([q,a,id])=>({g,q,a,id:id||u.u+hash(q)}))})));
const NAME={b:'Biology',c:'Chemistry',p:'Physics'},UNITS={b:BIO,c:byGroup(CHEM,'c'),p:byGroup(PHYS,'p')},PR={};
const HIDE=['c']; // Chemistry ප්‍රායෝගික දැනට පෙන්නන්නේ නැහැ; ආයෙත් පෙන්නන්න 'c' අයින් කරන්න
for(const k in PRAC)if(!HIDE.includes(k))PR[k]=PRAC[k].map(([g,L])=>({g,L:L.map(([name,c])=>({name,g,c:c.map(([q,a])=>({g:name,q,a,id:'r'+k+hash(name+q)}))}))}));
const cards=k=>UNITS[k].flatMap(u=>u.d.flatMap(d=>d.c)),pcards=k=>(PR[k]||[]).flatMap(g=>g.L.flatMap(p=>p.c)),plist=k=>PR[k].flatMap(g=>g.L);
// අද කාඩ් එන පිළිවෙළ: ඒකක කිහිපයක් එකට, කාඩ් 3 බැගින් මාරුවෙන් මාරුවට ('x' = ප්‍රායෝගික). ඒකක ලැයිස්තුවට බලපාන්නේ නැහැ
const FLOW={p:[[2],[3],[8,9,6,7],[4,10,11,1,5],'x'],b:[[5,2],[4,7,6],[8,9,3,10,1],'x'],c:[[1,2,3,4,5],[11,12,13],[7,8,9,10],[6,14]]},DECK={};
for(const k in FLOW)DECK[k]=FLOW[k].map(f=>f==='x'?pcards(k).map(c=>({...c,g:'ප්‍රායෝගික',q:c.g.replace(/^\d+\. /,'')+': '+c.q})):f.flatMap(n=>UNITS[k].find(u=>u.u===n).d.flatMap(d=>d.c)))
  .flatMap((L,s)=>L.map((c,i)=>[(Math.floor(i/3)+.5)/Math.ceil(L.length/3),s,i,c])).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]).map(x=>x[3]);
const num=k=>S.nk?.[k]??(S.n===20&&k==='p'?30:S.n);

// නැවත එන දින: අමතක වුණොත් හෙට (box 0), හෙට මතක නම් සතියකින් (box 2), ඊට පස්සේ 16, 30, 45, 60
const GAP=[1,2,7,16,30,45,60];

const known=L=>L.filter(c=>S.c[c.id]?.[0]>=2).length,due=L=>L.filter(c=>S.c[c.id]&&S.c[c.id][1]<=day()),fresh=L=>L.filter(c=>!S.c[c.id]);
const todays=(L,n)=>mix(due(L)).concat(fresh(L).slice(0,Math.max(0,n-L.filter(c=>S.c[c.id]?.[2]===day()).length)));
// විවෘත කරද්දී සහ අද කාඩ් ඉවර වුණාම: තව අද කාඩ් තියෙන විෂය
const next=()=>['p','b','c'].find(k=>todays(DECK[k],num(k)).length);
let cur=next()||(NAME[S.s]?S.s:'b');const pk=()=>PR[cur]?cur:'p',tint=()=>document.documentElement.dataset.s=tab==='prac'?pk():cur;
const lost=L=>L.filter(c=>S.c[c.id]?.[0]===0&&S.c[c.id][1]>day()); // අද අමතක වුණු, හෙට එන කාඩ්
const again=L=>{const x=new Set(lost(L)),w=L.filter(c=>!x.has(c));return mix(w.length?w:L)};
const pick=L=>{const w=due(L).concat(fresh(L));return w.length?w:again(L)};
const bar=(a,b)=>{const s=el('span',null,'bar'),i=el('i');i.style.width=100*a/b+'%';s.append(i);return s};
const row=(a,b,fn,c='dk')=>{const e=el('button',null,c);e.append(el('span',a),el('span',b));e.onclick=fn;return e};
const score=L=>{const k=known(L);return k===L.length?'✓ ඔක්කොම':k+'\u00a0/\u00a0'+L.length};

function head(L,n,sum,hb,go){const t=todays(L,n),k=known(L);const m=lost(L).length;$(sum).textContent='කාඩ් '+L.length+'න් '+k+'ක් මතකයි'+(m?' · හෙට ආයෙත් '+m:'');$(hb).style.width=100*k/L.length+'%';
  $(go).textContent=t.length?'අද කාඩ් '+t.length+' පටන් ගන්න':'අදට ඉවරයි. තව 20ක් කරන්න';$(go).onclick=()=>start(t.length?t:(fresh(L).length?fresh(L):again(L)).slice(0,20),go==='go'&&t.length)}
function home(){tint();
  document.querySelectorAll('.subj').forEach(s=>s.replaceChildren(...Object.keys(NAME).filter(k=>!s.closest('#prac')||PR[k]).map(k=>{const b=el('button',NAME[k]);b.setAttribute('aria-pressed',k===(s.closest('#prac')?pk():cur));b.onclick=()=>{cur=S.s=k;put();$('units').replaceChildren();$('find').value=$('pfind').value='';home()};return b})));
  $('ttl').textContent='A/L '+NAME[cur];head(DECK[cur],num(cur),'sum','hb','go');head(pcards(pk()),S.n,'psum','phb','pgo');$('n').value=num(cur);
  $('save').textContent=canSave?'ඔයාගේ ප්‍රගතිය save වෙන්නේ මේ phone එකේ, මේ browser එකේ විතරයි.':'මේ browser එකේ save වෙන්නේ නැහැ. Private mode එකෙන් එළියට එන්න.';
  const op=[...$('units').querySelectorAll('details[open]')].map(d=>d.dataset.u);
  $('units').replaceChildren(...UNITS[cur].map(u=>{const L=u.d.flatMap(d=>d.c),d=el('details'),s=el('summary'),m=el('div');d.dataset.u=u.u;d.open=op.includes(String(u.u));
    m.append(el('span',u.name,'nm'),el('small',(u.en?u.en+' · ':'')+score(L)),bar(known(L),L.length));s.append(el('span',u.u,'no1'),m);d.append(s);
    if(u.d.length>1)d.append(row('මුළු කොටසම','කාඩ් '+L.length,()=>start(pick(L)),'dk all'));
    u.d.forEach(k=>d.append(row(k.g,score(k.c),()=>start(pick(k.c)))));return d}));find();pfind()}
function find(){const w=$('find').value.trim().toLowerCase();$('hits').hidden=!w;$('list').hidden=!!w;if(!w)return;
  const H=cards(cur).concat(pcards(cur)).filter(c=>(c.q+' '+c.a).toLowerCase().includes(w));
  $('hits').replaceChildren(el('p',H.length?'ප්‍රතිඵල '+H.length+(H.length>40?' (මුල් 40)':''):'මුකුත් හම්බුණේ නැහැ. කෙටි වචනයක් හෝ ඉංග්‍රීසි නම දාලා බලන්න.','mut'),...H.slice(0,40).map(c=>{const d=el('div',null,'hit');d.append(el('small',c.g),el('b',c.q),el('p',c.a));return d}))}
function pfind(){const w=$('pfind').value.trim().toLowerCase(),all=plist(pk()),o=[];
  PR[pk()].forEach(g=>{const L=g.L.filter(p=>p.name.toLowerCase().includes(w));if(L.length)o.push(el('h2',g.g),...L.map(p=>row(p.name,score(p.c),()=>{sub();one(all.indexOf(p))})))});
  $('pl').replaceChildren(...(o.length?o:[el('p','ඒ නමින් පරීක්ෂණයක් නැහැ.','mut')]))}
$('find').oninput=find;$('pfind').oninput=pfind;$('n').onchange=()=>{(S.nk??={})[cur]=+$('n').value;put();home()};

// දර්ශන: tab එකක් ඇතුළේ විවෘත වන දේවල් phone එකේ back බොත්තමෙන් වැහෙනවා
let depth=0,pi=0;
function show(id){tint();document.querySelectorAll('body>section').forEach(s=>s.hidden=s.id!==id);document.querySelectorAll('nav button').forEach(b=>b.dataset.t===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));scrollTo(0,0)}
const sub=()=>{depth++;history.pushState({depth},'')};
onpopstate=e=>{const from=document.querySelector('body>section:not([hidden])').id;depth=e.state?.depth||0;home();if(from==='ses'&&depth)return one(pi);show(tab)};
document.querySelectorAll('.x').forEach(b=>b.onclick=()=>history.back());
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;home();mhome();show(tab)});

function one(i){pi=i;const L=plist(pk()),p=L[i];$('pg').textContent=NAME[pk()]+' · '+p.g;$('pt').textContent=p.name;
  $('pq').replaceChildren(...p.c.map(c=>{const d=el('div');d.append(el('b',c.q),el('p',c.a));return d}));
  $('pc').onclick=()=>start(p.c);const n=L[i+1];$('pn').hidden=!n;if(n){$('pn').replaceChildren(el('span','ඊළඟ: '+n.name),el('span','→'));$('pn').onclick=()=>one(i+1)}show('pone')}

let R=null;
function start(L,main){sub();R={q:[...L],n:L.length,ok:0,no:0,main};show('ses');draw()}
function draw(open){const c=R.q[0];$('pb').style.width=100*(R.ok+R.no)/R.n+'%';$('cnt').textContent=(R.ok+R.no)+'/'+R.n;$('g').textContent=c?c.g:'';$('q').textContent=c?c.q:'ඉවරයි! මතක '+R.ok+(R.no?', හෙට ආයෙත් එන '+R.no:'');$('a').hidden=$('rate').hidden=!(c&&open);
  $('a').replaceChildren(...(c&&open?[...(c.sw?[(()=>{const w=el('span',null,'sw');w.style.background=c.sw;return w})()]:[]),c.a]:[]));$('tap').hidden=!!(c&&open);$('tap').textContent=c?'උත්තරය බලන්න ඔබන්න':'ආපහු යන්න ඔබන්න'}
function rate(ok){const c=R.q.shift(),o=S.c[c.id];
  // දවස එන්න කලින් පුහුණු වෙද්දී "මතකයි" එබුවාට සැලැස්ම වෙනස් වෙන්නේ නැහැ
  if(!ok||!o||o[1]<=day()){const b=ok?(o?Math.max(2,Math.min(o[0]+1,6)):2):0;S.c[c.id]=[b,day(GAP[b]),o?o[2]:day()];put()}
  ok?R.ok++:R.no++;draw();scrollTo(0,0)}
$('card').onclick=()=>{if(!R.q.length){if(R.main)cur=next()||cur;history.back()}else if($('a').hidden)draw(true)};$('yes').onclick=()=>rate(true);$('no').onclick=()=>rate(false);

let M=null;
const mhome=()=>$('ml').replaceChildren(...[...BIO.map(u=>[u.u,u.u+'. '+u.name,u.mcq]),['x','ඔක්කොම මිශ්‍ර කරලා',BIO.flatMap(u=>u.mcq)]].map(([k,n,L])=>row(n,S.m[k]?'හොඳම '+S.m[k]:'ප්‍රශ්න '+L.length,()=>{sub();M={k,L:mix(L).slice(0,10),i:0,ok:0};show('mrun');mdraw()})));
function mdraw(){const [q,o,why]=M.L[M.i];$('mb').style.width=100*M.i/M.L.length+'%';$('mn').textContent=(M.i+1)+'/'+M.L.length;$('mq').textContent=q;$('mw').textContent='';$('mnext').hidden=true;
  $('mo').replaceChildren(...mix(o).map((t,i)=>{const b=el('button','('+(i+1)+') '+t);b.dataset.r=t===o[0]?1:0;b.onclick=()=>{const r=b.dataset.r==='1';if(r)M.ok++;[...$('mo').children].forEach(k=>{k.disabled=true;if(k.dataset.r==='1')k.className='ok'});if(!r)b.className='no';
    $('mw').textContent=(r?'හරි. ':'වැරදියි. ')+why;$('mnext').textContent=M.i<M.L.length-1?'ඊළඟ ප්‍රශ්නය':'ලකුණු බලන්න';$('mnext').hidden=false;$('mnext').scrollIntoView({block:'nearest'})};return b}));scrollTo(0,0)}
$('mnext').onclick=()=>{if(M.i>=M.L.length)return history.back();M.i++;if(M.i<M.L.length)return mdraw();
  const pc=Math.round(100*M.ok/M.L.length)+'%';if(!S.m[M.k]||parseInt(pc)>parseInt(S.m[M.k])){S.m[M.k]=pc;put()}mhome();
  $('mb').style.width='100%';$('mn').textContent='';$('mq').textContent='ලකුණු '+M.ok+' / '+M.L.length;$('mo').replaceChildren();$('mw').textContent='';$('mnext').textContent='ආපහු';scrollTo(0,0)};

const N='https://nie.lk/pdffiles/';
[['Biology syllabus, සිංහල',N+'tg/sALSyl%20Biology.pdf'],['Biology ප්‍රායෝගික අත්පොත, සිංහල',N+'other/sALOM%20Biology%20Practical%20Handbook.pdf'],['Chemistry ප්‍රායෝගික අත්පොත, සිංහල',N+'other/sOMAL%20Chemistry%20Practical%20Hand%20book.pdf'],['Physics ප්‍රායෝගික අත්පොත, සිංහල',N+'other/sALOM%20Physics%20-%20Practical%20HandBook.pdf'],
['Biology resource books, සිංහල (MathsApi)','https://www.mathsapi.com/2021/05/al-biology-resource-book-sinhala-medium.html'],['Chemistry resource books, සිංහල (MathsApi)','https://www.mathsapi.com/2020/09/al-chemistry-resource-book-sinhala.html'],['Physics resource books, සිංහල (MathsApi)','https://www.mathsapi.com/2021/08/al-physics-resource-book-sinhala-medium.html'],
['Biology Grade 12: Units 1–5 (English)',N+'other/eGr12OM%20BioResoBook.pdf'],['Biology Grade 13: Units 5–6 (English)',N+'other/eGr13OM%20BioResoBook.pdf'],['Biology Grade 13: Units 7–8 (English)',N+'other/eGr13OM%20BioResoBook%20Unit%2007-08.pdf'],['Biology Grade 13: Unit 9 (English)',N+'other/Unit%2009%20Biology.pdf'],['Biology Grade 13: Unit 10 (English)',N+'other/Unit%2010%20Biology.pdf'],
['විභාග දෙපාර්තමේන්තුව: marking schemes','https://www.doenets.lk/evaluationreports']].forEach(([n,h])=>{const l=el('li'),a=el('a',n);a.href=h;a.target='_blank';a.rel='noopener';l.append(a);$('bl').append(l)});
history.replaceState(null,'');home();mhome();show('cards');
