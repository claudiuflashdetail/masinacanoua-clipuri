// CLIP 32 — protecția ceramică
function spongeY(x,y,sc,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle='#f2c84b';rr(-110,-60,220,120,24);X.fill();X.fillStyle='rgba(160,120,30,.4)';for(let i=0;i<24;i++){circ(-90+(i*41)%180,-40+(i*23)%80,7);X.fill();}X.restore();}
function brushP(x,y,sc,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle='#2f6fb5';rr(-15,-160,30,160,12);X.fill();X.fillStyle='#1d2430';rr(-110,-10,220,40,10);X.fill();X.fillStyle='#3b4452';for(let i=0;i<26;i++)X.fillRect(-106+i*8.2,30,3.6,50);X.restore();}
S.c0=(t,d)=>{const G=1160;studio(t);X.save();X.translate(40,1620);carD(0,0,210,{col:'#0f3d5c',t});X.restore();
 X.save();X.translate(40,1620);X.scale(210,210);carBodyPath();X.restore();X.save();X.clip();const sx=lerp(-200,1300,(t*.4)%1);const g=X.createLinearGradient(sx-120,0,sx+120,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');X.fillStyle=g;X.fillRect(SL,1100,SWD,600);X.restore();
 personD(980,1720,.75,{t,face:-1,arm:-1.2,hold:(hx,hy)=>applicatorPad(hx,hy+10,.45,'#8cf0ff')});
 const q=popA(t,d*.6);if(q>0){X.save();X.translate(760,640);X.scale(q,q);circ(0,0,56);X.fillStyle=P.acc;X.fill();txt('?',0,6,76,P.ink,'center',900);X.restore();}};
S.c1=(t,d)=>{const G=1160;dayStreet(t,G);X.save();X.translate(60,1600);carD(0,0,200,{col:'#0f3d5c',t});X.restore();
 X.save();X.fillStyle='rgba(120,220,255,.18)';X.strokeStyle='rgba(140,240,255,.8)';X.lineWidth=6;X.beginPath();X.ellipse(540,1440,520,300,0,Math.PI,0);X.fill();X.stroke();X.restore();
 const c=eo(prog(t,.2,d*.7));if(c>0){X.strokeStyle='#e9eef3';X.lineWidth=6;X.beginPath();X.moveTo(540,1140);X.lineTo(510,1140+90*c);X.lineTo(560,1140+170*c);X.lineTo(520,1140+260*c);X.stroke();}
 popLabel('NU COMPLET',W/2,700,.2,52,P.red,P.white,t);};
S.c2=(t,d)=>{if(carIntro(t,'#0f3d5c',(tt)=>studio(tt)))return;bgGrad('#101820','#19232f');const tops=paintSection(SL,1250,SWD,{col:'#0f3d5c'});ceramicLayer(SL,tops[0],SWD,eo(prog(t,.1,d*.5)));txt('CERAMICĂ',SR-90,tops[0]-60,26,'#8cf0ff','right',900);
 const m=popA(t,MARK.dur??d*.55);if(m>0){X.save();X.translate(540,880);X.scale(m,m);X.fillStyle='#8cf0ff';X.beginPath();X.moveTo(0,-150);X.lineTo(130,-40);X.lineTo(0,160);X.lineTo(-130,-40);X.closePath();X.fill();X.fillStyle='rgba(255,255,255,.5)';X.beginPath();X.moveTo(0,-150);X.lineTo(40,-40);X.lineTo(0,160);X.fill();X.restore();}
 popLabel('FOARTE SUBȚIRE',W/2,600,MARK.subtire??.2,42,'#3fb8e6',P.ink,t);popLabel('ȘI DUR',W/2,1120,MARK.dur??d*.55,40,'#8cf0ff',P.ink,t);popLabel('PUS PESTE LAC',W/2,1690,MARK.lac??d*.8,40,'#1e2a38',P.white,t);};
S.c3=(t,d)=>{const G=1200;dayStreet(t,G);X.save();X.translate(60,1640);carD(0,0,200,{col:'#0f3d5c',t});X.restore();
 const mg=(cx,cy,deep)=>{X.save();X.translate(cx,cy);magnifier(0,0,200,()=>{const g=X.createLinearGradient(0,-200,0,200);g.addColorStop(0,'#2a6d96');g.addColorStop(1,'#0f3d5c');X.fillStyle=g;X.fillRect(-200,-200,400,400);X.fillStyle='rgba(140,240,255,.25)';X.fillRect(-200,-200,400,400);
  if(!deep){const R=rnd(4);for(let i=0;i<10;i++){const ph=(t*.9+i/10)%1;X.fillStyle='#e8d9b8';circ(-170+R()*340,lerp(-200,-40,ph<.5?ph*2:2-ph*2),7);X.fill();}}
  else{const f=eo(prog(t,MARK.nezgariat??d*.5,d*.9));X.strokeStyle='#ffffff';X.lineWidth=9;X.beginPath();X.moveTo(-180,-70);X.lineTo(lerp(-180,180,f),lerp(-70,70,f));X.stroke();stone(lerp(-180,180,f),lerp(-70,70,f),16,t*4);}});X.restore();};
 mg(270,760,false);mg(810,760,true);X.strokeStyle=P.acc;X.lineWidth=4;X.setLineDash([12,10]);X.beginPath();X.moveTo(270,960);X.lineTo(420,1400);X.moveTo(810,960);X.lineTo(640,1400);X.stroke();X.setLineDash([]);
 label('FOARTE FINE',270,1010,30,1,'#1e2a38',P.white);label('MAI ADÂNCI',810,1010,30,1,'#1e2a38',P.white);
 popCheck(400,600,36,MARK.fine??.3,t);popCross(940,600,36,MARK.nezgariat??d*.5,t);
 popLabel('NU E DE NEZGÂRIAT',W/2,1690,MARK.nezgariat??d*.5,44,P.red,P.white,t);};
S.c4=(t,d)=>{const G=1160;washBay2(t);const s=240,x=-200,y=1640;carD(x,y,s,{col:'#0f3d5c',t});
 const items=[[MARK.burete??d*.1,(xx,yy)=>spongeY(xx,yy,.6,0),'BURETE MURDAR'],[MARK.perie??d*.4,(xx,yy)=>brushP(xx,yy,.6,0),'PERIE'],[MARK.carpa??d*.6,(xx,yy)=>{microfiber(xx,yy,.6,0,'#9aa3ad');gritStones(xx-50,xx+50,yy+30,6,3,0,1,.6);},'CÂRPĂ CU NISIP']];
 let cur=-1;items.forEach(([at],i)=>{if(t>=at)cur=i;});
 X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();const R=rnd(3);const nl=Math.floor(eo(prog(t,d*.1,d*.9))*60);for(let k=0;k<nl;k++){const lx=SL+120+R()*800,ly=y-1.2*s+R()*.8*s,l=60+R()*160;X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=2;X.beginPath();X.moveTo(lx,ly);X.lineTo(lx+l,ly+(R()-.5)*20);X.stroke();}X.restore();
 if(cur>=0){const [at,draw,n]=items[cur];const xx=lerp(200,820,(Math.sin((t-at)*3)+1)/2);draw(xx,y-.85*s);label(n,W/2,860,40,cl(popA(t,at)),P.red,P.white);}
 personD(1010,1720,.75,{t,face:-1,arm:-1.1});
 popLabel('TOT LASĂ URME',W/2,1700,MARK.urme??d*.85,44,P.red,P.white,t);};
S.c5=(t,d)=>{X.save();rr(SL,ST,SWD,SHT,0);X.clip();roadScene(t,{dawn:1});X.restore();X.save();X.translate(60,1220);X.scale(.9,.9);carD(0,0,200,{col:'#0f3d5c',t,spin:1});X.restore();
 const hit=MARK.pietrele??d*.3;const p=prog(t,hit-.6,hit);if(p<1){stone(lerp(1100,880,p),lerp(900,1040,p),16,t*6);}else{chipMark(880,1050,18);}
 const z=popA(t,hit+.2);if(z>0){X.save();X.globalAlpha=cl(z);X.strokeStyle=P.acc;X.lineWidth=5;X.setLineDash([12,10]);X.beginPath();X.moveTo(820,850);X.lineTo(880,1040);X.stroke();X.setLineDash([]);X.restore();X.save();X.translate(820,700);X.scale(z,z);magnifier(0,0,150,()=>{X.fillStyle='#0f3d5c';X.fillRect(-150,-150,300,300);chipMark(0,0,60);});X.restore();}
 popLabel('PIETRELE DE PE DRUM',W/2,1500,hit,40,'#7d7368',P.white,t);popCross(W/2,1650,40,hit+.3,t);};
S.c6=(t,d)=>{const ph=MARK.scoase??d*.55;garage(t);const s=230,x=-300,y=1600;carD(x,y,s,{col:'#0f3d5c',t});
 X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();glow(560,1380,150,'rgba(255,240,200,A)',.9);X.save();X.translate(560,1380);X.scale(1,.6);swirlHalo(0,0,340,t<ph?1:1-eo(prog(t,ph,ph+1.8)),9,150);X.restore();
 if(t<ph){X.fillStyle=`rgba(140,240,255,${.25*eo(prog(t,.2,ph*.8))})`;X.fillRect(SL,y-1.5*s,SWD,1.3*s);}X.restore();
 if(t<ph){personD(980,1700,.75,{t,face:-1,arm:-1.2,hold:(hx,hy)=>sprayBottle(hx,hy+20,.5,'#3fb8e6','CERAMIC',0)});}
 else{const px=lerp(250,700,(Math.sin(t*1.6)+1)/2);polisherTool(px,y-1.1*s+10,.9,t);personD(Math.min(1000,px+330),1700,.75,{t,face:-1,arm:-1.2});}
 popLabel('NU ASCUNDE ZGÂRIETURILE',W/2,580,.2,40,P.red,P.white,t);
 popLabel('SE SCOT ÎNAINTE',W/2,1690,ph,44,P.grn,P.ink,t);popCheck(960,1690,32,ph+.5,t);};
S.c7=(t,d)=>{const G=1160;parkingLot(t,G);const s=240,x=-200,y=1640;carD(x,y,s,{col:'#0f3d5c',t});
 X.save();X.strokeStyle='rgba(200,225,245,.5)';X.lineWidth=3;const R0=rnd(2);for(let i=0;i<60;i++){const ph=(t*1.6+R0())%1;const rx=SL+R0()*SWD,ry=ST+ph*(SHT);X.beginPath();X.moveTo(rx,ry);X.lineTo(rx-8,ry+40);X.stroke();}X.restore();
 X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();const R=rnd(5);for(let i=0;i<40;i++){const ph=(t*.8+R())%1;const bx=SL+R()*SWD,by=lerp(y-1.4*s,y-.3*s,ph);beads(bx-10,by-10,20,20,1,t,i,1.3);if(i%4==0)stone(bx+30,by+20,8,t,'#6e5a40');}X.restore();
 popLabel('APA ȘI MURDĂRIA ALUNECĂ',W/2,620,MARK.aluneca??.2,40,'#3fb8e6',P.ink,t);popLabel('SE SPALĂ MULT MAI UȘOR',W/2,1700,MARK.usor??d*.7,40,P.grn,P.ink,t);};
S.c8=(t,d)=>{const G=1080;washBay2(t);X.save();X.translate(-200,1640);carD(0,0,230,{col:'#0f3d5c',t});X.restore();foam(60,1300,700,180,eo(prog(t,0,d*.4)),6);
 const it=[[MARK.spuma??.2,'SPUMĂ',(x,y)=>foam(x-80,y-50,160,100,1,3)],[MARK.manusa??d*.4,'MĂNUȘĂ',(x,y)=>mitt(x,y,.7,0,'#2fe3cf')],[MARK.prosop??d*.65,'PROSOP MICROFIBRĂ',(x,y)=>plushTowel(x,y,.45,0)]];
 it.forEach(([at,n,draw],i)=>{const a=popA(t,at);if(a<=0.02)return;const x=200+i*340,y=720;X.save();X.translate(x,y);X.scale(a,a);draw(0,0);X.restore();label(n,x,870,26,cl(a),'#1e2a38',P.white,P.acc);check(x+110,640,24,cl(a));});
 personD(1000,1720,.75,{t,face:-1,arm:-1.0,hold:(hx,hy)=>mitt(hx,hy+20,.4,0,'#2fe3cf')});};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-210,40);polisherTool(0,0,.45,t);X.restore();txt('CE FACE POLISHUL?',90,5,40,'#fff','center',900);};
