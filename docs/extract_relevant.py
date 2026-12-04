from pathlib import Path
p=Path('pdf_text_dump.txt').read_text(encoding='utf-8')
for b in p.split('\n### ')[1:]:
 name=b.split('\n',1)[0]
 if any(s in name for s in ['Pro-IT-Antrag','Gewerbe - Rechtsschutz Fragebogen','19.10.2026_Angebot_SRB','19.10.2026_Angebot_FVI','Leue&Nill 93647-2 §28p','Leue&Nill 93647-2 SSR']):
  print('\n###',name)
  for num,pg in enumerate(b.split('\n-- PAGE ')[1:],1):
   if num <= 5 or (('Pro-IT-Antrag' in name) and num in [19,20,21,22,23,24,25,26,27,28,29,30,31]):
    print('\nPAGE',num,pg[:1700])
