import json, sys, os
from playwright.sync_api import sync_playwright
d=sys.argv[1]
TL=json.load(open(f'{d}/timeline.json'))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+os.path.abspath(f'{d}/anim.html'));pg.wait_for_timeout(400)
    pg.evaluate('([s,c,m])=>setData(s,c,m)',[TL['scenes'],TL['caps'],TL['mark']])
    res=pg.evaluate('''(end)=>{window.AUDIT_ON=true;for(let t=0;t<end;t+=0.2)render(t);return window.AUDIT;}''',TL['scenes'][-1]['t1'])
    b.close()
agg={}
for r in res:
    k=r['name']; a=agg.setdefault(k,{'n':0,'t':r['t'],'box':r['box']}); a['n']+=1
for k,v in agg.items(): print(f"{d} t={v['t']:.1f} {k} {v['box']} x{v['n']}")
print(d,'violations:',len(agg))
