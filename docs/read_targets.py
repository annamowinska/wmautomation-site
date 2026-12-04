from pathlib import Path
p=Path('pdf_text_dump.txt').read_text(encoding='utf-8')
files=p.split('\n### ')
for block in files:
 name=block.split('\n',1)[0]
 if any(s in name for s in ['Pro-IT-Antrag','Gewerbe - Rechtsschutz Fragebogen','Leue&Nill 93647-2 §28p','Leue&Nill 93647-2 SSR','A160 RS Bedingungen']):
  print('\n###',name)
  pages=block.split('\n-- PAGE ')
  print('page count',len(pages)-1)
  if 'Pro-IT-Antrag' in name:
   for pg in pages:
    if any(k.lower() in pg.lower() for k in ['antragsteller','versicherungsbeginn','unterschrift','fragebogen','tätigkeit','umsatz','antrag auf']): print(pg[:1800])
  elif 'Gewerbe - Rechtsschutz Fragebogen' in name:
   print('\n'.join(pages[1:])[:12000])
  elif 'A160 RS Bedingungen' in name:
   print(pages[1][:2500])
  else:
   print(pages[1][:5500])
