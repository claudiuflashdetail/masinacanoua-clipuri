import json,os,sys
from playwright.sync_api import sync_playwright
from PIL import Image
d=sys.argv[1];frac=float(sys.argv[2]);only=sys.argv[3].split(',') if len(sys.argv)>3 else None
TL=json.load(open(f'{d}/timeline.json'))
sc=[s for s in TL['scenes'] if s['id'] not in('share','follow')] if not only else [s for s in TL['scenes'] if s['id'] in only]
ts=[s['t0']+(s['t1']-s['t0'])*frac for s in sc]
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+os.path.abspath(f'{d}/anim.html'));pg.wait_for_timeout(400)
    pg.evaluate('([s,c,m])=>setData(s,c,m)',[TL['scenes'],TL['caps'],TL['mark']])
    ims=[]
    for t in ts:
        pg.evaluate(f'render({t})');pg.screenshot(path='/tmp/x.jpg',type='jpeg',quality=80);ims.append(Image.open('/tmp/x.jpg').resize((324,576)))
    b.close()
cols=5;rows=(len(ims)+cols-1)//cols
g=Image.new('RGB',(324*cols,576*rows),(40,40,40))
for i,im in enumerate(ims):g.paste(im,((i%cols)*324,(i//cols)*576))
g.save(f'{d}/sh.jpg');print('errors:',errs[:3])
