// Decoruri și piese comune pentru scenele 2D bogat (după richlib.js)
const KIT={env:['rgba(190,230,255,','rgba(60,90,130,'],rim:'rgba(190,230,255,.5)',warm:['rgba(255,225,180,','rgba(90,70,60,']};
function bayCar(x,y,s,t,o={}){const f=()=>glossCar(x,y,s,t,Object.assign({col:o.col||'#b3262e',env:KIT.env,rim:KIT.rim,sweep:.45},o));wetReflection(f,y,.3,5);f();}
function garageCar(x,y,s,t,o={}){const f=()=>glossCar(x,y,s,t,Object.assign({col:o.col||'#14181f',env:KIT.warm,rim:'rgba(255,235,200,.55)',sweep:.3},o));wetReflection(f,y,.22,4);f();}
function sunCar(x,y,s,t,o={}){glossCar(x,y,s,t,Object.assign({col:o.col||'#1f5fbf',env:['rgba(255,255,255,','rgba(120,170,230,'],rim:'rgba(255,255,255,.6)',sweep:.35},o));}
function bodyClip(x,y,s){X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();}
function foamOnCar(x,y,s,t,amt,seed=4,o={}){if(amt<=0)return;bodyClip(x,y,s);const top=y-(o.level??1.5)*s;X.beginPath();X.rect(x-40,top,5*s,y-top+10);X.clip();richFoam(x-20,y-1.5*s,4.9*s,1.4*s,t,amt,seed);X.restore();}
function foamLance(x0,y0,x1,y1,t,amt=1){X.save();const R=rnd(9);for(let i=0;i<70;i++){const ph=(t*1.6+R())%1,sp=(R()-.5)*ph*120;X.fillStyle=`rgba(250,252,255,${.85*(1-ph*.4)})`;circ(lerp(x0,x1,ph)+sp*.3,lerp(y0,y1,ph)+sp,(4+ph*12)*amt);X.fill();}X.restore();}
function boothPanel(x,y,t,lab='SPUMĂ',sel=1){X.fillStyle='#16202c';rr(x,y,170,300,16);X.fill();X.fillStyle='#ffcc33';rr(x+15,y+20,140,40,8);X.fill();txt(lab,x+85,y+42,20,'#1b2533','center',900);for(let k=0;k<5;k++){X.fillStyle=k==sel?'#2fe3cf':'#2a3a4c';rr(x+15,y+75+k*40,140,30,8);X.fill();}addGlow(x+85,y+110,70,'rgba(47,227,207,A)',.25);}
// atelier de detailing: perete cu scule, rafturi cu sticle, panouri LED, podea epoxidica lucioasa, usa rulanta
function garageRich(t,G){let g=X.createLinearGradient(0,ST,0,G);g.addColorStop(0,'#2a2622');g.addColorStop(1,'#3a342e');X.fillStyle=g;X.fillRect(SL,ST,SWD,G-ST);
 X.fillStyle='#1d1b19';rr(SL+30,G-640,360,560,10);X.fill();X.strokeStyle='#4a4540';X.lineWidth=3;for(let i=0;i<8;i++){X.beginPath();X.moveTo(SL+50+i*42,G-600);X.lineTo(SL+50+i*42,G-120);X.stroke();}
 X.fillStyle='#c9d1da';for(let i=0;i<5;i++){rr(SL+60+i*64,G-560,14,90,5);X.fill();}X.fillStyle='#e5484d';rr(SL+70,G-420,120,26,8);X.fill();
 X.fillStyle='#4a3f35';X.fillRect(SR-380,G-560,340,14);X.fillRect(SR-380,G-380,340,14);
 [['#2fe3cf',0],['#ffcc33',1],['#e5484d',2],['#ffffff',3],['#7fb6ec',4]].forEach(([c,i])=>{X.fillStyle=c;rr(SR-370+i*66,G-650,44,90,10);X.fill();X.fillStyle=lighten(c,-.3);rr(SR-360+i*66,G-470,44,90,10);X.fill();});
 X.fillStyle='#5b5650';X.fillRect(SL+430,G-700,SWD-860,700);X.strokeStyle='rgba(0,0,0,.25)';X.lineWidth=3;for(let y=G-690;y<G;y+=34){X.beginPath();X.moveTo(SL+430,y);X.lineTo(SR-430,y);X.stroke();}
 for(let i=0;i<3;i++){const lx=200+i*340;X.fillStyle='#fffaf0';rr(lx-110,ST+110,220,18,9);X.fill();addGlow(lx,ST+120,190,'rgba(255,240,215,A)',.6);lightCone(lx,ST+128,220,560,G-ST-120,'rgba(255,240,215,',.85);}
 g=X.createLinearGradient(0,G,0,SB);g.addColorStop(0,'#5a5550');g.addColorStop(1,'#2a2724');X.fillStyle=g;X.fillRect(SL,G,SWD,SB-G);
 X.fillStyle='rgba(255,240,215,.08)';for(let i=0;i<3;i++){X.beginPath();X.ellipse(200+i*340,G+120,160,20,0,0,7);X.fill();}
 haze(t,SL,ST+150,SWD,1100,30,12,'rgba(255,230,200,');}
// bucatarie: chiuveta cu farfurie unsuroasa
function kitchenSink(t,G){let g=X.createLinearGradient(0,ST,0,G);g.addColorStop(0,'#e9dcc6');g.addColorStop(1,'#d6c6aa');X.fillStyle=g;X.fillRect(SL,ST,SWD,SB-ST);
 X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=3;for(let x=SL;x<SR;x+=110){X.beginPath();X.moveTo(x,ST);X.lineTo(x,G);X.stroke();}for(let y=ST;y<G;y+=110){X.beginPath();X.moveTo(SL,y);X.lineTo(SR,y);X.stroke();}
 X.fillStyle='#87b8dd';rr(330,ST+180,420,360,12);X.fill();X.fillStyle='#bfe3ff';rr(345,ST+195,190,330,6);X.fill();rr(545,ST+195,190,330,6);X.fill();addGlow(540,ST+360,300,'rgba(255,255,240,A)',.35);
 X.fillStyle='#8a6a4a';X.fillRect(SL,G,SWD,60);X.fillStyle='#b4bcc6';rr(200,G-20,680,70,20);X.fill();X.fillStyle='#7d8790';rr(230,G-5,620,40,16);X.fill();
 X.fillStyle='#c9d1da';rr(520,G-260,30,250,12);X.fill();rr(520,G-260,150,30,12);X.fill();X.fillStyle='#6c757d';X.fillRect(SL,G+60,SWD,SB-G-60);}
// sectiune prin vopsea: straturi pe toata latimea
function paintStack(y0,o={}){const w=SWD;let g=X.createLinearGradient(0,y0+330,0,SB);g.addColorStop(0,'#8a939c');g.addColorStop(1,'#4b535b');X.fillStyle=g;X.fillRect(SL,y0+330,w,SB-y0-330);
 g=X.createLinearGradient(0,y0+110,0,y0+330);g.addColorStop(0,lighten(o.paint||'#9a1c24',.12));g.addColorStop(1,lighten(o.paint||'#9a1c24',-.2));X.fillStyle=g;X.fillRect(SL,y0+110,w,220);
 g=X.createLinearGradient(0,y0,0,y0+110);g.addColorStop(0,'rgba(220,240,255,.55)');g.addColorStop(1,'rgba(180,215,245,.3)');X.fillStyle=g;X.fillRect(SL,y0,w,110);X.fillStyle='rgba(255,255,255,.7)';X.fillRect(SL,y0,w,5);
 txt('LAC (STRAT TRANSPARENT)',SL+50,y0+58,26,'#ffffff','left',900);txt('VOPSEA',SL+50,y0+220,28,'#ffffff','left',900);txt('TABLĂ',SL+50,y0+390,26,'#ffffff','left',900);}
function grain(x,y,r,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.fillStyle='#8a6d4c';X.beginPath();X.moveTo(-r,0);X.lineTo(-r*.3,-r);X.lineTo(r,-r*.4);X.lineTo(r*.6,r*.5);X.lineTo(-r*.4,r*.7);X.closePath();X.fill();X.fillStyle='rgba(255,255,255,.25)';X.beginPath();X.moveTo(-r*.3,-r);X.lineTo(r,-r*.4);X.lineTo(0,-r*.2);X.closePath();X.fill();X.restore();}
function stamp(s,x,y,at,t,col=P.red,size=56){const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,y);X.rotate(-.08);X.scale(a,a);X.globalAlpha=cl(a);X.font=`900 ${size}px Montserrat`;const w=X.measureText(s).width+70;X.fillStyle='rgba(10,14,20,.5)';rr(-w/2,-size*.95,w,size*1.9,22);X.fill();X.strokeStyle=col;X.lineWidth=12;rr(-w/2,-size*.95,w,size*1.9,22);X.stroke();txt(s,0,4,size,col,'center',900);X.restore();}
function lupa(x,y,r,tx,ty,at,t,draw){const m=popA(t,at);if(m<=0)return;lineTo2(x,y+r*m*.8,tx,ty,cl(m));X.save();X.translate(x,y);X.scale(m,m);magnifier(0,0,r,draw);X.restore();}
function towelHand(x,y,sc,rot,col='#2fa8e3'){plushTowel(x,y,sc,rot,col);}
// sectiune prin vopsea aratata intr-o lupa mare deasupra masinii (ca omul sa vada unde e)
const LENS={cx:540,cy:820,r:330};
function lensBegin(t,dec,y0){dec(t);X.save();X.beginPath();X.arc(LENS.cx,LENS.cy,LENS.r,0,7);X.clip();X.fillStyle='#1b2633';X.fillRect(LENS.cx-LENS.r,LENS.cy-LENS.r,LENS.r*2,LENS.r*2);X.translate(LENS.cx,LENS.cy);X.scale(.62,.62);X.translate(-540,-(y0+140));}
function lensEnd(spot){X.restore();X.save();X.strokeStyle='rgba(255,255,255,.85)';X.lineWidth=5;X.setLineDash([14,10]);X.beginPath();X.moveTo(LENS.cx+LENS.r*.35,LENS.cy+LENS.r*.94);X.lineTo(spot[0],spot[1]);X.stroke();X.setLineDash([]);X.fillStyle=P.acc;circ(spot[0],spot[1],12);X.fill();X.strokeStyle='#e9eef3';X.lineWidth=16;circ(LENS.cx,LENS.cy,LENS.r);X.stroke();X.strokeStyle='rgba(0,0,0,.3)';X.lineWidth=4;circ(LENS.cx,LENS.cy,LENS.r+9);X.stroke();X.restore();}
