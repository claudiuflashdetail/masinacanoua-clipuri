// CLIP 17 — sare pe jante
function wheelScene(t,o={}){ // wheel arch close-up of side of car, wheel big
 X.fillStyle=o.bay?'#4a545f':'#2b3240';X.fillRect(SL,ST,SWD,SHT);
 if(o.bay){washBay2(t,{});}else{nightSky(900);apartmentBlock(-100,900,420,500,61,t,true);apartmentBlock(700,900,440,560,63,t,true);X.fillStyle='#3a414c';X.fillRect(SL,900,SWD,SB-900);const R=rnd(2);X.fillStyle='rgba(170,160,140,.5)';for(let i=0;i<30;i++){X.beginPath();X.ellipse(SL+R()*SWD,1500+R()*400,40+R()*80,8+R()*8,0,0,7);X.fill();}}
 // body panel above wheel
 const col='#3f6fa8';const g=X.createLinearGradient(0,600,0,1100);g.addColorStop(0,lighten(col,.2));g.addColorStop(1,lighten(col,-.3));X.fillStyle=g;X.beginPath();X.moveTo(SL,600);X.lineTo(SR,640);X.lineTo(SR,1600);X.lineTo(SL,1600);X.fill();
 X.fillStyle='#0b0e12';X.beginPath();X.arc(540,1350,470,Math.PI,0);X.lineTo(1010,1600);X.lineTo(70,1600);X.fill();
 X.fillStyle=o.bay?'#5b6672':'#2f3540';X.fillRect(SL,1600,SWD,SB-1600);
 // tire
 X.fillStyle='#16191e';circ(540,1340,420);X.fill();X.strokeStyle='#22262d';X.lineWidth=6;for(let i=0;i<36;i++){const a=i/36*6.28+(o.rot||0);X.beginPath();X.moveTo(540+Math.cos(a)*390,1340+Math.sin(a)*390);X.lineTo(540+Math.cos(a)*418,1340+Math.sin(a)*418);X.stroke();}
 wheelClose(540,1340,340,o);}
S.j0=(t,d)=>{ // wide: car driving through salty slush, magnifier on wheel
 roadScene(t,{speed:1000,slush:true,dawn:.2});const s=250,x=40,y=1660;drivingCar(x,y,s,t,{col:'#3f6fa8',dirt:.7,sprayCol:'rgba(200,190,170,'});
 const m=popA(t,d*.15);if(m>0){X.save();X.translate(700,700);X.scale(m,m);magnifier(0,0,240,()=>{X.fillStyle='#0b0e12';X.fillRect(-240,-240,480,480);wheelClose(0,0,220,{salt:1,dust:.9,rot:t*3});});X.restore();}
 const a=popA(t,d*.55);if(a>0){X.save();X.translate(240,560);X.scale(a,a);circ(0,0,74);X.fillStyle=P.acc;X.fill();txt('?',0,6,100,P.ink,'center',900);X.restore();}
};
S.j1=(t,d)=>{ // microscopic: iron shards + salt cubes on rim
 bgGrad('#0f1720','#18222e');
 X.save();X.translate(540,1000);magnifier(0,0,460,()=>{const g=X.createLinearGradient(-460,-460,460,460);g.addColorStop(0,'#cfd6dd');g.addColorStop(1,'#8f99a4');X.fillStyle=g;X.fillRect(-460,-460,920,920);
  const fe=cl((t-(MARK.fier??d*.4))/.5),sa=cl((t-(MARK.sare1??d*.7))/.5);const R=rnd(4);
  for(let i=0;i<26;i++){const x=-400+R()*800,y=-400+R()*800,r=12+R()*20;X.save();X.globalAlpha=fe;X.translate(x,y);X.rotate(R()*3);X.fillStyle='#3a3f46';X.beginPath();X.moveTo(-r,-r*.3);X.lineTo(r*.2,-r);X.lineTo(r,r*.2);X.lineTo(-r*.3,r*.6);X.closePath();X.fill();X.fillStyle='#b4582c';circ(r*.2,0,r*.35);X.fill();X.restore();}
  for(let i=0;i<20;i++){const x=-400+R()*800,y=-400+R()*800,r=14+R()*18;X.save();X.globalAlpha=sa;X.translate(x,y);X.rotate(R()*.8);X.fillStyle='rgba(245,245,240,.95)';X.fillRect(-r,-r,2*r,2*r);X.strokeStyle='rgba(190,200,210,.9)';X.lineWidth=3;X.strokeRect(-r,-r,2*r,2*r);X.restore();}});X.restore();
 popLabel('PRAF DE FRÂNĂ (FIER)',W/2,1560,MARK.fier??d*.4,42,'#3a3f46',P.white,t);popLabel('SARE',W/2,1690,MARK.sare1??d*.7,46,P.white,P.ink,t);
};
S.j2=(t,d)=>{ // cross-section: wet film + corrosion blisters growing
 bgGrad('#0f1720','#18222e');const c=eo(prog(t,d*.2,d*.95));
 const top=1180;X.fillStyle='#c9d1da';X.fillRect(SL,top,SWD,70);X.fillStyle='#9aa3ad';X.fillRect(SL,top+70,SWD,SB-top-70);txt('LAC JANTĂ',W-30,top+38,28,'#3a414b','right',900);txt('ALUMINIU',W-30,top+200,28,'#3a414b','right',900);
 X.fillStyle='rgba(120,190,235,.75)';X.beginPath();X.moveTo(SL,top);for(let x=SL;x<=SR;x+=40)X.lineTo(x,top-30-Math.sin(x*.02+t)*8);X.lineTo(SR,top);X.fill();
 gritStones(60,1020,top-10,14,5,0,1,.9);
 const R=rnd(9);for(let i=0;i<8;i++){const x=120+R()*840,r=(20+R()*40)*c;X.fillStyle='#e8e2d4';X.beginPath();X.arc(x,top+10,r,Math.PI,0);X.fill();X.fillStyle='rgba(120,110,95,.8)';X.beginPath();X.ellipse(x,top+40,r*.8,r*.5,0,0,7);X.fill();}
 const cal=popA(t,d*.4);if(cal>0){X.save();X.translate(W/2,600);X.scale(cal,cal);calendar(0,0,1,[1,2,3,4,5,6,7],t);X.restore();}
 popLabel('CORODEAZĂ',W/2,1520,MARK.corodeaza??d*.6,50,P.red,P.white,t);
};
S.j3=(t,d)=>{ // hot brakes: spray flash-dries -> spots
 wheelScene(t,{salt:.8,dust:.6,hot:true});
 for(let i=0;i<6;i++){const ph=(t*1+i/6)%1;X.save();X.globalAlpha=1-ph;X.strokeStyle='#ff6a3a';X.lineWidth=7;X.beginPath();for(let k=0;k<8;k++)X.lineTo(380+i*60+Math.sin(k+t*6)*10,1000-ph*240-k*12);X.stroke();X.restore();}
 const sp=t>d*.45;if(sp){sprayBottle(900,700,1.2,'#9b59b6','JANTE',.5);sprayCone(820,640,2.4,t,300,'rgba(200,150,230,',30);
  const R=rnd(7);for(let i=0;i<24;i++){X.fillStyle='rgba(240,235,225,.8)';X.beginPath();X.ellipse(380+R()*320,1200+R()*300,10+R()*14,7,0,0,7);X.fill();}steam(540,1100,t,5,1.2,.5);}
 X.save();X.translate(160,560);X.scale(.55,.55);thermo(0,0,.95,'#ff3b3b');X.restore();
 popLabel('FRÂNE FIERBINȚI',W/2,560,MARK.fierbinti??d*.3,44,'#a63b2e',P.white,t);popLabel('PETE',W/2,1760,MARK.pete??d*.8,46,P.red,P.white,t);
};
S.j4=(t,d)=>{ // wide: parked in the bay, person waits, brakes cool
 const f=eo(prog(t,0,d*.9));washBay2(t,{});const s=230,x=-60,y=1720;carD(x,y,s,{col:'#3f6fa8',dirt:.5});
 const wx=x+3.78*s,wy=y-.345*s;glow(wx,wy,180*(1-f)+1,'rgba(255,90,40,A)',.6*(1-f));
 for(let i=0;i<4;i++){const ph=(t*.8+i/4)%1;X.save();X.globalAlpha=(1-ph)*(1-f);X.strokeStyle='#ff6a3a';X.lineWidth=6;X.beginPath();for(let k=0;k<8;k++)X.lineTo(wx-60+i*40+Math.sin(k+t*6)*8,wy-80-ph*160-k*10);X.stroke();X.restore();}
 personD(980,1770,1.0,{t,face:-1,arm:-.6,hold:(hx,hy)=>{X.fillStyle='#111';rr(hx-20,hy-40,40,70,8);X.fill();X.fillStyle='#5aa9ff';rr(hx-16,hy-36,32,56,6);X.fill();}});
 X.save();X.translate(170,560);X.scale(.55,.55);thermo(0,0,lerp(.95,.25,f),f<.5?'#ff3b3b':'#5aa9ff');X.restore();
 const c=popA(t,.1);if(c>0){X.save();X.translate(820,560);X.scale(c,c);X.fillStyle='rgba(20,30,45,.85)';circ(0,0,110);X.fill();clockRing2(0,0,86,f,P.acc);txt('AȘTEAPTĂ',0,4,26,'#fff','center',900);X.restore();}
 popLabel('LASĂ-LE SĂ SE RĂCEASCĂ',W/2,780,MARK.raceasca??d*.3,40,P.acc,P.ink,t);
};
S.j5=(t,d)=>{ // wide: person rinses the wheel with the lance
 const f=eo(prog(t,0,d));washBay2(t,{});const s=230,x=-160,y=1720;carD(x,y,s,{col:'#3f6fa8',dirt:.5*(1-f)});
 const wx=x+3.78*s,wy=y-.345*s;
 personD(1000,1780,1.05,{t,face:-1,arm:-1.0});lance(905,1360,2.45,t,true);
 X.save();X.beginPath();X.arc(wx,wy,.3*s,0,7);X.clip();const R=rnd(3);for(let i=0;i<40;i++){X.fillStyle=`rgba(240,240,232,${.8*(1-f)})`;circ(wx+(R()-.5)*.6*s,wy+(R()-.5)*.6*s,3+R()*3);X.fill();}X.restore();
 for(let i=0;i<20;i++){const ph=(t*2+i/20)%1;X.fillStyle='rgba(200,190,170,.7)';circ(wx-60+(i%8)*16,wy+60+ph*120,4);X.fill();}
 popLabel('CLĂTEȘTE BINE',W/2,780,d*.2,46,P.acc,P.ink,t);
};
S.j6=(t,d)=>{const pu=eo(prog(t,(MARK.mov??d*.55)-.4,d));wheelScene(t,{bay:true,dust:.5,purple:pu});
 sprayBottle(920,640,1.3,'#ffcc33','JANTE',.5);sprayCone(840,580,2.35,t,360,'rgba(255,240,180,',34);
 popLabel('DIZOLVĂ FIERUL',W/2,560,MARK.dizolva??d*.35,46,'#1e2a38',P.white,t);popLabel('SE FACE MOV',W/2,1760,MARK.mov??d*.55,48,'#8e44ad',P.white,t);
};
S.j7=(t,d)=>{const r=eio(prog(t,(MARK.clateste7??d*.55),d));wheelScene(t,{bay:true,purple:1-r,dust:.5*(1-r)});
 if(r>0&&r<1){lance(1000,620,2.3,t,true);}
 if(r>=1){X.save();X.globalCompositeOperation='lighter';X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=8;X.beginPath();X.arc(540,1340,260,-2.4,-1.6);X.stroke();X.restore();popCheck(W/2,1100,60,d*.92,t);}
 const c=popA(t,.1);if(c>0){X.save();X.translate(820,560);X.scale(c,c);X.fillStyle='rgba(20,30,45,.85)';circ(0,0,110);X.fill();clockRing2(0,0,86,eo(prog(t,.1,MARK.clateste7??d*.55)),P.acc);txt('MIN',0,4,32,'#fff','center',900);X.restore();}
 popLabel('NU O LĂSA SĂ SE USUCE',W/2,1760,MARK.usuce??d*.3,40,P.red,P.white,t);
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-210,20);X.fillStyle='#0b0e12';X.beginPath();X.arc(0,40,100,Math.PI,0);X.fill();X.fillStyle='#6e5a42';X.beginPath();X.arc(0,40,96,Math.PI,Math.PI*1.6);X.lineTo(0,40);X.fill();X.restore();txt('NOROI ÎN ARIPI',90,5,44,'#fff','center',900);};
