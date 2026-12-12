"""One-off edit: KM-only currency, Bosnian dates, load ui-shell modules."""
from pathlib import Path
R=Path('.')
def edit(path,pairs,count_check=True):
    p=R/path;s=p.read_text(encoding='utf-8')
    for a,b in pairs:
        n=s.count(a)
        if n==0: raise SystemExit(f'NOT FOUND in {path}: {a[:70]}')
        s=s.replace(a,b)
    p.write_text(s,encoding='utf-8');print('edited',path)
M='tefer-mockup/'
edit(M+'app.js',[
 ("const money = n => new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR',minimumFractionDigits:0,maximumFractionDigits:2}).format(n);",
  "const money = n => new Intl.NumberFormat('bs-BA',{minimumFractionDigits:Number(n)%1?2:0,maximumFractionDigits:2}).format(Number(n)||0)+' KM';\nconst uiEnglish = () => {try{return state.language==='en';}catch(e){return false;}};\nconst shortMonth = d => {const x=new Date(d+'T12:00:00');return uiEnglish()?x.toLocaleDateString('en-GB',{month:'short'}):['jan','feb','mar','apr','maj','jun','jul','aug','sep','okt','nov','dec'][x.getMonth()];};"),
 ("const prettyDate = d => new Date(d+'T12:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});",
  "const prettyDate = d => {const x=new Date(d+'T12:00:00');return uiEnglish()?x.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}):['Ned','Pon','Uto','Sri','Čet','Pet','Sub'][x.getDay()]+' '+x.getDate()+'. '+shortMonth(d);};"),
 ("new Date(b.date+'T12:00:00').toLocaleDateString('en-GB',{month:'short'})","shortMonth(b.date)"),
 ("Sarajevo, Bosnia & Herzegovina · English · EUR","Sarajevo, Bosnia & Herzegovina · BAM (KM)"),
 ("'Price (EUR)'","'Price (KM)'"),("'Gross EUR'","'Gross KM'"),("Tefer gift card · €50","Tefer gift card · 50 KM"),
])
edit(M+'features.js',[("'Price (EUR)'","'Price (KM)'"),("'Featured · EUR / 30 days'","'Featured · KM / 30 days'"),("'Top · EUR / 30 days'","'Top · KM / 30 days'"),("'Fixed EUR'","'Fixed KM'")])
edit(M+'master-platform.js',[("${money(b.price)} ${b.currency||'EUR'}","${money(b.price)}"),("currency='EUR'","currency='BAM'"),("currency:'EUR'","currency:'BAM'"),("||'EUR'","||'BAM'"),("(EUR)'","(KM)'")])
edit(M+'business-reports.js',[
 ("function reportMoney(cents,currency='EUR'){return new Intl.NumberFormat('bs-BA',{style:'currency',currency,maximumFractionDigits:2}).format(cents/100);}","function reportMoney(cents){return money(cents/100);}"),
 ("currency:'EUR'","currency:'BAM'"),
 ("||!['EUR','BAM'].includes(f.currency)","||(f.currency&&f.currency!=='BAM')"),
 ("currency=b=>(b.currency||'EUR')===filters.currency","currency=b=>true"),
 ("${select('Valuta','currency',[['EUR','EUR'],['BAM','BAM / KM']],f.currency)}","<input type=\"hidden\" name=\"currency\" value=\"BAM\">"),
 ("Valuta ne pretvara iznose. ",""),
])
edit(M+'operations.js',[("currency:'EUR'","currency:'BAM'")])
edit(M+'marketplace-promotions.js',[("promotionMoney=value=>new Intl.NumberFormat('bs-BA',{style:'currency',currency:'BAM'}).format(value)","promotionMoney=value=>money(value)")])
edit(M+'data/business-services.json',[('"EUR"','"BAM"')])
edit(M+'index.html',[('  <script src="operations.js"></script>\n','  <script src="operations.js"></script>\n  <script src="i18n-dictionary.js"></script>\n  <script src="ui-shell.js"></script>\n'),('<html lang="en">','<html lang="bs">')])
FILES="'business-reports.js', 'marketplace-search.js', 'marketplace-promotions.js', 'operations.js')"
edit('tools/build.py',[(FILES,"'business-reports.js', 'marketplace-search.js', 'marketplace-promotions.js', 'operations.js', 'i18n-dictionary.js', 'ui-shell.js')")])
for t in sorted((R/'tests').glob('*.cjs')):
    s=t.read_text(encoding='utf-8');o=s
    s=s.replace("'operations.js']","'operations.js','i18n-dictionary.js','ui-shell.js']").replace("currency:'EUR'","currency:'BAM'")
    if s!=o:t.write_text(s,encoding='utf-8');print('test updated',t.name)
css=(R/M/'styles.css').read_text(encoding='utf-8')
if 'UI shell (ui-shell.js)' not in css:(R/M/'styles.css').write_text(css+(R/'work/ui-shell.css').read_text(encoding='utf-8'),encoding='utf-8');print('css appended')
