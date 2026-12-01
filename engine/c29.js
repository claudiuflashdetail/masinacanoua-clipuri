// CLIP 29 — petele albe după spălat (minerale)
function spottedCar(x,y,s,t,a){carD(x,y,s,{col:'#1d2430',t});X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();spotRings(x,y-1.45*s,4.8*s,1.1*s,90,a,5,s/240);X.restore();}
S.a0=(t,d)=>{const G=1160;dayStreet(t,G);spottedCar(40,1620,210,t,eo(prog(t,0,d*.6)));
 personD(1000,1700,.75,{t,face:-1,arm:.1});
 const m=popA(t,d*.4);if(m>0){X.save();X.translate(540,780);X.scale(m,m);magnifier(0,0,190,()=>{X.fillStyle='#1d2430';X.fillRect(-190,-190,380,380);spotRings(-170,-170,340,340,14,1,8,2);});X.restore();}};
S.a1=(t,d)=>{washBay2(t);spottedCar(-200,1620,220,t,1);
 const a=popA(t,.1);if(a>.02){X.save();X.translate(820,820);X.scale(a,a);sprayBottle(0,0,1.1,'#2fe3cf','ȘAMPON',0);X.restore();foam(700,620,240,90,1,5);}
 popCross(950,640,44,.4,t);popLabel('NU E DE LA ȘAMPON',W/2,600,.2,44,P.red,P.white,t);};
S.a2=(t,d)=>{const G=1160;dayStreet(t,G);X.save();X.translate(-120,1640);carD(0,0,210,{col:'#1d2430',t});X.restore();
 tap(1000,1250,.7,t,0);X.strokeStyle='#2f8f4f';X.lineWidth=12;X.beginPath();X.moveTo(1095,1250);X.quadraticCurveTo(1050,1650,880,1560);X.stroke();
 personD(900,1720,.75,{t,face:-1,arm:-1.3});waterStream(800,1330,lerp(350,700,(Math.sin(t*2)+1)/2),1350,t,16);
 const m=popA(t,MARK.minerale??d*.3);if(m>.02){X.save();X.translate(560,780);X.scale(m,m);magnifier(0,0,200,()=>{X.fillStyle='rgba(120,190,235,.9)';X.fillRect(-200,-200,400,400);const R=rnd(3);for(let i=0;i<40;i++){X.fillStyle=i%2?'#f4f6f8':'#d6e3ee';circ(-190+R()*380,-190+((R()*380+t*60)%380),6+R()*5);X.fill();}});X.restore();X.save();X.globalAlpha=cl(m);X.strokeStyle=P.acc;X.lineWidth=4;X.setLineDash([12,10]);X.beginPath();X.moveTo(640,960);X.lineTo(700,1300);X.stroke();X.setLineDash([]);X.restore();}
 popLabel('APĂ DE LA ROBINET',W/2,540,.1,40,'#1e2a38',P.white,t);mineralIcons(540,1060,MARK.calciu??d*.5,t);
 popLabel('CALCIU + MAGNEZIU',W/2,1700,MARK.calciu??d*.5,40,'#dfe6ec',P.ink,t);};
S.a3=(t,d)=>{if(carIntro(t,'#1d2430'))return;bgGrad('#0f1720','#18222e');X.fillStyle='#1d2430';X.fillRect(SL,1200,SWD,500);X.fillStyle='rgba(255,255,255,.12)';X.fillRect(SL,1200,SWD,6);
 const ev=eo(prog(t,.3,d*.75));waterDrop(540,1200,260,ev,{min:1,seed:3});
 if(ev<.95){for(let i=0;i<10;i++){const ph=(t*.9+i/10)%1;X.fillStyle=`rgba(200,230,250,${.5*(1-ph)})`;circ(380+i*34,1000-ph*400,10+ph*16);X.fill();}}
 popLabel('APA PLEACĂ',W/2,600,MARK.pleaca??d*.25,44,'#3fb8e6',P.ink,t);popLabel('MINERALELE RĂMÂN',W/2,1380,MARK.raman??d*.6,44,P.white,P.ink,t);
 const c=popA(t,MARK.raman??d*.6);if(c>0){X.save();X.translate(540,900);X.scale(c,c);circ(0,0,190);X.fillStyle='#1d2430';X.fill();X.strokeStyle='#e9eef3';X.lineWidth=8;circ(0,0,190);X.stroke();X.strokeStyle='rgba(245,248,250,.95)';X.lineWidth=14;X.beginPath();X.ellipse(0,0,120,104,.3,0,7);X.stroke();const R=rnd(6);for(let i=0;i<40;i++){const a=R()*6.28;X.fillStyle='#f4f6f8';circ(Math.cos(a)*(105+R()*20),Math.sin(a)*(90+R()*18),3+R()*4);X.fill();}X.restore();label('VĂZUT DE SUS',540,1120,28,cl(c),'#1e2a38',P.white);}};
S.a4=(t,d)=>{const G=1160;daySky(G);sunBig(800,470,90+10*Math.sin(t*2),t);apartmentBlock(-200,G,440,600,51,t,true);X.fillStyle='#9aa3ad';X.fillRect(SL,G,SWD,SB-G);
 const s=220,x=-60,y=1640;carD(x,y,s,{col:'#1d2430',t});
 const ev=eo(prog(t,.2,d*.7));X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();const R=rnd(8);for(let i=0;i<40;i++){const px=x+R()*4.6*s,py=y-1.4*s+R()*0.9*s;if(R()<ev){X.strokeStyle='rgba(245,248,250,.9)';X.lineWidth=2.5;X.beginPath();X.ellipse(px,py,9,7,0,0,7);X.stroke();}else{X.fillStyle='rgba(170,215,245,.85)';circ(px,py,8);X.fill();}}X.restore();
 for(let i=0;i<8;i++){const ph=(t*.8+i/8)%1;X.strokeStyle=`rgba(255,160,80,${.6*(1-ph)})`;X.lineWidth=5;X.beginPath();X.moveTo(200+i*90,1300-ph*200);X.quadraticCurveTo(220+i*90,1250-ph*200,200+i*90,1200-ph*200);X.stroke();}
 thermo(140,880,eo(prog(t,0,d*.6)),P.red);
 popLabel('MAI CALD = SE USUCĂ MAI REPEDE',W/2,580,MARK.repede??.2,36,P.red,P.white,t);popLabel('SE PRIND MAI TARE DE LAC',W/2,1700,MARK.prind??d*.6,38,'#dfe6ec',P.ink,t);};
S.a5=(t,d)=>{ // two panels: air-dry in sun (X) vs shade (check)
 bgGrad('#141c26','#0c1118');
 X.save();rr(70,620,440,780,30);X.clip();daySky(1000);sunBig(380,760,50,t);X.fillStyle='#8a929c';X.fillRect(70,1100,440,300);X.save();X.translate(90,1320);X.scale(.35,.35);spottedCar(0,0,240,t,eo(prog(t,.3,d*.7)));X.restore();drops(290,1170,6,t,180,90,3);X.restore();
 X.save();rr(570,620,440,780,30);X.clip();X.fillStyle='#4a5563';X.fillRect(570,620,440,780);X.fillStyle='#3a4552';X.fillRect(570,620,440,260);X.fillStyle='#ffd34d';rr(620,860,340,14,6);X.fill();X.fillStyle='#626d7a';X.fillRect(570,1100,440,300);X.save();X.translate(590,1320);X.scale(.35,.35);carD(0,0,240,{col:'#1d2430',t});X.restore();X.restore();
 label('USCARE SINGURĂ, ÎN SOARE',290,1460,26,1,P.red,P.white);label('LA UMBRĂ',790,1460,30,1,P.grn,P.ink);
 popCross(290,1580,44,MARK.singura??d*.2,t);popCheck(790,1580,44,MARK.soare??d*.6,t);};
S.a6=(t,d)=>{ // drying panel by panel right after rinsing
 const G=1080;dayStreet(t,G);const s=230,x=-360,y=1640;carD(x,y,s,{col:'#1d2430',t});
 const n=4;for(let i=0;i<n;i++){const done=prog(t,d*(.15+i*.18),d*(.3+i*.18));const px=SL+60+i*250;if(done<1){X.save();X.globalAlpha=.9*(1-done);for(let k=0;k<14;k++){X.fillStyle='rgba(180,220,245,.8)';circ(px+(k*37)%220,y-1.2*s+((k*53)%(0.9*s)),6+(k%3)*3);X.fill();}X.restore();}}
 const k=Math.min(3,Math.floor(prog(t,d*.15,d*.85)*4));const tx=SL+170+k*250+Math.sin(t*4)*40;plushTowel(tx,y-.8*s,.55,-.1);
 personD(Math.min(1000,tx+260),1720,.75,{t,face:-1,arm:-1.0});
 popLabel('IMEDIAT DUPĂ CLĂTIRE',W/2,580,.1,42,P.acc,P.ink,t);popLabel('BUCATĂ CU BUCATĂ',W/2,760,MARK.bucata??d*.55,40,'#1e2a38',P.white,t);};
S.a7=(t,d)=>{washBay2(t);X.save();X.translate(-40,1640);carD(0,0,210,{col:'#1d2430',t});X.restore();selfServiceBoard(220,860,.7,t>(MARK.demineralizata??d*.3)?4:2,t);
 lance(980,1050,2.5,t,true);
 const R=rnd(2);for(let i=0;i<18;i++){const ph=(t*1.6+i/18)%1;X.fillStyle='rgba(200,235,255,.9)';circ(lerp(900,560,ph)+R()*30,lerp(1120,1500,ph),8);X.fill();}
 X.save();X.translate(780,1060);X.fillStyle='rgba(30,60,90,.85)';rr(-150,-50,300,100,20);X.fill();txt('FĂRĂ MINERALE',0,4,30,'#fff','center',900);X.restore();
 popLabel('LA FINAL',W/2,560,MARK.final??.1,44,'#ffd34d',P.ink,t);popLabel('NU LASĂ PETE',W/2,1690,MARK.pete??d*.8,44,P.grn,P.ink,t);};
S.a8=(t,d)=>{daySky(860);hoodPlane(860,'#1d2430');const wipe=eo(prog(t,.3,d*.85));const wx=lerp(SL,SR,wipe);
 X.save();X.beginPath();X.rect(wx,880,SR-wx,820);X.clip();spotRings(SL+40,1000,SWD-80,600,22,1,6,1.4);X.restore();
 microfiber(wx,1300,1.1,0,'#2fe3cf');drops(wx,1200,5,t,120,60,2);
 popLabel('PETE PROASPETE',W/2,600,.1,44,'#1e2a38',P.white,t);popLabel('APĂ + LAVETĂ MOALE',W/2,1690,MARK.apa??d*.4,42,P.acc,P.ink,t);};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-210,10);chamois(0,0,.45,0);X.restore();txt('CU CE USUCI MAȘINA?',90,5,40,'#fff','center',900);};
