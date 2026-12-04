// Clip 23 „Ce face detergentul de vase cu ceara de pe mașină?” — boxă self-service + bucătărie + secțiuni prin lac
const DEC23=(t)=>{bayInterior(t,1450);bayCar(-40,1770,180,t,{col:'#c23a42'});};
function dishSoap(x,y,sc,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);const g=X.createLinearGradient(-40,0,40,0);g.addColorStop(0,'#e0b800');g.addColorStop(.5,'#ffe14d');g.addColorStop(1,'#d8a800');X.fillStyle=g;rr(-42,-150,84,210,22);X.fill();X.fillStyle='#2a7a2a';rr(-14,-185,28,40,8);X.fill();X.fillStyle='#fff';rr(-32,-80,64,70,10);X.fill();txt('VASE',0,-44,18,'#c41f1f','center',900);X.restore();}
function carShampoo(x,y,sc,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);const g=X.createLinearGradient(-45,0,45,0);g.addColorStop(0,'#1aa596');g.addColorStop(.5,'#3ff0dc');g.addColorStop(1,'#14907f');X.fillStyle=g;rr(-46,-160,92,220,18);X.fill();X.fillStyle='#1b2533';rr(-18,-196,36,40,8);X.fill();X.fillStyle='#fff';rr(-36,-96,72,84,10);X.fill();txt('ȘAMPON',0,-66,15,'#1b2533','center',900);txt('AUTO',0,-42,17,'#1b2533','center',900);X.restore();}
function bucketFoam(x,y,sc,amt,t){bucket(x,y,sc);X.save();X.translate(x,y);X.scale(sc,sc);const R=rnd(4);for(let i=0;i<26;i++){X.fillStyle='rgba(255,255,255,.95)';circ(-100+R()*200,-262-R()*40*amt+Math.sin(t*3+i)*3,(14+R()*16)*amt);X.fill();}X.restore();}
// d0 — hook: in boxa, omul toarna detergent de vase in galeata langa masina
S.d0=(t,d)=>{const G=1300,k=eio(prog(t,0,d));cam(lerp(520,600,k),lerp(1360,1400,k),lerp(1.3,1.55,k),()=>{bayInterior(t,G);boothPanel(SR-240,G-760,t,'PROGRAM',0);bayCar(-120,1630,210,t,{col:'#c23a42',wet:.6});
  bucketFoam(760,1690,.42,eo(prog(t,.4,d)),t);personD(950,1740,.8,{t,face:-1,arm:-1.1,hold:(hx,hy)=>dishSoap(hx-30,hy+40,.75,-2.2)});
  const R=rnd(3);for(let i=0;i<8;i++){const ph=(t*2+i/8)%1;X.fillStyle='rgba(255,225,60,.9)';circ(lerp(830,770,ph),lerp(1410,1560,ph),6);X.fill();}});
 grade(false);stamp('DETERGENT DE VASE?',W/2,560,.5,t,'#ffcf33',44);};
// d1 — bucatarie: detergentul scoate grasimea de pe farfurie
S.d1=(t,d)=>{const G=1180;cam(540,1060,1.12,()=>{kitchenSink(t,G);X.save();X.translate(540,G-40);X.scale(1,.42);X.fillStyle='#f7f7f4';circ(0,0,230);X.fill();X.fillStyle='#e4e4de';circ(0,0,150);X.fill();
  const gone=eo(prog(t,.6,d-.4));const R=rnd(6);for(let i=0;i<22;i++){const a=R()*6.28,r=40+R()*170;X.fillStyle=`rgba(205,150,40,${.7*(1-gone)})`;circ(Math.cos(a)*r*(1+gone*.6),Math.sin(a)*r*(1+gone*.6),10+R()*14);X.fill();}X.restore();
  dishSoap(720,G-280,.9,-.9);for(let i=0;i<5;i++){const ph=(t*1.5+i/5)%1;X.fillStyle='rgba(255,225,60,.9)';circ(lerp(640,560,ph),lerp(G-330,G-60,ph),7);X.fill();}
  X.save();X.globalAlpha=.9;for(let i=0;i<20;i++){const R2=rnd(i+3);X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=2;circ(400+R2()*300,G-70+R2()*40-((t*.6+R2())%1)*60,6+R2()*10);X.stroke();}X.restore();});
 popLabel('SCOATE GRĂSIMEA',W/2,1600,MARK.grasimea??2.1,42,'#ffcf33',P.ink,t);};
// d2 — pe masina face la fel: zoom din usa in sectiune, ceara (auriu) dizolvata
S.d2=(t,d)=>{const G=1300,zm=eio(prog(t,.4,1.5));
 if(zm<1){cam(lerp(520,330,zm),lerp(1360,1460,zm),lerp(1.3,4.2,zm),()=>{bayInterior(t,G);bayCar(-120,1630,210,t,{col:'#c23a42'});bodyClip(-120,1630,210);richFoam(0,1350,700,260,t,.35,6);X.restore();mitt(330+Math.sin(t*4)*60,1460,.9,.2,'#2fe3cf',0);});return;}
 const y0=1060;lensBegin(t,DEC23,y0);paintStack(y0,{paint:'#9a1c24'});
 const strip=eo(prog(t,MARK.ceara??2.5,(MARK.ceara??2.5)+1.6));waxLayer(SL,y0,SWD*(1-strip),36,1);if(strip<1)txt('CEARĂ',SL+60,y0-18,22,'#5a3c00','left',900);
 const R=rnd(13);for(let i=0;i<30;i++){const x=SL+R()*SWD,ph=(t*.8+R())%1;X.fillStyle='rgba(255,230,80,.85)';circ(x,lerp(y0-500,y0-40,ph),8);X.fill();X.strokeStyle='rgba(255,230,80,.6)';X.lineWidth=3;X.beginPath();X.moveTo(x,lerp(y0-500,y0-40,ph));X.lineTo(x+12,lerp(y0-500,y0-40,ph)-18);X.stroke();}
 for(let i=0;i<12;i++){const x=SL+SWD*(1-strip)+R()*SWD*strip,ph=prog(t,MARK.ceara??2.5,d);X.fillStyle=`rgba(255,205,90,${.8*(1-ph)})`;circ(x,y0-20-ph*400*R(),10);X.fill();}
 lensEnd([420,1650]);popLabel('CEARA = PROTECȚIA',W/2,560,(MARK.ceara??2.5)-.3,40,'#ffcf33',P.ink,t);popLabel('DETERGENTUL O SCOATE',W/2,1660,MARK.protectie??2.5,38,P.red,P.white,t);};
// d3 — dupa cateva spalari: trei momente pe aceeasi capota, apa nu mai face picaturi
S.d3=(t,d)=>{const G=1250;bayInterior(t,G);X.save();X.globalAlpha=.25;X.fillStyle='#0b1118';X.fillRect(SL,ST,SWD,SHT);X.restore();
 [['SPĂLAREA 1',1,.2],['SPĂLAREA 3',.45,.9],['SPĂLAREA 5',0,1.6]].forEach(([lab,wx,at],i)=>{const a=popA(t,at);if(a<=0)return;const cy=700+i*340;X.save();X.translate(540,cy);X.scale(a,a);
  X.save();X.beginPath();rr(-430,-130,860,260,26);X.clip();let g=X.createLinearGradient(0,-130,0,130);g.addColorStop(0,lighten('#c23a42',.12*wx));g.addColorStop(1,'#7e161d');X.fillStyle=g;X.fillRect(-430,-130,860,260);
  if(wx>0)beads(-410,-110,820,220,Math.round(40*wx)+6,t,i+3,1,1);else sheetFilm(-430,-40,860,120,1);
  if(wx<.5){X.fillStyle=`rgba(255,255,255,${.12*(1-wx)})`;X.fillRect(-430,-130,860,260);}X.restore();
  X.strokeStyle='rgba(255,255,255,.25)';X.lineWidth=4;rr(-430,-130,860,260,26);X.stroke();txt(lab,-400,-96,24,'#fff','left',900);X.restore();});
 popLabel('FĂRĂ PROTECȚIE',W/2,1660,2.2,44,P.red,P.white,t);};
// d4 — corect: sampon auto in galeata, in boxa
S.d4=(t,d)=>{const G=1300;cam(560,1380,1.42,()=>{bayInterior(t,G);bayCar(-160,1630,210,t,{col:'#c23a42'});bucketFoam(760,1690,.42,eo(prog(t,1,d)),t);bucket(640,1690,.36,{col:'#c23a42'});
  personD(960,1740,.8,{t,face:-1,arm:-1.1,hold:(hx,hy)=>carShampoo(hx-30,hy+40,.7,-2.2)});for(let i=0;i<6;i++){const ph=(t*2+i/6)%1;X.fillStyle='rgba(63,240,220,.9)';circ(lerp(830,770,ph),lerp(1410,1560,ph),6);X.fill();}});
 popLabel('ȘAMPON AUTO',W/2,560,MARK.special??2.8,46,P.acc,P.ink,t);popCheck(W/2+240,560,30,(MARK.special??2.8)+.3,t);popLabel('BLÂND CU VOPSEAUA',W/2,1680,MARK.bland??4.4,38,P.white,P.ink,t);};
// d5 — sectiune: murdaria pleaca, ceara ramane; apoi manusa aluneca pe usa
S.d5=(t,d)=>{const sp=3.2;
 if(t<sp){const y0=1060;lensBegin(t,DEC23,y0);paintStack(y0,{paint:'#9a1c24'});waxLayer(SL,y0,SWD,36,1);txt('CEARĂ',SL+60,y0-18,22,'#5a3c00','left',900);
  const R=rnd(19);for(let i=0;i<18;i++){const lift=eo(prog(t,.3+R()*.6,1.6+R()*.6));grain(SL+50+i*((SWD-100)/18),lerp(y0-46,y0-420-R()*200,lift),14+R()*10,R()*3);}
  for(let i=0;i<40;i++){const bx=SL+R()*SWD,by=y0-80-R()*600;X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=2;circ(bx,by+Math.sin(t*2+i)*8,10+R()*24);X.stroke();}
  lensEnd([420,1650]);popLabel('MURDĂRIA PLEACĂ',W/2,560,.4,40,P.white,P.ink,t);popLabel('CEARA RĂMÂNE',W/2,1660,MARK.protectie??2.5,40,'#ffcf33',P.ink,t);return;}
 const G=1300;cam(400,1450,2.1,()=>{bayInterior(t,G);bayCar(-120,1630,210,t,{col:'#c23a42'});bodyClip(-120,1630,210);richFoam(0,1340,800,280,t,.35,8);X.restore();
  const x=lerp(180,620,((t-sp)*.5)%1);mitt(x,1460,1.0,.15,'#2fe3cf',0);X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=4;for(let i=0;i<4;i++){X.beginPath();X.moveTo(x-120-i*30,1440+i*12);X.lineTo(x-80-i*30,1440+i*12);X.stroke();}});
 popLabel('MĂNUȘA ALUNECĂ',W/2,560,(MARK.alunece??4.2),42,P.acc,P.ink,t);};
// d6 — doza de pe eticheta: capacul dozator deasupra galetii; prea mult = X
S.d6=(t,d)=>{const G=1300;cam(700,1450,1.9,()=>{bayInterior(t,G);bayCar(-160,1630,210,t,{col:'#c23a42'});bucketFoam(760,1690,.5,1,t);
  carShampoo(900,1520,.65,-.4);X.save();X.translate(760,1420);X.fillStyle='rgba(63,240,220,.85)';rr(-40,-50,80,70,10);X.fill();X.strokeStyle='#fff';X.lineWidth=3;rr(-40,-50,80,70,10);X.stroke();X.strokeStyle='#1b2533';X.beginPath();X.moveTo(-40,-20);X.lineTo(40,-20);X.stroke();X.restore();});
 popLabel('DOZA DE PE ETICHETĂ',W/2,560,MARK.doza??.5,40,P.white,P.ink,t);popCheck(W/2+290,560,28,(MARK.doza??.5)+.3,t);
 popLabel('MAI MULT NU AJUTĂ',W/2,1680,MARK.mult??2.7,38,P.red,P.white,t);popCross(W/2+280,1680,28,(MARK.mult??2.7)+.3,t);};
