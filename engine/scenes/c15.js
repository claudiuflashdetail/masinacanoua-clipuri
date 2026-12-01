// CLIP 15 — faruri cu gheață (LED)
function iceCrust(x,y,w,h,a,seed=3){if(a<=0)return;X.save();X.globalAlpha=a;X.fillStyle='rgba(214,236,248,.92)';rr(x,y,w,h,Math.min(w,h)*.35);X.fill();const R=rnd(seed);X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=2.5;for(let i=0;i<Math.max(8,w*h/2500);i++){const x0=x+R()*w,y0=y+R()*h;X.beginPath();X.moveTo(x0,y0);for(let k=0;k<4;k++)X.lineTo(x0+(R()-.5)*w*.25,y0+(R()-.5)*h*.25);X.stroke();}
 X.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<w*h/900;i++){circ(x+R()*w,y+R()*h,1+R()*3);X.fill();}X.restore();}
function lensClose(cx,cy,sc,o={}){X.save();X.translate(cx,cy);X.scale(sc,sc);
 X.fillStyle='#2c5280';rr(-520,-260,1040,520,160);X.fill();X.fillStyle='#16202c';rr(-470,-210,940,420,140);X.fill();
 const lg=X.createLinearGradient(0,-200,0,200);lg.addColorStop(0,'#3a4a60');lg.addColorStop(1,'#1c2633');X.fillStyle=lg;rr(-450,-190,900,380,130);X.fill();
 // LED projectors
 [-220,40,260].forEach((x,i)=>{X.fillStyle='#0d1218';circ(x,0,i==0?110:70);X.fill();const g=X.createRadialGradient(x,0,4,x,0,i==0?100:62);g.addColorStop(0,o.on?'#ffffff':'#8fa2b8');g.addColorStop(1,o.on?'#cfe6ff':'#2d3b4c');X.fillStyle=g;circ(x,0,i==0?96:60);X.fill();});
 X.strokeStyle=o.on?'#e8f4ff':'#5d6f84';X.lineWidth=14;X.beginPath();X.moveTo(-400,140);X.quadraticCurveTo(0,180,400,120);X.stroke();
 X.fillStyle='rgba(255,255,255,.18)';X.beginPath();X.moveTo(-420,-170);X.lineTo(-250,-180);X.lineTo(-380,160);X.lineTo(-440,140);X.fill();
 if(o.scr>0){X.strokeStyle=`rgba(255,255,255,${.85*o.scr})`;X.lineWidth=2.5;const R=rnd(6);for(let i=0;i<30;i++){const x0=-420+R()*700,y0=-170+R()*340;X.beginPath();X.moveTo(x0,y0);X.lineTo(x0+120+R()*220,y0+(R()-.5)*30);X.stroke();}}
 if(o.after)o.after();
 X.restore();}
S.f0=(t,d)=>{const z=lerp(1,1.08,t/d);X.save();X.translate(540,1500);X.scale(z,z);X.translate(-540,-1500);
 const G=1440;parkNight(t,G,{right:false,lampX:1020});
 carFrontD(540,1830,1.2,{col:'#2c5280',lights:true,t,roofSnow:.6,hoodSnow:.5});
 [-1,1].forEach(sd=>iceCrust(540+sd*320*1.2-104,1830-210*1.2-38,208,76,1,sd>0?3:7));
 // weak blotchy beam
 X.save();X.globalAlpha=.12;X.fillStyle='#fff4d6';X.beginPath();X.moveTo(150,1580);X.lineTo(-200,1900);X.lineTo(400,1900);X.fill();X.beginPath();X.moveTo(930,1580);X.lineTo(700,1900);X.lineTo(1280,1900);X.fill();X.restore();
 bigFlakes(t,40,5);X.restore();
 const a=popA(t,d*.5);if(a>0){X.save();X.translate(820,620);X.scale(a,a);circ(0,0,74);X.fillStyle=P.acc;X.fill();txt('?',0,6,100,P.ink,'center',900);X.restore();}
};
S.f1=(t,d)=>{ // halogen vs LED cutaway
 bgGrad('#0f1720','#18222e');X.save();X.translate(540,1100);X.scale(1.2,1.2);X.translate(-540,-1100);const melt=eo(prog(t,d*.2,d*.9));
 [[280,'BEC CLASIC',true],[800,'LED',false]].forEach(([x,n,hot],k)=>{
  X.save();X.translate(x,1060);
  X.fillStyle='#1c2531';rr(-220,-300,440,600,60);X.fill();X.strokeStyle='#33404f';X.lineWidth=5;X.stroke();
  // reflector
  X.fillStyle='#8a96a3';X.beginPath();X.arc(0,60,180,Math.PI*1.1,Math.PI*1.9,false);X.lineTo(0,60);X.fill();X.fillStyle='#c9d1da';X.beginPath();X.arc(0,60,160,Math.PI*1.12,Math.PI*1.88);X.lineTo(0,60);X.fill();
  if(hot){X.fillStyle='#ffe9a8';X.beginPath();X.ellipse(0,-40,40,60,0,0,7);X.fill();glow(0,-40,220,'rgba(255,170,80,A)',.7);
   for(let i=0;i<5;i++){const ph=(t*.9+i/5)%1;X.save();X.globalAlpha=1-ph;X.strokeStyle='#ff8a4a';X.lineWidth=6;X.beginPath();for(let k2=0;k2<8;k2++)X.lineTo(-60+i*30+Math.sin(k2+t*6)*10,-110-ph*150-k2*10);X.stroke();X.restore();}}
  else{X.fillStyle='#e8f4ff';rr(-26,-60,52,52,8);X.fill();X.fillStyle='#3a434e';rr(-60,-8,120,40,8);X.fill();glow(0,-34,120,'rgba(200,230,255,A)',.4);}
  // lens with ice at front (top)
  X.fillStyle='rgba(160,200,230,.5)';rr(-200,-300,400,40,14);X.fill();
  iceCrust(-200,-360,400,70,hot?1-melt:1,k+3);
  if(hot&&melt>.3)for(let i=0;i<6;i++){const ph=(t*1.4+i/6)%1;X.fillStyle='rgba(150,210,245,.9)';circ(-150+i*60,-300+ph*80,8);X.fill();}
  X.restore();
  X.save();X.translate(x,1400);X.scale(.5,.5);thermo(0,0,hot?.9:.2,hot?'#ff6a4a':'#5aa9ff');X.restore();
  label(n,x,620,44,1,hot?'#a63b2e':'#2f5d8a',P.white);
  if(t>d*.6)(hot?popCheck:popCross)(x,1560,44,d*.6,t);});
 X.restore();popLabel('NU TOPEȘTE GHEAȚA',800,1700,MARK.led??d*.5,36,P.red,P.white,t);
};
S.f2=(t,d)=>{ // POV night road with weak iced beams
 X.fillStyle='#05080e';X.fillRect(SL,ST,SWD,SHT);
 const hz=1000;X.fillStyle='#0b1220';X.fillRect(SL,ST,SWD,hz-ST);
 // road
 X.fillStyle='#1a1f28';X.beginPath();X.moveTo(470,hz);X.lineTo(610,hz);X.lineTo(1300,SB);X.lineTo(-220,SB);X.fill();
 for(let i=0;i<6;i++){const f=((t*.9+i/6)%1);const y=lerp(hz,SB,f*f),w=lerp(4,40,f*f),h=lerp(6,120,f*f);X.fillStyle='rgba(255,255,255,.5)';X.fillRect(540-w/2,y,w,h);}
 // beams: blotchy because of ice
 X.save();X.globalAlpha=.35;const R=rnd(4);for(let i=0;i<10;i++){X.fillStyle=`rgba(255,244,214,${.2+R()*.4})`;X.beginPath();X.ellipse(540+(R()-.5)*500,hz+300+R()*500,120+R()*160,40+R()*60,0,0,7);X.fill();}X.restore();
 // sign barely visible + pedestrian silhouette
 X.fillStyle='rgba(120,130,140,.4)';X.fillRect(860,hz-260,10,260);X.beginPath();X.moveTo(865,hz-420);X.lineTo(960,hz-260);X.lineTo(770,hz-260);X.fill();
 X.save();X.globalAlpha=.35;personD(300,hz+260,.55,{t,walk:true,face:1});X.restore();
 snowfall(t,40,3,.5);
 // dashboard frame
 const gd=X.createLinearGradient(0,1500,0,SB);gd.addColorStop(0,'#14181d');gd.addColorStop(1,'#0a0d10');X.fillStyle=gd;X.beginPath();X.moveTo(SL,1560);X.quadraticCurveTo(540,1480,SR,1560);X.lineTo(SR,SB);X.lineTo(SL,SB);X.fill();
 X.strokeStyle='#0b0e11';X.lineWidth=46;circ(300,1900,300);X.stroke();
 const m=popA(t,d*.2);if(m>0){X.save();X.translate(820,560);X.scale(m,m);magnifier(0,0,170,()=>{X.fillStyle='#1c2c52';X.fillRect(-170,-170,340,340);lensClose(0,0,.33,{on:true});iceCrust(-160,-90,320,180,1,5);});X.restore();}
 popLabel('LUMINA ABIA TRECE',W/2,1380,MARK.lumina??d*.5,46,P.red,P.white,t);
};
S.f3=(t,d)=>{ // scraper on polycarbonate lens -> scratches
 bgGrad('#101820','#19232f');
 const scr=eo(prog(t,d*.2,d*.85));
 lensClose(540,980,1.0,{on:false,scr});
 const sx=lerp(120,960,(Math.sin(t*3)+1)/2);scraper(sx,940,1.4,-Math.PI/2);hand(sx+260,940,1.1,-Math.PI/2);
 for(let i=0;i<8;i++){const ph=(t*2+i/8)%1;X.fillStyle='rgba(225,242,252,.9)';circ(sx-40-ph*80,920+i*10,5);X.fill();}
 popLabel('POLICARBONAT',W/2,560,MARK.policarbonat??d*.5,48,'#24384c',P.ice,t);
 const m=popA(t,d*.6);if(m>0){X.save();X.translate(800,1500);X.scale(m,m);magnifier(0,0,170,()=>{X.fillStyle='#2b3a4e';X.fillRect(-170,-170,340,340);X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=5;const R=rnd(2);for(let i=0;i<9;i++){const y=-120+i*30;X.beginPath();X.moveTo(-160,y);X.lineTo(160,y+(R()-.5)*30);X.stroke();}});X.restore();}
 popCross(300,1500,60,d*.65,t);popLabel('SE ZGÂRIE UȘOR',300,1680,d*.7,40,P.red,P.white,t);
};
S.f4=(t,d)=>{ // foam broom, then de-icer spray on headlight (3/4 close)
 const G=1300;parkNight(t,G,{right:false,lampX:1020});
 const ph2=(MARK.spray??d*.45);
 X.save();X.translate(540,2300);X.scale(2.1,2.1);X.translate(-540,-2300);
 carFrontD(700,2300,1,{col:'#2c5280',t,hoodSnow:t<ph2?.6:0,lightSnow:0});X.restore();
 const lx=700-320*2.1,ly=2300-(2300-(2300-210))*2.1; // left headlight screen pos
 const hx=540+(700-320-540)*2.1,hy=2300+(-210)*2.1;
 const iceA=1-eo(prog(t,ph2+.4,d*1.2))*.5;iceCrust(hx-200,hy-76,400,152,iceA,4);
 if(t<ph2){const bx=hx+Math.sin(t*4)*120;foamBroom(bx,hy-300,Math.PI/2,1.9);for(let i=0;i<10;i++){const p=(t*2+i/10)%1;X.fillStyle=`rgba(250,252,255,${1-p})`;circ(bx+(i-5)*20,hy-200+p*200,6);X.fill();}popLabel('PERIE DIN SPUMĂ',W/2,560,0.2,46,'#1e2a38',P.white,t);}
 else{sprayBottle(hx+330,hy-260,1.3,'#5aa9ff','DEZGHEȚ',.5);sprayCone(hx+250,hy-300,2.5,t,320,'rgba(200,235,255,',36);popLabel('SPRAY DE DEZGHEȚAT',W/2,560,ph2,46,P.acc,P.ink,t);}
 bigFlakes(t,20,3);
};
S.f5=(t,d)=>{ // wait one minute, then wipe
 bgGrad('#101820','#19232f');
 const w=eio(prog(t,(MARK.sterge??d*.4),d*.95));
 lensClose(540,1050,1.0,{on:w>.95,after:()=>{X.save();X.beginPath();X.rect(-450+900*w,-200,900,400);X.clip();iceCrust(-450,-190,900,380,1,8);X.fillStyle='rgba(120,180,220,.35)';const R=rnd(3);for(let i=0;i<30;i++){X.beginPath();X.ellipse(-420+R()*840,-170+R()*340,14+R()*20,8+R()*10,0,0,7);X.fill();}X.restore();}});
 if(w>0&&w<1){microfiber(-450+900*w+540,1050+Math.sin(t*8)*30,1.3,0);hand(-450+900*w+640,1180,1.1,-.4);}
 const c=popA(t,.1);if(c>0){X.save();X.translate(W/2,560);X.scale(c,c);X.fillStyle='rgba(20,30,45,.85)';circ(0,0,120);X.fill();clockRing2(0,0,95,eo(prog(t,.1,(MARK.sterge??d*.4))),P.acc);txt('1 MIN',0,4,40,'#fff','center',900);X.restore();}
 popLabel('LAVETĂ DIN MICROFIBRĂ',W/2,1560,MARK.microfibra??d*.7,42,P.acc,P.ink,t);
};
S.f6=(t,d)=>{ // warm water ok, boiling no
 bgGrad('#141b25','#0c1118');
 [[290,true],[790,false]].forEach(([x,ok])=>{X.save();X.translate(x,1150);
  X.fillStyle='#202733';rr(-200,-90,400,180,60);X.fill();X.fillStyle='#e8f0ff';rr(-180,-70,360,140,50);X.fill();iceCrust(-180,-70,360,140,ok?1-eo(prog(t,d*.3,d*.8)):1,ok?2:9);
  if(!ok&&t>d*.5){crackLines(0,0,160,eo(prog(t,d*.5,d*.8)),4,4);}
  X.restore();
  // pouring vessel
  const px=x+60,py=760;if(ok){bottle(px,py,.8,{col:'#ffb36b',level:.7,tag:'CALDĂ',tagSize:40});}else{kettle(px,py,.9,1,t);steam(px-40,py-120,t,4,1,.6);}
  waterStream(px-80,py+60,x,1080,t,10);
  X.save();X.translate(x,1500);X.scale(.55,.55);thermo(0,0,ok?.45:.95,ok?'#ffb36b':'#ff3b3b');X.restore();
  label(ok?'CĂLDUȚĂ':'FIERBINTE',x,1640,42,1,ok?P.grn:P.red,ok?P.ink:P.white);
  (ok?popCheck:popCross)(x,1760,40,d*.6,t);});
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-200,10);X.fillStyle='#24384c';rr(-110,-60,220,120,20);X.fill();crackLines(0,0,60,1,3,3);X.restore();txt('CĂLDURĂ LA MAXIM?',90,5,40,'#fff','center',900);};
