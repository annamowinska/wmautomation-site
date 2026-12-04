import pypdf, glob, os
p = r'C:\Users\Waldemar\Desktop\ubezpieczenie\Fwd__Anfrage_VSH_inkl._BHV_für_Waldemar_Mowinski_Automation'
with open('pdf_text_dump.txt','w',encoding='utf-8') as out:
 for f in glob.glob(os.path.join(p, '*.pdf')):
    r=pypdf.PdfReader(f)
    out.write('\n\n### '+os.path.basename(f)+' PAGES '+str(len(r.pages))+'\n')
    for i,page in enumerate(r.pages):
        out.write(f'\n-- PAGE {i+1} --\n'+(page.extract_text() or '')+'\n')
