// Clip 33 „Ce face de fapt polishul pe mașină?” — totul în atelierul de detailing + secțiuni prin lac
const DEC33=(t)=>{garageRich(t,1450);garageCar(-40,1770,180,t,{col:'#7a1a22'});};
// q0 — hook: polizorul pe capota plina de cercuri, sub LED-uri
S.q0=(t,d)=>{const G=1300,k=eio(prog(t,0,d));cam(lerp(520,560,k),lerp(1360,1400,k),lerp(1.3,1.6,k),()=>{garageRich(t,G);garageCar(-140,1630,210,t,{col:'#7a1a22'});
  bodyClip(-140,1630,210);swirlHalo(560,1430,220,1,4,160);X.restore();polisherTool(620+Math.sin(t*2)*60,1400,.5,t);personD(1020,1740,.8,{t,face:-1,arm:-1.2});});
 grade(true);popLabel('POLISH',W/2,560,.3,48,'#e5484d',P.white,t);};
// q1 — raftul atelierului: ceara X, sampon X, polish V (luat in mana)
S.q1=(t,d)=>{const G=1300;cam(800,1120,2.2,()=>{garageRich(t,G);garageCar(-140,1630,210,t,{col:'#7a1a22'});});
 X.fillStyle='rgba(20,16,12,.55)';X.fillRect(SL,ST,SWD,SHT);X.fillStyle='#4a3f35';X.fillRect(SL+60,1180,SWD-120,22);
 waxTin(250,1150,1.1,0);carShampooMini(540,1170);const up=eo(prog(t,MARK.sampon??1.9,d));polishBottle(830,1170-up*80,1.1,'POLISH','#e5484d');
 popLabel('CEARĂ',250,1300,MARK.ceara??1,34,P.white,P.ink,t);popCross(250,1410,28,(MARK.ceara??1)+.2,t);popLabel('ȘAMPON',540,1300,MARK.sampon??1.9,34,P.white,P.ink,t);popCross(540,1410,28,(MARK.sampon??1.9)+.2,t);};
function carShampooMini(x,y){X.save();X.translate(x,y);X.fillStyle='#2fe3cf';rr(-46,-160,92,190,18);X.fill();X.fillStyle='#1b2533';rr(-18,-196,36,40,8);X.fill();X.fillStyle='#fff';rr(-36,-96,72,60,10);X.fill();txt('ȘAMPON',0,-64,15,'#1b2533','center',900);X.restore();}
// q2 — pasta cu particule foarte fine: lupa pe pad-ul polizorului
S.q2=(t,d)=>{const G=1300;cam(600,1420,2.3,()=>{garageRich(t,G);garageCar(-140,1630,210,t,{col:'#7a1a22'});polisherTool(620,1400,.5,t);});
 lupa(540,760,190,560,1300,.3,t,()=>{X.fillStyle='#f2efe6';X.fillRect(-190,-190,380,380);abrasiveParticles(0,0,170,t,60,3);});
 popLabel('PARTICULE FOARTE FINE',W/2,1600,MARK.particule??.9,38,P.white,P.ink,t);popLabel('ȘMIRGHEL LICHID',W/2,1710,MARK.smirghel??2.6,38,'#ffcf6b',P.ink,t);};
// q3 — zoom din capota: lacul si santuletele zgarieturilor
S.q3=(t,d)=>{const zm=eio(prog(t,.1,1.1));
 if(zm<1){cam(lerp(560,560,zm),lerp(1420,1430,zm),lerp(1.6,5,zm),()=>{garageRich(t,1300);garageCar(-140,1630,210,t,{col:'#7a1a22'});bodyClip(-140,1630,210);swirlHalo(560,1430,220,1,4,160);X.restore();});return;}
 const y0=900;lensBegin(t,DEC33,y0);X.fillStyle='#5d6670';X.fillRect(SL,y0+380,SWD,SB-y0-380);X.fillStyle='#9a1c24';X.fillRect(SL,y0+180,SWD,200);txt('VOPSEA',SL+50,y0+290,28,'#fff','left',900);X.save();X.translate(0,y0+180);X.scale(1,2.2);X.translate(0,-(y0+180));lacGrooves(SL,y0+180,SWD,70,0,5);X.restore();txt('LAC',SL+50,y0+100,28,'#fff','left',900);
 
 lensEnd([620,1560]);popLabel('LACUL, STRATUL TRANSPARENT',W/2,560,MARK.lacul??1.2,34,P.white,P.ink,t);popLabel('ZGÂRIETURILE = ȘĂNȚULEȚE',W/2,1660,MARK.santulete??4.9,34,'#ffcf6b',P.ink,t);};
// q4 — polishul coboara lacul pana la fundul zgarieturii
S.q4=(t,d)=>{const y0=900;lensBegin(t,DEC33,y0);X.fillStyle='#5d6670';X.fillRect(SL,y0+380,SWD,SB-y0-380);X.fillStyle='#9a1c24';X.fillRect(SL,y0+180,SWD,200);txt('VOPSEA',SL+50,y0+290,28,'#fff','left',900);X.save();X.translate(0,y0+180);X.scale(1,2.2);X.translate(0,-(y0+180));
 const lv=eo(prog(t,1,MARK.fundului??3.8));lacGrooves(SL,y0+180,SWD,70,lv,5);X.restore();const px=lerp(SL+100,SR-100,(t*.35)%1);X.save();X.translate(px,y0+10+lv*60);X.fillStyle='#ffcc66';X.beginPath();X.ellipse(0,0,140,40,0,0,7);X.fill();X.restore();
 if(lv>=.99){addGlow(540,y0+20,300,'rgba(255,255,255,A)',.35*(Math.sin(t*3)*.3+.7));}
 lensEnd([620,1560]);popLabel('ȘLEFUIEȘTE PUȚIN LACUL',W/2,560,.6,38,P.white,P.ink,t);popLabel('NETEDĂ ȘI LUCIOASĂ',W/2,1660,MARK.neteda??6.6,40,P.acc,P.ink,t);};
// q5 — zgarieturile dispar: 50/50 pe capota, sub LED
S.q5=(t,d)=>{const G=1300;cam(560,1420,1.7,()=>{garageRich(t,G);garageCar(-140,1630,210,t,{col:'#7a1a22'});const k=eo(prog(t,.3,d-.3));
  bodyClip(-140,1630,210);X.save();X.beginPath();X.rect(lerp(240,900,k),1300,900,400);X.clip();swirlHalo(560,1430,220,1,4,160);X.restore();X.restore();polisherTool(lerp(240,880,k),1400,.5,t);});
 popLabel('CHIAR DISPAR',W/2,560,MARK.dispar??1.8,44,P.acc,P.ink,t);popLabel('NU DOAR SE ASCUND',W/2,1660,MARK.ascund??2.9,38,P.white,P.ink,t);};
// q6 — fiecare polish ia un strat din lac; lacul = jumatate din grosimea unei foi de hartie
S.q6=(t,d)=>{const y0=900;lensBegin(t,DEC33,y0);X.fillStyle='#5d6670';X.fillRect(SL,y0+380,SWD,SB-y0-380);X.fillStyle='#9a1c24';X.fillRect(SL,y0+180,SWD,200);txt('VOPSEA',SL+50,y0+290,28,'#fff','left',900);X.save();X.translate(0,y0+180);X.scale(1,2.2);X.translate(0,-(y0+180));
 X.restore();const n=Math.min(3,Math.floor(prog(t,.4,3.4)*4));const lac=180-n*36;X.fillStyle='rgba(200,230,255,.5)';X.fillRect(SL,y0+180-lac,SWD,lac);txt('LAC',SL+50,y0+180-lac/2,28,'#fff','left',900);
 for(let i=0;i<n;i++)txt('−1 STRAT',SL+200+i*200,y0-60,30,P.red,'center',900);
 const pa=popA(t,MARK.foi??5.8);if(pa>0){X.save();X.translate(860,y0-160);X.scale(pa,pa);paperSheet(-40,-200,80,400);X.restore();txt('O FOAIE DE HÂRTIE',860,y0-420,24,'#fff','center',900);}
 lensEnd([620,1560]);popLabel('FIECARE POLISH IA UN STRAT',W/2,560,.4,34,P.red,P.white,t);popLabel('LACUL = ½ FOAIE DE HÂRTIE',W/2,1660,MARK.foi??5.8,34,P.white,P.ink,t);};
// q7 — polish dai rar, doar cand ai zgarieturi: calendarul de pe peretele atelierului
S.q7=(t,d)=>{const G=1300;cam(540,1200,1.3,()=>{garageRich(t,G);garageCar(-140,1630,210,t,{col:'#7a1a22'});});X.fillStyle='rgba(20,16,12,.45)';X.fillRect(SL,ST,SWD,SHT);
 calendar(540,1040,.9,[18],t);popLabel('RAR',W/2,560,MARK.rar??1.1,46,P.acc,P.ink,t);popLabel('DOAR CÂND AI ZGÂRIETURI',W/2,1660,MARK.zgarieturi??2.3,36,P.white,P.ink,t);};
// q8 — dupa polish: ceara cu aplicatorul, scutul de protectie
S.q8=(t,d)=>{const G=1300;cam(560,1400,1.5,()=>{garageRich(t,G);garageCar(-140,1630,210,t,{col:'#7a1a22'});const k=eo(prog(t,MARK.ceara8??.9,d));
  bodyClip(-140,1630,210);X.fillStyle='rgba(255,205,90,.18)';X.fillRect(160,1300,600*k,340);X.restore();applicatorPad(lerp(200,740,k),1420,.6,'#ffcc66');waxTin(120,1690,1,1);personD(1020,1740,.8,{t,face:-1,arm:-1.2});});
 popLabel('APOI CEARĂ SAU PROTECȚIE',W/2,560,MARK.ceara8??.9,36,'#ffcf33',P.ink,t);popLabel('POLISHUL NU PROTEJEAZĂ',W/2,1660,MARK.protejeaza??4,36,P.red,P.white,t);};
