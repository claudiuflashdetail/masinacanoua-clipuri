// Clip 32 „Te apără protecția ceramică de zgârieturi?” — atelier de detailing (aplicare), boxă self-service (spălare), drum (pietre)
const DEC32=(t)=>{garageRich(t,1450);garageCar(-40,1770,180,t,{col:'#d9dde2'});};
function ceramicBottle(x,y,sc,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle='#14181f';rr(-26,-110,52,150,10);X.fill();X.fillStyle='#8cf0ff';rr(-20,-60,40,60,6);X.fill();X.fillStyle='#c9d1da';rr(-12,-140,24,34,6);X.fill();X.restore();}
// c0 — hook: in atelier, sub lumini LED, se aplica protectia ceramica pe capota
S.c0=(t,d)=>{const G=1300,k=eio(prog(t,0,d));cam(lerp(520,600,k),lerp(1360,1380,k),lerp(1.3,1.55,k),()=>{garageRich(t,G);garageCar(-140,1630,210,t,{col:'#d9dde2'});
  const px=lerp(560,760,(Math.sin(t*2)+1)/2);bodyClip(-140,1630,210);X.fillStyle='rgba(140,240,255,.18)';X.fillRect(380,1380,px-380,60);X.restore();
  personD(1000,1740,.8,{t,face:-1,arm:-1.25,hold:(hx,hy)=>applicatorPad(hx-20,hy+10,.5,'#8cf0ff')});ceramicBottle(180,1690,.8);});
 grade(true);popLabel('PROTECȚIE CERAMICĂ',W/2,560,.3,44,'#8cf0ff',P.ink,t);};
// c1 — nu complet: aceeasi masina, apare o zgarietura
S.c1=(t,d)=>{const G=1300;cam(420,1440,2,()=>{garageRich(t,G);garageCar(-140,1630,210,t,{col:'#d9dde2'});bodyClip(-140,1630,210);const k=eo(prog(t,.4,1.2));X.strokeStyle='rgba(30,30,40,.8)';X.lineWidth=4;X.beginPath();X.moveTo(220,1470);X.lineTo(220+300*k,1440+20*k);X.stroke();X.restore();});
 stamp('NU COMPLET',W/2,700,.3,t,P.red,62);};
// c2 — strat foarte subtire si dur, pus peste lac: zoom din capota in sectiune
S.c2=(t,d)=>{const zm=eio(prog(t,.1,1.0));
 if(zm<1){cam(lerp(420,640,zm),lerp(1440,1420,zm),lerp(2,5,zm),()=>{garageRich(t,1300);garageCar(-140,1630,210,t,{col:'#d9dde2'});});return;}
 const y0=1060;lensBegin(t,DEC32,y0);paintStack(y0,{paint:'#c9ced4'});const a=eo(prog(t,1.1,2));ceramicLayer(SL,y0,SWD,a);if(a>0)txt('CERAMICĂ',SL+60,y0-14,22,'#06303a','left',900);
 lensEnd([620,1560]);popLabel('FOARTE SUBȚIRE',W/2,560,MARK.subtire??1.5,40,'#8cf0ff',P.ink,t);popLabel('ȘI DUR',W/2,700,MARK.dur??2.3,40,P.white,P.ink,t);popLabel('PESTE LAC',W/2,1640,MARK.lac??3.4,40,P.white,P.ink,t);};
// c3 — rezista la zgarieturi foarte fine (praf ricoseaza), dar nu e de nezgariat (nisip mare taie)
S.c3=(t,d)=>{const y0=1060;lensBegin(t,DEC32,y0);paintStack(y0,{paint:'#c9ced4'});ceramicLayer(SL,y0,SWD,1);
 const R=rnd(4);for(let i=0;i<10;i++){const ph=(t*.9+i/10)%1;const x=SL+80+i*85,y=ph<.5?lerp(y0-400,y0-36,ph*2):lerp(y0-36,y0-300,(ph-.5)*2);X.fillStyle='#d8c7a8';circ(x+(ph>.5?(ph-.5)*120:0),y,6);X.fill();}
 const big=prog(t,MARK.nezgariat??3.6,d);if(big>0){grain(lerp(SL+100,SR-100,big),y0-30,34,t*3);X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=6;X.beginPath();X.moveTo(SL+100,y0-10);X.lineTo(lerp(SL+100,SR-100,big),y0-10);X.stroke();}
 lensEnd([620,1560]);popLabel('REZISTĂ LA CELE FINE',W/2,560,MARK.fine??2.3,38,P.white,P.ink,t);popCheck(W/2+260,560,26,(MARK.fine??2.3)+.3,t);
 popLabel('DAR NU E DE NEZGÂRIAT',W/2,1640,MARK.nezgariat??3.6,36,P.red,P.white,t);};
// c4 — o spalare gresita tot lasa urme: in boxa, burete murdar / perie de mana / carpa cu nisip
S.c4=(t,d)=>{const G=1300;cam(420,1440,1.9,()=>{bayInterior(t,G);bayCar(-140,1630,210,t,{col:'#d9dde2'});
  const st=[MARK.burete??.9,MARK.perie??1.95,MARK.carpa??2.7];const i=st.filter(x=>t>=x).length-1;const sw=Math.sin(t*6)*70;
  if(i>=0){bodyClip(-140,1630,210);X.strokeStyle='rgba(40,40,50,.55)';X.lineWidth=2;for(let k=0;k<(i+1)*8;k++){const R=rnd(k+9);X.beginPath();X.moveTo(120+R()*500,1360+R()*180);X.lineTo(160+R()*500,1370+R()*180);X.stroke();}X.restore();}
  if(i===0)spongeY(400+sw,1450,.8,1);else if(i===1){X.save();X.translate(400+sw,1450);X.fillStyle='#6b4a2e';rr(-120,-30,240,50,12);X.fill();X.fillStyle='#e8c26a';for(let q=0;q<22;q++)X.fillRect(-110+q*10,20,4,50);X.fillStyle='#6b4a2e';rr(100,-20,140,24,10);X.fill();X.restore();}else if(i===2)microfiber(400+sw,1450,.55,.1,'#b09070');});
 popLabel('BURETE MURDAR',W/2,560,MARK.burete??.9,36,P.white,P.ink,t);popLabel('PERIE',W/2,680,MARK.perie??1.95,36,P.white,P.ink,t);popLabel('CÂRPĂ CU NISIP',W/2,800,MARK.carpa??2.7,36,P.white,P.ink,t);
 popLabel('TOT LASĂ URME',W/2,1660,MARK.urme??4.2,40,P.red,P.white,t);};
// c5 — pietrele de pe drum: camion in fata, pietricica loveste capota
S.c5=(t,d)=>{roadScene(t,{speed:900,dawn:.15});truck(560,1200,1.4,t);drivingCar(140,1560,170,t,{col:'#d9dde2'});
 const ph=prog(t,MARK.pietrele??.2,1.4);if(ph>0&&ph<1){stone(lerp(620,520,ph),lerp(1220,1430,ph),14,t*8);}if(ph>=1){chipMark(530,1440,14);addGlow(530,1440,40,'rgba(255,255,255,A)',.5);}
 stamp('NU TE APĂRĂ',W/2,700,.6,t,P.red,54);};
// c6 — nu ascunde zgarieturile vechi: lupa in atelier, apoi polizorul le scoate inainte de aplicare
S.c6=(t,d)=>{const G=1300;cam(520,1420,1.6,()=>{garageRich(t,G);garageCar(-140,1630,210,t,{col:'#d9dde2'});const pol=prog(t,MARK.scoase??3.7,d);
  bodyClip(-140,1630,210);swirlHalo(460,1440,170,1-pol,5,120);X.restore();if(pol>0){polisherTool(lerp(320,620,pol),1420,.45,t);}});
 lupa(540,760,170,500,1290,.4,t,()=>{X.fillStyle='#c9ced4';X.fillRect(-170,-170,340,340);X.strokeStyle='rgba(60,60,70,.55)';X.lineWidth=2;for(let i=0;i<14;i++){X.beginPath();X.arc(0,0,40+i*9,i,i+1.2);X.stroke();}X.fillStyle='rgba(140,240,255,.18)';X.fillRect(-170,-170,340,340);});
 popLabel('SE SCOT ÎNAINTE',W/2,1660,MARK.scoase??3.7,40,P.acc,P.ink,t);};
// c7 — ce face bine: in boxa, apa si murdaria alunecă, se spala usor
S.c7=(t,d)=>{const G=1300;cam(560,1380,1.4,()=>{bayInterior(t,G);bayCar(-120,1630,210,t,{col:'#d9dde2'});
  bodyClip(-120,1630,210);beads(-60,1300,1000,300,60,t,4,1.1,1);const R=rnd(6);for(let i=0;i<20;i++){const ph=(t*.7+R())%1;X.fillStyle='rgba(200,235,255,.9)';X.beginPath();X.ellipse(R()*900,lerp(1320,1620,ph),9,13,0,0,7);X.fill();}X.restore();
  personD(990,1740,.8,{t,face:-1,arm:-1.25});lanceGun(890,1215,2.65,1);richSpray(690,1320,420+Math.sin(t*2)*80,1440,t,6,1.1);});
 popLabel('APA ȘI MURDĂRIA ALUNECĂ',W/2,560,MARK.aluneca??3.2,36,'#3fb8e6',P.ink,t);popLabel('SE SPALĂ MULT MAI UȘOR',W/2,1660,MARK.usor??6,38,P.acc,P.ink,t);};
// c8 — o speli tot cu spuma, manusa si prosop: trei momente in boxa
S.c8=(t,d)=>{const G=1300;const st=[MARK.spuma??1.25,MARK.manusa??1.8,MARK.prosop??2.4];const i=Math.max(0,st.filter(x=>t>=x).length-1);
 cam(560,1380,1.4,()=>{bayInterior(t,G);bayCar(-120,1630,210,t,{col:'#d9dde2'});
  if(i===0){foamOnCar(-120,1630,210,t,1,6);personD(990,1740,.8,{t,face:-1,arm:-1.2});lanceGun(890,1215,2.7,1);foamLance(700,1330,420,1440,t);}
  else if(i===1){foamOnCar(-120,1630,210,t,.5,6);mitt(420+Math.sin(t*4)*90,1450,1,.15,'#2fe3cf',0);}
  else{plushTowel(460+Math.sin(t*3)*60,1400,.5,0,'#2fa8e3');}});
 popLabel('SPUMĂ',260,560,MARK.spuma??1.25,36,P.white,P.ink,t);popLabel('MĂNUȘĂ',540,560,MARK.manusa??1.8,36,P.acc,P.ink,t);popLabel('PROSOP',820,560,MARK.prosop??2.4,36,'#2fa8e3',P.ink,t);};
