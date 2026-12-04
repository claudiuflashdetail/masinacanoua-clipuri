# Textul exact al subtitrarilor din scriptul vocii + timpii din video (OCR). python3 align.py NN
import sys, json, re, unicodedata
from difflib import SequenceMatcher
NN = sys.argv[1]; D = f'/home/claude/work/c{NN}'
TL = json.load(open(f'{D}/timeline.json')); text = json.load(open('/home/claude/pipe/scripts.json'))[NN]
def plain(s): return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')
def norm(s): return re.sub(r'[^\wăâîșțĂÂÎȘȚ-]', '', s.lower())
words = text.split()
# propozitii (ca tl.py: taie dupa . ? !)
sents, cur = [], []
for w in words:
    cur.append(w)
    if re.search(r'[.?!]$', w): sents.append(cur); cur = []
if cur: sents.append(cur)
chunks = []  # (sentence index, [words])
for si, ws in enumerate(sents):
    c = []
    for w in ws:
        c.append(w)
        if len(c) >= 3 or len(' '.join(c)) >= 15 or re.search(r'[,.:?]$', w):
            chunks.append((si, c)); c = []
    if c: chunks.append((si, c))
ocr = TL['caps']
def key(ws): return plain(' '.join(ws)).replace(' ', '')
A = [key([x['w'] for x in c['words']]) for c in ocr]; B = [key([re.sub(r'[,.:?!]', '', w) for w in c]) for _, c in chunks]
# aliniere DP
n, m = len(A), len(B); INF = 1e9
dp = [[INF] * (m + 1) for _ in range(n + 1)]; bk = [[None] * (m + 1) for _ in range(n + 1)]
dp[0][0] = 0
for i in range(n + 1):
    for j in range(m + 1):
        if dp[i][j] >= INF: continue
        if i < n and j < m:
            s = SequenceMatcher(None, A[i], B[j]).ratio(); c = dp[i][j] + (1 - s) * 2
            if c < dp[i + 1][j + 1]: dp[i + 1][j + 1] = c; bk[i + 1][j + 1] = (i, j, 'm')
        if i < n and dp[i][j] + 1.2 < dp[i + 1][j]: dp[i + 1][j] = dp[i][j] + 1.2; bk[i + 1][j] = (i, j, 'o')
        if j < m and dp[i][j] + 1.2 < dp[i][j + 1]: dp[i][j + 1] = dp[i][j] + 1.2; bk[i][j + 1] = (i, j, 's')
i, j = n, m; match = {}
while (i, j) != (0, 0):
    pi, pj, t = bk[i][j]
    if t == 'm' and SequenceMatcher(None, A[pi], B[pj]).ratio() > .45: match[pj] = pi
    i, j = pi, pj
t0s = [ocr[match[j]]['t0'] if j in match else None for j in range(m)]
if t0s[0] is None: t0s[0] = 0.0
L = [len(B[j]) + 3 for j in range(m)]
j = 0
while j < m:
    if t0s[j] is None:
        a = j - 1; b = j
        while b < m and t0s[b] is None: b += 1
        tb = t0s[b] if b < m else TL['end'] - 1.4
        tot = sum(L[a:b]); acc = 0
        for q in range(a + 1, b):
            acc += L[q - 1]; t0s[q] = round(t0s[a] + (tb - t0s[a]) * acc / tot, 3)
        j = b
    else: j += 1
# cuvinte evidentiate (global, ca la HL din tl.py)
HL = set()
for j, oi in match.items():
    for ow in ocr[oi]['words']:
        if not ow['hl']: continue
        for w in chunks[j][1]:
            if SequenceMatcher(None, plain(ow['w']), plain(re.sub(r'[,.:?!]', '', w))).ratio() > .75: HL.add(norm(w))
# scene: taieturile detectate daca numarul se potriveste, altfel din subtitrari
nS = len(sents); sc = TL['scenes']
first = {}
for j, (si, _) in enumerate(chunks): first.setdefault(si, j)
if len(sc) != nS:
    print('ATENTIE: scene', len(sc), 'propozitii', nS)
bounds = [0.0]
for si in range(1, nS):
    tc = t0s[first[si]] - 0.02
    cand = [s['t0'] for s in sc if abs(s['t0'] - tc) < 0.25]
    bounds.append(round(cand[0] if cand else tc, 3))
bounds.append(TL['end'])
ids = [s['id'] for s in sc] if len(sc) == nS else [s['id'] for s in sc][:nS]
scenes = [{'id': ids[k], 't0': bounds[k], 't1': bounds[k + 1]} for k in range(nS)]
caps = []
for j, (si, ws) in enumerate(chunks):
    t1 = t0s[j + 1] if j + 1 < m and chunks[j + 1][0] == si else scenes[si]['t1']
    caps.append({'t0': round(t0s[j], 3), 't1': round(t1 - (0.0 if j + 1 < m and chunks[j + 1][0] == si else 0.02), 3),
                 'words': [{'w': re.sub(r'[,.:?!]$', '', w).upper(), 'hl': norm(w) in HL} for w in ws]})
# MARK: timpul aproximativ al cuvantului (din pozitia in subtitrare)
mark = dict(TL['mark'])
src_marks = {}
import os
ENG = '/home/claude/repo/engine'
src = open(f'{ENG}/scenes/c{NN}.js').read() if os.path.exists(f'{ENG}/scenes/c{NN}.js') else open(f'{ENG}/c{NN}.js').read()
parts = re.split(r'^S\.([A-Za-z0-9_]+)=', src, flags=re.M); body = {parts[i]: parts[i + 1] for i in range(1, len(parts) - 1, 2)}
mark = {}
for si, s in enumerate(scenes):
    for k in sorted(set(re.findall(r'MARK\.([A-Za-z0-9_]+)', body.get(s['id'], '')))):
        mm = re.match(r'([a-z]+?)(\d*)$', k); wd = mm.group(1); idx = int(mm.group(2)) if mm.group(2) else si
        sc2 = scenes[idx] if idx < len(scenes) else s
        for j, (sj, ws) in enumerate(chunks):
            if sj != idx: continue
            pos = 0; tot = sum(len(w) + 1 for w in ws); dur = caps[j]['t1'] - caps[j]['t0']; hit = None
            for w in ws:
                if plain(re.sub(r'[,.:?!]', '', w)).startswith(wd[:max(3, len(wd) - 1)]): hit = pos; break
                pos += len(w) + 1
            if hit is not None:
                mark[k] = round(caps[j]['t0'] + .04 + dur * .8 * hit / tot - sc2['t0'], 3); break
TL2 = {'scenes': scenes, 'caps': caps, 'mark': mark, 'end': TL['end']}
json.dump(TL2, open(f'{D}/timeline.json', 'w'), ensure_ascii=False)
miss = [j for j in range(m) if j not in match]
print(NN, 'chunks', m, 'ocr', n, 'nepotrivite', [' '.join(chunks[j][1]) for j in miss][:8], 'HL', sorted(HL)[:30], 'marks', len(mark))
