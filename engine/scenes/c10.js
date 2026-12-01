// CLIP 10 — yala înghețată
function keyBig(x,y,sc,rot,o={}){X.save();X.translate(x,y);X.rotate(rot||0);X.scale(sc,sc);
 const hot=o.hot||0;X.fillStyle=hot?`rgb(${Math.round(201+54*hot)},${Math.round(206-80*hot)},${Math.round(212-140*hot)})`:'#c9ced4';
 X.beginPath();X.moveTo(0,-22);X.lineTo(420,-22);for(let i=0;i<5;i++){X.lineTo(420-i*60,-22+((i%2)?30:10));X.lineTo(390-i*60,-22);}X.lineTo(420,22);X.lineTo(0,22);X.closePath();rr(0,-22,440,44,8);X.fill();
 if(o.broken){X.fillStyle=P.bg;X.fillRect(200,-30,30,60);}
 X.fillStyle='#2a3038';rr(-200,-90,210,180,50);X.fill();X.fillStyle='#3d4650';circ(-120,0,30);X.fill();
 if(hot>0){for(let i=0;i<3;i++){const ph=((o.t||0)*.9+i/3)%1;X.save();X.globalAlpha=(1-ph)*hot;X.strokeStyle='#ff9f5a';X.lineWidth=6;X.beginPath();for(let k=0;k<=6;k++)X.lineTo(40+k*60,-50-ph*120+Math.sin(k+ (o.t||0)*6)*8);X.stroke();X.restore();}}
 X.restore();}
function carCloseL(t,o={}){winterSky(t,.4);blocks(t,1200);parkingGround(1440);snowfall(t,40,5,.5);car(-344,1447,520,{});
 const kx=-344+1.7*520,ky=1447-0.86*520;X.strokeStyle=P.yel;X.lineWidth=6;circ(kx,ky,40);X.stroke();X.strokeStyle='rgba(233,238,243,.7)';X.lineWidth=6;X.beginPath();X.moveTo(kx,ky);X.lineTo(540-180,900+180);X.stroke();}
function xray(t){bgGrad('#0e1620','#0a0f15');X.save();X.globalAlpha=.25;X.drawImage(FROST,SL,ST,SWD,SHT);X.restore();X.strokeStyle='rgba(47,227,207,.25)';X.lineWidth=2;for(let y=500;y<1800;y+=60){X.beginPath();X.moveTo(SL,y);X.lineTo(SR,y);X.stroke();}}
S.yl0=(t,d)=>{winterSky(t,.5);blocks(t,1300);parkingGround(1300);snowfall(t,60,4,.6);
 frostCarSide(60,1640,200,1,t);
 const jig=Math.sin(t*22)*.12*cl(prog(t,d*.3,d*.5)*2);
 person(510,1700,.92,{t,flip:true,arm:-1.2+jig,breath:true,hold:(hx,hy)=>{X.fillStyle='#c9ced4';rr(hx-6,hy,12,50,4);X.fill();X.fillStyle='#2a3038';rr(hx-20,hy-30,40,34,10);X.fill();}});
 magnifier(760,820,190,()=>{X.fillStyle='#2c5280';X.fillRect(560,620,400,400);lockKey(760,840,.9,{ice:1});X.save();X.translate(760+Math.sin(t*22)*6,840-250);X.fillStyle='#c9ced4';rr(-12,0,24,150,6);X.fill();X.restore();});
 const a=popA(t,d*.6);if(a>0){X.save();X.translate(230,700);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
const yl1in=(t,d)=>{bgNight();const k=eo(prog(t,MARK.cheia??d*.6,(MARK.cheia??d*.6)+.7));
 pins(W/2,1050,1.15,false,k);
 
 
};
S.yl1=(t,d)=>{xray(t);const k=eo(prog(t,MARK.cheia??d*.6,(MARK.cheia??d*.6)+.8));
 X.save();X.translate(W/2,1080);X.scale(1.5,1.5);X.translate(-W/2,-1080);pins(W/2,1080,1.0,false,k);X.restore();
 X.save();X.translate(lerp(-200,60,k),1080);X.fillStyle='#2a3038';rr(-260,-90,200,180,50);X.fill();X.restore();
 popLabel('PIESE MICI ÎN YALĂ',W/2,700,MARK.piese??d*.3,46,P.acc,P.ink,t);popLabel('SE MIȘCĂ CÂND BAGI CHEIA',W/2,1460,MARK.misca??d*.55,42,'#24384c',P.white,t);};
const yl2in=(t,d)=>{bgNight();const ice=t>(MARK.inghetat??d*.4);
 pins(W/2,1050,1.15,ice,0);
 if(!ice){drops(W/2-150,780,6,t,300,180,4);}
 
 
};
S.yl2=(t,d)=>{xray(t);const ice=t>(MARK.inghetat??d*.4);pins(W/2,1080,1.15,ice,0);if(!ice)drops(W/2-150,800,6,t,300,200,4);
 popLabel('APĂ ÎNGHEȚATĂ',W/2,640,MARK.inghetat??d*.4,46,'#2f5d8a',P.white,t);popLabel('SE BLOCHEAZĂ',W/2,1420,MARK.blocheaza??d*.75,46,P.red,P.white,t);};
const yl3in=(t,d)=>{bgNight();lockKey(W/2,1250,1.8,{ice:1});
 const tw=Math.sin(t*12)*.12;keyBig(W/2,1250-430,1,Math.PI/2+tw*.3,{});
 
};
S.yl3=(t,d)=>{winterSky(t,.5);blocks(t,1300);parkingGround(1300);snowfall(t,50,4,.6);frostCarSide(60,1640,200,1,t);
 const tw=Math.sin(t*12)*.25;person(510,1700,.92,{t,flip:true,arm:-1.2+tw,breath:true});
 magnifier(760,820,190,()=>{X.fillStyle='#2c5280';X.fillRect(560,620,400,400);lockKey(760,840,.9,{ice:1});X.save();X.translate(760,840);X.rotate(tw);X.fillStyle='#2a3038';rr(-50,-200,100,110,30);X.fill();X.fillStyle='#c9ced4';rr(-10,-90,20,90,5);X.fill();X.restore();});
 popCross(940,640,55,MARK.forta??.3,t);popLabel('NU FORȚA',W/2,1700,MARK.forta??.3,56,P.red,P.white,t);};
const yl4in=(t,d)=>{bgNight();const br=prog(t,MARK.rupe??d*.3,(MARK.rupe??d*.3)+.4);
 lockKey(W/2,1250,1.8,{ice:1});
 keyBig(W/2,1250-430-br*260,1,Math.PI/2+br*.3,{broken:br>0});
 if(br>0){X.fillStyle='#c9ced4';rr(W/2-22,1160,44,110,6);X.fill();}
 
};
S.yl4=(t,d)=>{nightSky(1400);snowGround(1500);bigFlakes(t,30,3);bigCarDetail(540,1100,1100,1.72,-0.86,{});
 const br=prog(t,MARK.rupe??d*.3,(MARK.rupe??d*.3)+.5);const kx=440,ky=1100;
 X.fillStyle='rgba(214,236,247,.9)';X.beginPath();X.ellipse(kx,ky,60,40,0,0,7);X.fill();
 X.fillStyle='#c9d1d8';rr(kx-12,ky-140,24,140,6);X.fill();
 X.save();X.translate(kx+br*160,ky-140-br*260);X.rotate(br*2.4);X.fillStyle='#c9d1d8';rr(-12,-120,24,120,6);X.fill();X.fillStyle='#2a3038';rr(-70,-280,140,160,40);X.fill();X.restore();
 if(br>0&&br<.3){X.fillStyle='rgba(255,255,255,.6)';X.fillRect(SL,ST,SWD,SHT);}
 hand(kx+br*160,ky-300-br*260,1.3,br);
 popLabel('CHEIA SE RUPE ÎN YALĂ',W/2,1580,MARK.rupe??d*.3,50,P.red,P.white,t);};
const yl5in=(t,d)=>{bgGrad('#1b2a3d','#101823');
 lockKey(330,1100,1.3,{ice:1-eo(prog(t,d*.4,d))});
 sprayCan(800,1000,1.1,'#2f6fb5','YALE',-.6);if(t>d*.3)sprayMist(700,880,Math.PI*.85,t,260);
 
};
S.yl5=(t,d)=>{carCloseL(t);const kx=-344+1.7*520,ky=1447-0.86*520;
 sprayCan(kx+260,ky-200,1.1,'#2f6fb5','YALE',-.8);if(t>d*.25)sprayMist(kx+120,ky-70,Math.PI*.78,t,180);
 const m=eo(prog(t,d*.4,d));X.fillStyle=`rgba(214,236,247,${1-m})`;circ(kx,ky,48);X.fill();
 popLabel('SPRAY DEZGHEȚANT PENTRU YALE',W/2,560,MARK.spray??.3,42,P.acc,P.ink,t);};
const yl6in=(t,d)=>{bgNight();const m=eo(prog(t,MARK.topeste??d*.45,d));
 pins(W/2,1050,1.15,m<.9,0);
 if(m>0&&m<1){X.save();X.globalAlpha=1-m;for(let i=0;i<5;i++){X.fillStyle='rgba(150,210,240,.9)';circ(W/2-300+i*150,1060+m*60,14);X.fill();}X.restore();}
 
};
S.yl6=(t,d)=>{xray(t);const m=eo(prog(t,MARK.topeste??d*.45,d));pins(W/2,1080,1.15,m<.9,0);
 const R=rnd(3);for(let i=0;i<16;i++){const ph=(t*1.2+R())%1;X.fillStyle='rgba(255,111,174,.85)';circ(W/2-380+ph*760,1080+Math.sin(ph*12+i)*10,8);X.fill();}
 if(m>0&&m<1){X.save();X.globalAlpha=1-m;for(let i=0;i<5;i++){X.fillStyle='rgba(150,210,240,.9)';circ(W/2-300+i*150,1090+m*60,14);X.fill();}X.restore();}
 popLabel('ALCOOL',W/2,640,MARK.alcool??.3,52,'#ff6fae',P.ink,t);popLabel('TOPEȘTE GHEAȚA',W/2,1420,MARK.topeste??d*.45,46,P.acc,P.ink,t);};
const yl7in=(t,d)=>{bgNight();
 const heat=eo(prog(t,MARK.incalzeste??d*.1,(MARK.incalzeste??d*.1)+1.2)),ins=eo(prog(t,MARK.bag??d*.6,(MARK.bag??d*.6)+.8));
 lockKey(W/2,1250,1.4,{ice:1-ins*.6});
 keyBig(W/2,lerp(640,810,ins),1,Math.PI/2,{hot:heat*(1-ins*.5),t});
 
 
};
S.yl7=(t,d)=>{const heat=eo(prog(t,MARK.incalzeste??d*.1,(MARK.incalzeste??d*.1)+1.2)),ins=eo(prog(t,MARK.bag??d*.6,(MARK.bag??d*.6)+.8));
 if(t<(MARK.bag??d*.6)){winterSky(t,.3);blocks(t,1300);parkingGround(1300);
  keyBig(300,980,1.3,0,{hot:heat,t});hand(250,1080,1.2,0);
  // lighter flame under the blade
  X.fillStyle='#d64545';rr(560,1160,70,140,14);X.fill();const fl=1+Math.sin(t*30)*.1;X.save();X.translate(595,1150);X.scale(fl,fl);X.fillStyle='#ffb000';X.beginPath();X.moveTo(0,-90);X.quadraticCurveTo(40,-20,0,0);X.quadraticCurveTo(-40,-20,0,-90);X.fill();X.fillStyle='#fff3a0';X.beginPath();X.moveTo(0,-50);X.quadraticCurveTo(18,-14,0,0);X.quadraticCurveTo(-18,-14,0,-50);X.fill();X.restore();
  popLabel('DOAR PARTEA DE METAL',W/2,640,MARK.metal??d*.3,44,P.red,P.white,t);}
 else{carCloseL(t);magnifier(540,900,300,()=>{X.fillStyle='#2c5280';X.fillRect(200,560,700,700);lockKey(540,960,1.3,{ice:1-ins*.7});keyBig(540,lerp(420,540,ins),.8,Math.PI/2,{hot:heat*(1-ins*.5),t});});
  label('UȘOR, AȘTEAPTĂ',W/2,1290,44,1,P.acc,P.ink);}};
const yl8in=(t,d)=>{bgNight();
 X.save();X.translate(W/2,1050);X.rotate(t*2);X.strokeStyle=P.acc;X.lineWidth=18;X.lineCap='round';X.beginPath();X.arc(0,0,200,.3,Math.PI*1.7);X.stroke();X.restore();
 const an=t*2+Math.PI*1.7;arrow(W/2+Math.cos(an-.2)*200,1050+Math.sin(an-.2)*200,W/2+Math.cos(an)*200,1050+Math.sin(an)*200,P.acc,16);
 txt('×3',W/2,1060,110,'#fff','center',900);
};
S.yl8=(t,d)=>{carCloseL(t);const kx=-344+1.7*520,ky=1447-0.86*520;
 X.save();X.translate(kx,ky);X.rotate(t*2.4);X.strokeStyle=P.acc;X.lineWidth=16;X.lineCap='round';X.beginPath();X.arc(0,0,130,.3,Math.PI*1.7);X.stroke();X.restore();
 label('×'+Math.min(3,1+Math.floor(prog(t,0,d)*3)),W/2,640,90,1,'#10161d','#fff');};
const yl9in=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,20,6,.4);
 const p=prog(t,.2,d*.5),fr=eo(prog(t,MARK.ingheata??d*.7,(MARK.ingheata??d*.7)+.8));
 lockKey(W/2,1200,1.6,{ice:fr});
 kettle(760,780,1,eo(p),t);
 if(p>0&&fr<.5){X.fillStyle='rgba(255,170,120,.85)';for(let i=0;i<10;i++){const ph=(t*1.5+i/10)%1;circ(lerp(880,560,ph),lerp(720,1150,ph),8);X.fill();}}
 
 
};
S.yl9=(t,d)=>{winterSky(t,.5);blocks(t,1300);parkingGround(1300);snowfall(t,40,6,.5);frostCarSide(60,1640,200,1,t);
 const p=prog(t,.2,d*.5),fr=eo(prog(t,MARK.ingheata??d*.7,(MARK.ingheata??d*.7)+.8));
 person(560,1700,.92,{t,flip:true,arm:-1.6,breath:true,hold:(hx,hy)=>{kettle(hx-40,hy-20,.45,eo(p),t);}});
 magnifier(760,820,190,()=>{X.fillStyle='#2c5280';X.fillRect(560,620,400,400);lockKey(760,840,.9,{ice:fr});if(p>0&&fr<.5)drops(760,700,6,t,80,200,4);});
 popCross(220,700,60,MARK.turna??.3,t);popLabel('ÎNGHEAȚĂ LA LOC',W/2,1700,MARK.ingheata??d*.7,46,'#2f5d8a',P.white,t);};
S.yl10=(t,d)=>{winterSky(t,.1);blocks(t,1300);parkingGround(1300);snowfall(t,40,6,.5);
 // house with spray inside, car crossed
 X.save();X.translate(330,1080);X.fillStyle='#24384c';X.beginPath();X.moveTo(-220,-60);X.lineTo(0,-260);X.lineTo(220,-60);X.closePath();X.fill();rr(-180,-60,360,320,10);X.fill();X.restore();
 sprayCan(330,1130,.6,'#2f6fb5','');popCheck(330,780,50,MARK.casa??.3,t);
 X.save();X.translate(560,1220);car(0,0,100,{});X.restore();sprayCan(830,1090,.4,'#2f6fb5','');popCross(800,900,50,MARK.masina??d*.7,t);
 popLabel('ÎN CASĂ / GEANTĂ',330,1480,MARK.casa??.3,40,P.grn,P.ink,t);popLabel('NU ÎN MAȘINĂ',790,1480,MARK.masina??d*.7,40,P.red,P.white,t);
};
nextCard('PETE DE SARE\nPE COVORAȘE?',(t)=>{X.save();X.scale(.45,.45);matTop(-200,-150,400,300,{salt:1});X.restore();});
