# Efecte sonore automate, din decorurile si „pop”-urile inregistrate la randare. python3 sfx.py NN
import sys, json, wave, numpy as np
from scipy.signal import lfilter
NN = sys.argv[1]; D = f'/home/claude/work/c{NN}'
TL = json.load(open(f'{D}/timeline.json')); LOG = json.load(open(f'{D}/sfxlog.json'))
SR = 48000; N = int(SR * TL['end']) + SR; out = np.zeros(N)
rng = np.random.default_rng(int(NN))
def add(sig, t, g=1.0):
    i = int(t * SR)
    if i < 0 or i >= N: return
    j = min(N, i + len(sig)); out[i:j] += sig[:j - i] * g
def lp(x, a): return lfilter([a], [1, a - 1], x)
def hp(x, a): return x - lp(x, a)
def noise(d): return rng.standard_normal(max(1, int(d * SR)))
def env(n, att, rel):
    e = np.ones(n); a = min(n, int(att * SR)); r = min(n, int(rel * SR))
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[-r:] *= np.linspace(1, 0, r)
    return e
def plink(f=1400):
    n = int(.18 * SR); t = np.arange(n) / SR; fr = f * (1 + 1.5 * np.exp(-t * 40)); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 28) * .35
def whoosh(d=.4):
    x = noise(d); n = len(x); y = np.zeros(n); s = 0.; a = np.linspace(.03, .3, n)
    for i in range(0, n, 64):
        y[i:i + 64] = lp(x[i:i + 64], a[i])
    return y * np.sin(np.linspace(0, np.pi, n)) * 1.2
def pop():
    n = int(.09 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * (500 + 2500 * np.exp(-t * 60)) * t) * np.exp(-t * 45) * .35
def ding():
    n = int(.5 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 1320 * t) + .5 * np.sin(2 * np.pi * 1980 * t)) * np.exp(-t * 7) * .25
def buzz():
    n = int(.28 * SR); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * 110 * t)) * lp(np.ones(n), .5) * np.exp(-t * 6) * .12
def bed(kind, d):
    n = int(d * SR); t = np.arange(n) / SR
    if kind == 'spray':
        x = noise(d); return hp(x, .08) * .5 + (np.sin(2 * np.pi * 52 * t) * .2 + np.sin(2 * np.pi * 104 * t) * .1)
    if kind == 'bay': return lp(noise(d), .02) * 1.2
    if kind == 'road': return lp(noise(d), .006) * 4 * (1 + .3 * np.sin(2 * np.pi * .4 * t))
    if kind == 'wind': return lp(noise(d), .01) * 3 * (1 + .5 * np.sin(2 * np.pi * .23 * t + 1))
    if kind == 'polisher':
        return (np.sin(2 * np.pi * 180 * t) * .15 + np.sin(2 * np.pi * 360 * t) * .08 + hp(noise(d), .3) * .05)
    if kind == 'garage': return lp(noise(d), .015) * 1.0 + np.sin(2 * np.pi * 60 * t) * .03
    if kind == 'foam':
        x = noise(d); crk = (rng.random(n) < .003) * rng.standard_normal(n) * 3; return lp(x, .25) * .2 + lp(crk, .6)
    if kind == 'steam': return hp(noise(d), .2) * .25
    if kind == 'mist': return hp(noise(d), .25) * .2
    if kind == 'cabin': return lp(noise(d), .01) * .8
    return lp(noise(d), .01) * .6
PRI = ['spray', 'polisher', 'foam', 'road', 'wind', 'steam', 'mist', 'bay', 'garage', 'cabin']
for si, s in enumerate(TL['scenes']):
    d = s['t1'] - s['t0']
    if si > 0: add(whoosh(.35), s['t0'] - .12, .8)
    if s['id'] in ('share', 'follow'):
        continue
    tags = LOG['tags'].get(str(si), {})
    kinds = [k for k in PRI if k in tags][:2] or ['room']
    for k in kinds:
        b = bed(k, d); add(b * env(len(b), .15, .25), s['t0'], .55 if k in ('spray', 'polisher') else .45)
    if 'drip' in tags or 'spray' in tags:
        for tm in np.arange(s['t0'] + .2, s['t1'] - .1, .45) + rng.uniform(-.08, .08, len(np.arange(s['t0'] + .2, s['t1'] - .1, .45))):
            add(plink(900 + rng.uniform(-250, 500)), tm, .5)
seen = set()
for si, kind, at in LOG['pops']:
    key = (si, kind, round(at, 1))
    if key in seen: continue
    seen.add(key)
    sc = TL['scenes'][si]; t = sc['t0'] + at
    if not (sc['t0'] <= t < sc['t1']): continue
    add({'label': pop(), 'check': ding(), 'cross': buzz()}[kind], t, .9)
out = out / (np.max(np.abs(out)) + 1e-9) * .9
x = (out * 32767).astype(np.int16)
w = wave.open(f'{D}/sfx.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(x.tobytes()); w.close()
import subprocess
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{D}/vo.wav', '-i', f'{D}/sfx.wav', '-filter_complex', '[1:a]volume=0.2[s];[0:a][s]amix=inputs=2:normalize=0:duration=first[a]', '-map', '[a]', '-c:a', 'pcm_s16le', f'{D}/mix.wav'], check=True)
