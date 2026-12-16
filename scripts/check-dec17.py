import json,re,xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlsplit
from html.parser import HTMLParser
class Page(HTMLParser):
 def __init__(self,h):
  super().__init__();self.tags=[];self.feed(h)
 def handle_starttag(self,t,a): self.tags.append((t,dict(a)))
 def values(self,t,k,**attrs): return [a.get(k) for tag,a in self.tags if t==tag and attrs.items()<=a.items()]
site='https://thechoicervoicer.me'
urls={u.findtext('{*}loc'):u.findtext('{*}lastmod') for u in ET.parse('public/sitemap.xml').getroot()}
pages=json.loads(Path('docs/content/practice-pages-2026-12-17.json').read_text())
assert len(urls)==222 and len(pages)==15
titles=[];descs=[]
for u in urls:
 r=urlsplit(u).path
 h=Path(r[1:]+'index.html').read_text();p=Page(h)
 titles.extend(re.findall(r'<title>(.*?)</title>',h));descs.extend(p.values('meta','content',name='description'))
for row in pages:
 for prefix in ['/','/zh/']:
  slug=row['slug'];r=prefix+slug+'/';u=site+r
  h=Path(r[1:]+'index.html').read_text();p=Page(h)
  assert titles.count(re.search('<title>(.*?)</title>',h)[1])==1 and descs.count(p.values('meta','content',name='description')[0])==1
  assert urls[u]=='2026-12-17' and len(p.values('h1','id'))==1 and h.count('data-practice-check')==6
  assert p.values('link','href',rel='canonical')==[u] and p.values('meta','content',property='og:url')==[u]
  assert p.values('meta','content',name='robots')[0].startswith('index,follow')
  for lang,base in [('en','/'),('zh-Hans','/zh/'),('x-default','/')]:
   assert p.values('link','href',hreflang=lang)==[site+base+slug+'/']
  graph=json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>',h)[1])['@graph']
  assert {x['@type'] for x in graph}=={'Article','FAQPage','BreadcrumbList'}
  assert row['zhfix' if prefix=='/zh/' else 'fix'][:8] in h
  for parent in [prefix,prefix+'voice-work-guides/']:
   assert f'href="{r}"' in Path(parent[1:]+'index.html').read_text() and parent in p.values('a','href')
  for a in p.values('a','href'):
   if a.startswith('/'):assert site+a in urls,a
print('30 bilingual routes passed, 222 sitemap entries')
