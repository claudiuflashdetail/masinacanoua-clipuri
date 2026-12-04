import json,sys
for NN in sys.argv[1:]:
    p=f'/home/claude/work/c{NN}/timeline.json';T=json.load(open(p));c=T['caps']
    st=[s['t0'] for s in T['scenes']]
    for j in range(len(c)-1):
        nxt=c[j+1]['t0']
        if any(abs(nxt-0.02-s)<0.12 or abs(nxt-s)<0.12 for s in st[1:]):  # urmatoarea incepe o scena
            sc=[s for s in st if s<=nxt+0.15][-1]; c[j]['t1']=min(max(c[j]['t1'],sc-0.02),nxt)
        else: c[j]['t1']=nxt
    c[-1]['t1']=T['end']
    json.dump(T,open(p,'w'),ensure_ascii=False)
