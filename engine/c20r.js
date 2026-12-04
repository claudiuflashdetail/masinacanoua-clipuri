// Clip 20 „Ce face spuma activă de fapt?” — refăcut integral în 2D bogat, totul la spălătoria self-service
const C20={red:'#b3262e',env:['rgba(190,230,255,','rgba(60,90,130,'],rim:'rgba(190,230,255,.5)'};
function bayCar(x,y,s,t,o={}){const f=()=>glossCar(x,y,s,t,Object.assign({col:o.col||C20.red,env:C20.env,rim:C20.rim,sweep:.45},o));wetReflection(f,y,.3,5);f();}
function foamOnCar(x,y,s,t,amt,seed=4,o={}){if(amt<=0)return;X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();
 const top=y-(o.level??1.5)*s;X.beginPath();X.rect(x-40,top,5*s,y-top+10);X.clip();richFoam(x-20,y-1.5*s,4.9*s,1.4*s,t,amt,seed);X.restore();}
function boothPanel(x,y,t){X.fillStyle='#16202c';rr(x,y,170,300,16);X.fill();X.fillStyle='#ffcc33';rr(x+15,y+20,140,40,8);X.fill();txt('SPUMĂ',x+85,y+42,22,'#1b2533','center',900);for(let k=0;k<5;k++){X.fillStyle=k==1?'#2fe3cf':'#2a3a4c';rr(x+15,y+75+k*40,140,30,8);X.fill();}addGlow(x+85,y+110,70,'rgba(47,227,207,A)',.25);}
function foamLance(x0,y0,x1,y1,t,amt=1){X.save();const R=rnd(9);for(let i=0;i<70;i++){const ph=(t*1.6+R())%1,sp=(R()-.5)*ph*120;X.fillStyle=`rgba(250,252,255,${.85*(1-ph*.4)})`;circ(lerp(x0,x1,ph)+sp*.3,lerp(y0,y1,ph)+sp,(4+ph*12)*amt);X.fill();}X.restore();}
// s0 — hook: masina rosie in boxa, omul o acopera cu spuma; camera intra
S.s0=(t,d)=>{const G=1280,k=eio(prog(t,0,d));
 cam(lerp(520,560,k),lerp(1330,1380,k),lerp(1.3,1.5,k),()=>{bayInterior(t,G);boothPanel(SR-240,G-760,t);
  bayCar(-120,1610,205,t);foamOnCar(-120,1610,205,t,1,4,{level:lerp(.5,1.5,eo(prog(t,0,d)))});
  personD(990,1720,.78,{t,face:-1,arm:-1.2});lanceGun(890,1215,2.7,1);foamLance(700,1330,420+Math.sin(t*2)*80,1440,t);
  haze(t,SL,ST+150,SWD,1100,40,3,'rgba(200,235,255,');});
 grade(false);popLabel('SPUMĂ ACTIVĂ',W/2,560,.25,46,P.white,P.ink,t);};
// s1 — nu e ca sa arate frumos: unul face poza masinii albe de spuma; X
S.s1=(t,d)=>{const G=1300;cam(520,1360,lerp(1.45,1.35,eo(prog(t,0,d))),()=>{bayInterior(t,G);bayCar(-60,1630,215,t);foamOnCar(-60,1630,215,t,1,5);
  X.fillStyle='rgba(240,245,250,.85)';for(let i=0;i<16;i++){X.beginPath();X.ellipse(-20+i*75,1640,38,9,0,0,7);X.fill();}
  personD(990,1740,.8,{t,face:-1,arm:-1.5,hold:(hx,hy)=>{X.save();X.translate(hx,hy-40);X.fillStyle='#111';rr(-40,-75,80,150,14);X.fill();X.fillStyle='#bfe7ff';rr(-32,-62,64,118,8);X.fill();X.fillStyle='#fff';circ(0,0,14);X.fill();txt('♥',22,-40,26,P.red,'center',900);X.restore();}});
  haze(t,SL,ST+150,SWD,1100,40,6,'rgba(200,235,255,');});
 const a=popA(t,.9);if(a>0){X.save();X.translate(540,820);X.rotate(-.1);X.scale(a,a);X.fillStyle='rgba(10,14,20,.45)';rr(-300,-70,600,140,24);X.fill();X.strokeStyle=P.red;X.lineWidth=16;rr(-300,-70,600,140,24);X.stroke();txt('NU E DECOR',0,6,62,P.red,'center',900);X.restore();}};
// s2 — prespalare: zoom din masina in spuma; bulele prind nisipul si il ridica; jetul il ia inainte de atingere
S.s2=(t,d)=>{const G=1300;const zm=eio(prog(t,.2,1.4));
 if(zm<1){cam(lerp(520,300,zm),lerp(1360,1440,zm),lerp(1.35,4,zm),()=>{bayInterior(t,G);bayCar(-60,1630,215,t);foamOnCar(-60,1630,215,t,1,5);});popLabel('PRESPĂLARE',W/2,560,.1,46,P.white,P.ink,t);return;}
 // macro: sectiune prin vopsea cu spuma deasupra
 const y0=1420;let g=X.createLinearGradient(0,ST,0,y0);g.addColorStop(0,'#1b2633');g.addColorStop(1,'#2a3a4c');X.fillStyle=g;X.fillRect(SL,ST,SWD,y0-ST);
 X.fillStyle='#9a1c24';X.fillRect(SL,y0,SWD,130);X.fillStyle='rgba(255,255,255,.28)';X.fillRect(SL,y0,SWD,22);X.fillStyle='#5d6670';X.fillRect(SL,y0+130,SWD,SB-y0-130);
 txt('LAC',SL+70,y0+12,24,'#fff','left',900);txt('VOPSEA',SL+70,y0+80,24,'#ffd9db','left',900);
 const rinse=prog(t,4.6,6.4);const R=rnd(31);
 for(let i=0;i<26;i++){const gx=SL+60+i*((SWD-120)/26)+R()*20,lift=eo(prog(t,1.8+R()*.8,3.6+R()*.6)),gy=lerp(y0-14,y0-160-R()*160,lift)-rinse*900;const gr=18+R()*16;X.fillStyle='#7d6346';X.beginPath();X.moveTo(gx-gr,gy);X.lineTo(gx-gr*.3,gy-gr);X.lineTo(gx+gr,gy-gr*.4);X.lineTo(gx+gr*.6,gy+gr*.5);X.closePath();X.fill();}
 X.save();X.globalAlpha=1-rinse;for(let i=0;i<70;i++){const bx=SL+R()*SWD,by=y0-30-R()*760+Math.sin(t*2+i)*6,br=18+R()*40;const gg=X.createRadialGradient(bx-br*.3,by-br*.3,2,bx,by,br);gg.addColorStop(0,'rgba(255,255,255,.55)');gg.addColorStop(.8,'rgba(225,238,250,.22)');gg.addColorStop(1,'rgba(255,255,255,.65)');X.fillStyle=gg;circ(bx,by,br);X.fill();}X.restore();
 if(rinse>0){richSpray(SR-40,ST+300,lerp(SR-100,SL+100,rinse),y0-60,t,8,1.6);}
 popLabel('ÎNMOAIE PRAFUL ȘI NISIPUL',W/2,560,MARK.inmoaie??2.4,40,P.white,P.ink,t);
 popLabel('CLĂTEȘTI ÎNAINTE SĂ ATINGI',W/2,1640,MARK.atingi??5.8,40,'#3fb8e6',P.ink,t);};
// s3 — comparatie: manusa fara spuma (multa murdarie, zgarieturi) vs dupa spuma
S.s3=(t,d)=>{const G=1300;bayInterior(t,G);X.save();X.globalAlpha=.55;X.fillStyle='#0b1118';X.fillRect(SL,ST,SWD,SHT);X.restore();
 for(const [cx,dirty] of [[300,1],[780,0]]){X.save();X.beginPath();rr(cx-220,620,440,820,30);X.clip();
  let g=X.createLinearGradient(0,620,0,1440);g.addColorStop(0,'#c23a42');g.addColorStop(1,'#7e161d');X.fillStyle=g;X.fillRect(cx-220,620,440,820);
  X.fillStyle='rgba(255,255,255,.16)';X.fillRect(cx-220,760,440,40);
  const mv=Math.sin(t*3)*120;if(dirty){X.strokeStyle='rgba(255,255,255,.55)';X.lineWidth=2;for(let i=0;i<14;i++){X.beginPath();X.moveTo(cx-180+i*25,900+((i*37)%200));X.lineTo(cx-80+i*25+mv*.3,1150+((i*53)%160));X.stroke();}}
  mitt(cx+mv*.4,1030,1.6,.1,'#2fe3cf',dirty?.9:.12);X.restore();
  X.strokeStyle='rgba(255,255,255,.2)';X.lineWidth=4;rr(cx-220,620,440,820,30);X.stroke();}
 popLabel('FĂRĂ SPUMĂ',300,1540,.3,36,'#e9eef3',P.ink,t);popLabel('CU SPUMĂ',780,1540,.3,36,'#e9eef3',P.ink,t);
 popCross(300,1660,34,.6,t);popCheck(780,1660,34,MARK.murdarie??1.26,t);};
// s4 — de jos in sus: nivelul spumei urca pe toata masina
S.s4=(t,d)=>{const G=1300,lv=eio(prog(t,MARK.jos??1.6,d-.3));
 cam(520,1380,1.38,()=>{bayInterior(t,G);bayCar(-80,1640,215,t,{col:'#1f5fbf'});foamOnCar(-80,1640,215,t,1,7,{level:lerp(.35,1.55,lv)});
  const ly=lerp(1560,1280,lv);personD(1010,1750,.8,{t,face:-1,arm:lerp(-.6,-1.6,lv)});lanceGun(905,lerp(1300,1180,lv),lerp(2.9,2.5,lv),1);foamLance(720,lerp(1400,1260,lv),480,ly,t);
  arrow(120,1560,120,1200,P.acc,14);});
 popLabel('DE JOS ÎN SUS',W/2,560,MARK.jos??1.6,46,P.white,P.ink,t);};
// s5 — lasa sa lucreze cateva minute, nu la soare: umbra boxei vs soare afara
S.s5=(t,d)=>{const dry=prog(t,1.4,d);
 // sus: in boxa, la umbra — spuma ramane uda
 X.save();X.beginPath();X.rect(SL,ST,SWD,1000-ST);X.clip();X.save();X.translate(0,-420);bayInterior(t,1300);X.restore();bayCar(80,900,190,t,{col:'#1f5fbf'});foamOnCar(80,900,190,t,1,8);X.restore();
 // jos: afara la soare — spuma se usuca si lasa dungi
 X.save();X.beginPath();X.rect(SL,1000,SWD,SB-1000);X.clip();X.save();X.translate(0,520);selfWashExterior(t,1100);X.restore();sunFlare(SR-140,1120,t,1);
  glossCar(80,1660,190,t,{col:'#1f5fbf'});X.save();X.translate(80,1660);X.scale(190,190);carBodyPath();X.restore();X.save();X.clip();X.globalAlpha=1-dry*.85;richFoam(60,1380,920,300,t,.8,9);X.globalAlpha=1;
  X.strokeStyle=`rgba(245,248,250,${.85*dry})`;X.lineWidth=5;for(let i=0;i<18;i++){X.beginPath();X.moveTo(150+i*48,1420);X.lineTo(160+i*48+Math.sin(i)*12,1640);X.stroke();}X.restore();X.restore();
 X.fillStyle='rgba(255,255,255,.75)';X.fillRect(SL,997,SWD,6);
 X.save();X.translate(W/2,1000);const cr=popA(t,MARK.lucreze??.44);X.scale(cr,cr);X.fillStyle='#16202c';circ(0,0,80);X.fill();X.strokeStyle=P.acc;X.lineWidth=12;X.beginPath();X.arc(0,0,64,-Math.PI/2,-Math.PI/2+6.283*prog(t,.4,d));X.stroke();txt('2–5 MIN',0,4,26,'#fff','center',900);X.restore();
 popLabel('LA UMBRĂ, ÎN BOXĂ',W/2,470,.8,34,'#e9eef3',P.ink,t);popCheck(W/2+250,470,28,1.1,t);
 popLabel('LA SOARE SE USUCĂ',W/2,1720,2.4,34,'#ffcf6b',P.ink,t);popCross(W/2+250,1720,28,2.8,t);};
// s6 — clateste de sus in jos (vedere din spate)
S.s6=(t,d)=>{const G=1300,k=eio(prog(t,.2,d-.2));
 cam(540,1350,1.3,()=>{bayInterior(t,G);const f=()=>carRearD(540,1600,1.0,{col:'#1f5fbf'});wetReflection(f,1600,.3,5);f();
  X.save();X.beginPath();rr(300,1180,480,400,60);X.clip();X.beginPath();X.rect(SL,lerp(1180,1600,k),SWD,600);X.clip();richFoam(300,1180,480,400,t,1,10);X.restore();
  richSpray(900,900,lerp(420,700,(Math.sin(t*3)+1)/2),lerp(1170,1600,k),t,11,1.3);personD(1000,1760,.8,{t,face:-1,arm:-1.7});lanceGun(905,1150,2.5,1);arrow(130,1150,130,1560,P.acc,14);});
 popLabel('DE SUS ÎN JOS',W/2,560,.3,46,P.white,P.ink,t);};
// s7 — dupa clatire ramane un film de murdarie: lupa pe usa
S.s7=(t,d)=>{const G=1300;cam(500,1400,1.4,()=>{bayInterior(t,G);bayCar(-40,1640,215,t,{col:'#1f5fbf'});
  X.save();X.translate(-40,1640);X.scale(215,215);carBodyPath();X.restore();X.save();X.clip();X.fillStyle='rgba(150,120,80,.22)';X.fillRect(0,1300,1100,340);X.restore();});
 const m=popA(t,.5);if(m>0){lineTo2(540,860+150*m,560,1300,cl(m));X.save();X.translate(540,760);X.scale(m,m);magnifier(0,0,200,()=>{X.fillStyle='#1f5fbf';X.fillRect(-200,-200,400,400);X.fillStyle='rgba(150,120,80,.55)';const R=rnd(7);for(let i=0;i<160;i++){circ(-190+R()*380,-190+R()*380,2+R()*4);X.fill();}X.strokeStyle='rgba(150,120,80,.6)';X.lineWidth=3;for(let i=0;i<8;i++){X.beginPath();X.moveTo(-200,-150+i*40);X.lineTo(200,-140+i*40);X.stroke();}});X.restore();}
 popLabel('FILM DE MURDĂRIE',W/2,1560,1.0,38,'#e9eef3',P.ink,t);popLabel('SPUMA NU ÎNLOCUIEȘTE SPĂLAREA',W/2,1660,MARK.inlocuieste??1.48,34,P.red,P.white,t);};
// s8 — vedere de sus: spalat cu manusa, panou cu panou, doua galeti
S.s8=(t,d)=>{let g=X.createLinearGradient(0,ST,0,SB);g.addColorStop(0,'#4a5866');g.addColorStop(1,'#2c3640');X.fillStyle=g;X.fillRect(SL,ST,SWD,SHT);
 X.strokeStyle='rgba(255,255,255,.07)';X.lineWidth=3;for(let x=SL;x<SR;x+=90){X.beginPath();X.moveTo(x,ST);X.lineTo(x,SB);X.stroke();}X.fillStyle='#ffcc33';X.fillRect(SL+40,ST,12,SHT);X.fillRect(SR-52,ST,12,SHT);
 for(let i=0;i<3;i++)lightCone(540,ST,900,900,SHT,'rgba(190,230,255,',.25);
 carTop(540,1040,230,{col:'#1f5fbf',rot:Math.PI/2});
 const ph=(t*.9)%1;const px=lerp(420,660,ph),py=lerp(760,1280,(Math.floor(t*.9)%3)/2);mitt(px,py,1.0,Math.sin(t*4)*.3,'#2fe3cf',0);
 bucket(820,1500,.42,{col:'#2f6fb5'});bucket(940,1500,.42,{col:'#c23a42'});
 popLabel('PANOU CU PANOU',W/2,520,.4,40,P.white,P.ink,t);popLabel('SPELI CU MĂNUȘA',W/2,1660,MARK.manusa??1.9,44,P.acc,P.ink,t);popCheck(W/2+260,1660,30,(MARK.manusa??1.9)+.3,t);};
