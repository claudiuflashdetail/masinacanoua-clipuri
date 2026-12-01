import json,sys,shutil
k,ids,hl,marks=sys.argv[1],sys.argv[2].split(','),sys.argv[3].split(','),json.loads(sys.argv[4])
d=f'/home/claude/c{k}'
open(f'{d}/anim.html','w').write(f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{{margin:0;background:#000}}canvas{{display:block}}</style></head><body><canvas id="c" width="1080" height="1920"></canvas>\n<script src="../v1/base.js"></script><script src="../v1/common2.js"></script><script src="../v1/common3.js"></script><script src="../v1/c{k}.js"></script></body></html>')
json.dump({"words":"words.json","out":"timeline.json","ids":ids+["share","follow"],"nosplit":[],"hl":hl,"marks":marks},open(f'{d}/cfg.json','w'),ensure_ascii=False)
shutil.copy('/home/claude/v1/render.py',d)
