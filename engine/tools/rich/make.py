# python3 make.py NN [stills t1 t2 ...]  |  python3 make.py NN render
# Randare 2D bogat pentru clipul NN: 2 procese in paralel, audit zona sigura, efecte sonore automate.
import sys, os, json, subprocess, time
from playwright.sync_api import sync_playwright
NN, mode = sys.argv[1], sys.argv[2]
ENG = '/home/claude/repo/engine'; D = f'/home/claude/work/c{NN}'
scene = f'{ENG}/scenes/c{NN}.js' if os.path.exists(f'{ENG}/scenes/c{NN}.js') else f'{ENG}/c{NN}.js'
fs = [f'{ENG}/{f}.js' for f in ['base', 'common2', 'common3', 'fx', 'fx2']] + [f'{ENG}/scenes/c02.js', f'{ENG}/scenes/c03.js'] + [f'{ENG}/{f}.js' for f in ['fx3', 'fx4']] + [scene, f'{ENG}/rich2d.js']
extra = os.environ.get('EXTRA')
if extra: fs.append(extra)
open(f'{D}/rich.html', 'w').write('<!DOCTYPE html><html><head><meta charset="utf-8"><style>@font-face{font-family:Montserrat;src:url(file://' + ENG + '/fonts/Montserrat.ttf);font-weight:100 900}html,body{margin:0;background:#000}canvas{display:block}</style></head><body><canvas id="c" width="1080" height="1920"></canvas>\n' + ''.join(f'<script src="file://{f}"></script>' for f in fs) + '</body></html>')
TL = json.load(open(f'{D}/timeline.json')); FPS = 30; NF = round(TL['end'] * FPS)
NOC = json.load(open(f'{D}/nocam.json')) if os.path.exists(f'{D}/nocam.json') else []
def page(p):
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 1920}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('file://' + D + '/rich.html'); pg.wait_for_timeout(400)
    pg.evaluate('([s,c,m])=>setData(s,c,m)', [TL['scenes'], TL['caps'], TL['mark']]); pg.evaluate(f'window.NOCAM_S={json.dumps(NOC)}')
    pg.evaluate('document.fonts.load("900 60px Montserrat")'); pg.wait_for_timeout(250)
    return b, pg, errs
if mode == 'stills':
    with sync_playwright() as p:
        b, pg, errs = page(p)
        for i, t in enumerate(sys.argv[3:]):
            pg.evaluate(f'render({t})'); pg.screenshot(path=f'{D}/st_{i:02d}.jpg', type='jpeg', quality=80)
        print('errs', errs[:3]); b.close()
    sys.exit()
if mode == 'part':  # worker: cadre f0..f1
    f0, f1 = int(sys.argv[3]), int(sys.argv[4])
    with sync_playwright() as p:
        b, pg, errs = page(p); pg.evaluate('window.AUDIT_ON=true')
        ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', str(FPS), f'{D}/part_{f0}.mp4'], stdin=subprocess.PIPE)
        for f in range(f0, f1):
            pg.evaluate(f'render({f / FPS})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
        ff.stdin.close(); ff.wait()
        json.dump({'audit': pg.evaluate('window.AUDIT'), 'errs': errs, 'tags': pg.evaluate('window.SFX_TAGS'), 'pops': pg.evaluate('window.SFX_POPS')}, open(f'{D}/part_{f0}.json', 'w'))
        b.close()
    sys.exit()
# render complet
t0 = time.time()
cuts = [0, NF // 2, NF]
ps = [subprocess.Popen(['python3', __file__, NN, 'part', str(cuts[i]), str(cuts[i + 1])]) for i in range(2)]
for q in ps: q.wait()
with open(f'{D}/plist.txt', 'w') as fh:
    for i in range(2): fh.write(f"file 'part_{cuts[i]}.mp4'\n")
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{D}/plist.txt', '-c', 'copy', f'{D}/vid.mp4'], check=True)
aud, errs, tags, pops = [], [], {}, []
for i in range(2):
    j = json.load(open(f'{D}/part_{cuts[i]}.json')); aud += [a for a in j['audit'] if abs(a['box'][2]-a['box'][0])>4]; errs += j['errs'][:3]; pops += j['pops']
    for k, v in j['tags'].items(): tags.setdefault(k, {}).update(v)
json.dump({'tags': tags, 'pops': pops}, open(f'{D}/sfxlog.json', 'w'))
subprocess.run(['python3', '/home/claude/pipe/sfx.py', NN], check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{D}/vid.mp4', '-i', f'{D}/mix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', f'{D}/out.mp4'], check=True)
if aud and len(sys.argv) < 4:
    bad = sorted({i for i, s in enumerate(TL['scenes']) for a in aud if s['t0'] <= a['t'] < s['t1']} | set(NOC))
    json.dump(bad, open(f'{D}/nocam.json', 'w'))
    os.execv(sys.executable, ['python3', __file__, NN, 'render', 'again'])
print(NN, 'violations:', len(aud), aud[:3], 'errs:', errs[:3], 'sec:', round(time.time() - t0))
