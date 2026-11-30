import json, re, sys
cfg = json.load(open(sys.argv[1]))
W = [w for w in json.load(open(cfg['words']))['words'] if w.get('type') == 'word']
END = W[-1]['end'] + 1.4
ids = cfg['ids']
starts = [0]
for i in range(1, len(W)):
    if re.search(r'[.?!]$', W[i-1]['text']) and W[i-1]['text'] not in cfg.get('nosplit', []):
        starts.append(i)
assert len(starts) == len(ids), (len(starts), [W[s]['text'] for s in starts])
scenes = []
for k, si in enumerate(starts):
    t0 = 0 if k == 0 else W[si]['start'] - 0.06
    t1 = END if k == len(starts)-1 else W[starts[k+1]]['start'] - 0.06
    scenes.append({'id': ids[k], 't0': round(t0, 3), 't1': round(t1, 3)})
def norm(s): return re.sub(r'[^\wăâîșțĂÂÎȘȚ-]', '', s.lower())
HL = set(cfg['hl'])
caps = []
for k, si in enumerate(starts):
    ei = starts[k+1] if k+1 < len(starts) else len(W)
    ws = W[si:ei]; chunks, cur = [], []
    for w in ws:
        cur.append(w)
        txt = ' '.join(x['text'] for x in cur)
        if len(cur) >= 3 or len(txt) >= 15 or re.search(r'[,.:?]$', w['text']):
            chunks.append(cur); cur = []
    if cur: chunks.append(cur)
    for j, ch in enumerate(chunks):
        t1 = chunks[j+1][0]['start'] if j+1 < len(chunks) else scenes[k]['t1']
        caps.append({'t0': round(ch[0]['start']-0.04, 3), 't1': round(t1-0.04, 3),
                     'words': [{'w': x['text'].rstrip(',.:?').upper(), 'hl': norm(x['text']) in HL} for x in ch]})
mark = {}
for key, word, k in cfg['marks']:
    sc = scenes[k]
    for w in W:
        if sc['t0'] <= w['start'] < sc['t1'] and norm(w['text']).startswith(word):
            mark[key] = round(w['start'] - sc['t0'], 3); break
    else: print('MISSING mark', key)
json.dump({'scenes': scenes, 'caps': caps, 'mark': mark, 'end': END}, open(cfg['out'], 'w'), ensure_ascii=False)
for s in scenes: print(s)
print(mark, END)
