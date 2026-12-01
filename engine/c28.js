// CLIP 28 v2 — mirosul din mașină, pe mașina în secțiune
const GREEN='rgba(140,170,60,A)',PINK='rgba(255,140,190,A)',BLUE='rgba(150,210,255,A)';
function zin(t,a,b,z1){return lerp(1,z1,eio(prog(t,a,b)));}
S.m0=(t,d)=>{daySky(1000);X.fillStyle='#8a929c';X.fillRect(SL,1000,SWD,SB-1000);X.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<8;i++){const x=((i*260+t*500)%2200+2200)%2200-400;X.fillRect(x,1560,140,12);}cabinCut(t,{spin:1});ventFlow(t,GREEN,10);stink(600,1010,t,'rgba(140,170,60,',3,.45);
 const q=popA(t,d*.45);if(q>.02){X.save();X.translate(860,640);X.scale(q,q);circ(0,0,64);X.fillStyle=P.acc;X.fill();txt('?',0,6,84,P.ink,'center',900);X.restore();}};
S.m1=(t,d)=>{parkingLot(t,1000);const z=zin(t,0,d*.35,2.4);zoomOn(lerp(560,500,z/2.4),lerp(1000,1110,z/2.4),z,()=>{cabinCut(t,{});ventFreshener(472,1172,.14,t);ventFlow(t,GREEN,10);
  for(let i=0;i<6;i++){const ph=(t*.6+i/6)%1;X.fillStyle=`rgba(255,140,190,${.35*(1-ph)})`;circ(lerp(475,580,ph),lerp(1150,1050,ph),10+ph*22);X.fill();}});
 popLabel('ODORIZANTUL',W/2,560,.2,44,'#ff7aa8',P.ink,t);popLabel('NU SCOATE MIROSUL',W/2,1500,MARK.scoate??d*.4,40,P.red,P.white,t);popLabel('DOAR ÎL ACOPERĂ',W/2,1680,MARK.acopera??d*.7,42,'#ff7aa8',P.ink,t);};
S.m2=(t,d)=>{gasStation(t,1000);const z=zin(t,MARK.piesa??d*.4,(MARK.piesa??d*.4)+1.4,3.2);const wet=eo(prog(t,MARK.apa??d*.75,d));
 zoomOn(lerp(560,405,(z-1)/2.2),lerp(1000,1235,(z-1)/2.2),z,()=>{cabinCut(t,{evWet:wet});ventFlow(t,BLUE,8);if(wet>.3){for(let i=0;i<4;i++){const ph=(t*1.2+i/4)%1;X.fillStyle='rgba(150,210,250,.9)';circ(370+i*8,lerp(1262,1288,ph),2.2);X.fill();}}});
 popLabel('AERUL CONDIȚIONAT',W/2,560,MARK.aerul??.2,44,'#3fb8e6',P.ink,t);popLabel('PIESĂ DIN SPATELE BORDULUI',W/2,1500,MARK.piesa??d*.4,36,'#1e2a38',P.white,t);popLabel('SE STRÂNGE APĂ',W/2,1680,MARK.apa??d*.75,42,P.acc,P.ink,t);};
S.m3=(t,d)=>{dayStreet(t,1000);const mold=eo(prog(t,MARK.mucegai??d*.35,d*.8));const late=t>(MARK.vent3??d*.7);
 const z=late?lerp(3.2,1.9,eio(prog(t,MARK.vent3??d*.7,(MARK.vent3??d*.7)+1))):3.2;const fx=late?lerp(405,520,eio(prog(t,MARK.vent3??d*.7,(MARK.vent3??d*.7)+1))):405,fy=late?lerp(1235,1120,eio(prog(t,MARK.vent3??d*.7,(MARK.vent3??d*.7)+1))):1235;
 zoomOn(fx,fy,z,()=>{cabinCut(t,{evWet:1,mold});if(late){ventFlow(t,GREEN,12);stink(600,1010,t,'rgba(140,170,60,',3,.35);}});
 popLabel('NU SE SCURGE, NU SE USUCĂ',W/2,560,.15,38,'#1e2a38',P.white,t);popLabel('MUCEGAI ȘI BACTERII',W/2,1500,MARK.mucegai??d*.35,40,'#4a6a3a',P.white,t);popLabel('VENTILATORUL SUFLĂ MIROSUL',W/2,1680,MARK.vent3??d*.7,36,P.red,P.white,t);};
S.m4=(t,d)=>{dayStreet(t,1000);const dirt=eo(prog(t,MARK.praf??d*.6,d*.85));const z=zin(t,0,d*.3,2.6);
 zoomOn(lerp(560,380,(z-1)/1.6),lerp(1000,1170,(z-1)/1.6),z,()=>{cabinCut(t,{fdirt:dirt});cowlFlow(t,8);});
 const out=popA(t,MARK.praf??d*.6);if(out>.02){X.save();X.translate(800,1180);X.scale(out,out);cabinFilter(0,0,.75,dirt,-.1);X.restore();X.save();X.globalAlpha=cl(out);X.strokeStyle=P.acc;X.lineWidth=4;X.setLineDash([12,10]);X.beginPath();X.moveTo(540,1000);X.lineTo(700,1110);X.stroke();X.setLineDash([]);X.restore();if(t>(MARK.miroasa??d*.85))stink(800,1100,t,'rgba(140,170,60,',3,.6);}
 popLabel('FILTRUL DE HABITACLU',W/2,560,MARK.filtrul??.1,44,P.acc,P.ink,t);popLabel('PE AICI INTRĂ AERUL',W/2,720,MARK.intra??d*.3,32,'#1e2a38',P.white,t);popLabel('PRAF + UMEZEALĂ',W/2,1680,MARK.praf??d*.6,42,'#6a5a3a',P.white,t);};
S.m5=(t,d)=>{parkNight(t,1000);snowfall(t,30,3,.5);const z=zin(t,0,d*.4,2.6);
 zoomOn(lerp(560,500,(z-1)/1.6),lerp(1000,1320,(z-1)/1.6),z,()=>{cabinCut(t,{wet:1});for(let i=0;i<5;i++){const ph=(t*1.2+i/5)%1;X.fillStyle='rgba(170,215,245,.9)';circ(440+i*20,lerp(1330,1362,ph),3);X.fill();}stink(480,1340,t,'rgba(140,170,60,',3,.25);});
 popLabel('COVORAȘE UDE',W/2,1680,.2,46,'#3fb8e6',P.ink,t);};
S.m6=(t,d)=>{garage(t);const sw=eo(prog(t,.2,d*.45)),dry=eo(prog(t,MARK.usuca??d*.55,d*.95));
 X.save();X.translate(-40,260);X.scale(.78,.78);cabinCut(t,{fdirt:0,wet:0});X.restore();
 personD(560,1700,.62,{t,face:-1,arm:-1.3,hold:(hx,hy)=>cabinFilter(hx,hy+20,.25,0,0)});cabinFilter(lerp(380,700,sw),lerp(1240,1650,sw),.25,1,lerp(0,.6,sw));if(sw>.95)check(700,1560,26);
 X.save();X.translate(930,1460);X.rotate(-.12);matWet(-90,-260,170,250,1-dry,t);X.restore();X.save();X.translate(1010,1470);X.rotate(.1);matWet(-60,-250,140,240,1-dry,t);X.restore();
 popLabel('SCHIMBI FILTRUL',W/2,560,MARK.schimba??.1,42,P.acc,P.ink,t);popLabel('USUCI BINE COVORAȘELE',W/2,1680,MARK.usuca??d*.55,40,P.acc,P.ink,t);popCheck(960,1250,36,d*.85,t);};
S.m7=(t,d)=>{daySky(1000);X.fillStyle='#8a929c';X.fillRect(SL,1000,SWD,SB-1000);X.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<8;i++){const x=((i*260+t*500)%2200+2200)%2200-400;X.fillRect(x,1540,140,12);}
 const off=t>(MARK.opreste??d*.3);const dryF=eo(prog(t,MARK.usuce??d*.8,d));
 X.save();X.translate(0,60);cabinCut(t,{spin:1,evWet:1-dryF});ventFlow(t,'rgba(230,235,240,A)',8);X.restore();
 X.save();X.strokeStyle=P.acc;X.lineWidth=5;X.setLineDash([12,10]);X.beginPath();X.moveTo(540,790);X.lineTo(470,1200);X.stroke();X.setLineDash([]);X.restore();X.save();X.translate(540,700);X.scale(.75,.75);climatePanel(0,0,1,{ac:!off,defrost:false,recirc:false,temp:.5});X.restore();if(off){X.save();X.globalAlpha=cl(popA(t,MARK.opreste??d*.3));cross(390,620,30);X.restore();}
 const fo=popA(t,MARK.vent7??d*.55);if(fo>.02){label('VENTILATOR PORNIT',W/2,880,32,cl(fo),P.grn,P.ink);}
 popLabel('CU CÂTEVA MINUTE ÎNAINTE SĂ AJUNGI',W/2,540,.1,34,'#1e2a38',P.white,t);popLabel('PIESA SE USUCĂ',W/2,1690,MARK.usuce??d*.8,40,P.acc,P.ink,t);};
S.m8=(t,d)=>{garage(t);X.save();X.translate(150,200);X.scale(.82,.82);cabinCut(t,{mold:1-eo(prog(t,d*.4,d)),evWet:.5});X.restore();
 personD(110,1720,.72,{t,face:1,arm:-1.4,hold:(hx,hy)=>{sprayBottle(hx,hy+20,.5,'#3fb8e6','AC',0);}});sprayCone(255,1365,-.58,t,260,'rgba(160,220,255,',26);
 popLabel('MIROSUL RĂMÂNE?',W/2,560,.1,44,P.red,P.white,t);popLabel('CURĂȚARE LA SERVICE',W/2,1690,MARK.service??d*.4,42,P.acc,P.ink,t);};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-210,10);X.fillStyle='#1d2b3a';rr(-90,-60,180,120,24);X.fill();spotRings(-80,-50,160,100,7,1,3,.8);X.restore();txt('PETE ALBE DUPĂ SPĂLAT',90,5,40,'#fff','center',900);};
