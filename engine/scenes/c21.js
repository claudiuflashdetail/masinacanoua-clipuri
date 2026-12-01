// CLIP 21 — distanța lancei
function jet(x0,y0,x1,y1,t,w=1){const dx=x1-x0,dy=y1-y0;for(let i=0;i<34;i++){const ph=(t*3+i/34)%1,sp=((i*7)%9-4)*.012*w;X.fillStyle=`rgba(190,225,250,${1-ph*.5})`;circ(x0+dx*ph-dy*sp*ph,y0+dy*ph+dx*sp*ph,4+ph*6*w);X.fill();}
 const R=rnd(Math.floor(t*10));for(let i=0;i<10;i++){X.fillStyle='rgba(200,230,250,.8)';circ(x1+(R()-.5)*90,y1+(R()-.5)*90,3+R()*4);X.fill();}}
function lanceAt(x,y,tx,ty,t,on=true){const a=Math.atan2(ty-y,tx-x);X.save();X.translate(x,y);X.rotate(a);X.fillStyle='#2a3038';rr(-260,-12,260,24,10);X.fill();X.fillStyle='#ffcc33';rr(-320,-26,70,52,12);X.fill();X.fillStyle='#8a96a3';rr(-6,-9,26,18,4);X.fill();X.restore();if(on)jet(x+Math.cos(a)*20,y+Math.sin(a)*20,tx,ty,t);}
S.q0=(t,d)=>{const z=lerp(1,1.06,t/d);X.save();X.translate(540,1500);X.scale(z,z);X.translate(-540,-1500);
 washBay2(t,{});const s=240,x=-200,y=1750;carD(x,y,s,{col:'#2c5280'});
 const tx=x+2.6*s,ty=y-.7*s;personD(880,1800,1.0,{t,face:-1,arm:-1.3});lanceAt(tx+30,ty-10,tx,ty,t);
 X.restore();
 const a=popA(t,d*.45);if(a>0){X.save();X.translate(240,600);X.scale(a,a);circ(0,0,74);X.fillStyle=P.acc;X.fill();txt('?',0,6,100,P.ink,'center',900);X.restore();}
 popLabel('PREA APROAPE?',W/2,860,d*.3,46,P.red,P.white,t);
};
S.q1=(t,d)=>{ // bay machine panel with pressure gauge
 washBay2(t,{});X.fillStyle='#d64545';rr(240,560,600,1100,40);X.fill();X.fillStyle='#b23434';rr(260,580,560,1060,30);X.fill();
 X.fillStyle='#0d1218';rr(320,640,440,180,20);X.fill();txt('PROGRAM: APĂ',540,730,40,'#2fe3cf','center',900);
 const v=eo(prog(t,0,d*.7));X.save();X.translate(540,1120);X.fillStyle='#f4f6f8';circ(0,0,200);X.fill();X.strokeStyle='#22262e';X.lineWidth=10;X.beginPath();X.arc(0,0,170,Math.PI*.8,Math.PI*2.2);X.stroke();X.strokeStyle='#e5484d';X.lineWidth=18;X.beginPath();X.arc(0,0,170,Math.PI*1.8,Math.PI*2.2);X.stroke();
 for(let i=0;i<=8;i++){const a=Math.PI*.8+i/8*Math.PI*1.4;X.strokeStyle='#22262e';X.lineWidth=5;X.beginPath();X.moveTo(Math.cos(a)*140,Math.sin(a)*140);X.lineTo(Math.cos(a)*165,Math.sin(a)*165);X.stroke();}
 const a=Math.PI*.8+(.15+.75*v+Math.sin(t*20)*.01)*Math.PI*1.4;X.strokeStyle='#c8323c';X.lineWidth=10;X.lineCap='round';X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(a)*150,Math.sin(a)*150);X.stroke();X.fillStyle='#22262e';circ(0,0,20);X.fill();txt('BAR',0,90,40,'#22262e','center',900);X.restore();
 X.fillStyle='#ffcc33';rr(380,1400,320,120,24);X.fill();txt('START',540,1462,46,'#22262e','center',900);
 popLabel('PRESIUNE MARE',W/2,1720,MARK.presiune??d*.4,48,P.red,P.white,t);
};
S.q2=(t,d)=>{ // three damages in magnifiers over a door close-up
 washBay2(t,{});bigCarDetail(540,1200,600,2.3,-.75,{col:'#2c5280'});
 const items=[[260,650,'ciupitura',d*.25,'VOPSEA SĂRITĂ',(r)=>{const tp=paintSection(-r,10,2*r,{labels:false,col:'#2c5280'});X.fillStyle='#0d1520';X.fillRect(-r,-r,2*r,tp[0]+r);X.fillStyle='#8c949c';X.beginPath();X.ellipse(0,tp[0]+40,60,30,0,0,7);X.fill();X.save();X.translate(10,tp[0]-30);X.rotate(-.6);X.fillStyle='#2c5280';rr(-50,-10,100,26,6);X.fill();X.restore();jet(-r,-r,0,tp[0],t,.8);}],
  [820,650,'emblemele',d*.55,'EMBLEMĂ DEZLIPITĂ',(r)=>{X.fillStyle='#2c5280';X.fillRect(-r,-r,2*r,2*r);X.save();X.translate(0,20);X.rotate(-.35+Math.sin(t*12)*.05);X.fillStyle='#c9d1da';rr(-90,-30,180,60,30);X.fill();txt('MCN',0,2,34,'#22262e','center',900);X.restore();jet(r,-r,40,0,t,.8);}],
  [540,1440,'garniturile',d*.8,'GARNITURĂ RUPTĂ',(r)=>{X.fillStyle='#2c5280';X.fillRect(-r,-r,r*.8,2*r);X.fillStyle='#1b2733';X.fillRect(-r*.2,-r,r*1.2,2*r);X.fillStyle='#111';X.fillRect(-r*.25,-r,30,2*r);X.strokeStyle='#e5484d';X.lineWidth=5;X.beginPath();X.moveTo(-r*.25,-20);X.lineTo(-r*.1,0);X.lineTo(-r*.25,20);X.stroke();jet(-r,-r*.8,-r*.2,0,t,.8);}]];
 items.forEach(([x,y,m,def,lab,draw])=>{const a=popA(t,MARK[m]??def);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);magnifier(0,0,180,()=>draw(180));X.restore();label(lab,x,y+230,30,cl(a),P.red,P.white);});
};
S.q3=(t,d)=>{ // side: 30 cm ruler from paint, more from seals/trim
 washBay2(t,{});const s=240,x=-200,y=1750;carD(x,y,s,{col:'#2c5280'});
 const tx=x+2.6*s,ty=y-.7*s,lx=tx+320,ly=ty-120;personD(lx+260,1800,1.0,{t,face:-1,arm:-1.1});lanceAt(lx,ly,tx,ty,t);
 X.save();X.strokeStyle=P.acc;X.lineWidth=6;X.setLineDash([14,10]);X.beginPath();X.moveTo(lx,ly-70);X.lineTo(tx,ty-70);X.stroke();X.setLineDash([]);X.restore();
 const a=popA(t,MARK.treizeci??d*.25);if(a>0){X.save();X.translate((lx+tx)/2,ly-150);X.scale(a,a);label('≥ 30 CM',0,0,48,1,P.acc,P.ink);X.restore();}
 const m=popA(t,MARK.garnituri3??d*.6);if(m>0){X.save();X.translate(300,640);X.scale(m,m);magnifier(0,0,180,()=>{X.fillStyle='#2c5280';X.fillRect(-180,-180,360,360);X.fillStyle='#111';X.fillRect(-20,-180,40,360);X.strokeStyle=P.acc;X.lineWidth=6;X.setLineDash([10,8]);X.beginPath();X.moveTo(20,-60);X.lineTo(170,-60);X.stroke();X.setLineDash([]);});X.restore();label('MAI DEPARTE DE GARNITURI',300,880,30,1,'#1e2a38',P.white);}
};
S.q4=(t,d)=>{ // top-down: angled jet vs straight
 X.fillStyle='#5b6672';X.fillRect(SL,ST,SWD,SHT);
 [[700,'DREPT',false],[1300,'ÎNCLINAT',true]].forEach(([y,n,ok],k)=>{const a=popA(t,.1+k*.6);if(a<=0)return;
  X.fillStyle='#2c5280';X.fillRect(SL,y-60,SWD,120);X.fillStyle='rgba(255,255,255,.25)';X.fillRect(SL,y-60,SWD,10);
  const tx=540,ty=y-60;const lx=ok?220:540,ly=ty-330;lanceAt(lx,ly,tx,ty,t);
  if(!ok){X.strokeStyle='#e5484d';X.lineWidth=5;crackStar(tx,ty+20,1,3,60);}else{for(let i=0;i<10;i++){const ph=(t*2+i/10)%1;X.fillStyle='rgba(190,225,250,.8)';circ(tx+ph*260,ty-ph*40,5);X.fill();}}
  label(n,860,y-240,40,1,ok?P.grn:P.red,ok?P.ink:P.white);(ok?popCheck:popCross)(860,y-110,40,.4+k*.6,t);});
};
S.q5=(t,d)=>{ // front 3/4: targets to avoid
 washBay2(t,{});carFrontD(540,1830,1.15,{col:'#2c5280',t});
 const pts=[[540,1830-152*1.15,'EMBLEMĂ','embleme5',d*.3],[300,1830-480*1.15,'CIUPITURĂ','ciupituri',d*.1],[160,1830-330*1.15,'ROSTURI','rosturile',d*.6]];
 pts.forEach(([x,y,n,m,def])=>{const a=popA(t,MARK[m]??def);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);X.strokeStyle='#e5484d';X.lineWidth=7;circ(0,0,60);X.stroke();X.beginPath();X.moveTo(-42,-42);X.lineTo(42,42);X.stroke();X.restore();label(n,x,y-95,30,cl(a),P.red,P.white);});
 popLabel('NU ȚINTI DIRECT',W/2,560,d*.05,48,P.red,P.white,t);
};
S.q6=(t,d)=>{ // rear view: continuous zig-zag sweep top -> bottom
 washBay2(t,{});carRearD(420,1820,1.05,{col:'#2c5280',plate:'MCN 21'});
 const f=(t*.4)%1;const tx=420+Math.sin(t*4)*340,ty=lerp(1190,1720,f);personD(1060,1850,1.05,{t,face:-1,arm:lerp(-1.7,-.8,f)});lanceAt(tx+300,ty-170,tx,ty,t);
 X.save();X.strokeStyle='rgba(47,227,207,.75)';X.lineWidth=7;X.setLineDash([14,10]);X.beginPath();for(let k=0;k<=60;k++){const ff=k/60;X.lineTo(420+Math.sin(ff*16)*340,lerp(1190,1720,ff));}X.stroke();X.setLineDash([]);X.restore();
 popLabel('MIȘCĂ PISTOLUL CONTINUU',W/2,620,d*.1,44,P.acc,P.ink,t);popLabel('DE SUS ÎN JOS',W/2,750,MARK.jos6??d*.6,44,'#1e2a38',P.white,t);
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-200,40);bucket(-60,40,.35,{label:'',suds:true});bucket(60,40,.35,{col:'#c8323c'});X.restore();txt('SPĂLARE FĂRĂ ZGÂRIETURI',100,5,34,'#fff','center',900);};
