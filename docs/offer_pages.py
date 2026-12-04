from pathlib import Path
p=Path('pdf_text_dump.txt').read_text(encoding='utf-8')
b=next(x for x in p.split('\n### ')[1:] if x.startswith('19.10.2026_Angebot_FVI+'))
for i,pg in enumerate(b.split('\n-- PAGE ')[1:6],1): print('\nPAGE',i,pg[:4500])
