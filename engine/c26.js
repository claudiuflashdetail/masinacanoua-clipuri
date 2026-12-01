// CLIP 26 — punctele portocalii (fier ruginit)
S.p0=(t,d)=>{ // supermarket parking: white car covered in orange dots, owner puzzled
 const G=1240;parkingLot(t,G);
 speckledCar(80,1640,200,t,eo(prog(t,0,d*.6)));
 personD(990,1700,.78,{t,face:-1,arm:.1});
 const m=popA(t,d*.35);if(m>0){X.save();X.globalAlpha=cl(m);X.strokeStyle=P.acc;X.lineWidth=5;X.setLineDash([12,10]);X.beginPath();X.moveTo(560,1010);X.lineTo(520,1440);X.stroke();X.setLineDash([]);X.restore();X.save();X.translate(560,820);X.scale(m,m);magnifier(0,0,190,()=>{X.fillStyle='#f1f3f5';X.fillRect(-190,-190,380,380);ironDots(-180,-180,360,360,70,4,1,2.4);});X.restore();}
 const q=popA(t,d*.6);if(q>0){X.save();X.translate(880,1000);X.scale(q,q);circ(0,0,62);X.fillStyle=P.acc;X.fill();txt('?',0,6,84,P.ink,'center',900);X.restore();}
};
S.p1=(t,d)=>{ // zoom into the white door in the parking lot; flakes land and rust
 parkingLot(t,1240);X.save();X.translate(-140,1700);X.scale(1.25,1.25);carD(0,0,200,{col:'#f1f3f5',t});X.restore();
 X.save();X.translate(540,880);magnifier(0,0,330,()=>{X.fillStyle='#eef1f4';X.fillRect(-330,-330,660,660);
  const R=rnd(21);const rust=eo(prog(t,d*.45,d*.95));for(let i=0;i<22;i++){const tx=-280+R()*560,ty=-280+R()*560,land=prog(t,i*.06,i*.06+.5);const y=lerp(-420,ty,eo(land));const col=rust>0&&land>=1?lerpCol('#8d949c','#c0582c',rust):'#8d949c';metalFlake(tx,y,13+R()*9,R()*6,col);if(land>=1&&rust>.3){X.fillStyle=`rgba(200,110,50,${.35*rust})`;circ(tx+4,ty+8,20);X.fill();}}});X.restore();
 X.save();X.strokeStyle=P.acc;X.lineWidth=5;X.setLineDash([12,10]);X.beginPath();X.moveTo(540,1210);X.lineTo(560,1420);X.stroke();X.setLineDash([]);X.restore();
 popLabel('BUCĂȚELE DE FIER',W/2,500,MARK.fier??d*.25,44,'#5d646c',P.white,t);
 popLabel('AU RUGINIT',W/2,1690,MARK.ruginit??d*.7,48,P.rust2,P.white,t);
};
S.p2=(t,d)=>{ // on the road: x-ray of the front wheel, brake throwing metal dust onto the car
 const G=1100;daySky(G);X.fillStyle='#8a929c';X.fillRect(SL,G,SWD,SB-G);X.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<8;i++){const x=((i*260+t*600)%2200+2200)%2200-400;X.fillRect(x,G+420,140,12);}
 X.save();X.translate(-760,1640);X.scale(1.9,1.9);carD(0,0,200,{col:'#f1f3f5',t,spin:1});X.restore();
 const wx=-760+3.78*380,wy=1640-0.33*380;X.save();circ(wx,wy,150);X.clip();X.fillStyle='#0d1117';X.fillRect(wx-160,wy-160,320,320);brakeClose(wx,wy,120,t,eo(prog(t,MARK.franezi??d*.2,d*.6)));X.restore();X.strokeStyle=P.acc;X.lineWidth=6;X.setLineDash([12,8]);circ(wx,wy,150);X.stroke();X.setLineDash([]);
 const R=rnd(31);for(let i=0;i<60;i++){const ph=(t*.9+R())%1;X.globalAlpha=(1-ph)*.9;metalFlake(lerp(wx-60,wx-700,ph)+R()*60,lerp(wy-40,wy-260,ph)+R()*80,4+R()*4,R()*6+t*3,i%3?'#7d848c':'#c0582c');}X.globalAlpha=1;
 popLabel('PLĂCUȚE + DISC',W/2,560,MARK.placute??d*.35,40,'#1e2a38',P.white,t);
 popLabel('PRAF DE METAL PE MAȘINĂ',W/2,1700,MARK.praf??d*.7,42,P.rust2,P.white,t);
};
S.p3=(t,d)=>{ // railway + construction site
 const G=1180;railScene(t,G);crane(880,G-10,620,t);dustCloud(860,G-40,140,t);dustCloud(300,G+120,160,t,'rgba(140,100,70,',9);
 popLabel('CALEA FERATĂ',300,1560,MARK.ferata??d*.3,40,'#7a3d2a',P.white,t);
 popLabel('ȘANTIERE',800,1660,MARK.santiere??d*.6,40,'#c9a227',P.ink,t);
};
S.p4=(t,d)=>{ // two cars parked at the curb, one magnifier on each door
 const G=1160;dayStreet(t,G);X.fillStyle='#b9c0c8';X.fillRect(SL,1610,SWD,24);
 X.save();X.translate(20,1610);X.scale(.98,.98);speckledCar(0,0,105,t,1);X.restore();
 X.save();X.translate(555,1610);carD(0,0,105,{col:'#1f232a',t});X.restore();
 const mg=(cx,cy,bx,by,col,at)=>{const a=popA(t,at);if(a<=.02)return;X.save();X.globalAlpha=cl(a);X.strokeStyle=P.acc;X.lineWidth=5;X.setLineDash([12,10]);X.beginPath();X.moveTo(cx,cy+170);X.lineTo(bx,by);X.stroke();X.setLineDash([]);X.restore();
  X.save();X.translate(cx,cy);X.scale(a,a);magnifier(0,0,170,()=>{X.fillStyle=col;X.fillRect(-170,-170,340,340);ironDots(-160,-160,320,320,45,6,1,1.6);});X.restore();};
 mg(270,1000,260,1500,'#f1f3f5',MARK.vad??d*.15);mg(810,1000,800,1500,'#1f232a',MARK.toate??d*.5);
 popLabel('PE ALBĂ SE VĂD',270,1240,MARK.vad??d*.15,32,P.rust2,P.white,t);popLabel('PE ÎNCHISĂ NU SE VĂD',810,1240,MARK.toate??d*.5,30,'#1e2a38',P.white,t);
 popLabel('DAR LE AU TOATE MAȘINILE',W/2,1720,MARK.toate??d*.55,38,P.acc,P.ink,t);};
S.p5=(t,d)=>{if(carIntro(t,'#eef1f4'))return; // cross-section: particles embedded in clear coat, shampoo mitt passes, they stay
 bgGrad('#101820','#19232f');const tops=paintSection(SL,1200,SWD,{col:'#eef1f4'});
 const R=rnd(14);for(let i=0;i<12;i++){const x=SL+120+i*((SWD-240)/11)+R()*20;X.save();X.translate(x,tops[0]+18);metalFlake(0,0,22,R()*3,'#c0582c');X.restore();}
 const mx=lerp(-200,1200,prog(t,d*.1,d*.7));mitt(mx,tops[0]-90,1,0,'#2fe3cf');foam(mx-120,tops[0]-140,240,60,1,4);
 popLabel('ȘAMPONUL NU LE SCOATE',W/2,620,MARK.sampon??.1,44,P.red,P.white,t);popCross(W/2,800,50,MARK.sampon??.3,t);
 popLabel('ÎNFIPTE ÎN LAC',W/2,1660,MARK.infipte??d*.45,44,P.acc,P.ink,t);
};
S.p6=(t,d)=>{ // in the self-service bay: spray iron remover on the washed car
 const G=1080;washBay2(t);
 const s=230,x=-380,y=1640;carD(x,y,s,{col:'#f1f3f5',t});
 X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();ironDots(SL,y-1.3*s,SWD,1.0*s,260,12,1-prog(t,MARK.mov??d*.65,d*.95)*.6,.6);
 const pf=eo(prog(t,MARK.mov??d*.65,d*.98));purpleBleed(SL+40,y-1.25*s,900,.95*s,pf,t);X.restore();
 const spr=t>=(MARK.pulverizezi??d*.2)&&t<(MARK.astepti??d*.45);
 personD(960,1720,.8,{t,face:-1,arm:-1.25,hold:(hx,hy)=>{sprayBottle(hx,hy+20,.7,'#9b59d0','FIER',0);}});
 if(spr)sprayCone(700,1270,3.3,t,360,'rgba(200,170,240,',40);
 popLabel('SOLUȚIE CARE DIZOLVĂ FIERUL',W/2,560,MARK.solutie??.1,40,'#9b59d0',P.white,t);
 const c=popA(t,MARK.astepti??d*.45);if(c>0){X.save();X.translate(170,860);X.scale(c*.9,c*.9);clockRing2(0,0,80,prog(t,MARK.astepti??d*.45,MARK.mov??d*.65),P.acc);txt('MIN',0,4,30,'#fff','center',900);X.restore();}
 popLabel('MOV = FIER',W/2,1700,MARK.mov??d*.65,46,'#7d2fb0',P.white,t);
};
S.p7=(t,d)=>{ // rinse in wash bay: purple washes off, clean white panel
 washBay2(t);const s=230,x=-380,y=1640;carD(x,y,s,{col:'#f1f3f5',t});
 const rf=eo(prog(t,0,d*.85));X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();purpleBleed(SL+40,y-1.25*s,900,.95*s,1-rf,t);X.restore();
 lance(900,1180,3.0,t,true);waterStream(860,1200,lerp(300,700,(Math.sin(t*3)+1)/2),1450,t,18);
 popLabel('CLĂTEȘTI BINE',W/2,600,.1,48,P.acc,P.ink,t);popCheck(W/2,780,46,d*.75,t);
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-210,10);X.scale(.28,.28);headlightClose(0,0,1,{yel:.9,haze:.6});X.restore();txt('FARURI ÎNGĂLBENITE',90,5,40,'#fff','center',900);};
