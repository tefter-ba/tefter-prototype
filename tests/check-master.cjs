const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
process.chdir(path.resolve(__dirname,'..'));
const base=fs.readFileSync('tests/check-tefer.cjs','utf8').split('vm.runInContext(`')[0];
eval(base.replace('const ctx=','global.ctx='));
vm.runInContext(`
let checks=0;const check=(v,m)=>{if(!v)throw Error(m);checks++;console.log('PASS',m)};
check(state.master.categories.length===13&&state.master.subcategories.length===124&&state.master.services.length===344&&state.master.attributes.length===23,'Complete seeded taxonomy');
check(!validateMasterImport(deepCopy(catalogueExport())).length,'Export passes import validation');
let bad=deepCopy(catalogueExport());bad.services.pop();check(validateMasterImport(bad).length>0,'Import retains existing permanent IDs');
bad=deepCopy(catalogueExport());bad.redirects={'SVC-00001':'SVC-00002','SVC-00002':'SVC-00001'};check(validateMasterImport(bad).length>0,'Cyclic redirects rejected');
bad=deepCopy(catalogueExport());bad.services[1].name.bs=bad.services[0].name.bs;check(validateMasterImport(bad).length>0,'Duplicate canonical names rejected');
check(masterMatches(getMasterService('CAT-001'),'Musko sisanje'),'Diacritic-insensitive alias search');
state.bookings=[];const first=service('s1'),second=deepCopy(first);second.id='test-second';second.name='Colour and finish';second.displayName=second.name;second.price=40;second.duration=45;state.services.push(second);
first.price=20;first.duration=30;first.preparation=5;first.cleanup=5;second.preparation=0;second.cleanup=10;state.promotions.forEach(o=>o.on=false);
const employee=eligibleTeam(first)[0].id;draft={venue:first.venue,items:[newSelection(first.id,employee),newSelection(second.id,employee)],benefit:'offer',date:nextOpenDate(first.venue),time:'10:00'};rescheduleId=null;
let lines=buildDraftLines();check(lines.length===2&&lines[1].offset===40&&lines.reduce((n,l)=>n+blockedDuration(l),0)===95,'Sequential visit includes preparation and cleanup');
check(quoteBooking().base===60,'Basket sums both business prices');
check(canScheduleLines(lines,draft.date,'10:00',draft.venue),'Full basket fits empty business schedule');
state.bookings.push({id:'conflict',venue:draft.venue,date:draft.date,time:'11:00',status:'Confirmed',items:[{...lines[0],offset:0,duration:30}]});
check(!canScheduleLines(lines,draft.date,'10:00',draft.venue),'Second service conflict blocks entire visit');state.bookings=[];
check(!canScheduleLines(lines,draft.date,venue(draft.venue).close,draft.venue),'Visit cannot extend beyond closing');
draft.items[1].staffId='';check(!canScheduleLines(buildDraftLines(),draft.date,'10:00',draft.venue),'Empty staff selection is rejected');draft.items[1].staffId=employee;
check(distributeDiscount(100,[333,333,334]).reduce((a,b)=>a+b,0)===100,'Basket discount allocation preserves every cent');
state.codes.push({id:'basket-code',code:'BASKET5',on:true,expires:localDate(30),used:0,max:100,venue:'platform',type:'fixed',value:5,funder:'Platform'});draft.benefit='code';draft.code='BASKET5';check(quoteBooking().price===55,'Fixed promo discount applied once to basket');
const v=venue(draft.venue);v.loyalty={...v.loyalty,on:true,need:5,discount:50};state.loyaltyBalances[loyaltyKey(v.id)]=5;draft.benefit='loyalty';draft.rewardItem=0;check(quoteBooking().price===50,'Loyalty reward discounts one selected line');
draft.benefit='offer';first.variants=[{id:'test-var',name:'Long hair',price:35,duration:50,attributes:{'ATTR-001':state.master.attributes.find(a=>a.id==='ATTR-001').values[0].id},active:true}];first.addOns=[{id:'test-addon',name:'Treatment',price:5,duration:10,active:true}];draft.items[0].variantId='test-var';draft.items[0].addOnIds=['test-addon'];lines=buildDraftLines();check(lines[0].price===40&&lines[0].duration===60&&lines[0].attributeSnapshot['ATTR-001'],'Variants, attributes and add-ons snapshot together');
v.resources=[{id:'test-chair',name:'Chair',capacity:2,active:true}];const resourceLine={...lines[0],resourceIds:['test-chair'],preparation:0,cleanup:0,duration:30};state.bookings=[{id:'r1',date:draft.date,time:'10:00',status:'Confirmed',items:[resourceLine]},{id:'r2',date:draft.date,time:'10:30',status:'Confirmed',items:[resourceLine]}];
check(resourceFree('test-chair',draft.date,600,660),'Sequential resource users do not exceed capacity');state.bookings.push({id:'r3',date:draft.date,time:'10:00',status:'Confirmed',items:[resourceLine]});check(!resourceFree('test-chair',draft.date,600,660),'Concurrent resource capacity enforced');
state.bookings=[];role='customer';confirmBooking();const booked=state.bookings.at(-1);check(booked&&booked.items.length===2&&booked.price===80,'Confirmation stores both priced service lines');const history=JSON.stringify(booked.items);first.price=999;first.name='Changed commercial name';check(JSON.stringify(booked.items)===history,'Repricing and renaming preserve historical snapshots');
role='admin';const source=deepCopy(getMasterService(first.masterServiceId));source.id='SVC-99999';source.name={bs:'Test merge source',en:'Test merge source'};state.master.services.push(source);booked.items[0].masterServiceId=source.id;const before=JSON.stringify(booked.items);check(mergeMasters(source.id,first.masterServiceId).ok,'Admin can merge duplicate master identities');check(JSON.stringify(booked.items)===before&&resolveMasterId(source.id)===first.masterServiceId,'Merge redirects reporting without changing booking history');
check(serviceAnalytics({}).find(r=>r.id===first.masterServiceId).bookings===2,'Commercial offerings and retired IDs aggregate canonically');
manageBusinessId=v.id;for(const tab of ['details','services','team','gallery','resources','appointments','reviews','promotions','loyalty']){manageTab=tab;check(businessManagement().length>100,'Unified business Manage renders '+tab);}
check(!validateMasterImport(deepCopy(catalogueExport())).length,'Merged catalogue export remains valid');
bad=deepCopy(catalogueExport());delete bad.redirects[source.id];check(validateMasterImport(bad).length>0,'Import cannot erase historical merge mapping');
const cross=deepCopy(second);cross.id='other-business';cross.venue='v5';cross.name='Different salon commercial name';cross.price=70;cross.staffIds=teamFor('v5').map(p=>p.id);state.services.push(cross);state.bookings.push({id:'cross-booking',client:'Demo Customer',duration:45,price:70,service:cross.id,staff:cross.staffIds[0],venue:'v5',date:draft.date,time:'09:00',status:'Completed',items:[{...booked.items[1],businessServiceId:cross.id,historicalName:cross.name,finalPrice:70,price:70}]});const grouped=serviceAnalytics({}).find(r=>r.id===first.masterServiceId);check(grouped.bookings===3&&grouped.businesses>=2&&grouped.revenue===70,'Two businesses with different prices and names aggregate under one master');
const snap=JSON.stringify(booked.items);rescheduleId=booked.id;draft={venue:booked.venue,date:nextOpenDate(booked.venue,2),time:'13:00',snapshots:deepCopy(booked.items)};confirmBooking();check(JSON.stringify(booked.items)===snap,'Rescheduling retains original item snapshots');rescheduleId=null;
const moving=teamFor(v.id).find(p=>p.id!==employee);booked.items[1].employeeId=moving.id;check(!transferPlan(moving.id,'v5',[cross.id]).ok,'Non-primary professional appointment blocks default transfer');const plan=transferPlan(moving.id,'v5',[cross.id],'reassign',employee);check(plan.ok&&executeTransfer(plan).ok&&booked.items[1].employeeId===employee&&booked.staff===employee,'Transfer reassigns non-primary service without changing visit business');
role='business';businessId=v.id;v.online=false;v.settings.online=false;first.onlineBooking=false;newAppointment(employee);check(draft.manual&&buildDraftLines().length===1,'Owner can prepare manual booking while online booking disabled');draft.date=nextOpenDate(v.id);draft.time='11:30';draft.client='Phone Customer';const count=state.bookings.length;confirmBooking();check(state.bookings.length===count+1&&!state.bookings.at(-1).mine,'Offline manual visit can be confirmed with a client');
console.log('Master catalogue and basket checks:',checks);
`,ctx);



