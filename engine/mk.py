import json,sys,subprocess
k=sys.argv[1];ids=sys.argv[2].split(',');hl=sys.argv[3].split(',');marks=json.loads(sys.argv[4])
d=f'/home/claude/c{k}'
open(f'{d}/anim.html','w').write('<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000}canvas{display:block}</style></head><body><canvas id="c" width="1080" height="1920"></canvas>\n'+''.join(f'<script src="../v1/{f}.js"></script>' for f in ['base','common2','common3','fx','fx2','c02','c03','fx3','fx4',f'c{k}'])+'</body></html>')
json.dump({"words":"words.json","out":"timeline.json","ids":ids+["share","follow"],"nosplit":[],"hl":hl,"marks":marks},open(f'{d}/cfg.json','w'),ensure_ascii=False)
subprocess.run(['python3','/home/claude/v1/tl.py','cfg.json'],cwd=d,capture_output=True)
t=json.load(open(f'{d}/timeline.json'));print([(s['id'],round(s['t0'],1)) for s in t['scenes']]);print(t['mark'])
