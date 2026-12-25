// Окна ПВХ: чертёж створок, профиль, стеклопакет, подоконник, откосы, отлив, монтаж.
window.NICHE=H=>{const{P,uid,fmt,money,esc,ui}=H;
const prices={p58:['Профиль 58 мм, 3 камеры (с однокамерным стеклопакетом)',26000,'м²'],p70:['Профиль 70 мм, 5 камер (с однокамерным)',34000,'м²'],p82:['Профиль 82 мм, 6 камер (с однокамерным)',44000,'м²'],
 g2:['Доплата за двухкамерный стеклопакет',6500,'м²'],ge:['Энергосберегающее стекло',3500,'м²'],lam:['Ламинация с одной стороны',9000,'м²'],
 f_turn:['Фурнитура поворотной створки',11000,'шт'],f_tt:['Фурнитура поворотно-откидной',17000,'шт'],f_tilt:['Фурнитура откидной',9000,'шт'],f_slide:['Фурнитура раздвижной',22000,'шт'],f_door:['Фурнитура балконной двери',28000,'шт'],imp:['Импост',3500,'шт'],net:['Москитная сетка',8500,'шт'],
 sill:['Подоконник до 300 мм',6500,'м'],sillw:['Подоконник шире 300 мм',9500,'м'],ebb:['Отлив',3200,'м'],slope:['Откосы (сэндвич-панель)',5000,'м'],
 w_mont:['Монтаж окна',9000,'м²'],w_dem:['Демонтаж старого окна',3500,'м²'],w_sill:['Установка подоконника и отлива',2000,'м'],w_slope:['Отделка откосов',2500,'м']};
const PROF=[['58','58 мм'],['70','70 мм'],['82','82 мм']],LAM=[['none','Белый'],['oak','Золотой дуб'],['nut','Орех'],['ant','Антрацит']],LC={oak:'#b07a3c',nut:'#6b4127',ant:'#3d4248'};
const secTypes=[['fix','Глухая'],['ttL','П/О левая'],['ttR','П/О правая'],['turnL','Пов. левая'],['turnR','Пов. правая'],['tilt','Откидная'],['slide','Раздвижная'],['doorL','Дверь левая'],['doorR','Дверь правая']];
const fitKey=t=>t==='fix'?null:t.startsWith('tt')?'f_tt':t.startsWith('turn')?'f_turn':t.startsWith('door')?'f_door':t==='tilt'?'f_tilt':'f_slide';
const newItem=(n,W=1300,H=1400,types=['ttL','fix'])=>{const w={id:uid(),name:n,W,H,qty:1,top:0,topType:'fix',secs:[],prof:'70',glass:'2',energy:false,lam:'none',sill:300,ebb:true,slopes:true,mont:true,dem:false};setSecs(w,types.length,types);return w};
function setSecs(w,n,types){n=Math.max(1,Math.min(6,n));const old=w.secs||[];w.secs=Array.from({length:n},(_,i)=>({w:w.W/n,type:types?.[i]||old[i]?.type||(i===n-1&&n>1?'turnR':i===0?'ttL':'fix'),net:old[i]?.net||false}))}
function setW(w,x){const k=x/w.W;w.secs.forEach(s=>s.w*=k);w.W=x}
function setSecW(w,i,x){const n=w.secs.length;if(n<2){toastW();return}x=Math.max(300,Math.min(w.W-300*(n-1),x));const rest=w.W-x,old=w.W-w.secs[i].w;w.secs.forEach((s,j)=>{if(j===i)s.w=x;else s.w=s.w*rest/old})}
const toastW=()=>{};
const area=w=>w.W*w.H/1e6;
function cost(w){const a=area(w),rows=[];let c=a*P('p'+w.prof);if(w.glass==='2')c+=a*P('g2');if(w.energy)c+=a*P('ge');if(w.lam!=='none')c+=a*P('lam');
 for(const s of w.secs){const k=fitKey(s.type);if(k)c+=P(k);if(s.net&&s.type!=='fix')c+=P('net')}if(w.top&&w.topType==='tilt')c+=P('f_tilt');c+=(w.secs.length-1+(w.top?1:0))*P('imp');return c}
function calc(p){const rows=[],add=(g,n,q,u,pr,k)=>{if(q>0)rows.push({g,n,q,u,pr,k})};let sl=0,sw=0,eb=0,sp=0,mo=0,de=0;
 for(const w of p.items){const q=w.qty||1;add('Окна',`${w.name}: ${w.W}×${w.H} мм, профиль ${w.prof} мм, ${w.glass==='2'?'двухкамерный':'однокамерный'}${w.energy?' энергосберегающий':''} стеклопакет${w.lam!=='none'?', ламинация «'+LAM.find(x=>x[0]===w.lam)[1].toLowerCase()+'»':''}`,q,'шт',cost(w));
  if(w.sill){const L=(w.W+100)/1000*q;if(w.sill>300)sw+=L;else sl+=L}if(w.ebb)eb+=(w.W+50)/1000*q;if(w.slopes)sp+=(2*w.H+w.W)/1000*q;if(w.mont)mo+=area(w)*q;if(w.dem)de+=area(w)*q}
 add('Комплектующие','Подоконник до 300 мм',sl,'м',P('sill'));add('Комплектующие','Подоконник шире 300 мм',sw,'м',P('sillw'));add('Комплектующие','Отлив',eb,'м',P('ebb'));add('Комплектующие','Откосы, сэндвич-панель',sp,'м',P('slope'));
 add('Работы','Демонтаж старых окон',de,'м²',P('w_dem'),'work');add('Работы','Монтаж окон (пена, анкеры, ленты)',mo,'м²',P('w_mont'),'work');add('Работы','Установка подоконников и отливов',sl+sw+eb,'м',P('w_sill'),'work');add('Работы','Отделка откосов',sp,'м',P('w_slope'),'work');
 return rows}
function secWarn(w,i){if(i==='top')return'';const s=w.secs[i];if(!s)return'';const h=w.H-(w.top||0),ws=[];
 if(s.type!=='fix'&&s.type!=='slide'&&(s.w>900||h>(s.type.startsWith('door')?2300:1600)))ws.push('Створка больше 900×1600 мм: петли могут не выдержать, лучше разделить импостом.');
 if(s.type!=='fix'&&s.w<350)ws.push('Узкая открывающаяся створка (меньше 350 мм) неудобна и дорогая на метр.');
 if(s.type==='fix'&&s.w*h/1e6>2.5)ws.push('Глухое стекло больше 2,5 м²: тяжёлое, сложно везти и менять.');
 return ws.map(t=>`<p class=warn>${t}</p>`).join('')}
function hints(w,p){const h=[];if(!w.secs.some(s=>s.type!=='fix')&&!(w.top&&w.topType==='tilt'))h.push('Нет ни одной открывающейся створки: окно не помыть снаружи и не проветрить.');
 if(!w.secs.some(s=>s.type.startsWith('tt')||s.type==='tilt')&&!(w.top&&w.topType==='tilt'))h.push('Для проветривания зимой нужна хотя бы одна поворотно-откидная створка.');
 if(w.glass==='1')h.push('В Казахстане зимой до −30: обычно берут двухкамерный стеклопакет.');if(w.prof==='58')h.push('Профиль 58 мм — эконом, для балконов и дач. В квартиру чаще берут 70 мм.');
 return h}
function optPanel(w,p){const{segm,sl}=H.ui,h=hints(w,p);const yes=(k,l)=>`<div class=row style="margin-top:10px"><span class=gr>${l}</span>${segm(k,[['0','Нет'],['1','Да']],w[k]?'1':'0')}</div>`;
 return`<div class=smart>${H.I(H.ic.spark,22)}<div class=gr><b>${h.length?'Подсказки по окну':'Окно собрано правильно'}</b><div class=mu>${h.length?h.join(' '):'Есть створка для проветривания, профиль и стеклопакет под нашу зиму.'}</div></div></div>
 <div class=card><div class=cap>${esc(w.name)} · ${w.W}×${w.H} мм · ${fmt(area(w),2)} м²</div><label class=f><span>Профиль: 58 мм — 3 камеры, 70 — 5, 82 — 6</span>${segm('prof',PROF,w.prof)}</label>
 <label class=f style="margin-top:10px"><span>Стеклопакет</span>${segm('glass',[['1','Однокамерный'],['2','Двухкамерный']],w.glass)}</label>${yes('energy','Энергосберегающее стекло')}
 <div style="margin-top:10px">${sl('lam','Цвет (ламинация)',LAM,w.lam)}</div></div>
 <div class=card><div class=cap>Комплектация</div>${sl('sill','Подоконник',[[0,'Без подоконника'],[150,'150 мм'],[200,'200 мм'],[250,'250 мм'],[300,'300 мм'],[350,'350 мм'],[400,'400 мм'],[500,'500 мм'],[600,'600 мм']],w.sill)}
 ${yes('ebb','Отлив снаружи')}${yes('slopes','Откосы внутри')}${yes('mont','Монтаж')}${yes('dem','Демонтаж старого окна')}</div>
 <div class=card><div class=row><span class=gr>Это окно${w.qty>1?' × '+w.qty:''}</span><b>${money(cost(w)*(w.qty||1))}</b></div><p class=mu style="margin-top:4px">Без монтажа и комплектующих. Всё вместе во вкладке «Смета».</p></div>`}
function optSet(w,g,v,commit){if(['prof','glass','lam'].includes(g))commit(()=>w[g]=v);else if(['energy','ebb','slopes','mont','dem'].includes(g))commit(()=>w[g]=v==='1')}
function optSel(w,k,v,commit){if(k==='lam')commit(()=>w.lam=v);else if(k==='sill')commit(()=>w.sill=+v)}
const demo=()=>{const p={id:uid(),name:'Квартира, 3 окна',client:'Нурлан',phone:'',disc:0,created:Date.now(),updated:Date.now(),items:[]};
 const a=newItem('Зал',1800,1450,['ttL','fix','turnR']);a.secs[1].w=640;a.secs[0].w=580;a.secs[2].w=580;a.secs[0].net=true;
 const b=newItem('Спальня',1300,1400,['ttL','fix']);b.qty=2;b.secs[0].net=true;
 const c=newItem('Балконная дверь',750,2150,['doorL']);c.sill=0;c.ebb=false;
 p.items=[a,b,c];p.act=a.id;
 const q={id:uid(),name:'Частный дом, кухня',client:'',phone:'',disc:5,created:Date.now()-864e5,updated:Date.now()-864e5,items:[newItem('Кухня',1500,1500,['ttL','turnR'])]};q.items[0].top=450;q.items[0].topType='tilt';q.items[0].lam='oak';q.act=q.items[0].id;
 return[p,q]};
return{id:'okna',short:'Окна',mode:'win',workTab:'Комплектация',workIc:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h8"/>',
 logo:'<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#1c1815" stroke="#352e28"/><rect x="10" y="8" width="20" height="21" rx="1.5" fill="#2b3b44" stroke="#eda041" stroke-width="2.5"/><path d="M20 8v21M10 18h10" stroke="#eda041" stroke-width="2"/><path d="M8 32h24" stroke="#a99d90" stroke-width="2.5" stroke-linecap="round"/></svg>',
 prices,calc,demo,newItem:n=>newItem(n),setSecs,setW,setSecW,secTypes,topTypes:[['fix','Глухая'],['tilt','Откидная']],secWarn,optPanel,optSet,optSel,
 lamColor:w=>LC[w.lam],
 newProject:n=>{const w=newItem('Окно 1');return{id:uid(),name:n,client:'',phone:'',disc:0,created:Date.now(),updated:Date.now(),items:[w],act:w.id}},
 stat:p=>`окон: ${p.items.reduce((s,w)=>s+(w.qty||1),0)} · ${fmt(p.items.reduce((s,w)=>s+area(w)*(w.qty||1),0),1)} м²`,
 kpTitle:'Коммерческое предложение: окна ПВХ',kpSummary:p=>`${p.items.reduce((s,w)=>s+(w.qty||1),0)} окон, ${fmt(p.items.reduce((s,w)=>s+area(w)*(w.qty||1),0),1)} м². Створки на чертежах показаны изнутри: вершина треугольника указывает на петли.`,
 measTip:'<div class=note>Замер: ширину и высоту проёма меряют в трёх местах и берут меньшее. Из него вычитают по 15–20 мм с каждой стороны на монтажный шов.</div>',firmPh:'напр. Окна Тараз',foot:'Цены в приложении примерные. Поставьте свои в «Параметрах».'}};
// Общее ядро визуализаторов: объекты, редактор плана/окна, смета, КП, параметры, PWA.
(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const fmt=(n,d=1)=>(Math.round(n*10**d)/10**d).toLocaleString('ru-RU');
const money=n=>Math.round(n).toLocaleString('ru-RU')+' ₸';
const I=(d,s=18)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ic={back:'<path d="M15 5l-7 7 7 7"/>',undo:'<path d="M4 9h11a5 5 0 010 10h-4M4 9l4-4M4 9l4 4"/>',dl:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',up:'<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h8"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',fit:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',rot:'<path d="M20 11a8 8 0 10-2 6M20 5v6h-6"/>',mag:'<path d="M6 4v7a6 6 0 0012 0V4M6 8h4M14 8h4"/>',upc:'<path d="M6 15l6-6 6 6"/>',dn:'<path d="M6 9l6 6 6-6"/>',meas:'<path d="M4 4h16v10l-6 6H4zM20 14h-6v6"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',doc:'<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/>',par:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="var(--pn)"/><circle cx="15" cy="12" r="2" fill="var(--pn)"/><circle cx="8" cy="18" r="2" fill="var(--pn)"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',wa:'<path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',moon:'<path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z"/>',pr:'<path d="M7 8V3h10v5M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>'};
const H={uid,fmt,money,esc,I,ic,P:k=>k in DB.prices?DB.prices[k]:N.prices[k][1]};
const N=window.NICHE(H);H.N=N;
const root=$('#app'),KEY='viz.'+N.id+'.v1';
let DB=null;try{DB=JSON.parse(localStorage.getItem(KEY))}catch{}
if(!DB||!Array.isArray(DB.projects))DB={projects:N.demo(),me:{name:'',phone:'',firm:''},prices:{},theme:'dark',backup:0};
let saveT=0,warned=0;const store=()=>{clearTimeout(saveT);saveT=0;try{localStorage.setItem(KEY,JSON.stringify(DB));return true}catch{return false}};
const save=()=>{$('#dot')?.classList.add('busy');clearTimeout(saveT);saveT=setTimeout(()=>{const ok=store();$('#dot')?.classList.remove('busy');if(!ok&&!warned){warned=1;toast('Браузер не даёт сохранять. Скачайте копию объекта')}},350)};
addEventListener('pagehide',()=>store());store();
const setTheme=()=>document.documentElement.dataset.theme=DB.theme==='light'?'light':'dark';setTheme();
let tt;function toast(t){let e=$('.toast');if(!e){e=document.createElement('div');e.className='toast';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)}
// окно: закрывается крестиком, тапом мимо, Esc и кнопкой «Назад» телефона
function modal(html,wide){const m=document.createElement('div');m.className='mod';m.innerHTML=`<div role=dialog aria-modal=true ${wide?'style="max-width:900px"':''}>${html}</div>`;
 m.addEventListener('pointerdown',e=>{m.shut=e.target===m});m.addEventListener('click',e=>{if((e.target===m&&m.shut)||e.target.closest('[data-x]'))m.close();else m.shut=0});m.close=()=>{m.onclose?.();m.remove()};document.body.append(m);return m}
const mh=t=>`<div class=mh><h3>${t}</h3><button class=ib data-x aria-label="Закрыть">${I(ic.x)}</button></div>`;
function ask(t,ok,fn,sub='Вернуть можно только кнопкой «Отменить» или из копии.'){const m=modal(mh(t)+`<p class=mu style="margin:0 0 14px">${sub}</p><div class=row><button class="b gr" data-x>Отмена</button><button class="b red" data-ok>${ok}</button></div>`);$('[data-ok]',m).onclick=()=>{m.close();fn()}}
async function copy(t){try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()}toast('Скопировано')}
const mob=()=>innerWidth<=820;
function download(name,data,type='application/json'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
const when=t=>{const d=new Date(t),n=new Date(),hm=d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});const days=Math.round((new Date(n.toDateString())-new Date(d.toDateString()))/864e5);return days===0?'сегодня, '+hm:days===1?'вчера, '+hm:d.toLocaleDateString('ru-RU')}
// ---------- установка как приложение
let instEv=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;const b=$('#inst');if(b)b.hidden=false});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
function install(){if(instEv){instEv.prompt();instEv.userChoice.then(()=>{instEv=null;$('#inst')&&($('#inst').hidden=true)})}else modal(`<h3>Установить на телефон</h3><p class=mu style="margin:8px 0 14px">iPhone: Safari → «Поделиться» → «На экран Домой».<br>Android: Chrome → меню ⋮ → «Установить приложение».</p><button class="b pri w" onclick="this.closest('.mod').remove()">Понятно</button>`)}
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
// ---------- объекты
let cur=null,tab='meas',sort='new',q='';
function home(){closeEdit();cur=null;draft=null;sel=null;document.querySelectorAll('.mod').forEach(m=>m.remove());
 root.innerHTML=`<header class="top"><div class="brand">${N.logo}<span>${esc(N.short)}</span></div><span class=gr></span>${standalone()?'':`<button class="b sm pri" id=inst>${I(ic.dl,16)} Установить</button>`}<button class=ib id=th title="Сменить тему" aria-label="Сменить тему">${I(DB.theme==='light'?ic.moon:ic.sun)}</button></header>
 <main class=home><div class=hrow><h1>Объекты</h1><span class=gr></span><label class="b gh">${I(ic.up)} Загрузить<input type=file accept=".json" hidden id=imp></label><button class="b gh" id=bk>${I(ic.dl)} Копия</button><button class="b pri" id=np>${I(ic.plus)} Новый проект</button></div>
 ${Date.now()-DB.backup>7*864e5?`<div class=bk><span class=gr>Все объекты лежат в памяти этого телефона или компьютера. ${DB.backup?'Последняя копия: '+when(DB.backup)+'.':'Копию вы пока не делали.'} После очистки браузера без копии их не вернуть.</span><button class="b sm pri" id=bk2>Скачать копию</button></div>`:''}
 <div class=row><input id=q placeholder="Поиск" value="${esc(q)}"><select id=so style="width:auto"><option value=new>Сначала новые</option><option value=old>Сначала старые</option><option value=sum>По сумме</option></select></div>
 <div class=cards id=cards></div><p class="mu foot">${esc(N.foot)}</p></main>`;
 $('#so').value=sort;const list=()=>{const ps=DB.projects.filter(p=>(p.name+' '+(p.client||'')).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>sort==='old'?a.updated-b.updated:sort==='sum'?total(b)-total(a):b.updated-a.updated);
  $('#cards').innerHTML=ps.map(p=>`<div class=pc><button class=pv data-ed=${p.id} aria-label="Открыть ${esc(p.name)}">${preview(p)}</button><h3>${esc(p.name)}</h3><p class=mu>${esc(N.stat(p))} · ${money(total(p))} · ${when(p.updated)}</p>
  <div class=row><button class="b pri" data-ed=${p.id}>Редактировать</button><button class=b data-kp=${p.id}>Просмотр</button><button class=ib data-cp=${p.id} title="Копия">${I(ic.copy)}</button><button class="ib redt" data-rm=${p.id} title="Удалить">${I(ic.trash)}</button></div></div>`).join('')||`<p class=mu>${DB.projects.length?'Ничего не нашлось.':'Объектов пока нет. Нажмите «Новый проект».'}</p>`};list();
 $('#q').oninput=e=>{q=e.target.value;list()};$('#so').onchange=e=>{sort=e.target.value;list()};
 $('#th').onclick=()=>{DB.theme=DB.theme==='light'?'dark':'light';setTheme();store();home()};
 const ib=$('#inst');if(ib){ib.hidden=!instEv;ib.onclick=install;if(/iphone|ipad/i.test(navigator.userAgent))ib.hidden=false}
 $('#np').onclick=()=>{const d=new Date,b='Объект '+String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0');let n=b,i=2;while(DB.projects.some(p=>p.name===n))n=b+' ('+i+++')';const p=N.newProject(n);DB.projects.unshift(p);store();openP(p.id,'meas',true)};
 const bk=()=>{DB.backup=Date.now();save();download(`${N.id}-kopiya-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({app:N.id,projects:DB.projects,me:DB.me,prices:DB.prices}));home()};$('#bk').onclick=bk;$('#bk2')&&($('#bk2').onclick=bk);
 $('#imp').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());if(d.app!==N.id||!Array.isArray(d.projects))throw 0;const ids=new Set(DB.projects.map(p=>p.id));d.projects.forEach(p=>{if(ids.has(p.id))p.id=uid();DB.projects.push(p)});if(d.prices)DB.prices={...d.prices,...DB.prices};save();toast('Загружено объектов: '+d.projects.length);home()}catch{toast('Не получилось прочитать файл. Нужен файл копии .json')}};
 $('#cards').onclick=e=>{const b=e.target.closest('button[data-ed],button[data-kp],button[data-cp],button[data-rm]');if(!b)return;const d=b.dataset;
  if(d.ed)openP(d.ed);else if(d.kp){cur=DB.projects.find(p=>p.id===d.kp);kpModal(true)}
  else if(d.cp){const p=JSON.parse(JSON.stringify(DB.projects.find(p=>p.id===d.cp)));p.id=uid();p.name+=' (копия)';p.updated=Date.now();DB.projects.unshift(p);store();list();toast('Копия создана')}
  else if(d.rm){const p=DB.projects.find(p=>p.id===d.rm);ask(`Удалить «${esc(p.name)}»?`,'Удалить',()=>{DB.projects=DB.projects.filter(x=>x!==p);store();list()},'Вернуть можно только из скачанной копии.')}}}
const total=p=>{const r=N.calc(p);return sumRows(r)*(1-(p.disc||0)/100)};
const sumRows=r=>r.reduce((s,x)=>s+x.q*x.pr,0);
function preview(p){const v=N.mode==='win'?winBox(p.items[0]):roomBox(p.rooms[0]);return `<svg viewBox="${v.x-v.w*.08} ${v.y-v.h*.08} ${v.w*1.16} ${v.h*1.16}" preserveAspectRatio="xMidYMid meet">${N.mode==='win'?drawWin(p.items[0],{mini:1}):drawRoom(p.rooms[0],{mini:1})}</svg>`}
// ---------- редактор
let view='2d',undoS=[],sel=null,draft=null,layer='all',outside=false,snap=true,step=5,Z=null,open=false;
const TABS=[['meas','Замер',ic.meas],['work',N.workTab,N.workIc],['est','Смета',ic.calc],['kp','КП',ic.doc],['par','Параметры',ic.par]];
function openP(id,t,fresh){cur=DB.projects.find(p=>p.id===id);if(!cur)return home();undoS=[];sel=null;draft=null;Z=null;tab=t||'meas';view=fresh?'split':'2d';open=!!fresh;shell();if(fresh)toast(N.mode==='win'?'Начните с размеров проёма':'Начните с размеров помещения')}
function setView(v){view=v;const cv=$('#cv');if(cv)cv.className='cv v-'+v;$$('#vw button').forEach(x=>x.classList.toggle('on',x.dataset.v3===v));Z=null}
function refresh(){if(!cur||!$('#pn'))return;$$('[data-t]').forEach(x=>x.classList.toggle('on',x.dataset.t===tab));$('#pn').classList.toggle('open',open);sheet();setView(view);panel();draw()}
const R=()=>N.mode==='win'?cur.items.find(w=>w.id===cur.act)||cur.items[0]:cur.rooms.find(r=>r.id===cur.act)||cur.rooms[0];
function commit(fn,keepPanel){undoS.push(JSON.stringify(cur));if(undoS.length>60)undoS.shift();fn();cur.updated=Date.now();save();if(keepPanel)draw();else refresh()}
function undo(){if(draft){if(draft.pts.length>1){draft.pts.pop();draw()}else{draft=null;refresh()}return}if(!undoS.length)return toast('Отменять нечего');const o=JSON.parse(undoS.pop());Object.assign(cur,o);const i=DB.projects.findIndex(p=>p.id===cur.id);DB.projects[i]=cur;sel=null;save();draw();panel()}
function shell(){
 const tb=TABS.map(([k,n,i])=>`<button data-t=${k} class="${tab===k?'on':''}"><i>${I(i,20)}</i>${n}</button>`).join('');
 const seg=`<div class=seg id=vw>${[['2d','2D'],['split','2D+3D'],['3d','3D']].map(([k,n])=>`<button data-v3=${k} class="${view===k?'on':''}">${n}</button>`).join('')}</div>`;
 const lay=N.mode==='win'?`<select id=lay><option value=in>Изнутри</option><option value=out ${outside?'selected':''}>Снаружи</option></select>`:`<select id=lay>${N.layers.map(([k,n])=>`<option value=${k} ${layer===k?'selected':''}>${n}</option>`).join('')}</select>`;
 root.innerHTML=`<header class=top><button class=ib id=back title="К объектам">${I(ic.back)}</button><input class="gr nm" id=pname aria-label="Название объекта" value="${esc(cur.name)}"><i class=dot id=dot></i>${seg}<button class="ib hide-m" id=un title="Отменить">${I(ic.undo)}</button><button class="ib pri" id=dl title="Скачать">${I(ic.dl)}</button></header>
 <div class=ed><nav class=rail>${tb}</nav><aside class="panel ${open?'open':''}" id=pn></aside><section class="cv v-${view}" id=cv><div class=p2><span class=lab>${N.mode==='win'?'Окно · мм':'План · см'}</span><svg id=sv></svg><div class=done id=dn></div></div><div class=p3 id=v3><span class=mu style="margin:auto">Загружаю 3D…</span></div>
 <div class=ctl>${N.mode==='win'?'':`<button class="b ${snap?'pri':''}" id=sn>${I(ic.mag,16)}<span class=hide-m> Привязка</span></button><select id=st>${[1,5,10,25].map(s=>`<option ${s===step?'selected':''} value=${s}>${s} см</option>`).join('')}</select>`}${lay}<span class=gr></span><button class="ib" id=un2 title="Отменить">${I(ic.undo)}</button><button class=ib id=zo>${I(ic.minus)}</button><button class=ib id=zi>${I(ic.plus)}</button><button class=ib id=zf>${I(ic.fit)}</button></div></section></div>
 <button class=sheetbtn id=sb>${I(open?ic.dn:ic.upc,16)} Панель</button><nav class=tabs>${tb}</nav>`;
 $('#back').onclick=()=>{store();home()};$('#pname').onchange=e=>{const v=e.target.value.trim();if(v){cur.name=v;cur.updated=Date.now();save()}else e.target.value=cur.name};$('#pname').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};$('#un').onclick=undo;$('#un2').onclick=undo;$('#dl').onclick=expModal;
 $$('[data-t]').forEach(b=>b.onclick=()=>{const t=b.dataset.t;closeEdit(true);draft=null;if(t===tab&&open&&sel==null&&mob()){open=false;return refresh()}if(!(t==='work'&&sel))sel=null;tab=t;open=true;refresh()});
 $('#sb').onclick=()=>{open=!open;refresh()};
 $('#lay').onchange=e=>{if(N.mode==='win')outside=e.target.value==='out';else layer=e.target.value;window.V3D?.reset();draw()};
 $('#vw').onclick=e=>{const b=e.target.closest('button');if(!b)return;setView(b.dataset.v3);draw()};
 if($('#sn')){$('#sn').onclick=()=>{snap=!snap;$('#sn').classList.toggle('pri',snap)};$('#st').onchange=e=>step=+e.target.value}
 $('#zi').onclick=()=>zoom(.8);$('#zo').onclick=()=>zoom(1.25);$('#zf').onclick=()=>{Z=null;window.V3D?.reset();draw()};
 bindCanvas();panel();draw()}
function sheet(){$('#sb').innerHTML=`${I(open?ic.dn:ic.upc,16)} Панель`}
const box=()=>N.mode==='win'?winBox(R()):roomBox(R());
function roomBox(r){return{x:-45,y:-45,w:r.w+90,h:r.l+90}}
function winBox(w){return{x:-200,y:-200,w:w.W+(w.top?560:400),h:w.H+(w.sill?560:480)}}
function fit(){const sv=$('#sv'),b=box(),W=sv.clientWidth||400,Hh=sv.clientHeight||400,k=Math.max(b.w/W,b.h/Hh);Z={x:b.x+b.w/2,y:b.y+b.h/2,k}}
function vb(){const sv=$('#sv');if(!Z)fit();const W=sv.clientWidth||400,Hh=sv.clientHeight||400;return[Z.x-W*Z.k/2,Z.y-Hh*Z.k/2,W*Z.k,Hh*Z.k]}
function zoom(f,cx,cy){if(!Z)fit();if(cx!=null){Z.x=cx+(Z.x-cx)*f;Z.y=cy+(Z.y-cy)*f}Z.k*=f;draw()}
function draw(){const sv=$('#sv');if(!sv)return;sv.setAttribute('viewBox',vb().join(' '));
 sv.innerHTML=N.mode==='win'?drawWin(R(),{sel,out:outside}):drawRoom(R(),{sel,layer,draft,k:Z.k,guides});
 const dn=$('#dn');dn.innerHTML=draft?`<button class="b" id=dx>${I(ic.x,16)} Отмена</button>${draft.pts.length>1?`<button class="b" id=dp>${I(ic.undo,16)}</button>`:''}<button class="b pri" id=dk>Готово</button>`:'';
 if(draft){$('#dx').onclick=()=>{draft=null;refresh()};$('#dk').onclick=finishLine;$('#dp')&&($('#dp').onclick=undo)}
 if(view!=='2d')sync3d()}
let v3q=0,v3l=0;
function sync3d(){if(!window.V3D){if(!v3l){v3l=1;const sc=document.createElement('script');sc.src='v3d.js';sc.onload=()=>sync3d();sc.onerror=()=>{v3l=0;$('#v3')&&($('#v3').innerHTML='<span class=mu style="margin:auto">3D не загрузился, нужен интернет</span>')};document.head.append(sc)}return}
 if(v3q)return;v3q=requestAnimationFrame(()=>{v3q=0;const el=$('#v3');if(!el||!cur)return;const r=R();
  V3D.show(el,N.mode==='win'?{kind:'win',w:r,out:outside,lam:N.lamColor?.(r)}:{kind:'room',r,K:N.K,niche:N.id,layer})})}
// ---------- рисование плана
const K=()=>N.K;
function lineLen(o){let s=0;for(let i=1;i<o.pts.length;i++)s+=Math.hypot(o.pts[i][0]-o.pts[i-1][0],o.pts[i][1]-o.pts[i-1][1]);return s}
H.lineLen=lineLen;
function glyph(k,x,y,s,col,extra=''){return`<g transform="translate(${x} ${y})" ${extra}><circle r="${s/2}" fill="var(--pn)" stroke="${col}" stroke-width="${s/12}"/><g transform="scale(${s/34}) translate(-12 -12)" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${k.ic}</g></g>`}
const fixS=s=>s.replace(/=([^\s"'>]+)\/>/g,'=$1 />');
function drawRoom(r,o={}){return fixS(drawRoom0(r,o))}
function drawRoom0(r,o={}){const k=o.k||2,mini=o.mini,fs=mini?Math.max(r.w,r.l)/18:12*k;let s='';
 if(!mini){const g=50;for(let x=0;x<=r.w;x+=g)for(let y=0;y<=r.l;y+=g)s+=`<circle cx=${x} cy=${y} r=${k*1.2} fill="var(--grid)"/>`}
 s+=`<rect x=0 y=0 width=${r.w} height=${r.l} fill="${mini?'none':'#0000'}" stroke="var(--tx)" stroke-width="${mini?Math.max(r.w,r.l)/120:2*k}" data-bg=1/>`;
 if(!mini){s+=`<text x=${r.w/2} y=${-12*k} text-anchor=middle font-size=${fs} fill="var(--tx)" font-weight=600 data-lab=w class=lb>${fmt(r.w,0)}</text><text x=${r.w+10*k} y=${r.l/2} font-size=${fs} fill="var(--tx)" font-weight=600 data-lab=l class=lb>${fmt(r.l,0)}</text>`;
  for(const q of o.guides||[])s+=q.x!=null?`<path d="M${q.x} 0V${r.l}" stroke="var(--bl)" stroke-width=${k} stroke-dasharray="${6*k} ${4*k}" pointer-events=none/>`:`<path d="M0 ${q.y}H${r.w}" stroke="var(--bl)" stroke-width=${k} stroke-dasharray="${6*k} ${4*k}" pointer-events=none/>`;
  [[0,0],[r.w,0],[r.w,r.l],[0,r.l]].forEach(([x,y])=>s+=`<rect x=${x-5*k} y=${y-5*k} width=${10*k} height=${10*k} rx=${2*k} fill="var(--bl)"/>`)}
 for(const d of r.doors||[])s+=`<path d="M${d.x} ${d.y}h${d.w}" stroke="var(--bl)" stroke-width="${mini?6:6*k}"/>`;
 const dim=it=>o.layer&&o.layer!=='all'&&K()[it.t].ly&&K()[it.t].ly!==o.layer?' opacity=".18"':'';
 for(const it of r.items.filter(i=>K()[i.t].lin)){const c=K()[it.t],p=it.pts.map(q=>q.join(',')).join(' '),sw=(c.sw||3)*(mini?1:1);
  s+=`<g${dim(it)}><polyline points="${p}" fill=none stroke="${c.col}" stroke-width="${mini?sw:sw*1.1}" ${mini?'':'vector-effect="non-scaling-stroke"'} stroke-linejoin=round ${c.dash?`stroke-dasharray="${c.dash}"`:''}/>`;
  if(!mini){s+=`<polyline points="${p}" fill=none stroke="#0000" stroke-width="${Math.max(14*k,sw)}" data-id=${it.id} style="cursor:pointer"/>`;
   const L=lineLen(it),m=it.pts[Math.floor((it.pts.length-1)/2)],m2=it.pts[Math.floor((it.pts.length-1)/2)+1]||m;
   s+=`<text x=${(m[0]+m2[0])/2+6*k} y=${(m[1]+m2[1])/2-6*k} font-size=${10*k} fill="${c.col}" font-weight=700 pointer-events=none>${fmt(L/100,2)} м</text>`;
   if(o.sel===it.id)it.pts.forEach((q,i)=>s+=`<circle cx=${q[0]} cy=${q[1]} r=${7*k} fill="var(--bl)" stroke="var(--bg)" stroke-width=${2*k} data-vx="${it.id}:${i}" style="cursor:move"/>`)}
  s+='</g>'}
 for(const it of r.items.filter(i=>!K()[i.t].lin)){const c=K()[it.t],on=o.sel===it.id;
  if(c.rw){const w=it.rot?c.rh:c.rw,h=it.rot?c.rw:c.rh;s+=`<g${dim(it)} data-id=${it.id} style="cursor:move"><rect x=${it.x-w/2} y=${it.y-h/2} width=${w} height=${h} rx=${Math.min(w,h)*.18} fill="var(--pn)" stroke="${on?'var(--bl)':c.col}" stroke-width=${mini?2:(on?3:1.6)*k}/>${glyph(c,it.x,it.y,Math.min(w,h,40)*.8,c.col,'pointer-events="none"')}${mini?'':`<text x=${it.x} y=${it.y+h/2+12*k} text-anchor=middle font-size=${9*k} fill="var(--mu)" pointer-events=none>${esc(c.short||c.n)}</text>`}</g>`}
  else{const d=c.d||16;s+=`<g${dim(it)} data-id=${it.id} style="cursor:move">${on?`<circle cx=${it.x} cy=${it.y} r=${d/2+5*k} fill="none" stroke="var(--bl)" stroke-width=${2*k}/>`:''}${glyph(c,it.x,it.y,d,c.col)}</g>`}}
 if(o.draft&&o.draft.pts.length){const c=K()[o.draft.t];s+=`<polyline points="${[...o.draft.pts,o.draft.cur||o.draft.pts.at(-1)].map(q=>q.join(',')).join(' ')}" fill=none stroke="${c.col}" stroke-width="${(c.sw||3)*1.1}" vector-effect="non-scaling-stroke" stroke-dasharray="8 5" pointer-events=none/>`;o.draft.pts.forEach(q=>s+=`<circle cx=${q[0]} cy=${q[1]} r=${4*k} fill="${c.col}" pointer-events=none/>`)}
 return s}
// ---------- рисование окна
function secX(w){let x=0;return w.secs.map(s=>{const a=x;x+=s.w;return[a,x]})}
H.secX=secX;
function sashMarks(t,x1,y1,x2,y2,c){const xm=(x1+x2)/2,ym=(y1+y2)/2,L=(a,b,cc,d)=>`<path d="M${a} ${b}L${cc} ${d}" stroke="${c}" stroke-width="5" stroke-dasharray="22 12" fill=none/>`;let s='';
 if(/turnL|ttL|doorL/.test(t))s+=L(x2,y1,x1,ym)+L(x2,y2,x1,ym);if(/turnR|ttR|doorR/.test(t))s+=L(x1,y1,x2,ym)+L(x1,y2,x2,ym);if(/tilt|tt|door/.test(t))s+=L(x1,y1,xm,y2)+L(x2,y1,xm,y2);
 if(t==='slide')s+=`<path d="M${x1+60} ${ym}H${x2-60}M${x2-110} ${ym-40}L${x2-60} ${ym}L${x2-110} ${ym+40}" stroke="${c}" stroke-width=6 fill=none/>`;
 if(t==='fix')s+=`<text x=${xm} y=${ym+20} text-anchor=middle font-size=60 fill="${c}" opacity=.6>Г</text>`;return s}
function handle(t,x1,y1,x2,y2){const ym=(y1+y2)/2;if(/turnL|ttL|doorL/.test(t))return`<rect x=${x2-38} y=${ym-60} width=16 height=120 rx=8 fill="var(--bl)"/>`;if(/turnR|ttR|doorR/.test(t))return`<rect x=${x1+22} y=${ym-60} width=16 height=120 rx=8 fill="var(--bl)"/>`;if(t==='tilt')return`<rect x=${(x1+x2)/2-60} y=${y1+22} width=120 height=16 rx=8 fill="var(--bl)"/>`;return''}
function drawWin(w,o={}){return fixS(drawWin0(w,o))}
function drawWin0(w,o={}){if(!w)return'';const F=70,mini=o.mini,lam=N.lamColor?.(w)||'var(--fl)',fr=w.lam&&w.lam!=='none'?lam:'var(--fl)';let s='';
 const top=w.top||0,xs=secX(w);
 s+=`<g ${o.out?`transform="translate(${w.W} 0) scale(-1 1)"`:''}>`;
 s+=`<rect x=0 y=0 width=${w.W} height=${w.H} rx=6 fill="${fr}" stroke="var(--tx)" stroke-width=${mini?10:4}/>`;
 const cell=(x1,y1,x2,y2,t,key,net)=>{const sash=t!=='fix',inset=sash?F+18:F,on=o.sel===key;let c=`<g data-sec="${key}" style="cursor:pointer">`;
  if(sash)c+=`<rect x=${x1+F-8} y=${y1+F-8} width=${x2-x1-2*F+16} height=${y2-y1-2*F+16} fill="${fr}" stroke="var(--tx)" stroke-width=3/>`;
  const gy2=t.startsWith('door')?y2-(y2-y1)*.32:y2-inset;
  c+=`<rect x=${x1+inset} y=${y1+inset} width=${Math.max(10,x2-x1-2*inset)} height=${Math.max(10,gy2-y1-inset)} fill="var(--glass)" stroke="var(--tx)" stroke-width=2/>`;
  if(t.startsWith('door'))c+=`<rect x=${x1+inset} y=${gy2+30} width=${x2-x1-2*inset} height=${y2-inset-gy2-30} fill="${fr}" stroke="var(--tx)" stroke-width=2/>`;
  if(net&&!mini)c+=`<rect x=${x1+inset} y=${y1+inset} width=${x2-x1-2*inset} height=${gy2-y1-inset} fill="url(#net)" pointer-events=none/>`;
  c+=sashMarks(t,x1+inset,y1+inset,x2-inset,gy2,mini?'var(--tx)':'var(--bl)')+(mini?'':handle(t,x1,y1,x2,y2));
  if(on)c+=`<rect x=${x1+10} y=${y1+10} width=${x2-x1-20} height=${y2-y1-20} fill="#eda04122" stroke="var(--bl)" stroke-width=8/>`;
  return c+'</g>'};
 if(!mini)s+=`<defs><pattern id=net width=24 height=24 patternUnits=userSpaceOnUse><path d="M0 0H24M0 0V24" stroke="#8888" stroke-width=1.5/></pattern></defs>`;
 if(top)s+=cell(0,0,w.W,top,w.topType||'fix','top',false);
 xs.forEach(([a,b],i)=>{const t=w.secs[i].type;s+=cell(a,top,b,t.startsWith('door')?w.H:w.H,t,i,w.secs[i].net)});
 xs.slice(0,-1).forEach(([,b])=>s+=`<rect x=${b-12} y=${top} width=24 height=${w.H-top} fill="${fr}" stroke="var(--tx)" stroke-width=2 pointer-events=none/>`);
 if(top)s+=`<rect x=0 y=${top-12} width=${w.W} height=24 fill="${fr}" stroke="var(--tx)" stroke-width=2 pointer-events=none/>`;
 s+='</g>';
 if(w.sill)s+=`<rect x=-50 y=${w.H} width=${w.W+100} height=${Math.max(40,w.sill/4)} rx=8 fill="var(--sg)" stroke="var(--tx)" stroke-width=${mini?8:2}/>`;
 if(!mini){const fs=46,T=(x,y,t,a='middle',l='')=>`<text x=${x} y=${y} text-anchor=${a} font-size=${fs} font-weight=600 fill="var(--tx)" ${l?`data-lab=${l} class=lb`:''}>${t}</text>`;
  s+=`<path d="M0 -60H${w.W}M0 -80V-40M${w.W} -80V-40" stroke="var(--mu)" stroke-width=3/>`+T(w.W/2,-85,fmt(w.W,0),'middle','W');
  s+=`<path d="M-60 0V${w.H}M-80 0H-40M-80 ${w.H}H-40" stroke="var(--mu)" stroke-width=3/>`+`<text transform="translate(-90 ${w.H/2}) rotate(-90)" text-anchor=middle font-size=${fs} font-weight=600 fill="var(--tx)" data-lab=H class=lb>${fmt(w.H,0)}</text>`;
  const xs2=o.out?xs.map(([a,b])=>[w.W-b,w.W-a]):xs;if(xs.length>1)xs2.forEach(([a,b],i)=>s+=T((a+b)/2,w.H+(w.sill?Math.max(40,w.sill/4):0)+75,fmt(b-a,0),'middle','s:'+i));
  
  if(top)s+=`<text x=${w.W+40} y=${top/2+12} font-size=34 fill="var(--mu)">фрамуга ${top}</text>`}
 return s}
// ---------- указатель: тап выбирает, движение больше 6 px двигает, два пальца масштабируют
let ptrs=new Map,g=null,guides=[];
function pt(e){const sv=$('#sv'),m=sv.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return[p.x,p.y]}
const sn=v=>snap?Math.round(v/step)*step:Math.round(v);
function alignPt(q,others){let[x,y]=[sn(q[0]),sn(q[1])];guides=[];if(snap){const t=9*Z.k;let bx=t,by=t,gx=null,gy=null;for(const o of others){const a=Math.abs(q[0]-o[0]),b=Math.abs(q[1]-o[1]);if(a<bx){bx=a;gx=o[0]}if(b<by){by=b;gy=o[1]}}if(gx!=null){x=gx;guides.push({x})}if(gy!=null){y=gy;guides.push({y})}}return[x,y]}
function hit(t,w){const r=R();
 const lab=t.closest?.('[data-lab]');if(lab)return{tap:()=>editLab(lab.dataset.lab)};
 if(N.mode==='win'){const s=t.closest('[data-sec]');if(s)return{tap(){const v=s.dataset.sec==='top'?'top':+s.dataset.sec;sel=sel===v?null:v;if(tab!=='meas'){tab='meas'}if(mob()&&sel!=null)open=true;refresh()}};return{tap(){if(sel!=null){sel=null;refresh()}}}}
 if(draft){const d=draft,last=d.pts.at(-1);if(d.pts.length>1&&Math.hypot(w[0]-last[0],w[1]-last[1])<16*Z.k)return{tap:finishLine};
  return{tap(){d.pts.push(clampP(ortho([sn(w[0]),sn(w[1])],last),r));if(d.pts.length===2)toast('Ещё точки или нажмите на последнюю, чтобы закончить');draw()}}}
 const vx=t.dataset?.vx;if(vx){const[id,i]=vx.split(':'),it=r.items.find(o=>o.id===id),k=+i;return{drag(q){const p=it.pts,nb=p[k-1]||p[k+1];p[k]=clampP(ortho([sn(q[0]),sn(q[1])],nb),r)}}}
 const el=t.closest('[data-id]');if(el){const it=r.items.find(o=>o.id===el.dataset.id),lin=K()[it.t].lin,o=JSON.parse(JSON.stringify(it)),others=r.items.filter(x=>x!==it&&!K()[x.t].lin).map(x=>[x.x,x.y]).concat([[r.w/2,r.l/2]]);
  return{tap(){sel=sel===it.id?null:it.id;if(sel&&tab!=='work'){tab='work'}refresh()},start(){sel=it.id},
   drag(q,q0){if(lin){const dx=sn(q[0]-q0[0]),dy=sn(q[1]-q0[1]);it.pts=o.pts.map(p=>clampP([p[0]+dx,p[1]+dy],r))}else{const p=alignPt([o.x+q[0]-q0[0],o.y+q[1]-q0[1]],others);it.x=p[0];it.y=p[1];clampI(it,r)}}}}
 return{tap(){if(sel){sel=null;refresh()}}}}
function bindCanvas(){const sv=$('#sv'),cv=$('#cv');
 new ResizeObserver(()=>draw()).observe(cv);
 sv.addEventListener('mousedown',e=>e.preventDefault());
 sv.addEventListener('wheel',e=>{e.preventDefault();const[x,y]=pt(e);zoom(Math.exp(e.deltaY*.0015),x,y)},{passive:false});
 sv.onpointerdown=e=>{closeEdit(true);try{sv.setPointerCapture(e.pointerId)}catch{}ptrs.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptrs.size===2){if(g?.moved)save();const[a,b]=[...ptrs.values()];g={pinch:1,d:Math.hypot(a[0]-b[0],a[1]-b[1]),k:Z.k};return}if(ptrs.size>2)return;
  const w=pt(e);g=hit(e.target,w);g.s=[e.clientX,e.clientY];g.w=w;g.z={...Z}};
 sv.onpointermove=e=>{if(draft&&N.mode!=='win'&&!g){const w=pt(e);draft.cur=ortho([sn(w[0]),sn(w[1])],draft.pts.at(-1));draw();return}
  if(!ptrs.has(e.pointerId)||!g)return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);
  if(g.pinch){if(ptrs.size<2)return;const[a,b]=[...ptrs.values()];Z.k=Math.max(.05,g.k*g.d/Math.max(20,Math.hypot(a[0]-b[0],a[1]-b[1])));draw();return}
  if(!g.moved&&Math.hypot(e.clientX-g.s[0],e.clientY-g.s[1])<6)return;
  if(!g.moved){g.moved=1;if(g.drag){undoS.push(JSON.stringify(cur));g.start?.()}}
  if(g.drag){g.drag(pt(e),g.w);draw()}else{Z.x=g.z.x-(e.clientX-g.s[0])*Z.k;Z.y=g.z.y-(e.clientY-g.s[1])*Z.k;draw()}};
 const up=e=>{if(!ptrs.delete(e.pointerId))return;if(!g||g.pinch){if(!ptrs.size)g=null;return}const q=g;g=null;guides=[];
  if(e.type==='pointercancel'){draw();return}if(q.moved){if(q.drag){cur.updated=Date.now();save();refresh()}}else q.tap?.()};
 sv.onpointerup=up;sv.onpointercancel=up}
function ortho(p,prev){if(!prev)return p;const dx=p[0]-prev[0],dy=p[1]-prev[1];if(Math.abs(dy)<Math.abs(dx)*.27)return[p[0],prev[1]];if(Math.abs(dx)<Math.abs(dy)*.27)return[prev[0],p[1]];return p}
const clampP=(p,r)=>[Math.max(0,Math.min(r.w,p[0])),Math.max(0,Math.min(r.l,p[1]))];
function clampI(it,r){const c=K()[it.t],w=c.rw?(it.rot?c.rh:c.rw)/2:0,h=c.rw?(it.rot?c.rw:c.rh)/2:0;it.x=Math.max(w,Math.min(r.w-w,it.x));it.y=Math.max(h,Math.min(r.l-h,it.y))}
function finishLine(){const d=draft;draft=null;if(!d||d.pts.length<2){refresh();return toast('Нужно хотя бы две точки')}
 const it={id:uid(),t:d.t,pts:d.pts.filter((q,i,a)=>!i||q[0]!==a[i-1][0]||q[1]!==a[i-1][1])};if(it.pts.length<2){refresh();return}
 sel=it.id;commit(()=>R().items.push(it));toast(K()[d.t].n+': '+fmt(lineLen(it)/100,2)+' м. Тяните точки, чтобы поправить')}
// тап по каталогу: точку ставим в середину и выделяем, кабель/трубу начинаем рисовать
function addItem(t){const c=K()[t],r=R();if(c.lin){draft={t,pts:[]};sel=null;if(view==='3d')setView('2d');if(mob())open=false;refresh();return toast('Нажимайте на план: точки трассы. Закончить — нажать на последнюю')}
 let p=[Math.round(r.w/2),Math.round(r.l/2)];for(let i=0;i<20&&r.items.some(q=>!K()[q.t].lin&&Math.hypot(q.x-p[0],q.y-p[1])<25);i++)p=p[0]+30<r.w-20?[p[0]+30,p[1]]:[r.w/2,p[1]+30];
 const it={id:uid(),t,x:p[0],y:p[1]};if(c.h!=null)it.h=c.h;clampI(it,r);sel=it.id;if(mob())open=false;commit(()=>r.items.push(it));toast(c.n+': на плане, сдвиньте куда нужно')}
H.addItems=(r,items)=>{commit(()=>items.forEach(i=>{i.id=uid();r.items.push(i)}));toast('Добавлено: '+items.length)};
// ---------- число прямо на плане: тап по размеру
let ed=null;
function closeEdit(ok){if(!ed)return;const e=ed;ed=null;e.el.remove();const v=+String(e.el.value).replace(',','.');if(ok&&e.el.value!==String(e.v)&&isFinite(v)&&v>0)e.done(v)}
function editLab(k){closeEdit(true);const r=R();let v,done;
 if(N.mode==='win'){if(k==='W'){v=r.W;done=x=>x>=300?commit(()=>N.setW(r,x)):toast('Ширина от 300 мм')}else if(k==='H'){v=r.H;done=x=>x>=300?commit(()=>{r.H=x;if(r.top>x-400)r.top=Math.max(0,x-400)}):toast('Высота от 300 мм')}else{const i=+k.slice(2);v=Math.round(r.secs[i].w);done=x=>commit(()=>N.setSecW(r,i,x))}}
 else{v=r[k];done=x=>x>=50?(commit(()=>{r[k]=x;r.items.forEach(it=>{if(K()[it.t].lin)it.pts=it.pts.map(q=>clampP(q,r));else clampI(it,r)})}),Z=null,draw()):toast('Размер от 50 см')}
 const lab=$(`[data-lab="${k}"]`,$('#sv')),b=lab.getBoundingClientRect(),c=$('#cv').getBoundingClientRect(),el=document.createElement('input');
 el.type='number';el.inputMode='decimal';el.value=Math.round(v);el.className='led';el.style.left=(b.left-c.left+b.width/2-48)+'px';el.style.top=(b.top-c.top+b.height/2-20)+'px';$('#cv').append(el);
 ed={el,v:Math.round(v),done};el.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')closeEdit(true);if(e.key==='Escape')closeEdit(false)};el.onblur=()=>closeEdit(true);el.focus();el.select()}

// ---------- панели
function panel(){const pn=$('#pn');if(!pn)return;const f={meas:pMeas,work:pWork,est:pEst,kp:pKp,par:pPar}[tab];pn.innerHTML=f();bindPanel(pn)}
const chips=(list,act,add)=>`<div class=wrap>${list.map(x=>`<button class="chip ${x.id===act?'on':''}" data-act=${x.id}>${esc(x.name)} <small>${esc(x.sub||'')}</small></button>`).join('')}<button class=chip data-add=1>+ ${add}</button></div>`;
const num=(k,l,v,u='',a='')=>`<label class=f><span>${l}${u?', '+u:''}</span><input type=number inputmode=decimal data-n="${k}" value="${v??''}" ${a}></label>`;
const sl=(k,l,opts,v)=>`<label class=f><span>${l}</span><select data-s="${k}">${opts.map(([a,b])=>`<option value="${a}" ${String(a)===String(v)?'selected':''}>${esc(b)}</option>`).join('')}</select></label>`;
const segm=(k,opts,v)=>`<div class=seg data-g="${k}">${opts.map(([a,b])=>`<button data-v="${a}" class="${String(a)===String(v)?'on':''}">${esc(b)}</button>`).join('')}</div>`;
H.ui={num,sl,segm,chips};
function pMeas(){if(N.mode==='win'){const w=R(),list=cur.items.map(x=>({id:x.id,name:x.name,sub:`${x.W}×${x.H}${x.qty>1?' ×'+x.qty:''}`}));
  let selb='';if(sel!=null){const s=sel==='top'?{type:w.topType||'fix'}:w.secs[sel];if(s){selb=`<div class=card><div class=cap>${sel==='top'?'Фрамуга сверху':'Створка '+(sel+1)+' из '+w.secs.length+' · левая/правая — где петли, вид изнутри'}</div>${segm('stype',(sel==='top'?N.topTypes:N.secTypes),s.type).replace('class=seg','class="seg wr"')}
   ${sel==='top'?num('top','Высота фрамуги',w.top,'мм'):`<div class=g2 style="margin-top:10px">${num('sw','Ширина створки',Math.round(s.w),'мм')}<label class=f><span>Москитная сетка</span><div class=seg data-g=net><button data-v=0 class="${s.net?'':'on'}">Нет</button><button data-v=1 class="${s.net?'on':''}" ${s.type==='fix'?'disabled':''}>Есть</button></div></label></div>`}
   ${N.secWarn(w,sel)}</div>`}}
  return`<div class=card><div class=cap>Окна объекта</div>${chips(list,w.id,'Окно')}<div class=row style="margin-top:10px"><input data-txt=name value="${esc(w.name)}"><button class="b gh redt" data-del=1>Удалить</button></div></div>
  <div class=card><div class=cap>Размер проёма (по наружному замеру минус монтажный зазор)</div><div class=g3>${num('W','Ширина',w.W,'мм')}${num('H','Высота',w.H,'мм')}${num('qty','Таких окон',w.qty||1,'шт','min=1')}</div>
  <div class=row style="margin-top:10px"><span class=gr>Створок: <b>${w.secs.length}</b></span><button class=ib data-sec=-1>${I(ic.minus)}</button><button class=ib data-sec=1>${I(ic.plus)}</button><button class="b sm" data-ftop=1>${w.top?'Убрать фрамугу':'+ Фрамуга'}</button></div>
  <p class=mu style="margin-top:8px">Нажмите на створку на чертеже, чтобы выбрать, как она открывается.</p></div>${selb}${N.measTip}`}
 const r=R(),list=cur.rooms.map(x=>({id:x.id,name:x.name,sub:fmt(x.w*x.l/1e4,1)+' м²'}));
 return`<div class=card><div class=cap>Помещения объекта</div>${chips(list,r.id,'Помещение')}<div class=row style="margin-top:10px"><input data-txt=name value="${esc(r.name)}"><button class="b gh redt" data-del=1>Удалить</button></div></div>
 <div class=card><div class=cap>Размеры помещения</div><div class=g3>${num('w','Ширина',r.w,'см')}${num('l','Длина',r.l,'см')}${num('h','Высота',r.h,'см')}</div><div style="margin-top:10px">${sl('type','Тип помещения',N.roomTypes,r.type)}</div>
 <p class=mu style="margin-top:8px">Площадь ${fmt(r.w*r.l/1e4,2)} м² · периметр ${fmt(2*(r.w+r.l)/100,2)} м</p></div>${N.measTip}`}
function pWork(){if(N.mode==='win')return N.optPanel(R(),cur);
 const r=R(),s=sel&&r.items.find(o=>o.id===sel),sm=N.smart(r,cur);let selb='';
 if(s){const c=K()[s.t];selb=`<div class=card style="border-color:var(--bl)"><div class=row><div class=gr><b>${esc(c.n)}</b><div class=mu>${c.lin?'длина '+fmt(lineLen(s)/100,2)+' м · '+(s.pts.length-1)+' участк.':esc(c.s||'')}</div></div>${c.rw?`<button class=ib data-rot=1 title="Повернуть" aria-label="Повернуть">${I(ic.rot)}</button>`:''}<button class=ib data-dup=1 title="Копия рядом" aria-label="Копия рядом">${I(ic.copy)}</button><button class="ib redt" data-rm=1 title="Удалить" aria-label="Удалить">${I(ic.trash)}</button><button class=ib data-desel=1 aria-label="Снять выделение">${I(ic.x)}</button></div>${c.h!=null?`<div style="margin-top:10px">${num('ih','Высота от пола',s.h,'см')}</div>`:''}${c.lin?`<p class=mu style="margin-top:8px">Тяните точки на плане, чтобы поправить трассу.</p>`:''}${N.itemNote?.(s,r)||''}</div>`}
 const groups=N.cat.map(([g,l])=>`<div class=cap style="margin-top:12px">${g}</div>`+l.map(c=>`<button class="it ${draft?.t===c.t?'on':''}" data-addt=${c.t}><svg width=38 height=38 viewBox="-20 -20 40 40">${c.lin?`<path d="M-15 8L-4 -6L6 4L15 -9" stroke="${c.col}" stroke-width="${Math.min(6,(c.sw||3)/1.2)}" fill=none ${c.dash?'stroke-dasharray="5 3"':''}/>`:fixS(glyph(c,0,0,34,c.col))}</svg><span class=gr><b>${esc(c.n)}</b><small>${esc(c.s||'')}</small></span></button>`).join('')).join('');
 return`${selb}<div class=smart>${I(ic.spark,22)}<div class=gr><b>${esc(sm.title)}</b><div class=mu>${sm.text}</div>${sm.act?`<button class="b sm pri" style="margin-top:8px" data-smart=1>${esc(sm.act)}</button>`:''}</div></div>
 <p class=mu style="margin:4px 0 0">Нажмите на элемент: он встанет на план, потом сдвиньте. Кабель и трубы рисуются по точкам.</p>${groups}`}
function pEst(){const rows=N.calc(cur);let g='',h='';for(const x of rows){if(x.g!==g){g=x.g;h+=`<tr class=g><td colspan=3>${esc(g)}</td></tr>`}h+=`<tr><td>${esc(x.n)}</td><td>${fmt(x.q,2)} ${x.u}</td><td>${money(x.q*x.pr)}</td></tr>`}
 const mat=sumRows(rows.filter(x=>x.k!=='work')),wk=sumRows(rows.filter(x=>x.k==='work')),d=cur.disc||0;
 return`<div class=note>Цены примерные, для показа. Свои цены впишите в «Параметры» — смета пересчитается.</div><div class=card><table class=est>${h||'<tr><td>Пока пусто</td></tr>'}</table>
 <div class=sub><span>Материалы</span><span>${money(mat)}</span></div><div class=sub><span>Работы</span><span>${money(wk)}</span></div>${d?`<div class=sub><span>Скидка ${d}%</span><span>−${money((mat+wk)*d/100)}</span></div>`:''}<div class=tot><span>Итого</span><span>${money((mat+wk)*(1-d/100))}</span></div></div>
 <button class="b w" data-csv=1>${I(ic.dl)} Скачать смету (Excel CSV)</button>`}
function pKp(){return`<div class=card><div class=cap>Клиент</div><div class=g2><label class=f><span>Имя</span><input data-p=client value="${esc(cur.client||'')}" placeholder="Имя"></label><label class=f><span>Телефон клиента</span><input data-p=phone type=tel value="${esc(cur.phone||'')}" placeholder="+7 ..."></label></div>
 <div class=g2 style="margin-top:10px">${num('disc','Скидка',cur.disc||0,'%','min=0 max=50')}<label class=f><span>Срок работ</span><input data-p=term value="${esc(cur.term||'')}" placeholder="напр. 3 дня"></label></div>
 <label class=f style="margin-top:10px"><span>Комментарий в КП</span><textarea data-p=note rows=2>${esc(cur.note||'')}</textarea></label></div>
 <div class=card><div class=tot style="margin:0 0 12px"><span>Сумма</span><span>${money(total(cur))}</span></div><div class=g2><button class="b pri" data-kpv=1>Предпросмотр КП</button><button class=b data-print=1>${I(ic.pr,16)} PDF / печать</button><button class=b data-txtc=1>${I(ic.copy,16)} Текст</button><button class="b grn" data-wa=1>${I(ic.wa,16)} WhatsApp</button></div>
 ${DB.me.phone?'':`<p class=mu style="margin-top:10px">Впишите своё имя и телефон в «Параметры», они попадут в КП.</p>`}</div>`}
function pPar(){return`<div class=card><div class=cap>Мастер (попадёт в КП)</div><label class=f><span>Имя или компания</span><input data-me=firm value="${esc(DB.me.firm||'')}" placeholder="${esc(N.firmPh)}"></label><div class=g2 style="margin-top:10px"><label class=f><span>Ваш телефон / WhatsApp</span><input data-me=phone type=tel value="${esc(DB.me.phone||'')}" placeholder="+7 ..."></label><label class=f><span>Город</span><input data-me=city value="${esc(DB.me.city||'')}" placeholder="Тараз"></label></div></div>
 <div class=card><div class=cap>Мои цены, ₸ (по умолчанию примерные)</div>${Object.entries(N.prices).map(([k,[n,v,u]])=>`<div class=row style="margin-bottom:8px"><span class=gr style="font-size:13px">${esc(n)}<br><span class=mu>за ${u}</span></span><input type=number inputmode=numeric data-pr="${k}" value="${k in DB.prices?DB.prices[k]:v}" style="width:120px"></div>`).join('')}<button class="b gh w" data-rp=1>Вернуть примерные цены</button></div>
 <div class=card><div class=row><span class=gr>Тема</span>${segm('theme',[['dark','Тёмная'],['light','Светлая']],DB.theme==='light'?'light':'dark')}</div>${standalone()?'':`<button class="b pri w" style="margin-top:12px" data-inst=1>${I(ic.dl,16)} Установить как приложение</button>`}</div>`}
function bindPanel(pn){const isW=N.mode==='win',r=R();
 pn.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.act){cur.act=d.act;sel=null;Z=null;draft=null;window.V3D?.reset();refresh()}
  else if(d.add){const L=isW?cur.items:cur.rooms,b=isW?'Окно ':'Помещение ';let i=L.length+1;while(L.some(x=>x.name===b+i))i++;const n=isW?N.newItem(b+i):N.newRoom(b+i);sel=null;Z=null;window.V3D?.reset();commit(()=>{L.push(n);cur.act=n.id})}
  else if(d.del){const L=isW?cur.items:cur.rooms;if(L.length<2)return toast('Должно остаться хотя бы одно');ask(`Удалить «${esc(r.name)}»?`,'Удалить',()=>{sel=null;Z=null;commit(()=>{L.splice(L.indexOf(r),1);cur.act=L[0].id})})}
  else if(d.sec){commit(()=>N.setSecs(r,r.secs.length+ +d.sec));sel=null}
  else if(d.ftop)commit(()=>{r.top=r.top?0:Math.round(Math.min(600,r.H*.28));if(!r.top&&sel==='top')sel=null})
  else if(d.addt)addItem(d.addt)
  else if(d.desel){sel=null;refresh()}
  else if(d.rm){const it=r.items.find(o=>o.id===sel);sel=null;commit(()=>r.items.splice(r.items.indexOf(it),1));toast('Удалено. Вернуть — кнопка «Отменить»')}
  else if(d.dup){const it=r.items.find(o=>o.id===sel),c=JSON.parse(JSON.stringify(it));c.id=uid();if(c.pts)c.pts=c.pts.map(q=>clampP([q[0]+30,q[1]+30],r));else{c.x+=30;c.y+=30;clampI(c,r)}sel=c.id;commit(()=>r.items.push(c));toast('Копия рядом, сдвиньте куда нужно')}
  else if(d.rot){const it=r.items.find(o=>o.id===sel);commit(()=>{it.rot=!it.rot;clampI(it,r)})}
  else if(d.smart)N.smart(r,cur).run()
  else if(d.csv)csv()
  else if(d.kpv)kpModal()
  else if(d.print){kpModal();setTimeout(()=>print(),300)}
  else if(d.txtc)copy(kpText())
  else if(d.wa)wa()
  else if(d.rp){DB.prices={};save();panel()}
  else if(d.inst)install()
  else if(d.v!==undefined){const g=b.parentElement.dataset.g;if(!g)return;
   if(g==='theme'){DB.theme=d.v;setTheme();save();panel()}
   else if(g==='stype'){commit(()=>{if(sel==='top')r.topType=d.v;else{r.secs[sel].type=d.v;if(d.v==='fix')r.secs[sel].net=false;if(d.v.startsWith('door')&&r.H<1900)toast('Для балконной двери высота обычно от 2000 мм')}})}
   else if(g==='net')commit(()=>r.secs[sel].net=d.v==='1')
   else N.optSet?.(r,g,d.v,commit,cur)}};
 pn.onchange=e=>{const t=e.target,d=t.dataset,v=t.value;
  if(d.txt)commit(()=>r.name=v.trim()||r.name)
  else if(d.n){const x=+v;if(!isFinite(x))return;
   if(d.n==='disc')commit(()=>cur.disc=Math.max(0,Math.min(50,x)));
   else if(d.n==='ih'){const it=r.items.find(o=>o.id===sel);commit(()=>it.h=Math.max(0,x),true)}
   else if(isW){if(d.n==='W'&&x>=300)commit(()=>N.setW(r,x));else if(d.n==='H'&&x>=300)commit(()=>{r.H=x;if(r.top>x-400)r.top=Math.max(0,x-400)});else if(d.n==='qty')commit(()=>r.qty=Math.max(1,Math.round(x)));else if(d.n==='top')commit(()=>r.top=Math.max(150,Math.min(r.H-400,x)));else if(d.n==='sw')commit(()=>N.setSecW(r,sel,x));else N.optNum?.(r,d.n,x,commit);if(Z&&/W|H/.test(d.n))Z=null,draw()}
   else if(['w','l','h'].includes(d.n)&&x>=50)commit(()=>{r[d.n]=x;r.items.forEach(it=>{if(K()[it.t].lin)it.pts=it.pts.map(q=>clampP(q,r));else clampI(it,r)})}),Z=null,draw()}
  else if(d.s){if(d.s==='type')commit(()=>r.type=v);else N.optSel?.(r,d.s,v,commit,cur)}
  else if(d.p){cur[d.p]=v;cur.updated=Date.now();save()}
  else if(d.me){DB.me[d.me]=v.trim();save()}
  else if(d.pr){const x=+v;if(isFinite(x)&&x>=0){DB.prices[d.pr]=x;save()}}}}
// ---------- КП
function kpText(){const rows=N.calc(cur),me=DB.me,d=cur.disc||0;let t=`${N.kpTitle}: «${cur.name}»\n`;if(cur.client)t+=`Клиент: ${cur.client}\n`;t+=N.kpSummary(cur)+'\n\n';
 for(const x of rows)t+=`• ${x.n}: ${fmt(x.q,2)} ${x.u} — ${money(x.q*x.pr)}\n`;if(d)t+=`Скидка ${d}%\n`;t+=`\nИтого: ${money(total(cur))}\n`;if(cur.term)t+=`Срок: ${cur.term}\n`;if(cur.note)t+=cur.note+'\n';if(me.firm||me.phone)t+=`\n${me.firm||''} ${me.phone||''}`.trim();return t}
function kpHTML(){const rows=N.calc(cur),me=DB.me,d=cur.disc||0;let g='',h='';for(const x of rows){if(x.g!==g){g=x.g;h+=`<tr class=g><td colspan=3>${esc(g)}</td></tr>`}h+=`<tr><td>${esc(x.n)}</td><td>${fmt(x.q,2)} ${x.u}</td><td>${money(x.q*x.pr)}</td></tr>`}
 const pics=(N.mode==='win'?cur.items:cur.rooms).map(r=>{const b=N.mode==='win'?winBox(r):roomBox(r);return`<div><b>${esc(r.name)}</b>${N.mode==='win'?` · ${r.W}×${r.H} мм${r.qty>1?' × '+r.qty+' шт':''}`:` · ${fmt(r.w*r.l/1e4,1)} м²`}<svg viewBox="${b.x} ${b.y} ${b.w} ${b.h}" style="--tx:#241d17;--mu:#6d6257;--pn:#fff;--fl:#fff;--bl:#a9521c;--sg:#ecdfd1;--glass:#d7e8ef;--grid:#e2d9ce;--bg:#fff">${N.mode==='win'?drawWin(r,{}):drawRoom(r,{k:Math.max(r.w,r.l)/400})}</svg></div>`}).join('');
 return`<div class=kp><div class=row><div class=gr><h2>${esc(N.kpTitle)}</h2><div class=mu>${esc(cur.name)}${cur.client?' · '+esc(cur.client):''} · ${new Date().toLocaleDateString('ru-RU')}</div></div><div style="text-align:right"><b>${esc(me.firm||'')}</b><div class=mu>${esc(me.phone||'')}${me.city?' · '+esc(me.city):''}</div></div></div>
 <p style="margin-top:10px">${esc(N.kpSummary(cur))}</p>${pics}<table class=est>${h}</table>${d?`<div class=sub><span>Скидка ${d}%</span><span></span></div>`:''}<div class=tot><span>Итого</span><span>${money(total(cur))}</span></div>${cur.term?`<p style="margin-top:8px">Срок работ: ${esc(cur.term)}</p>`:''}${cur.note?`<p style="margin-top:6px">${esc(cur.note)}</p>`:''}<p class=mu style="margin-top:12px">Цены предварительные, точная сумма после замера.</p></div>`}
function kpModal(view){const m=modal(`${kpHTML()}<div class=row style="margin-top:14px;flex-wrap:wrap"><button class="b gr" id=cl>Закрыть</button>${view?`<button class="b pri" id=ed>Редактировать</button>`:''}<button class=b id=pr>${I(ic.pr,16)} PDF / печать</button><button class="b grn" id=wa>${I(ic.wa,16)} WhatsApp</button></div>`,1);
 $('#cl',m).onclick=()=>m.close();$('#pr',m).onclick=()=>print();$('#wa',m).onclick=wa;if(view)$('#ed',m).onclick=()=>{m.remove();openP(cur.id)};return m}
function wa(){let ph=(cur.phone||'').replace(/\D/g,'');if(ph.length===11&&ph[0]==='8')ph='7'+ph.slice(1);if(ph.length===10)ph='7'+ph;
 if(!ph){toast('Впишите телефон клиента во вкладке КП');tab='kp';if($('#pn'))panel();return}open_(`https://wa.me/${ph}?text=${encodeURIComponent(kpText())}`)}
const open_=u=>window.open(u,'_blank','noopener');
function csv(){const rows=N.calc(cur),q=s=>`"${String(s).replace(/"/g,'""')}"`;let t='\ufeffРаздел;Наименование;Кол-во;Ед.;Цена;Сумма\n';rows.forEach(x=>t+=[q(x.g),q(x.n),fmt(x.q,2),x.u,Math.round(x.pr),Math.round(x.q*x.pr)].join(';')+'\n');t+=`;;;;Итого;${Math.round(total(cur))}\n`;download(`smeta-${cur.name}.csv`,t,'text/csv')}
function expModal(){const m=modal(`<h3>Скачать</h3><div style="display:grid;gap:8px;margin-top:10px"><button class="b pri" id=e1>${I(ic.doc,16)} КП для клиента (PDF)</button><button class=b id=e2>${I(ic.calc,16)} Смета в Excel (CSV)</button><button class=b id=e3>${I(ic.copy,16)} Копия объекта (файл)</button><button class="b gh" id=e4>Закрыть</button></div>`);
 $('#e1',m).onclick=()=>{m.close();kpModal();setTimeout(()=>print(),300)};$('#e2',m).onclick=()=>{m.close();csv()};$('#e3',m).onclick=()=>{m.close();download(`${N.id}-${cur.name}.json`,JSON.stringify({app:N.id,projects:[cur]}))};$('#e4',m).onclick=()=>m.close()}
addEventListener('keydown',e=>{const inp=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
 if(e.key==='Escape'){const m=[...$$('.mod')].pop();if(m)return m.close();if(draft){draft=null;return refresh()}if(cur&&sel!=null){sel=null;refresh()}return}
 if(!cur||inp)return;if((e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();undo()}
 else if((e.key==='Delete'||e.key==='Backspace')&&sel&&N.mode!=='win'){const r=R(),it=r.items.find(o=>o.id===sel);if(it){sel=null;commit(()=>r.items.splice(r.items.indexOf(it),1))}}});
// «Назад» телефона/браузера закрывает то, что открыто, по одному шагу; из приложения выходит только со списка объектов
const inFn=()=>sel!=null||tab!=='meas'||(open&&mob());
function depth(){let n=$$('.mod').length+(ed?1:0);if(cur&&$('.ed')){n++;if(draft)n+=Math.max(1,draft.pts.length);else if(inFn())n++;if(view!=='2d')n++}return n}
function stepBack(){const m=[...$$('.mod')].pop();if(m)return m.close();if(ed)return closeEdit(false);if(!cur)return;
 if(draft){if(draft.pts.length>1){draft.pts.pop();draw()}else{draft=null;refresh()}return}
 if(inFn()){sel=null;tab='meas';if(mob())open=false;return refresh()}if(view!=='2d'){setView('2d');return draw()}store();home()}
let steps=history.state?.back||0,moving=false;
function track(){if(moving)return;const d=depth();while(steps<d)history.pushState({back:++steps},'');if(steps>d){moving=true;history.go(d-steps)}}
addEventListener('popstate',e=>{steps=e.state?.back||0;if(moving){moving=false;return track()}for(let i=0;i<50&&depth()>steps;i++){const d=depth();stepBack();if(depth()>=d)break}track()});
new MutationObserver(()=>track()).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});

home();
})();
