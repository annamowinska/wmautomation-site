import pypdf, os, glob
p=r'C:\Users\Waldemar\Desktop\ubezpieczenie\Fwd__Anfrage_VSH_inkl._BHV_für_Waldemar_Mowinski_Automation'
for f in glob.glob(os.path.join(p,'*.pdf')):
 r=pypdf.PdfReader(f)
 print('\n',os.path.basename(f),'pages',len(r.pages),'fields',len(r.get_fields() or {}))
 fields=r.get_fields() or {}
 if fields: print([(k,str(v.get('/V'))[:80]) for k,v in list(fields.items())[:25]])
 if 'Pro-IT-Antrag' in f:
  for i in [0,1,2,3,4,5,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39]:
   if i<len(r.pages):
    t=r.pages[i].extract_text() or ''
    if t.strip(): print('PAGE',i+1,repr(t[:650]))
