import json, sys, subprocess, os
from playwright.sync_api import sync_playwright
TL = json.load(open('timeline.json'))
FPS = 30
mode = sys.argv[1]
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto('file://' + os.path.abspath('anim.html'))
    pg.wait_for_timeout(500)
    pg.evaluate('([s,c,m])=>setData(s,c,m)', [TL['scenes'], TL['caps'], TL['mark']])
    pg.evaluate('document.fonts.load("900 60px Montserrat")')
    if mode == 'stills':
        for t in sys.argv[2:]:
            pg.evaluate(f'render({t})')
            pg.screenshot(path=f'still_{t}.jpg', type='jpeg', quality=85)
    else:
        os.makedirs('parts', exist_ok=True)
        idx = [int(x) for x in sys.argv[2:]] or range(len(TL['scenes']))
        for i in idx:
            s = TL['scenes'][i]
            f0 = round(s['t0'] * FPS); f1 = round(s['t1'] * FPS)
            tmp = f'parts/s{i:02d}.tmp.mp4'
            ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                                   '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', str(FPS), tmp], stdin=subprocess.PIPE)
            for f in range(f0, f1):
                pg.evaluate(f'render({f / FPS})')
                ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
            ff.stdin.close()
            if ff.wait() == 0:
                os.replace(tmp, f'parts/s{i:02d}.mp4')
            print('scene', i, f1 - f0, flush=True)
    b.close()
