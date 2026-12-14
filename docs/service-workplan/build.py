from pathlib import Path
import re,subprocess,csv,html
s=Path('HOUSE.md').read_text()
parts=re.split(r'^# ',s,flags=re.M)[1:]
cards=re.findall(r'^## ([A-Z]\d\d) · (.*?) · (.*?) · needs (.*)$',s,re.M)
seen=set()
for k,t,o,d in cards:
 assert k not in seen and (d=='none' or set(d.split(', '))<=seen),(k,d)
 seen.add(k)
print(len(cards),len(parts))
rows=list(csv.DictReader(Path('Register.csv').open(encoding='utf-8-sig')))
assert len(rows)==len(cards)
for row,(k,t,o,d) in zip(rows,cards):
 assert [row[x] for x in ['Slice','Parent','Owner role','Requires']]==[k,t,o,d],k
 assert int(row['PDF page'])==1+len(re.findall('^# ',s.split('## '+k+' ·')[0],re.M)),k
css=Path('print.css').read_text()+'''
body{font:17px/1.41 Arial,sans-serif}section{padding:42px 52px 35px}h1{font-size:33px;margin:21px 0 12px}h2{font:bold 19px/1.22 Arial;color:#115e4e;margin:13px 0 6px}p,ul,ol{margin:5px 0}li{margin:0 0 8px}ul,ol{padding-left:23px}strong{font:inherit;font-weight:bold;letter-spacing:0;color:#145245}header strong{font:bold 22px Arial;letter-spacing:2px}blockquote{margin:8px 0;padding:11px 17px;background:#e7f4eb;border-left:4px solid #217052}pre{font:14px/1.4 monospace;background:#eef3ef;padding:10px;white-space:pre-wrap;margin:6px 0}footer{margin-top:auto}section{overflow-wrap:anywhere}.toc a{display:block;border-top:1px solid #cbded6;padding:2px 2px;text-decoration:none;font-size:15px}.toc b{display:inline-block;width:35px}.toc{margin:12px 0}.toc a:hover{background:#dbeee4}section:last-child p{font:23px/1.44 Georgia;margin:12px 0}section:last-child p:last-of-type{background:#114739;color:white;padding:23px}section:last-child strong{color:white}section:last-child h1{font-size:40px}.dense{font-size:16px;line-height:1.35}.dense h2{font-size:18px}.dense p{margin:4px 0}
@media screen and (max-width:740px){section{padding:23px 5%}header small{font-size:11px}h1{font-size:30px}}
'''
out=f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HOUSE | Service workplan</title><style>{css}</style><main>'
parts.insert(1,'Find a decision\n')
for i,part in enumerate(parts,1):
 t,body=part.split('\n',1)
 if i==2:
  content='<p>Each numbered card is a separate review. Parent codes refer to the original implementation plan. The register follows these cards in reading order.</p><nav class="toc">'
  for j,q in enumerate(parts,1):
   if j==2:continue
   codes=re.findall(r'^## ([A-Z]\d\d) ·',q,re.M)
   content+=f'<a href="#p{j}"><b>{j:02}</b>'+q.split('\n')[0].split(' | ')[-1]+(' · '+', '.join(codes) if codes else '')+'</a>'
  content+='</nav>'
 else:
  content=subprocess.check_output(['pandoc','-f','markdown-smart','-t','html5','--wrap=none'],input=body,text=True)
  content=re.sub(r'<h2 id="[^"]+">([A-Z]\d\d) ·',r'<h2 id="\1">\1 ·',content)
 out+=f'<section id="p{i}"><header><strong>HOUSE</strong><small>Service workplan &nbsp; / &nbsp; 1.2</small></header><h1>{html.escape(t)}</h1>{content}<footer><a href="#p2">Contents ↑</a><span>CONC &nbsp; / &nbsp; Proposed · December 2026</span>{i:02} / {len(parts)}</footer></section>'
Path('HOUSE.html').write_text(out+'</main></html>')

subprocess.run(['node','render.cjs'],check=True)

# Check actual print destinations independently of the Markdown page calculation.
import fitz
with fitz.open('HOUSE.pdf') as pdf:
    assert len(pdf) == len(parts)
    assert {link.get('page') for link in pdf[1].get_links()} == set(range(len(pdf)))
    for page in pdf:
        assert (page.rect.width, page.rect.height) == (612, 792)
        assert 1 in [link.get('page') for link in page.get_links()]
    for row in rows:
        text = pdf[int(row['PDF page']) - 1].get_text()
        assert row['Slice'] + ' · ' in text, row['Slice']
