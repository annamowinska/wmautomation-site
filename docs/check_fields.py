import pypdf,glob,os
p=r'C:\Users\Waldemar\Desktop\ubezpieczenie\Fwd__Anfrage_VSH_inkl._BHV_für_Waldemar_Mowinski_Automation'
for target in ['Gewerbe - Rechtsschutz Fragebogen','Pro-IT-Antrag','19.10.2026_Angebot_SRB']:
 f=next(x for x in glob.glob(os.path.join(p,'*.pdf')) if target in os.path.basename(x))
 r=pypdf.PdfReader(f)
 print('\n###',os.path.basename(f))
 for k,v in (r.get_fields() or {}).items():
  val=v.get('/V')
  if val not in (None,'','/Off'):
   print(k,'=',val)
 if 'Angebot_SRB' in target:
  for i in range(4,10): print('\nPAGE',i+1,(r.pages[i].extract_text() or '')[:3500])
