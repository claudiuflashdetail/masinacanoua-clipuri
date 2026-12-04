# Reconstruieste timeline-ul (scene, subtitrari, MARK) dintr-un clip randat deja, fara ElevenLabs.
# python3 extract.py NN  -> /home/claude/work/cNN/{vo.wav,timeline.json,caps.txt}
import sys, os, re, json, subprocess, unicodedata
import numpy as np, cv2, pytesseract
NN = sys.argv[1]
ENG = '/home/claude/repo/engine'
SRC = f'/home/claude/repo/clipuri/pending/mcn_{NN}_final.mp4'
D = f'/home/claude/work/c{NN}'; os.makedirs(D, exist_ok=True)
FPS = 30; W, H = 1080, 1920
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', SRC, '-vn', '-ac', '1', '-ar', '48000', f'{D}/vo.wav'], check=True)
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', SRC], capture_output=True, text=True).stdout)
# --- frames ---
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', SRC, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
Y0, Y1 = 225, 480
band, small = [], []
while True:
    b = p.stdout.read(W * H * 3)
    if len(b) < W * H * 3: break
    f = np.frombuffer(b, np.uint8).reshape(H, W, 3)
    band.append(f[Y0:Y1, 40:1040].copy())
    s = cv2.resize(f, (108, 192), interpolation=cv2.INTER_AREA).astype(np.int16)
    s[20:50] = 0  # fara banda de subtitrare
    small.append(s)
N = len(band)
def textmask(img):
    r, g, b = img[..., 0].astype(int), img[..., 1].astype(int), img[..., 2].astype(int)
    white = (r > 200) & (g > 200) & (b > 200)
    teal = (g > 170) & (b > 150) & (r < 140)
    tb = cv2.morphologyEx(teal.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((25, 25), np.uint8)) > 0
    ink = tb & (r < 90) & (g < 110)
    pill = (r < 30) & (g < 36) & (b < 44)
    return white | ink, teal, pill
masks = []
for im in band:
    m, _, pill = textmask(im)
    masks.append((cv2.resize(m.astype(np.uint8), (250, 64), interpolation=cv2.INTER_AREA) > 0, pill.mean()))
# segmente de subtitrare: start cand masca se schimba mult fata de cadrul anterior
starts = []
prev = None
for i, (m, pf) in enumerate(masks):
    has = pf > 0.04 and m.mean() > 0.01
    if not has:
        prev = None; continue
    if prev is None:
        starts.append(i); prev = m; continue
    diff = (m ^ prev).mean()
    inter = (m & prev).sum() / max(1, (m | prev).sum())
    if inter < 0.35 and diff > 0.02:
        starts.append(i)
    prev = m
# elimina starturi prea apropiate (animatia de intrare)
st2 = []
for s in starts:
    if st2 and s - st2[-1] < 6: continue
    st2.append(s)
starts = st2
def ocr(i):
    j = min(N - 1, i + 9)
    img = band[j]
    m, teal, pillm = textmask(img)
    def onpill(x0, y0, x1, y1):
        x0, y0 = max(0, int(x0)), max(0, int(y0)); reg = pillm[y0:int(y1), x0:int(x1)]; tm = m[y0:int(y1), x0:int(x1)] | teal[y0:int(y1), x0:int(x1)]
        bg = ~tm
        return bg.sum() > 0 and (reg & bg).sum() / bg.sum() > 0.5
    # pastreaza doar blocul de text centrat (subtitrarea), nu elementele din fundal
    tealf = cv2.morphologyEx(teal.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)) > 0
    blob = cv2.dilate(((m | tealf) * 255).astype(np.uint8), np.ones((9, 41), np.uint8))
    n, lab, st, cen = cv2.connectedComponentsWithStats(blob)
    keep = np.zeros_like(m)
    for q in range(1, n):
        x, y, w, h, a = st[q]
        if x <= 500 <= x + w and 20 <= cen[q][1] <= 235 and h >= 30: keep |= lab == q
    if not keep.any(): return []
    m = m & keep; teal = teal & keep
    out = np.where(m, 0, 255).astype(np.uint8)
    d = pytesseract.image_to_data(out, lang='ron', config='--tessdata-dir /home/claude/tess --psm 6', output_type=pytesseract.Output.DICT)
    items = []
    for q, ww in enumerate(d['text']):
        ww = ww.strip()
        x, y, w, h = d['left'][q], d['top'][q], d['width'][q], d['height'][q]
        if ww and h >= 34 and onpill(x - 6, y - 6, x + w + 6, y + h + 6): items.append([x + w / 2, y + h / 2, ww, False, x, x + w])
    tb = cv2.morphologyEx(teal.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
    n2, lab2, st2, _ = cv2.connectedComponentsWithStats(tb)
    for q in range(1, n2):
        x, y, w, h, a = st2[q]
        if a < 600 or h < 40 or w < 40: continue
        if not (onpill(x - 14, y, x - 2, y + h) or onpill(x + w + 2, y, x + w + 14, y + h)): continue
        crop = np.where(m[y:y + h, x:x + w], 0, 255).astype(np.uint8)
        crop = cv2.copyMakeBorder(crop, 20, 20, 30, 30, cv2.BORDER_CONSTANT, value=255)
        t = pytesseract.image_to_string(crop, lang='ron', config='--tessdata-dir /home/claude/tess --psm 7').strip()
        if not t: continue
        items = [it for it in items if not (x - 4 <= it[0] <= x + w + 4 and y - 4 <= it[1] <= y + h + 4)]
        # un cuvant evidentiat poate fi lipit de altul nevidentiat in OCR-ul mare: taie partea din cutie
        items.append([x + w / 2, y + h / 2, t.replace(' ', ''), True, x, x + w])
    items.sort(key=lambda it: (int(it[1] // 75), it[0]))
    words = []
    for it in items:
        ww = re.sub(r'[^\wĂÂÎȘȚăâîșțŞŢşţ\-]', '', it[2]).upper().replace('Ş', 'Ș').replace('Ţ', 'Ț')
        if ww and not ww.isdigit(): words.append({'w': ww, 'hl': it[3]})
    return words
caps = []
for k, s in enumerate(starts):
    e = starts[k + 1] if k + 1 < len(starts) else N
    # sfarsit real: cat timp exista pill
    ee = s
    while ee < e and masks[ee][1] > 0.04: ee += 1
    ws = ocr(s)
    if not ws: continue
    caps.append({'t0': round(max(0, s - 3) / FPS, 3), 't1': round(ee / FPS, 3), 'words': ws})
# --- scene ---
L = np.array([s_.mean() for s_ in small])
DF = [0] + [np.abs(small[j] - small[j - 1]).mean() for j in range(1, N)]
def fscore(j):
    if j < 2 or j + 1 >= N: return 0
    return DF[j] if (DF[j] > 12 and DF[j - 1] < 3 and DF[j + 1] > 2) else 0
def cut_score(i):
    return max(fscore(j) for j in range(max(1, i - 6), min(N, i + 9)))
src = open(f'{ENG}/scenes/c{NN}.js').read() if os.path.exists(f'{ENG}/scenes/c{NN}.js') else open(f'{ENG}/c{NN}.js').read()
ids = re.findall(r'^S\.([A-Za-z0-9_]+)=', src, re.M)
ids = [i for i in ids if i not in ('share', 'follow')] + ['share', 'follow']
K = len(ids) - 1
cands = sorted({c['t0'] for c in caps if c['t0'] > 0.5})
def best_frame(i):
    rng = range(max(1, i - 6), min(N, i + 9))
    return max(rng, key=fscore)
sc = sorted(((cut_score(round(t * FPS)), t) for t in cands), reverse=True)
cuts = []
for _, t in sc:
    if len(cuts) >= K: break
    if all(abs(t - u) > 1.0 for u in cuts): cuts.append(t)
cuts = sorted(best_frame(round(t * FPS)) / FPS for t in cuts)
bounds = [0] + [round(t - 0.005, 3) for t in cuts] + [round(dur, 3)]
scenes = [{'id': ids[i], 't0': bounds[i], 't1': bounds[i + 1]} for i in range(len(ids))]
# --- MARK ---
def plain(s): return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')
parts = re.split(r'^S\.([A-Za-z0-9_]+)=', src, flags=re.M)
body = {parts[i]: parts[i + 1] for i in range(1, len(parts) - 1, 2)}
mark = {}
for si, sid in enumerate(ids):
    keys = sorted(set(re.findall(r'MARK\.([A-Za-z0-9_]+)', body.get(sid, ''))))
    s0, s1 = scenes[si]['t0'], scenes[si]['t1']
    for key in keys:
        m = re.match(r'([a-z]+?)(\d*)$', key); word = m.group(1)
        for c in caps:
            if not (s0 - .05 <= c['t0'] < s1): continue
            hit = [k for k, w in enumerate(c['words']) if plain(w['w']).startswith(word[:max(3, len(word) - 1)])]
            if hit:
                mark[key] = round(c['t0'] + .04 + hit[0] * 0.3 - s0, 3); break
json.dump({'scenes': scenes, 'caps': caps, 'mark': mark, 'end': round(dur, 3)}, open(f'{D}/timeline.json', 'w'), ensure_ascii=False)
with open(f'{D}/caps.txt', 'w') as fh:
    for i, c in enumerate(caps):
        fh.write(f"{i}\t{c['t0']}\t{' '.join(('['+w['w']+']') if w['hl'] else w['w'] for w in c['words'])}\n")
print(NN, 'scenes', len(scenes), [s['t0'] for s in scenes], 'caps', len(caps), 'marks', len(mark), 'dur', dur)
