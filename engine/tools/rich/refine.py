# Pentru subtitrarile pe care detectorul le-a ratat: cauta cadrul exact in care apar (OCR des). python3 refine.py NN
import sys, json, re, subprocess, unicodedata, importlib.util
import numpy as np, cv2, pytesseract
from difflib import SequenceMatcher
NN = sys.argv[1]; D = f'/home/claude/work/c{NN}'; SRC = f'/home/claude/repo/clipuri/pending/mcn_{NN}_final.mp4'
TL = json.load(open(f'{D}/timeline.json')); OCR = json.load(open(f'{D}/timeline_ocr.json'))['caps']
def plain(s): return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn' and c.isalnum())
ocr_keys = [plain(' '.join(w['w'] for w in c['words'])) for c in OCR]
caps = TL['caps']
def matched(c):
    k = plain(' '.join(w['w'] for w in c['words']))
    return any(abs(o['t0'] - c['t0']) < .06 and SequenceMatcher(None, k, ok).ratio() > .45 for o, ok in zip(OCR, ocr_keys))
def frames(t0, t1):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t0:.3f}', '-i', SRC, '-t', f'{t1 - t0:.3f}', '-vf', 'crop=1000:255:40:225', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True)
    a = np.frombuffer(p.stdout, np.uint8); n = len(a) // (1000 * 255 * 3)
    return a[:n * 1000 * 255 * 3].reshape(n, 255, 1000, 3)
def txt(img):
    r, g, b = [img[..., i].astype(int) for i in range(3)]
    m = (r > 200) & (g > 200) & (b > 200)
    teal = (g > 170) & (b > 150) & (r < 140)
    tb = cv2.morphologyEx(teal.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((25, 25), np.uint8)) > 0
    m = m | (tb & (r < 90) & (g < 110))
    return plain(pytesseract.image_to_string(np.where(m, 0, 255).astype(np.uint8), lang='ron', config='--tessdata-dir /home/claude/tess --psm 6'))
changed = 0
for j, c in enumerate(caps):
    if matched(c) or j == 0: continue
    a = caps[j - 1]['t0'] + .1
    b = next((caps[q]['t0'] for q in range(j + 1, len(caps)) if matched(caps[q])), TL['end'])
    F = frames(a, b)
    key = plain(' '.join(w['w'] for w in c['words']))
    best = None
    for f in range(0, len(F), 3):
        s = SequenceMatcher(None, txt(F[f]), key).ratio()
        if s > .6: best = f; break
    if best is None: continue
    f = best
    while f > 0 and SequenceMatcher(None, txt(F[f - 1]), key).ratio() > .6: f -= 1
    t = round(a + max(0, f - 3) / 30, 3)
    caps[j]['t0'] = t; caps[j - 1]['t1'] = t if caps[j - 1]['t1'] > t - .5 else caps[j - 1]['t1']; changed += 1
for j in range(len(caps) - 1):
    if caps[j]['t1'] > caps[j + 1]['t0']: caps[j]['t1'] = caps[j + 1]['t0']
json.dump(TL, open(f'{D}/timeline.json', 'w'), ensure_ascii=False)
print(NN, 'refined', changed)
