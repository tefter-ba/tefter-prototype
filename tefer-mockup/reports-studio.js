'use strict';
// Reports studio: visual business and platform reports with Excel-friendly CSV exports.
// Uses computeBusinessReport() from business-reports.js as the single source of numbers.
// All data is fictional demo data stored in this browser.

const rsChannelColors={app:'#2f6b52',phone:'#c98a3a',walkin:'#8fb174',other:'#a29aaf'};
const rsPalette=['#183e35','#5f9a4a','#c98a3a','#8a6fb5','#c2532f','#4f86a8','#b0a24a','#7a7f86'];
let adminReportFilters=null;

/* ---------- small helpers ---------- */
const rsKM=cents=>reportMoney(Math.round(cents));
const rsNum=(n,d=1)=>Number(n).toFixed(d).replace('.',',');
const rsPct=(n,d=1)=>n===null||n===undefined||!Number.isFinite(n)?'—':rsNum(n,d)+'%';
const rsDate=d=>d.slice(8)+'.'+d.slice(5,7)+'.';
const rsDayName=d=>reportWeekdays[reportDay(d)];
const rsAxis=cents=>{const v=cents/100;return v>=1000?rsNum(v/1000,v>=10000?0:1)+'k KM':money(Math.round(v));};
function rsChange(cur,prev,invert=false){
  if(prev===null||prev===undefined)return '';
  const p=reportChange(cur,prev);
  if(p===null)return '<span class="rs-chg flat">—</span>';
  const up=p>=0,good=invert?!up:up;
  return `<span class="rs-chg ${p===0?'flat':good?'up':'down'}">${up?'▲':'▼'} ${rsNum(Math.abs(p))}%</span>`;
}
function rsHeadlineChange(cur,prev){const none=rsT('bez usporedbe s prethodnim periodom','no comparison with the previous period');if(prev===null||prev===undefined)return none;const p=reportChange(cur,prev);return p===null?none:(p>=0?'+':'−')+rsNum(Math.abs(p))+rsT('% u odnosu na prethodni period','% vs the previous period');}
function rsKpi(label,value,chg,note){return `<div class="rs-kpi"><span>${label}</span><b>${value}</b>${chg||note?`<div class="rs-kpi-foot">${chg?chg+'<small>vs prethodni</small>':''}${note?`<small>${note}</small>`:''}</div>`:''}</div>`;}
function rsPanel(title,body,cls='',note=''){return `<section class="rs-panel ${cls}"><h2>${title}</h2>${body}${note?`<p class="rs-note">${note}</p>`:''}</section>`;}
function rsHBar(label,value,max,display,color='#183e35',sub=''){return `<div class="rs-hb"><span class="rs-hb-label">${label}</span><span class="rs-hb-track"><i style="width:${max?Math.max(1.5,Math.min(100,100*value/max)):0}%;background:${color}"></i></span><b>${display}</b>${sub?`<small class="rs-hb-sub">${sub}</small>`:''}</div>`;}
function rsLegend(items,extra=''){return `<div class="rs-legend">${items.map(([name,color])=>`<span><i style="background:${color}"></i>${esc(name)}</span>`).join('')}${extra?`<span>${extra}</span>`:''}</div>`;}
function rsSplitBar(parts){const total=parts.reduce((a,p)=>a+p.value,0)||1;return `<div class="rs-split">${parts.filter(p=>p.value).map(p=>`<i style="width:${100*p.value/total}%;background:${p.color}" title="${esc(p.name)}: ${p.display}"></i>`).join('')}</div><div class="rs-split-legend">${parts.map(p=>`<span><i style="background:${p.color}"></i>${esc(p.name)} <b>${p.display}</b></span>`).join('')}</div>`;}
function rsTable(headers,rows,numeric=[]){return `<div class="rs-table"><table><thead><tr>${headers.map((h,i)=>`<th class="${numeric.includes(i)?'n':''}">${h}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.map(r=>`<tr>${r.map((c,i)=>`<td class="${numeric.includes(i)?'n':''}">${c}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${headers.length}" class="rs-empty">Nema podataka za odabrani period.</td></tr>`}</tbody></table></div>`;}

// Stacked daily columns. days: [{date,values:[cents per series],count}]
function rsStacked(days,series,label){
  const totals=days.map(d=>d.values.reduce((a,b)=>a+b,0)),max=Math.max(1,...totals),step=days.length>60?7:days.length>20?3:1;
  return `<div class="rs-chart" role="img" aria-label="${esc(label)}"><div class="rs-y">${[1,.5,0].map(f=>`<span>${rsAxis(max*f)}</span>`).join('')}</div><div class="rs-plot">${days.map((d,i)=>{const we=reportDay(d.date)>=5;return `<div class="rs-col" title="${rsDayName(d.date)} ${rsDate(d.date)} · ${d.count} termina · ${rsKM(totals[i])}"><div class="rs-stack">${series.map((s,k)=>d.values[k]?`<i style="height:${100*d.values[k]/max}%;background:${s.color}"></i>`:'').join('')}</div><span class="rs-x ${we?'we':''}">${i%step===0?rsDate(d.date):''}</span></div>`;}).join('')}</div></div>${rsLegend(series.map(s=>[s.name,s.color]),'Podebljano: subota i nedjelja')}`;
}
// Weekday × hour heatmap.
function rsHeat(matrix,hours){
  const max=Math.max(1,...matrix.flat());let best=null;
  matrix.forEach((row,d)=>hours.forEach(h=>{if(row[h]&&(!best||row[h]>best.n))best={d,h,n:row[h]};}));
  return {peak:best,html:`<div class="rs-heat-wrap"><div class="rs-heat" style="grid-template-columns:2.6em repeat(${hours.length},minmax(20px,1fr))"><span></span>${hours.map(h=>`<span class="rs-hh">${h}</span>`).join('')}${reportWeekdays.map((name,d)=>`<span class="rs-hd">${name}</span>${hours.map(h=>{const v=matrix[d][h]||0;return `<i title="${name} ${h}:00 · ${v} termina" style="background:color-mix(in srgb,#2f6b52 ${Math.round(100*v/max)}%,#eef2ec);color:${v/max>.55?'#fff':'#5c6b64'}">${v||''}</i>`;}).join('')}`).join('')}</div></div>`};
}
function rsHourRange(matrix,open='08:00',close='20:00'){const used=matrix.flatMap(r=>r.flatMap((n,h)=>n?[h]:[]));const first=Math.min(Number(open.slice(0,2)),...used),last=Math.max(Math.ceil(toMinutes(close)/60)-1,...used);return Array.from({length:Math.max(1,last-first+1)},(_,i)=>first+i);}
function rsCategoryName(id){const c=state.master?.categories?.find(c=>c.id===id);return c?named(c):'Ostalo';}
function rsServiceCategory(mid){return getMasterService(mid)?.categoryIds?.[0]||'other';}

/* ---------- period handling ---------- */
const rsPeriodOptions=[['7','Zadnjih 7 dana'],['14','Zadnjih 14 dana'],['30','Zadnjih 30 dana'],['90','Zadnja 3 mjeseca']];
function rsRange(period){const to=localDate();if(period==='90')return {from:reportMonthShift(to,-3),to};const n=Math.max(1,Number(period)||30);return {from:localDate(1-n),to};}
function rsPeriodOf(f){if(f.to!==localDate())return 'custom';for(const [p] of rsPeriodOptions){if(rsRange(p).from===f.from)return p;}return 'custom';}
function rsPeriodLabel(f){const p=rsPeriodOf(f);return p==='custom'?rsDate(f.from)+f.from.slice(0,4)+' – '+rsDate(f.to)+f.to.slice(0,4):rsPeriodOptions.find(o=>o[0]===p)[1];}
function rsSelect(id,label,options,value){return `<label class="rs-select"><span>${label}</span><select id="${id}" aria-label="${label}">${options.map(([v,t])=>`<option value="${esc(v)}" ${String(v)===String(value)?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`;}

/* ---------- CSV (semicolon + decimal comma: opens directly in Excel with BiH regional settings) ---------- */
function rsCsvCell(value){let t=String(value??'');if(/^[=+\-@\t\r]/.test(t)&&!/^-?\d+(,\d+)?$/.test(t))t="'"+t;return /[;"\r\n]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t;}
function rsCsv(rows){return '﻿'+rows.map(r=>r.map(rsCsvCell).join(';')).join('\r\n');}
const rsCsvKM=cents=>(Math.round(cents)/100).toFixed(2).replace('.',',');
function rsDownload(name,text){const url=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('CSV preuzet: '+name);}
const rsT=(bs,en)=>uiEnglish()?en:bs;
const rsSlug=s=>normalise(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

/* ================= BUSINESS REPORT ================= */
function businessReportModel(vid,f){
  const data=businessReportDataset(vid,f.mode),r=computeBusinessReport(vid,f,data),prior=businessReportComparison(vid,f,data),t=r.totals,p=prior?.totals||null;
  const days=r.daily.map(d=>({date:d.date,values:Object.keys(reportChannels).map(k=>d.channels[k]),count:d.sessions,revenue:d.revenue,discount:d.discount}));
  const best=days.reduce((a,d)=>d.revenue>(a?.revenue??-1)?d:a,null);
  const categories=new Map();for(const s of r.services){const cid=rsServiceCategory(s.id);categories.set(cid,(categories.get(cid)||0)+s.revenue);}
  const within=b=>b.venue===vid&&b.date>=f.from&&b.date<=f.to&&(f.source==='all'||bookingSourceKey(b)===f.source);
  const done=data.bookings.filter(b=>within(b)&&b.status==='Completed'),earlier=new Set(data.bookings.filter(b=>b.venue===vid&&b.status==='Completed'&&b.date<f.from).map(reportClientKey).filter(Boolean));
  const clients=new Set(done.map(reportClientKey).filter(Boolean)),returning=[...clients].filter(k=>earlier.has(k)).length;
  const reviews=data.reviews.filter(x=>x.venue===vid&&!x.hidden&&x.date>=f.from&&x.date<=f.to&&x.rating>=1&&x.rating<=5);
  const stars=[5,4,3,2,1].map(n=>({n,count:reviews.filter(x=>Math.round(x.rating)===n).length}));
  return {r,prior,t,p,days,best,categories:[...categories.entries()].map(([id,revenue])=>({id,name:rsCategoryName(id),revenue})).sort((a,b)=>b.revenue-a.revenue),clients:{unique:clients.size,returning,first:clients.size-returning},stars,reviewCount:reviews.length};
}
reports=function(){
  const f=businessReportFilters||defaultBusinessReportFilters(),m=businessReportModel(businessId,f),{r,t,p,days,best}=m,v=venue(businessId),period=rsPeriodOf(f);
  const cancelled=t.cancelled+t.declined,pCancelled=p?p.cancelled+p.declined:null,noShowRate=reportPercent(t.noShows,t.sessions),util=t.capacity?reportPercent(t.occupied,t.capacity):null;
  const headline=`${esc(uiTranslate(rsPeriodLabel(f)))}: ${rsKM(t.revenue)} ${rsT('prihoda','revenue')}, ${rsHeadlineChange(t.revenue,p?.revenue)}`;
  const sub=[`${rsDate(f.from)}${f.from.slice(0,4)} – ${rsDate(f.to)}${f.to.slice(0,4)}`,f.source==='all'?'svi izvori':reportChannels[f.source],best&&best.revenue?`${rsT('najjači dan','best day')} ${uiTranslate(rsDayName(best.date))} ${rsDate(best.date)} (${rsKM(best.revenue)})`:'',r.example?'izmišljeni primjer':'demo zapisi ovog preglednika'].filter(Boolean).join(' · ');
  const controls=`<div class="rs-controls">${rsSelect('rs-period','Period',[...rsPeriodOptions,...(period==='custom'?[['custom','Prilagođeni raspon']]:[])],period)}${rsSelect('rs-source','Izvor',[['all','Svi izvori'],...Object.entries(reportChannels)],f.source)}${rsSelect('rs-mode','Podaci',[['records','Sačuvani demo zapisi'],['example','Primjer za 3 mjeseca']],f.mode)}<div class="rs-export">${button('CSV · po danima','rs-csv','light sm','data-kind="business-daily"')}${button('CSV · cijeli izvještaj','rs-csv','sm','data-kind="business-full"')}</div></div>
  <details class="rs-custom"><summary>Prilagođeni raspon datuma</summary><form id="business-report-filter" class="rs-custom-form">${field('Od datuma','from',f.from,'date',`required min="${reportMonthShift(localDate(),-3)}" max="${localDate()}"`)}${field('Do datuma','to',f.to,'date',`required min="${reportMonthShift(localDate(),-3)}" max="${localDate()}"`)}<input type="hidden" name="source" value="${esc(f.source)}"><input type="hidden" name="mode" value="${esc(f.mode)}"><input type="hidden" name="currency" value="BAM"><button class="btn sm">Prikaži</button></form></details>`;
  const kpis=`<div class="rs-kpis">${[
    rsKpi('Prihod',rsKM(t.revenue),rsChange(t.revenue,p?.revenue)),
    rsKpi('Završene posjete',t.completed,rsChange(t.completed,p?.completed)),
    rsKpi('Prosječna posjeta',rsKM(t.averageValue),rsChange(t.averageValue,p?.averageValue)),
    rsKpi('Novi klijenti (aplikacija)',t.newClients,rsChange(t.newClients,p?.newClients)),
    rsKpi('Nedolasci',`${t.noShows} <small>(${rsPct(noShowRate)})</small>`,rsChange(t.noShows,p?.noShows,true)),
    rsKpi('Otkazani i odbijeni',cancelled,rsChange(cancelled,pCancelled,true)),
    rsKpi('Popusti',rsKM(t.discount),rsChange(t.discount,p?.discount,true)),
    rsKpi('Prosječna ocjena',t.rating===null?'—':'★ '+rsNum(t.rating,2),'',t.reviewCount+' recenzija'),
    rsKpi('Popunjenost tima',rsPct(util),'','prema radnom vremenu')].join('')}</div>`;
  const daily=rsPanel('Prihod po danima',rsStacked(days,Object.keys(reportChannels).map(k=>({name:reportChannels[k],color:rsChannelColors[k]})),'Prihod po danima i izvoru termina'),'rs-wide','Završene posjete nakon popusta; boja pokazuje odakle je termin došao.');
  const v0=v||{open:'08:00',close:'20:00'},heat=rsHeat(r.heatmap,rsHourRange(r.heatmap,v0.open,v0.close));
  const heatPanel=rsPanel('Toplotna mapa: kada klijenti dolaze',heat.html,'',heat.peak?`${rsT('Najviše termina','Busiest slot')}: <b>${uiTranslate(reportWeekdays[heat.peak.d])} ${heat.peak.h}–${heat.peak.h+1}h</b> (${heat.peak.n}). ${rsT('Rasporedite tim prema najjačim terminima.','Schedule the team around the strongest slots.')}`:'Nema termina u odabranom periodu.');
  const maxCh=Math.max(1,...r.channels.map(c=>c.revenue));
  const channelPanel=rsPanel('Izvori termina',r.channels.map(c=>rsHBar(esc(c.name),c.revenue,maxCh,rsKM(c.revenue),rsChannelColors[c.id],`${c.sessions} termina · ${rsPct(reportPercent(c.sessions,t.sessions))} · prosjek ${c.completed?rsKM(c.revenue/c.completed):'—'}`)).join('')+`<h3 class="rs-sub">Statusi termina</h3>`+rsSplitBar([{name:'Završeni',value:t.completed,display:t.completed,color:'#2f6b52'},{name:'Potvrđeni',value:t.confirmed,display:t.confirmed,color:'#8fb174'},{name:'Čeka potvrdu',value:t.pending,display:t.pending,color:'#c98a3a'},{name:'Nedolasci',value:t.noShows,display:t.noShows,color:'#c2532f'},{name:'Otkazani',value:cancelled,display:cancelled,color:'#a29aaf'}]));
  const maxCat=Math.max(1,...m.categories.map(c=>c.revenue)),itemsTotal=r.services.reduce((a,s)=>a+s.revenue,0)||1;
  const catPanel=rsPanel('Prihod po kategorijama',m.categories.length?m.categories.map((c,i)=>rsHBar(esc(c.name),c.revenue,maxCat,rsKM(c.revenue),rsPalette[i%rsPalette.length])).join(''):'<p class="rs-empty">Nema završenih usluga.</p>');
  const topPanel=rsPanel('Top 10 usluga',rsTable(['Usluga','Kom.','Prihod','Udio'],r.services.slice(0,10).map(s=>[esc(s.name),s.completed,rsKM(s.revenue),rsPct(reportPercent(s.revenue,itemsTotal))]),[1,2,3]));
  const maxTeam=Math.max(1,...r.team.map(x=>x.revenue));
  const teamPanel=rsPanel('Tim, termini i prihod',rsTable(['Profesionalac','Posjete','Prihod','Popunjenost'],r.team.map(x=>[esc(x.name),x.visits,`<span class="rs-cellbar"><span class="rs-cb-track"><i style="width:${100*x.revenue/maxTeam}%"></i></span><span>${rsKM(x.revenue)}</span></span>`,x.utilization===null?'—':rsPct(x.utilization)]),[1,2,3]),'','Popunjenost = zauzeto vrijeme / radno vrijeme objekta (model, ne evidencija smjena).');
  const maxStar=Math.max(1,...m.stars.map(s=>s.count));
  const clientPanel=rsPanel('Klijenti i recenzije',`<div class="rs-mini">${rsKpi('Različiti klijenti',m.clients.unique)}${rsKpi('Povratni',m.clients.returning,'',rsPct(reportPercent(m.clients.returning,m.clients.unique),0)+' klijenata')}</div>`+m.stars.map(s=>rsHBar('★ '+s.n,s.count,maxStar,s.count,'#c98a3a')).join(''),'','Povratni = klijent s završenom posjetom prije ovog perioda.');
  const promoPanel=rsPanel('Promo kodovi i popusti',rsTable(['Vrsta','Posjete','Popust','Objekat / platforma'],r.discounts.map(d=>[esc(d.name),d.visits,rsKM(d.discount),`${rsKM(d.business)} / ${rsKM(d.platform)}`]),[1,2,3])+(r.promos.length?rsTable(['Kod','Iskorišten','Rezervisan','Popust','Stopa'],r.promos.map(x=>[esc(x.name),x.used,x.reserved,rsKM(x.discount),rsPct(reportPercent(x.discount,x.base))]),[1,2,3,4]):''),'','Pogodnosti se ne zbrajaju: jedna po rezervaciji.');
  const dailyTable=`<details class="rs-panel rs-details"><summary>Dnevna tabela (${days.length} dana)</summary>${rsTable(['Datum','Termini',...Object.values(reportChannels),'Popusti','Ukupno'],days.map(d=>[`${rsDayName(d.date)} ${rsDate(d.date)}`,d.count,...d.values.map(rsKM),rsKM(d.discount),`<b>${rsKM(d.revenue)}</b>`]),[1,2,3,4,5,6,7])}</details>`;
  const note=r.example?'<div class="rs-flag">IZMIŠLJENI PRIMJER IZVJEŠTAJA · generisan iz trenutnih usluga; ne mijenja kalendar, klijente ni recenzije.</div>':'';
  return `<div class="rs-head"><div><h1>${headline}</h1><p>${esc(sub)}</p></div></div>${note}${controls}${kpis}${daily}<div class="rs-grid2">${heatPanel}${channelPanel}</div><div class="rs-grid2">${catPanel}${topPanel}</div><div class="rs-grid3">${teamPanel}${clientPanel}${promoPanel}</div>${dailyTable}<details class="rs-panel rs-details"><summary>Kako se računaju ovi izvještaji?</summary><p class="rs-note">Prihod uključuje samo završene posjete nakon popusta. Jedna posjeta se broji jednom, bez obzira na broj usluga. Usporedba koristi prethodni period iste dužine, ako postoji u dostupna tri mjeseca. Podaci ne uključuju porez, provizije ni isplate. Novi klijent preko aplikacije: prva zabilježena završena posjeta u objektu došla je preko aplikacije.</p></details>`;
};
function businessDailyCsv(m){const {r}=m;return rsCsv([['Datum','Dan','Termini',...Object.values(reportChannels).map(n=>n+' KM'),'Popusti KM','Prihod KM'],...m.days.map(d=>[d.date,rsDayName(d.date),d.count,...d.values.map(rsCsvKM),rsCsvKM(d.discount),rsCsvKM(d.revenue)]),['Ukupno','',r.totals.sessions,...Object.keys(reportChannels).map(k=>rsCsvKM(r.channels.find(c=>c.id===k).revenue)),rsCsvKM(r.totals.discount),rsCsvKM(r.totals.revenue)]]);}
function businessFullCsv(m,f){const {r,t,p}=m,v=venue(r.venue),pc=(a,b)=>{const x=b==null?null:reportChange(a,b);return x===null?'':rsNum(x)};
  return rsCsv([['Tefter · izvještaj poslovnog objekta'],['Objekat',v?.name||r.venue],['Period',f.from+' – '+f.to],['Izvor',f.source==='all'?'Svi izvori':reportChannels[f.source]],['Podaci',r.example?'Izmišljeni primjer':'Sačuvani demo zapisi'],[],
  ['Pokazatelj','Vrijednost','Prethodni period','Promjena %'],['Prihod KM',rsCsvKM(t.revenue),p?rsCsvKM(p.revenue):'',pc(t.revenue,p?.revenue)],['Završene posjete',t.completed,p?.completed??'',pc(t.completed,p?.completed)],['Svi termini',t.sessions,p?.sessions??'',pc(t.sessions,p?.sessions)],['Prosječna posjeta KM',rsCsvKM(t.averageValue),p?rsCsvKM(p.averageValue):'',pc(t.averageValue,p?.averageValue)],['Novi klijenti (aplikacija)',t.newClients,p?.newClients??'',pc(t.newClients,p?.newClients)],['Nedolasci',t.noShows,p?.noShows??'',pc(t.noShows,p?.noShows)],['Otkazani',t.cancelled,p?.cancelled??'',''],['Odbijeni',t.declined,p?.declined??'',''],['Popusti KM',rsCsvKM(t.discount),p?rsCsvKM(p.discount):'',pc(t.discount,p?.discount)],['Prosječna ocjena',t.rating===null?'':rsNum(t.rating,2),'',''],['Popunjenost tima %',t.capacity?rsNum(reportPercent(t.occupied,t.capacity)):'','',''],[],
  ['Izvor termina','Termini','Završene','Prihod KM'],...r.channels.map(c=>[c.name,c.sessions,c.completed,rsCsvKM(c.revenue)]),[],
  ['Kategorija','Prihod KM'],...m.categories.map(c=>[c.name,rsCsvKM(c.revenue)]),[],
  ['Usluga','Master ID','Završene stavke','Posjete','Prihod KM','Popust KM'],...r.services.map(s=>[s.name,s.id,s.completed,s.visits,rsCsvKM(s.revenue),rsCsvKM(s.discount)]),[],
  ['Profesionalac','Posjete','Prihod KM','Zauzeto h','Kapacitet h','Popunjenost %'],...r.team.map(x=>[x.name,x.visits,rsCsvKM(x.revenue),rsNum(x.occupied/60),rsNum(x.capacity/60),x.utilization===null?'':rsNum(x.utilization)]),[],
  ['Vrsta popusta','Posjete','Popust KM','Objekat KM','Platforma KM'],...r.discounts.map(d=>[d.name,d.visits,rsCsvKM(d.discount),rsCsvKM(d.business),rsCsvKM(d.platform)]),[],
  ['Dan / sat',...Array.from({length:24},(_,h)=>h+'h')],...r.heatmap.map((row,i)=>[reportWeekdays[i],...row]),[],
  ['Datum','Dan','Termini','Popusti KM','Prihod KM'],...m.days.map(d=>[d.date,rsDayName(d.date),d.count,rsCsvKM(d.discount),rsCsvKM(d.revenue)])]);}

/* ================= ADMIN PLATFORM REPORT ================= */
function defaultAdminReportFilters(){return {period:'30',city:'all',category:'all'};}
function rsVenueCommission(v){return Number(v?.commission??v?.settings?.commission??state.platform?.commission??0);}
function adminReportVenues(f){return state.venues.filter(v=>(f.city==='all'||v.city===f.city)&&(f.category==='all'||v.category===f.category));}
function adminAggregate(f,from,to){
  const venues=adminReportVenues(f),days=reportDates(from,to),cities=[...new Set(venues.map(v=>v.city))].sort((a,b)=>a.localeCompare(b,'bs'));
  const agg={from,to,days:days.map(date=>({date,values:cities.map(()=>0),count:0,revenue:0,commission:0})),cities,venues:[],heatmap:reportWeekdays.map(()=>Array(24).fill(0)),channels:Object.keys(reportChannels).map(id=>({id,name:reportChannels[id],sessions:0,completed:0,revenue:0})),services:new Map(),categories:new Map(),totals:{revenue:0,commission:0,sessions:0,completed:0,noShows:0,cancelled:0,declined:0,discount:0,platformDiscount:0,newClients:0,ratingSum:0,reviewCount:0,activeVenues:0}};
  const dayMap=new Map(agg.days.map(d=>[d.date,d]));
  for(const v of venues){
    let r;try{r=computeBusinessReport(v.id,{from,to,source:'all',currency:'BAM',mode:'records'});}catch(e){continue;}
    const t=r.totals,rate=rsVenueCommission(v)/100,ci=cities.indexOf(v.city);
    const row={id:v.id,name:v.name,city:v.city,category:v.category,status:v.status,sessions:t.sessions,completed:t.completed,revenue:t.revenue,average:t.averageValue,noShowRate:reportPercent(t.noShows,t.sessions),rating:t.rating,reviewCount:t.reviewCount,commission:t.revenue*rate,newClients:t.newClients};
    agg.venues.push(row);if(t.sessions)agg.totals.activeVenues++;
    for(const k of ['revenue','sessions','completed','noShows','cancelled','declined','discount','newClients'])agg.totals[k]+=t[k];
    agg.totals.commission+=row.commission;if(t.rating!==null){agg.totals.ratingSum+=t.rating*t.reviewCount;agg.totals.reviewCount+=t.reviewCount;}
    agg.totals.platformDiscount+=r.discounts.reduce((a,d)=>a+d.platform,0);
    r.daily.forEach(d=>{const x=dayMap.get(d.date);x.values[ci]+=d.revenue;x.count+=d.sessions;x.revenue+=d.revenue;x.commission+=d.revenue*rate;});
    r.heatmap.forEach((row,i)=>row.forEach((n,h)=>agg.heatmap[i][h]+=n));
    r.channels.forEach(c=>{const a=agg.channels.find(x=>x.id===c.id);a.sessions+=c.sessions;a.completed+=c.completed;a.revenue+=c.revenue;});
    for(const s of r.services){const a=agg.services.get(s.id)||{id:s.id,name:s.name,completed:0,revenue:0,venues:new Set()};a.completed+=s.completed;a.revenue+=s.revenue;if(s.completed)a.venues.add(v.id);agg.services.set(s.id,a);const cid=rsServiceCategory(s.id);agg.categories.set(cid,(agg.categories.get(cid)||0)+s.revenue);}
  }
  const sales=(state.promotionSales||[]).filter(s=>s.date>=from&&s.date<=to&&venues.some(v=>v.id===s.venue)).reduce((a,s)=>a+reportCents(s.price),0);
  let placements=0;for(const [city,cfg] of Object.entries(state.marketplaceConfig?.cities||{})){if(f.city!=='all'&&city!==f.city)continue;for(const rows of Object.values(cfg.collections||{}))for(const pl of rows)if(pl.paid&&pl.enabled&&pl.start>=from&&pl.start<=to&&venues.some(v=>v.id===pl.venueId))placements+=reportCents(pl.price);}
  agg.totals.promotions=sales+placements;agg.totals.average=agg.totals.completed?agg.totals.revenue/agg.totals.completed:0;agg.totals.rating=agg.totals.reviewCount?agg.totals.ratingSum/agg.totals.reviewCount:null;
  agg.services=[...agg.services.values()].map(s=>({...s,venues:s.venues.size})).sort((a,b)=>b.revenue-a.revenue);
  agg.categories=[...agg.categories.entries()].map(([id,revenue])=>({id,name:rsCategoryName(id),revenue})).sort((a,b)=>b.revenue-a.revenue);
  agg.venues.sort((a,b)=>b.revenue-a.revenue);
  return agg;
}
function computeAdminReport(f=adminReportFilters||defaultAdminReportFilters()){
  const {from,to}=rsRange(f.period),cur=adminAggregate(f,from,to),size=reportDates(from,to).length,pto=dateShift(from,-1),pfrom=dateShift(pto,1-size);
  const prev=pfrom>=reportMonthShift(localDate(),-3)?adminAggregate(f,pfrom,pto):null;
  if(prev){const pm=new Map(prev.venues.map(v=>[v.id,v]));cur.venues.forEach(v=>v.prevRevenue=pm.get(v.id)?.revenue??null);}
  return {filters:{...f},from,to,cur,prev};
}
function adminReportsPage(){
  const f=adminReportFilters||defaultAdminReportFilters(),R=computeAdminReport(f),c=R.cur,t=c.totals,p=R.prev?.totals||null;
  const best=c.days.reduce((a,d)=>d.revenue>(a?.revenue??-1)?d:a,null);
  const cityLabel=f.city==='all'?'svi gradovi':f.city,catLabel=f.category==='all'?'sve kategorije':f.category;
  const headline=`${esc(uiTranslate(rsPeriodOptions.find(o=>o[0]===f.period)?.[1]||'Period'))}: ${rsKM(t.revenue)} ${rsT('vrijednosti završenih termina','in completed appointments')}, ${rsHeadlineChange(t.revenue,p?.revenue)}`;
  const sub=[`${rsDate(R.from)}${R.from.slice(0,4)} – ${rsDate(R.to)}${R.to.slice(0,4)}`,cityLabel,catLabel,best&&best.revenue?`${rsT('najjači dan','best day')} ${uiTranslate(rsDayName(best.date))} ${rsDate(best.date)} (${rsKM(best.revenue)})`:'','simulirani demo podaci'].filter(Boolean).join(' · ');
  const cities=[...new Set(state.venues.map(v=>v.city))].sort((a,b)=>a.localeCompare(b,'bs')),cats=[...new Set(state.venues.map(v=>v.category).filter(Boolean))].sort();
  const controls=`<div class="rs-controls">${rsSelect('ra-period','Period',rsPeriodOptions,f.period)}${rsSelect('ra-city','Grad',[['all','Svi gradovi'],...cities.map(x=>[x,x])],f.city)}${rsSelect('ra-category','Kategorija objekta',[['all','Sve kategorije'],...cats.map(x=>[x,x])],f.category)}<div class="rs-export">${button('CSV · po danima','rs-csv','light sm','data-kind="admin-daily"')}${button('CSV · objekti','rs-csv','light sm','data-kind="admin-venues"')}${button('CSV · cijeli izvještaj','rs-csv','sm','data-kind="admin-full"')}</div></div>`;
  const noShowRate=reportPercent(t.noShows,t.sessions),pNoShow=p?reportPercent(p.noShows,p.sessions):null,appShare=reportPercent(c.channels.find(x=>x.id==='app').sessions,t.sessions),pApp=R.prev?reportPercent(R.prev.channels.find(x=>x.id==='app').sessions,p.sessions):null;
  const kpis=`<div class="rs-kpis">${[
    rsKpi('Vrijednost termina (GMV)',rsKM(t.revenue),rsChange(t.revenue,p?.revenue)),
    rsKpi('Provizija platforme',rsKM(t.commission),rsChange(t.commission,p?.commission)),
    rsKpi('Prodaja promocija',rsKM(t.promotions),'','simulirano · pozicije i paketi'),
    rsKpi('Završeni termini',t.completed,rsChange(t.completed,p?.completed)),
    rsKpi('Prosječna posjeta',rsKM(t.average),rsChange(t.average,p?.average)),
    rsKpi('Aktivni objekti',`${t.activeVenues} <small>/ ${c.venues.length}</small>`,rsChange(t.activeVenues,p?.activeVenues)),
    rsKpi('Udio rezervacija preko aplikacije',rsPct(appShare),rsChange(appShare,pApp)),
    rsKpi('Novi klijenti (aplikacija)',t.newClients,rsChange(t.newClients,p?.newClients)),
    rsKpi('Nedolasci',rsPct(noShowRate),rsChange(noShowRate,pNoShow,true),t.noShows+' termina'),
    rsKpi('Prosječna ocjena',t.rating===null?'—':'★ '+rsNum(t.rating,2),'',t.reviewCount+' recenzija')].join('')}</div>`;
  const series=c.cities.map((name,i)=>({name,color:rsPalette[i%rsPalette.length]}));
  const daily=rsPanel('Vrijednost termina po danima',rsStacked(c.days,series,'Vrijednost termina po danima i gradu'),'rs-wide','Završeni termini nakon popusta, po gradu objekta.');
  const heat=rsHeat(c.heatmap,rsHourRange(c.heatmap,'08:00','20:00'));
  const heatPanel=rsPanel('Kada se rezerviše na platformi',heat.html,'',heat.peak?`${rsT('Vrhunac','Peak')}: <b>${uiTranslate(reportWeekdays[heat.peak.d])} ${heat.peak.h}–${heat.peak.h+1}h</b>. ${rsT('Dobar termin za promocije i podsjetnike.','A good time for promotions and reminders.')}`:'');
  const maxCh=Math.max(1,...c.channels.map(x=>x.sessions));
  const channelPanel=rsPanel('Izvori termina',c.channels.map(x=>rsHBar(esc(x.name),x.sessions,maxCh,x.sessions+' termina',rsChannelColors[x.id],`${rsPct(reportPercent(x.sessions,t.sessions))} · ${rsKM(x.revenue)}`)).join('')+`<h3 class="rs-sub">Prihod platforme</h3>`+rsSplitBar([{name:'Provizija',value:t.commission,display:rsKM(t.commission),color:'#183e35'},{name:'Promocije',value:t.promotions,display:rsKM(t.promotions),color:'#c98a3a'}]),'','Aplikacija = rezervacije koje je platforma donijela objektima.');
  const cityRows=c.cities.map((name,i)=>{const vs=c.venues.filter(v=>v.city===name);return {name,color:rsPalette[i%rsPalette.length],revenue:vs.reduce((a,v)=>a+v.revenue,0),completed:vs.reduce((a,v)=>a+v.completed,0),venues:vs.length};}).sort((a,b)=>b.revenue-a.revenue);
  const maxCity=Math.max(1,...cityRows.map(x=>x.revenue)),maxCat=Math.max(1,...c.categories.map(x=>x.revenue));
  const cityPanel=rsPanel('Gradovi',cityRows.map(x=>rsHBar(esc(x.name),x.revenue,maxCity,rsKM(x.revenue),x.color,`${x.completed} termina · ${x.venues} objekata`)).join(''));
  const catPanel=rsPanel('Kategorije usluga',c.categories.slice(0,8).map((x,i)=>rsHBar(esc(x.name),x.revenue,maxCat,rsKM(x.revenue),rsPalette[i%rsPalette.length])).join('')||'<p class="rs-empty">Nema podataka.</p>');
  const maxVenue=Math.max(1,...c.venues.map(v=>v.revenue));
  const venuePanel=rsPanel('Poslovni objekti',rsTable(['Objekat','Grad','Termini','Vrijednost','Promjena','Prosjek','Nedolasci','Ocjena','Provizija'],c.venues.map(v=>[`<a class="rs-link" href="#admin/business/${esc(v.id)}">${esc(v.name)}</a>${v.status!=='Active'?` <span class="pill orange">${esc(v.status)}</span>`:''}`,esc(v.city),v.completed,`<span class="rs-cellbar"><span class="rs-cb-track"><i style="width:${100*v.revenue/maxVenue}%"></i></span><span>${rsKM(v.revenue)}</span></span>`,rsChange(v.revenue,v.prevRevenue)||'—',rsKM(v.average),rsPct(v.noShowRate),v.rating===null?'—':'★ '+rsNum(v.rating,1),rsKM(v.commission)]),[2,3,4,5,6,7,8]),'rs-wide','Kliknite naziv za upravljanje objektom. Provizija = vrijednost završenih termina × stopa objekta.');
  const totalSvc=c.services.reduce((a,s)=>a+s.revenue,0)||1;
  const svcPanel=rsPanel('Top 10 usluga na platformi',rsTable(['Usluga','Kom.','Objekata','Vrijednost','Udio'],c.services.slice(0,10).map(s=>[esc(s.name),s.completed,s.venues,rsKM(s.revenue),rsPct(reportPercent(s.revenue,totalSvc))]),[1,2,3,4]));
  const losses=rsPanel('Gubici i popusti',`<div class="rs-mini">${rsKpi('Otkazani',t.cancelled)}${rsKpi('Odbijeni',t.declined)}${rsKpi('Nedolasci',t.noShows)}${rsKpi('Popusti',rsKM(t.discount),'','od toga platforma '+rsKM(t.platformDiscount))}</div>`,'','Popusti koje finansira platforma smanjuju njen neto prihod.');
  const dailyTable=`<details class="rs-panel rs-details"><summary>Dnevna tabela (${c.days.length} dana)</summary>${rsTable(['Datum','Termini',...c.cities,'Ukupno','Provizija'],c.days.map(d=>[`${rsDayName(d.date)} ${rsDate(d.date)}`,d.count,...d.values.map(rsKM),`<b>${rsKM(d.revenue)}</b>`,rsKM(d.commission)]),Array.from({length:c.cities.length+3},(_,i)=>i+1))}</details>`;
  return `<div class="rs-head"><div><h1>${headline}</h1><p>${esc(sub)}</p></div></div>${controls}${kpis}${daily}<div class="rs-grid2">${heatPanel}${channelPanel}</div><div class="rs-grid2">${cityPanel}${catPanel}</div>${venuePanel}<div class="rs-grid2">${svcPanel}${losses}</div>${dailyTable}<p class="rs-note">Izračun iz demo zapisa ovog preglednika (do 3 mjeseca unazad). Vrijednost termina nije prihod platforme; prihod platforme čine provizija i prodaja promocija. Nema stvarnih naplata.</p>`;
}
function adminDailyCsv(R){const c=R.cur;return rsCsv([['Datum','Dan','Termini',...c.cities.map(x=>x+' KM'),'Ukupno KM','Provizija KM'],...c.days.map(d=>[d.date,rsDayName(d.date),d.count,...d.values.map(rsCsvKM),rsCsvKM(d.revenue),rsCsvKM(d.commission)])]);}
function adminVenuesCsv(R){return rsCsv([['Objekat','ID','Grad','Kategorija','Status','Termini','Završeni','Vrijednost KM','Prethodni period KM','Prosjek KM','Nedolasci %','Ocjena','Recenzije','Novi klijenti','Provizija KM'],...R.cur.venues.map(v=>[v.name,v.id,v.city,v.category,v.status,v.sessions,v.completed,rsCsvKM(v.revenue),v.prevRevenue==null?'':rsCsvKM(v.prevRevenue),rsCsvKM(v.average),rsNum(v.noShowRate),v.rating===null?'':rsNum(v.rating,2),v.reviewCount,v.newClients,rsCsvKM(v.commission)])]);}
function adminFullCsv(R){const c=R.cur,t=c.totals,p=R.prev?.totals,f=R.filters,pc=(a,b)=>{const x=b==null?null:reportChange(a,b);return x===null?'':rsNum(x)};
  return rsCsv([['Tefter · izvještaj platforme'],['Period',R.from+' – '+R.to],['Grad',f.city==='all'?'Svi gradovi':f.city],['Kategorija',f.category==='all'?'Sve kategorije':f.category],[],
  ['Pokazatelj','Vrijednost','Prethodni period','Promjena %'],['Vrijednost termina KM',rsCsvKM(t.revenue),p?rsCsvKM(p.revenue):'',pc(t.revenue,p?.revenue)],['Provizija KM',rsCsvKM(t.commission),p?rsCsvKM(p.commission):'',pc(t.commission,p?.commission)],['Prodaja promocija KM',rsCsvKM(t.promotions),'',''],['Završeni termini',t.completed,p?.completed??'',pc(t.completed,p?.completed)],['Svi termini',t.sessions,p?.sessions??'',pc(t.sessions,p?.sessions)],['Prosječna posjeta KM',rsCsvKM(t.average),p?rsCsvKM(p.average):'',pc(t.average,p?.average)],['Aktivni objekti',t.activeVenues,p?.activeVenues??'',''],['Novi klijenti (aplikacija)',t.newClients,p?.newClients??'',''],['Nedolasci',t.noShows,p?.noShows??'',''],['Otkazani',t.cancelled,'',''],['Odbijeni',t.declined,'',''],['Popusti KM',rsCsvKM(t.discount),'',''],['Popusti platforme KM',rsCsvKM(t.platformDiscount),'',''],['Prosječna ocjena',t.rating===null?'':rsNum(t.rating,2),'',''],[],
  ['Izvor termina','Termini','Završeni','Vrijednost KM'],...c.channels.map(x=>[x.name,x.sessions,x.completed,rsCsvKM(x.revenue)]),[],
  ['Kategorija usluga','Vrijednost KM'],...c.categories.map(x=>[x.name,rsCsvKM(x.revenue)]),[],
  ['Usluga','Master ID','Završene stavke','Objekata','Vrijednost KM'],...c.services.map(s=>[s.name,s.id,s.completed,s.venues,rsCsvKM(s.revenue)]),[],
  ['Objekat','Grad','Završeni','Vrijednost KM','Provizija KM'],...c.venues.map(v=>[v.name,v.city,v.completed,rsCsvKM(v.revenue),rsCsvKM(v.commission)]),[],
  ['Dan / sat',...Array.from({length:24},(_,h)=>h+'h')],...c.heatmap.map((row,i)=>[reportWeekdays[i],...row])]);}

/* ---------- wiring ---------- */
navs.admin.splice(navs.admin.findIndex(n=>n[0]==='finance')+1,0,['reports','▥','Platform reports']);
const renderBeforeReportsStudio=render;
render=function(){if(role==='admin'&&page==='reports'){$('#app').innerHTML=workspaceShell(adminReportsPage());document.title='Tefter · Izvještaji platforme';return;}renderBeforeReportsStudio();};
const actionBeforeReportsStudio=handleAction;
handleAction=function(action,el){
  if(action!=='rs-csv')return actionBeforeReportsStudio(action,el);
  const kind=el.dataset.kind||'';
  if(kind.startsWith('business')){const f=businessReportFilters||defaultBusinessReportFilters(),m=businessReportModel(businessId,f),name=rsSlug(venue(businessId)?.name||businessId);
    rsDownload(`tefer-${name}-${kind==='business-daily'?'po-danima':'izvjestaj'}-${f.from}-${f.to}.csv`,kind==='business-daily'?businessDailyCsv(m):businessFullCsv(m,f));return;}
  const R=computeAdminReport(),suffix={'admin-daily':'po-danima','admin-venues':'objekti','admin-full':'izvjestaj'}[kind]||'izvjestaj';
  rsDownload(`tefter-platforma-${suffix}-${R.from}-${R.to}.csv`,kind==='admin-daily'?adminDailyCsv(R):kind==='admin-venues'?adminVenuesCsv(R):adminFullCsv(R));
};
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('change',e=>{
  const id=e.target?.id;if(!id||!/^r[sa]-/.test(id))return;
  if(id==='rs-period'||id==='rs-source'||id==='rs-mode'){const f={...(businessReportFilters||defaultBusinessReportFilters())};if(id==='rs-period'){if(e.target.value==='custom')return;Object.assign(f,rsRange(e.target.value));}if(id==='rs-source')f.source=e.target.value;if(id==='rs-mode')f.mode=e.target.value;const error=validateBusinessReportFilters(f);if(error)return toast(error);businessReportFilters=f;render();return;}
  if(id==='ra-period'||id==='ra-city'||id==='ra-category'){const f={...(adminReportFilters||defaultAdminReportFilters())};f[{'ra-period':'period','ra-city':'city','ra-category':'category'}[id]]=e.target.value;adminReportFilters=f;render();}
},true);
