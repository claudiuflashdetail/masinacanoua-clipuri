// Clip 29, scenele 4–8 — totul la spălătoria self-service (afară la soare, în boxă, la umbră lângă ea)
// a4 — cu cat e mai cald: masina uda afara la soare, picaturile se usuca repede si lasa cercuri
S.a4=(t,d)=>{const G=1180;cam(520,1300,1.35,()=>{selfWashExterior(t,G);sunFlare(SR-150,ST+300,t,1);heatShimmer(G-200,G+300,t);
  sunCar(-80,1600,210,t,{col:'#1f5fbf',spots:eo(prog(t,MARK.repede??2.2,d)),n:70});
  const R=rnd(7),ev=prog(t,.5,MARK.repede??2.2);for(let i=0;i<30;i++){const x=40+R()*800,y=1340+R()*200;X.fillStyle=`rgba(220,240,255,${.85*(1-ev)})`;X.beginPath();X.ellipse(x,y,9*(1-ev*.7),6*(1-ev*.7),0,0,7);X.fill();}
  vaporWisps(420,1330,700,t,cl(ev*2)*(1-ev*.4));
  X.save();X.translate(960,1350);thermo(0,0,lerp(.4,.95,eo(prog(t,0,d))),'#e5484d');X.restore();});
 popLabel('SE USUCĂ REPEDE',W/2,560,MARK.repede??2.2,42,'#ffcf6b',P.ink,t);popLabel('SE PRIND DE LAC',W/2,1680,MARK.prind??2.9,40,P.white,P.ink,t);};
// a5 — cadru larg la spalatorie: o masina lasata la soare sa se usuce singura (X) si una in boxa (V)
S.a5=(t,d)=>{const G=1260;let g=X.createLinearGradient(0,ST,0,G);g.addColorStop(0,'#4f8fd6');g.addColorStop(1,'#cfe6fb');X.fillStyle=g;X.fillRect(SL,ST,SWD,G-ST);sunBig(SR-150,ST+260,70,t);
 X.fillStyle='#1b2130';X.fillRect(SL+500,G-620,SWD-500,620);X.fillStyle='#262e40';X.fillRect(SL+460,G-680,SWD-460,70);X.fillStyle='#ffcc33';X.fillRect(SL+460,G-610,SWD-460,12);
 X.save();X.shadowColor='#2fe3cf';X.shadowBlur=24;txt('SELF SERVICE',SL+500+(SWD-500)/2,G-645,34,'#bff9f2','center',900);X.restore();
 X.fillStyle='#2a4a6a';X.fillRect(SL+540,G-580,SWD-580,580);lightCone(SL+500+(SWD-500)/2,G-570,60,420,560,'rgba(190,230,255,',.8);
 g=X.createLinearGradient(0,G,0,SB);g.addColorStop(0,'#8a929c');g.addColorStop(1,'#5a626c');X.fillStyle=g;X.fillRect(SL,G,SWD,SB-G);X.fillStyle='rgba(0,0,0,.22)';X.fillRect(SL+460,G,SWD-460,60);
 const dry=eo(prog(t,MARK.singura??2.9,d));sunCar(-140,1560,120,t,{col:'#1f5fbf',spots:dry,n:40});X.save();X.globalAlpha=1-dry;beads(-80,1440,480,80,20,t,3,.7,1);X.restore();
 bayCar(560,1500,100,t,{col:'#1f5fbf'});personD(1000,1560,.5,{t,face:-1,arm:-.9,hold:(hx,hy)=>plushTowel(hx-20,hy+10,.3,.3,'#2fa8e3')});
 popLabel('SINGURĂ, LA SOARE',230,1640,MARK.singura??2.9,30,'#ffcf6b',P.ink,t);popCross(230,1725,26,(MARK.singura??2.9)+.3,t);
 popLabel('ÎN BOXĂ, LA UMBRĂ',780,1640,MARK.soare??4.3,30,P.white,P.ink,t);popCheck(780,1725,26,(MARK.soare??4.3)+.2,t);};
// a6 — imediat dupa clatire, bucata cu bucata: vedere de sus, panourile se usuca pe rand
S.a6=(t,d)=>{let g=X.createLinearGradient(0,ST,0,SB);g.addColorStop(0,'#48566a');g.addColorStop(1,'#2a3442');X.fillStyle=g;X.fillRect(SL,ST,SWD,SHT);X.fillStyle='#ffcc33';X.fillRect(SL+40,ST,12,SHT);X.fillRect(SR-52,ST,12,SHT);lightCone(540,ST,900,900,SHT,'rgba(190,230,255,',.3);
 carTop(540,1040,230,{rot:Math.PI/2});const panels=[[540,700,'CAPOTĂ'],[540,960,'PLAFON'],[540,1300,'PORTBAGAJ']];const k=prog(t,.3,d-.2)*3;
 panels.forEach(([x,y,lab],i)=>{const dryk=cl(k-i);X.save();X.globalAlpha=.55*(1-dryk);beads(x-180,y-110,360,220,26,t,i+4,.8,1);X.restore();if(dryk>=1){X.fillStyle='rgba(47,227,207,.18)';rr(x-190,y-120,380,240,20);X.fill();}});
 const ci=Math.min(2,Math.floor(k));const [tx,ty]=panels[ci];plushTowel(tx+Math.sin(t*5)*60,ty,.6,0,'#2fa8e3');
 popLabel('IMEDIAT DUPĂ CLĂTIRE',W/2,500,.3,36,P.white,P.ink,t);popLabel('BUCATĂ CU BUCATĂ',W/2,1660,MARK.bucata??2,42,P.acc,P.ink,t);};
// a7 — la final, programul cu apa demineralizata: panoul boxei, apoi clatirea, apoi lupa pe apa fara minerale
S.a7=(t,d)=>{const G=1300,p1=MARK.demineralizata??3.2;
 if(t<p1+.4){cam(lerp(760,700,eo(prog(t,0,p1))),lerp(1080,1000,eo(prog(t,0,p1))),lerp(1.5,2.4,eo(prog(t,0,p1))),()=>{bayInterior(t,G);bayCar(-160,1630,210,t,{col:'#1f5fbf',wet:1});selfServiceBoard(820,1050,.75,t>(MARK.final??1.2)?4:0,t);});
  popLabel('LA FINAL',W/2,560,MARK.final??1.2,44,P.white,P.ink,t);return;}
 const tt=t-p1-.4;if(tt<2.2){cam(560,1350,1.3,()=>{bayInterior(t,G);bayCar(-120,1630,210,t,{col:'#1f5fbf',wet:1});personD(990,1740,.8,{t,face:-1,arm:-1.3});lanceGun(890,1215,2.65,1);richSpray(690,1320,420+Math.sin(t*2)*90,1460,t,5,1.2);});
  popLabel('APĂ DEMINERALIZATĂ',W/2,560,0,40,'#3fb8e6',P.ink,t+3);return;}
 let g=X.createRadialGradient(540,900,50,540,900,700);g.addColorStop(0,'rgba(80,150,220,1)');g.addColorStop(1,'rgba(20,60,110,1)');X.fillStyle=g;X.fillRect(SL,ST,SWD,SHT);
 const R=rnd(5);for(let i=0;i<34;i++){const px=SL+((R()*SWD+t*60*(R()+.3))%SWD),py=ST+250+R()*1350+Math.sin(t*2+i)*20;h2o(px,py,1.3+R(),t+i,.85);}
 stamp('FĂRĂ CALCIU, FĂRĂ MAGNEZIU',W/2,900,p1+2.8,t,P.acc,34);popLabel('NU LASĂ PETE',W/2,1660,MARK.pete??7.5,44,P.white,P.ink,t);popCheck(W/2+220,1660,30,(MARK.pete??7.5)+.3,t);};
// a8 — petele proaspete pleaca cu apa si laveta moale, la umbra langa boxa
S.a8=(t,d)=>{const G=1300;cam(360,1470,2.3,()=>{bayInterior(t,G);bayCar(-120,1630,210,t,{col:'#1f5fbf',spots:1,n:60});
  const k=eo(prog(t,.5,d-.3));X.save();X.beginPath();X.rect(-200,1200,280+560*k,500);X.clip();glossCar(-120,1630,210,t,{col:'#1f5fbf',env:KIT.env,rim:KIT.rim});X.restore();
  microfiber(80+560*k,1460,.55,Math.sin(t*6)*.15,'#2fe3cf');for(let i=0;i<5;i++){X.fillStyle='rgba(200,235,255,.8)';circ(60+560*k+i*14,1420+((t*80+i*30)%120),4);X.fill();}});
 popLabel('APĂ + LAVETĂ MOALE',W/2,560,MARK.apa??1.6,40,P.white,P.ink,t);popCheck(W/2+270,560,28,(MARK.apa??1.6)+.4,t);};
