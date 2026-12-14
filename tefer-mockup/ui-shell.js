// Tefter UI shell: grouped navigation, action badges, notification panel,
// Bosnian-first interface with an English switch, and KM-only money.
// Loaded last so it can wrap the shells defined by the earlier modules.

const uiLang=()=>state.language==='en'?'en':'bs';

/* ---------- Dictionary and translation ---------- */
// Lines: "English|Bosanski". A leading "<" adds the pair only for BS→EN (English mode),
// used for short words that would be ambiguous when translating English→Bosnian.
const uiMaps={bs:new Map(),en:new Map()},uiPatterns={bs:[],en:[]},uiCache={bs:new Map(),en:new Map()};
function uiAddPair(en,bs,reverseOnly=false){
  if(!en||!bs)return;
  const addTo=(lang,from,to)=>{if(from.includes('#')){const re=new RegExp('^'+from.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/#/g,'(\\d+(?:[.,]\\d+)?)')+'$');uiPatterns[lang].push([re,to]);}else if(!uiMaps[lang].has(from))uiMaps[lang].set(from,to);};
  if(!reverseOnly)addTo('bs',en,bs);
  addTo('en',bs,en);
}
for(const raw of UI_DICTIONARY_TEXT.split('\n')){const line=raw.trim();if(!line||!line.includes('|'))continue;const reverse=line.startsWith('<');const [en,bs]=(reverse?line.slice(1):line).split('|');uiAddPair(en.trim(),bs.trim(),reverse);}
for(const [en,bs] of [['Mon','Pon'],['Tue','Uto'],['Wed','Sri'],['Thu','Čet'],['Fri','Pet'],['Sat','Sub'],['Sun','Ned']])uiAddPair(en,bs,true);
// Fold in the older customer-only label list, then stop its substring replacement:
// whole-text translation below replaces it and avoids half-translated sentences.
if(typeof bsLabels==='object'){for(const [en,bs] of Object.entries(bsLabels))uiAddPair(en,bs);for(const k of Object.keys(bsLabels))delete bsLabels[k];}

const uiRules={
  bs:[[/^Explore (.+)$/,m=>'Pogledaj '+m[1]],[/^Unsave (.+)$/,m=>'Ukloni iz sačuvanih: '+m[1]],[/^Save (.+)$/,m=>'Sačuvaj: '+m[1]],[/^Book with (.+)$/,m=>'Rezerviši sa '+m[1]],[/^Hello, (.+)$/,m=>'Zdravo, '+m[1]],[/^(.+) photo gallery$/,m=>'Galerija: '+m[1]],[/^View image (\d+): (.+)$/,m=>'Prikaži sliku '+m[1]+': '+uiTranslate(m[2],'bs')],[/^A warm welcome at (.+)$/,m=>'Dobrodošli u '+m[1]],[/^Reply from (.+)$/,m=>'Odgovor: '+m[1]],[/^Scope: (.+)$/,m=>'Opseg: '+uiTranslate(m[1],'bs')]],
  en:[[/^Pogledaj (.+)$/,m=>'Explore '+m[1]],[/^Ukloni iz sačuvanih: (.+)$/,m=>'Unsave '+m[1]],[/^Sačuvaj: (.+)$/,m=>'Save '+m[1]],[/^Rezerviši sa (.+)$/,m=>'Book with '+m[1]],[/^Zdravo, (.+)$/,m=>'Hello, '+m[1]],[/^Galerija: (.+)$/,m=>m[1]+' photo gallery'],[/^Prikaži sliku (\d+): (.+)$/,m=>'View image '+m[1]+': '+uiTranslate(m[2],'en')],[/^Dobrodošli u (.+)$/,m=>'A warm welcome at '+m[1]],[/^Odgovor: (.+)$/,m=>'Reply from '+m[1]],[/^Opseg: (.+)$/,m=>'Scope: '+uiTranslate(m[1],'en')],[/^(Pon|Uto|Sri|Čet|Pet|Sub|Ned) (\d{1,2}:\d\d)$/,m=>uiMaps.en.get(m[1])+' '+m[2]],[/^Izvor: (.+)$/,m=>'Source: '+(uiTranslate(m[1],'en'))],[/^Liste · (.+)$/,m=>'Lists · '+m[1]],[/^Izbor objekata za (.+)$/,m=>'Selection of businesses for '+m[1]]]
};
const uiLetters=/[A-Za-zčćšžđČĆŠŽĐ]/;
function uiTranslateCore(c,lang,depth){
  const map=uiMaps[lang];
  if(map.has(c))return map.get(c);
  const lead=c.match(/^([^\p{L}\p{N}(]+)(\p{L}[\s\S]*)$/u);
  if(lead){const t=uiTranslateCore(lead[2],lang,depth+1);if(t!=null)return lead[1]+t;}
  const tail=c.match(/^([\s\S]*?\p{L})([^\p{L}\p{N})]+)$/u);
  if(tail){const t=map.has(tail[1])?map.get(tail[1]):(depth<3?uiTranslateCore(tail[1],lang,depth+1):null);if(t!=null)return t+tail[2];}
  for(const [re,to] of uiPatterns[lang]){const m=c.match(re);if(m){let i=1;return to.replace(/#/g,()=>m[i++]);}}
  for(const [re,fn] of uiRules[lang]){const m=c.match(re);if(m)return fn(m);}
  if(depth<3)for(const sep of [' · ',': ',' / ',' – ']){
    if(!c.includes(sep))continue;let changed=false;
    const out=c.split(sep).map(part=>{const core=part.trim();if(!core||!uiLetters.test(core))return part;const t=uiTranslateCore(core,lang,depth+1);if(t==null)return part;changed=true;return part.replace(core,t);});
    if(changed)return out.join(sep);
  }
  return null;
}
function uiTranslate(text,lang=uiLang()){
  if(!text||!uiLetters.test(text))return text;
  const cache=uiCache[lang];if(cache.has(text))return cache.get(text);
  const m=text.match(/^(\s*)([\s\S]*?)(\s*)$/),t=uiTranslateCore(m[2],lang,0),result=t==null?text:m[1]+t+m[3];
  if(cache.size>20000)cache.clear();cache.set(text,result);return result;
}
const uiAttrs=['placeholder','aria-label','title','alt'];
function uiTranslateTree(root,lang=uiLang()){
  if(!root||typeof document==='undefined'||!document.createTreeWalker)return;
  const walker=document.createTreeWalker(root,4),changes=[];let node;
  while((node=walker.nextNode())){const p=node.parentElement;if(!p||p.closest('script,style,textarea,code,pre,[data-no-translate]'))continue;if(p.tagName==='OPTION'&&!p.hasAttribute('value'))continue;const v=node.nodeValue,t=uiTranslate(v,lang);if(t!==v)changes.push([node,t]);}
  for(const [n,t] of changes)n.nodeValue=t;
  root.querySelectorAll?.('[placeholder],[aria-label],[title],[alt]').forEach(el=>{if(el.closest('[data-no-translate]'))return;for(const a of uiAttrs){const v=el.getAttribute(a);if(v){const t=uiTranslate(v,lang);if(t!==v)el.setAttribute(a,t);}}});
  if(document.title)document.title=uiTranslate(document.title,lang);
  document.documentElement?.setAttribute('lang',lang);
}
const uiLabel=en=>uiLang()==='bs'?(uiMaps.bs.get(en)||en):en;

/* ---------- KM-only money ---------- */
function migrateToKM(){
  let changed=false;const fix=o=>{if(o&&o.currency&&o.currency!=='BAM'){o.currency='BAM';changed=true;}};
  (state.bookings||[]).forEach(b=>{fix(b);(b.items||[]).forEach(fix);});
  (state.services||[]).forEach(fix);(state.master?.businessServices||[]).forEach(fix);
  if(state.businessReportFilters)fix(state.businessReportFilters);
  return changed;
}

/* ---------- Icons (simple stroke icons, 24×24) ---------- */
const uiIconPaths={
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  calendar:'<rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  check:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .7 3.2 2.4 3.5 5.2"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4.2 4-6.5 8-6.5s7.2 2.3 8 6.5"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>',
  gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8C10.5 4 7 4 7 6s3 2 5 2Zm0 0c1.5-4 5-4 5-2s-3 2-5 2Z"/>',
  scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.2 8.2 20 20M8.2 15.8 20 4"/>',
  box:'<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5Z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5L5 20"/>',
  tag:'<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9Z"/><circle cx="8" cy="8" r="1.5"/>',
  megaphone:'<path d="M3 10v4a1 1 0 0 0 1 1h3l8 5V4L7 9H4a1 1 0 0 0-1 1Z"/><path d="M19 9a4 4 0 0 1 0 6"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9Z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  card:'<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6.5 15h4"/>',
  chart:'<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M2.5 12h3M18.5 12h3M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9S14.5 18.4 12 21c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z"/>',
  history:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
  store:'<path d="M4 10v10h16V10M3 4h18l-1 6H4Z"/><path d="M9 20v-5h6v5"/>',
  book:'<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5Z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20v-3"/>',
  map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15M15 6v15"/>',
  pin:'<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
  ticket:'<path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3Z" transform="translate(0 2)"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
  shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
  wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 13.5h2"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  chevron:'<path d="m9 6 6 6-6 6"/>',
  more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'
};
const uiIcon=(name,cls='ui-icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${uiIconPaths[name]||uiIconPaths.more}</svg>`;

/* ---------- Grouped navigation ---------- */
const uiNavItems={
  business:{overview:['grid','Overview'],calendar:['calendar','Calendar'],appointments:['clock','Appointments'],checkin:['check','Check-in'],clients:['users','Clients'],reviews:['star','Reviews'],loyalty:['gift','Loyalty'],services:['scissors','Services'],resources:['box','Resources'],team:['users','Team'],gallery:['image','Photo gallery'],promotions:['tag','Promotions'],marketing:['megaphone','Marketing'],reminders:['bell','Reminders'],payments:['card','Payments'],reports:['chart','Reports'],settings:['gear','Settings'],'public-profile':['globe','Public profile'],'change-log':['history','Change log']},
  admin:{overview:['grid','Overview'],businesses:['store','Businesses'],professionals:['users','Professionals'],users:['user','Users'],catalog:['book','Master catalogue'],taxonomy:['map','Categories & cities'],'service-analytics':['chart','Service analytics'],promotions:['tag','Promotions'],'city-promotions':['pin','City promotions'],codes:['ticket','Platform codes'],appointments:['clock','All bookings'],moderation:['shield','Moderation'],finance:['wallet','Finance'],settings:['gear','Platform settings'],audit:['list','Activity log'],reports:['chart','Platform reports'],'change-log':['history','Change log'],gallery:['image','Business galleries']}
};
const uiNavGroups={
  business:[{items:['overview']},
    {key:'b-bookings',label:'Bookings',icon:'calendar',items:['calendar','appointments','checkin']},
    {key:'b-clients',label:'Clients',icon:'users',items:['clients','reviews','loyalty']},
    {key:'b-offer',label:'Offer & team',icon:'scissors',items:['services','resources','team','gallery']},
    {key:'b-marketing',label:'Marketing',icon:'megaphone',items:['promotions','marketing','reminders']},
    {key:'b-money',label:'Money',icon:'wallet',items:['payments','reports']},
    {key:'b-setup',label:'Setup',icon:'gear',items:['settings','public-profile','change-log']}],
  admin:[{items:['overview']},
    {key:'a-marketplace',label:'Marketplace',icon:'store',items:['businesses','professionals','users']},
    {key:'a-catalogue',label:'Catalogue',icon:'book',items:['catalog','taxonomy','service-analytics']},
    {key:'a-promotions',label:'Promotions',icon:'tag',items:['promotions','city-promotions','codes']},
    {key:'a-operations',label:'Operations',icon:'clock',items:['appointments','moderation']},
    {key:'a-money',label:'Money',icon:'wallet',items:['reports','finance']},
    {key:'a-system',label:'System',icon:'gear',items:['settings','audit','change-log']}]
};
const uiNavKey='tefer-nav-groups';
function uiNavState(){try{return JSON.parse(localStorage.getItem(uiNavKey)||'{}')||{};}catch(e){return {};}}
function uiSaveNavState(s){try{localStorage.setItem(uiNavKey,JSON.stringify(s));}catch(e){}}

function uiRecentDate(days){const d=new Date();d.setDate(d.getDate()-days);return d.toISOString().slice(0,10);}
// Counts only things someone needs to act on.
function navBadges(r=role){
  const out={};
  if(r==='business'){
    out.appointments=typeof pendingBusinessVisits==='function'?pendingBusinessVisits(businessId).length:0;
    out.reviews=(state.reviews||[]).filter(x=>x.venue===businessId&&!x.hidden&&!String(x.reply||'').trim()&&(x.date||'')>=uiRecentDate(14)).length;
  }
  if(r==='admin'){
    out.businesses=(state.venues||[]).filter(v=>v.status==='Pending').length;
    out.moderation=(state.flags||[]).filter(f=>f.status==='Open').length+(state.reviews||[]).filter(x=>x.flagged&&!x.hidden).length;
    out.catalog=(state.master?.requests||[]).filter(x=>x.status==='Pending').length;
  }
  if(r==='professional'){
    out.calendar=(state.bookings||[]).filter(b=>b.status==='Pending'&&b.approvals?.professionals?.[professionalId]?.status==='Pending').length;
  }
  return out;
}
const uiBadgeHint={appointments:'čeka potvrdu',reviews:'nove recenzije bez odgovora',businesses:'čeka odobrenje',moderation:'prijave za pregled',catalog:'zahtjeva za uslugu',calendar:'čeka vašu potvrdu'};
const uiBadgeHintEn={appointments:'awaiting confirmation',reviews:'new reviews without a reply',businesses:'awaiting approval',moderation:'reports to review',catalog:'service requests',calendar:'awaiting your confirmation'};
function uiBadge(n,key){if(!n)return '';return `<span class="nav-badge${key==='appointments'?' pending-nav-badge':''}" aria-hidden="true">${n>9?'9+':n}</span>`;}

function groupedNav(r,current,hrefFor){
  const items=uiNavItems[r],groups=uiNavGroups[r],badges=navBadges(r),saved=uiNavState(),available=new Set((navs[r]||[]).map(n=>n[0]));
  const known=new Set(groups.flatMap(g=>g.items));
  const extra=(navs[r]||[]).filter(n=>!known.has(n[0])&&n[0]!=='notifications');
  const all=extra.length?[...groups,{key:r+'-other',label:'Other',icon:'more',items:extra.map(n=>n[0])}]:groups;
  const link=p=>{
    const def=items[p]||[null,(navs[r].find(n=>n[0]===p)||[])[2]||p],label=uiLabel(def[1]),n=badges[p]||0;
    const hint=n?` aria-label="${esc(label)} · ${n} ${uiLang()==='bs'?uiBadgeHint[p]:uiBadgeHintEn[p]}"`:'';
    return `<a class="${current===p?'active':''}" href="${hrefFor(p)}"${current===p?' aria-current="page"':''}${hint}>${uiIcon(def[0]||'more','nav-icon ui-icon')}<span class="nav-label">${esc(label)}</span>${uiBadge(n,p)}</a>`;
  };
  return all.map(g=>{
    const list=g.items.filter(p=>available.has(p));if(!list.length)return '';
    if(!g.key)return list.map(link).join('');
    const hasActive=list.includes(current),open=saved[g.key]??hasActive,total=list.reduce((s,p)=>s+(badges[p]||0),0),label=uiLabel(g.label);
    return `<div class="nav-group ${open?'open':''} ${hasActive?'has-active':''}" data-group="${g.key}"><button type="button" class="nav-group-head" data-nav-group="${g.key}" aria-expanded="${open}">${uiIcon(g.icon,'nav-icon ui-icon')}<span class="nav-label">${esc(label)}</span><span class="nav-group-badge">${uiBadge(total,'')}</span>${uiIcon('chevron','nav-chevron ui-icon')}</button><div class="nav-group-items">${list.map(link).join('')}</div></div>`;
  }).join('');
}

function uiLanguageSwitch(){const l=uiLang();return `<div class="lang-switch" role="group" aria-label="${uiLang()==='bs'?'Jezik sučelja':'Interface language'}" data-no-translate><button type="button" data-ui-lang="bs" class="${l==='bs'?'active':''}" aria-pressed="${l==='bs'}">BS</button><button type="button" data-ui-lang="en" class="${l==='en'?'active':''}" aria-pressed="${l==='en'}">EN</button></div>`;}
const uiBell=html=>html.replace(/(<button class="icon-btn notification-bell"[^>]*>)♧/,'$1'+uiIcon('bell'));

const workspaceBeforeUiShell=workspaceShell;
workspaceShell=function(body){
  let html=workspaceBeforeUiShell(body);
  if(role==='business'||role==='admin'){
    const nav=`<nav class="sidenav grouped" aria-label="${role} navigation">${groupedNav(role,page,p=>'#'+role+'/'+p)}</nav>`;
    html=html.replace(/<nav class="sidenav"[\s\S]*?<\/nav>/,nav);
  }
  html=uiBell(html).replace(/(<button class="icon-btn notification-bell")/,uiLanguageSwitch()+'$1');
  return html;
};
const professionalBeforeUiShell=professionalShell;
professionalShell=function(body){
  let html=professionalBeforeUiShell(body);const badges=navBadges('professional'),id=professionalId;
  const items=[['overview','grid','My overview'],['calendar','calendar','Calendar'],['reviews','star','My feedback'],['profile','user','My profile']];
  const nav=`<nav class="sidenav grouped" aria-label="Professional navigation">${items.map(([k,i,l])=>{const label=uiLabel(l),n=badges[k]||0;return `<a href="#professional/${k}/${id}" class="${page===k?'active':''}"${page===k?' aria-current="page"':''}${n?` aria-label="${esc(label)} · ${n} ${uiLang()==='bs'?uiBadgeHint.calendar:uiBadgeHintEn.calendar}"`:''}>${uiIcon(i,'nav-icon ui-icon')}<span class="nav-label">${esc(label)}</span>${uiBadge(n,k)}</a>`;}).join('')}</nav>`;
  html=html.replace(/<nav class="sidenav"[\s\S]*?<\/nav>/,nav);
  html=uiBell(html);
  if(html.includes('notification-bell'))html=html.replace(/(<button class="icon-btn notification-bell"[\s\S]*?<\/button>)/,'<div class="row header-tools">'+uiLanguageSwitch()+'$1</div>');
  else html=html.replace(/(<header class="workspace-header">[\s\S]*?<div class="row">)/,'$1'+uiLanguageSwitch()+(typeof notificationButton==='function'?uiBell(notificationButton()):''));
  return html;
};
const customerBeforeUiShell=customerShell;
customerShell=function(body){return uiBell(customerBeforeUiShell(body));};

/* ---------- Notification panel on the bell ---------- */
function uiCloseNotificationPanel(){document.querySelector?.('.notification-panel')?.remove();document.querySelectorAll?.('.notification-bell[aria-expanded]').forEach(b=>b.setAttribute('aria-expanded','false'));}
function uiNotificationPanel(bell){
  const key=actorKey(),all=scopedNotifications(),unread=all.filter(n=>!n.readBy.includes(key)),bs=uiLang()==='bs';
  const href='#'+role+'/notifications'+(role==='professional'?'/'+professionalId:'');
  const rows=all.slice(0,6).map(n=>`<li class="${n.readBy.includes(key)?'read':'unread'}"><span class="np-dot" aria-hidden="true"></span><div><strong>${esc(n.title)}</strong><p>${esc(n.text)}</p><small>${new Date(n.at).toLocaleString(bs?'bs-BA':'en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</small><div class="np-actions">${n.bookingId?`<button type="button" class="link" data-action="notification-open" data-id="${n.id}">${bs?'Pregled termina':'View appointment'}</button>`:''}${!n.readBy.includes(key)?`<button type="button" class="link" data-action="notification-read" data-id="${n.id}">${bs?'Pročitano':'Mark as read'}</button>`:''}</div></div></li>`).join('');
  const panel=document.createElement('div');
  panel.className='notification-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label',bs?'Obavijesti':'Notifications');
  panel.innerHTML=`<div class="np-head"><div><strong>${bs?'Obavijesti':'Notifications'}</strong><small>${unread.length} ${bs?'nepročitanih':'unread'}</small></div>${unread.length?`<button type="button" class="link" data-action="notifications-read-all">${bs?'Označi sve pročitano':'Mark all as read'}</button>`:''}</div>${rows?`<ul>${rows}</ul>`:`<p class="np-empty">${bs?'Sve je mirno. Nema novih obavijesti.':'All is quiet. No new notifications.'}</p>`}<a class="np-all" href="${href}">${bs?'Sve obavijesti':'Show all notifications'} →</a>`;
  document.body.appendChild(panel);
  const r=bell.getBoundingClientRect(),w=Math.min(360,window.innerWidth-16);
  panel.style.width=w+'px';panel.style.top=(r.bottom+window.scrollY+8)+'px';panel.style.left=Math.max(8,Math.min(r.right-w,window.innerWidth-w-8))+'px';
  bell.setAttribute('aria-expanded','true');
  panel.querySelector('button,a')?.focus();
}

/* ---------- Events ---------- */
if(typeof document!=='undefined'&&document.addEventListener&&typeof window!=='undefined'&&window.addEventListener){
  document.addEventListener('click',e=>{
    const t=e.target;if(!t||!t.closest)return;
    const lang=t.closest('[data-ui-lang]');
    if(lang){e.preventDefault();e.stopImmediatePropagation();uiCloseNotificationPanel();if(state.language!==lang.dataset.uiLang){state.language=lang.dataset.uiLang;save();render();}return;}
    const group=t.closest('[data-nav-group]');
    if(group){e.preventDefault();e.stopImmediatePropagation();const box=group.closest('.nav-group'),open=!box.classList.contains('open');box.classList.toggle('open',open);group.setAttribute('aria-expanded',String(open));const s=uiNavState();s[group.dataset.navGroup]=open;uiSaveNavState(s);return;}
    const bell=t.closest('.notification-bell');
    if(bell){e.preventDefault();e.stopImmediatePropagation();const isOpen=!!document.querySelector('.notification-panel');uiCloseNotificationPanel();if(!isOpen)uiNotificationPanel(bell);return;}
    const panel=t.closest('.notification-panel');
    if(panel){if(t.closest('a,button'))setTimeout(uiCloseNotificationPanel,0);return;}
    if(document.querySelector('.notification-panel'))uiCloseNotificationPanel();
  },true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.notification-panel')){uiCloseNotificationPanel();document.querySelector('.notification-bell')?.focus();}});
  window.addEventListener('hashchange',uiCloseNotificationPanel);
  window.addEventListener('resize',uiCloseNotificationPanel);
  if(typeof MutationObserver!=='undefined'&&document.body){
    let busy=false;const target=document.body,opts={childList:true,subtree:true,characterData:true};
    const observer=new MutationObserver(()=>{if(busy)return;busy=true;observer.disconnect();try{uiTranslateTree(document.body);}finally{observer.observe(target,opts);busy=false;}});
    observer.observe(target,opts);
  }
}

if(!state.language)state.language='bs';
if(migrateToKM())save();
if(typeof render==='function'&&typeof document!=='undefined'&&document.body)render();
