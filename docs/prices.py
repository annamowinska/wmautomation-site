from pathlib import Path
p=Path('pdf_text_dump.txt').read_text(encoding='utf-8')
for name in ['Leue&Nill 93647-2 §28p umf FVRS','Leue&Nill 93647-2 SSR Premium']:
 b=next(x for x in p.split('\n### ')[1:] if x.startswith(name))
 print('\n###',b.splitlines()[0])
 for pg in b.split('\n-- PAGE ')[1:]:
  if any(k in pg.lower() for k in ['jahresbeitrag gesamt','beitrag gesamt','brutto','versicherungssumme']):
   print(pg[:2500])
