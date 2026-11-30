"""Mașina ca Nouă — clip pipeline helper.
  python3 engine/tools/clip.py setup NN "id1,id2,..." "hl1,hl2,..." '[["key","word",sceneIdx],...]'
      -> work/cNN/anim.html + cfg.json  (needs work/cNN/vo.mp3 and work/cNN/words.json; scenes in engine/scenes/cNN.js)
  python3 engine/tools/clip.py timeline NN      -> work/cNN/timeline.json
  python3 engine/tools/clip.py sheet NN [frac] [ids] -> work/cNN/sh.jpg contact sheet + JS errors
  python3 engine/tools/clip.py render NN [scene idx ...] -> work/cNN/out.mp4 (crf18, never recompress), then safe-zone audit
"""
import json,os,sys,subprocess,shutil
ENG=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));ROOT=os.path.dirname(ENG);T=os.path.join(ENG,'tools')
def wd(k):return os.path.join(ROOT,'work',f'c{k}')
cmd,k=sys.argv[1],sys.argv[2];d=wd(k)
if cmd=='setup':
    ids,hl,marks=sys.argv[3].split(','),sys.argv[4].split(','),json.loads(sys.argv[5])
    os.makedirs(d,exist_ok=True)
    srcs=''.join(f'<script src="file://{os.path.join(ENG,f)}"></script>' for f in ['base.js','common2.js','common3.js','fx.js',f'scenes/c{k}.js'])
    open(f'{d}/anim.html','w').write('<!DOCTYPE html><html><head><meta charset="utf-8"><style>@font-face{font-family:Montserrat;src:url(file://'+os.path.join(ENG,'fonts','Montserrat.ttf')+');font-weight:100 900}html,body{margin:0;background:#000}canvas{display:block}</style></head><body><canvas id="c" width="1080" height="1920"></canvas>\n'+srcs+'</body></html>')
    json.dump({"words":"words.json","out":"timeline.json","ids":ids+["share","follow"],"nosplit":[],"hl":hl,"marks":marks},open(f'{d}/cfg.json','w'),ensure_ascii=False)
elif cmd=='timeline':
    subprocess.run(['python3',f'{T}/tl.py','cfg.json'],cwd=d,check=True)
elif cmd=='sheet':
    subprocess.run(['python3',f'{T}/sheet2.py',d]+sys.argv[3:] if len(sys.argv)>3 else ['python3',f'{T}/sheet2.py',d,'0.8'],check=True)
elif cmd=='render':
    idx=sys.argv[3:]
    if not idx and os.path.isdir(f'{d}/parts'):shutil.rmtree(f'{d}/parts')
    subprocess.run(['python3',f'{T}/render.py','video']+idx,cwd=d,check=True)
    n=len(json.load(open(f'{d}/timeline.json'))['scenes'])
    open(f'{d}/list.txt','w').write(''.join(f"file 'parts/s{i:02d}.mp4'\n" for i in range(n)))
    subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i','list.txt','-c','copy','vid.mp4'],cwd=d,check=True)
    D=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','vid.mp4'],cwd=d,capture_output=True,text=True).stdout.strip()
    subprocess.run(['ffmpeg','-y','-v','error','-i','vid.mp4','-i','vo.mp3','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-af','apad','-t',D,'out.mp4'],cwd=d,check=True)
    subprocess.run(['python3',f'{T}/audit.py',d],check=True)
