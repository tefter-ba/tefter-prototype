"""Apply reviewed demo English labels to the initial Bosnian seed."""
from pathlib import Path
import json
DATA=Path(__file__).resolve().parents[1]/'tefer-mockup/data'
LABELS={'Korekcija trajne šminke obrva':'Permanent brow makeup correction','Ultrazvučno čišćenje lica':'Ultrasonic facial cleansing','Konsultacije za tetovažu':'Tattoo consultation','Nano zaštita':'Nano protection','Zaštitna folija PPF':'Paint protection film (PPF)','Čišćenje kožnih sjedišta':'Leather seat cleaning','Dječije frizure':'Children’s hairstyles','Korekcija trajne šminke':'Permanent makeup correction','Problematična koža':'Problem skin','Šećerna depilacija':'Sugaring','Održavanje piercinga':'Piercing maintenance','Dječija stomatologija':'Children’s dentistry','Zaštita vozila':'Vehicle protection','Spa manikir':'Spa manicure','French manikir':'French manicure','Baby Boomer manikir':'Baby boomer manicure','Spa pedikir':'Spa pedicure','French pedikir':'French pedicure','Spa ritual':'Spa ritual','Ortopan':'Panoramic dental X-ray','CBCT snimanje':'CBCT scan','Kratka':'Short','srednja':'Medium','duga':'Long','ekstra duga':'Extra long','Rijetka':'Thin','normalna':'Normal','gusta':'Thick','Dijete':'Child','odrasla osoba':'Adult','senior':'Senior','Da':'Yes','Ne':'No','Mala':'Small','Srednja':'Medium','Velika':'Large','Kratka dlaka':'Short coat','duga dlaka':'Long coat','Labrador':'Labrador','Pudlica':'Poodle','Maltezer':'Maltese','Mješanac':'Mixed breed','Ostalo':'Other'}
LABELS.update({'Lice':'Face','vrat':'Neck','pazuh':'Underarms','ruke':'Arms','noge':'Legs','prsa':'Chest','stomak':'Abdomen','cijelo tijelo':'Full body','Kratki':'Short','srednji':'Medium','dugi':'Long','ekstra dugi':'Extra long','Jednostavna':'Simple','kompleksna':'Complex','velika':'Large','Pas':'Dog','mačka':'Cat','ostalo':'Other','Mali':'Small','veliki':'Large','ekstra veliki':'Extra large','Malo gradsko vozilo':'Small city car','limuzina':'Sedan','karavan':'Estate','kombi':'Van','motocikl':'Motorcycle','kamper':'Camper van','Standardno':'Standard','zaprljano':'Dirty','izrazito zaprljano':'Heavily soiled','Jednostepeno':'Single stage','dvostepeno':'Two stage','višestepeno':'Multiple stages','Poslovni objekat':'At the business','adresa klijenta':'Customer address','Individualni':'Individual','grupni':'Group','nos':'Nose','obrva':'Eyebrow','usna':'Lip','jezik':'Tongue','pupak':'Navel','Po terminu':'Per appointment','po minuti':'Per minute','po satu':'Per hour','po jedinici':'Per unit','Parcijalna':'Partial','kompletna':'Full'})
def visit(value):
    if isinstance(value,dict):
        if isinstance(value.get('name'),dict) and value['name'].get('bs') in LABELS:value['name']['en']=LABELS[value['name']['bs']]
        for v in value.values():visit(v)
    elif isinstance(value,list):
        for v in value:visit(v)
def main():
    for name in ['services','subcategories','service-attributes']:
        p=DATA/(name+'.json');data=json.loads(p.read_text(encoding='utf-8'));visit(data);p.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
if __name__=='__main__':main()
