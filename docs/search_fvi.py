from pathlib import Path
p=Path('pdf_text_dump.txt').read_text(encoding='utf-8')
b=next(x for x in p.split('\n### ')[1:] if x.startswith('19.10.2026_Angebot_FVI+'))
for i,line in enumerate(b.splitlines()):
 if any(k in line.lower() for k in ['antrag', 'annahme', 'unterschrift', 'deckungsnote', 'gewünschte zahlweise']): print(i,line[:220])
