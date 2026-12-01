// CLIP 7 — spălat sub zero grade
function mirror(x,y,sc,o={}){X.save();X.translate(x,y);X.scale(sc,sc);X.rotate(o.fold||0);X.fillStyle=P.car;rr(-20,-90,260,180,50);X.fill();X.fillStyle='#2a3a4c';rr(10,-65,200,130,36);X.fill();
 if(o.ice>0){X.fillStyle=`rgba(214,236,247,${o.ice})`;rr(-24,-94,268,188,52);X.globalAlpha=.6;X.fill();X.globalAlpha=1;}X.restore();
 X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#8f9aa6';rr(-60,-30,60,60,12);X.fill();X.restore();}
function washBay(){X.fillStyle='#2a3340';X.fillRect(SL,ST,SWD,SHT);X.fillStyle='#3a4552';X.fillRect(SL,480,SWD,40);X.fillStyle='#4f5b69';for(let x=-200;x<1300;x+=160)X.fillRect(x,520,12,900);X.fillStyle='#5b6672';X.fillRect(SL,1350,SWD,SB-1350);}
S.sz0=(t,d)=>{washBay2(t,{icicles:eo(prog(t,0,d))});
 car(40,1660,215,{});foam(60,1330,950,220,.7,4);
 person(1010,1720,.95,{t,flip:true,arm:-1.4,hat:'#ffcc33',breath:true});lance(870,1300,Math.PI*1.05,t,true);
 thermo(160,840,.12,'#6bb8ff');popLabel('−5°C',160,1060,.3,52,'#2f5d8a',P.white,t);
 snowfall(t,30,3,.5);
 const a=popA(t,d*.6);if(a>0){X.save();X.translate(820,760);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
S.sz1=(t,d)=>{washBay2(t);
 bigCarDetail(540,1250,620,2.2,-0.75,{});
 const R=rnd(4);for(let i=0;i<50;i++){X.fillStyle='rgba(150,210,240,.85)';circ(R()*1080,900+R()*700,5+R()*6);X.fill();}
 const pts=[[540+(2.04-2.2)*620,1250,MARK.garniturile??d*.3,'GARNITURI',-160,260],[540+(2.66-2.2)*620,1250+(-0.86+0.75)*620,MARK.yale??d*.55,'YALE',0,-200],[540+(3.25-2.2)*620,1250+(-1.0+0.75)*620,MARK.oglinzilor??d*.8,'OGLINZI',-80,-200]];
 pts.forEach(([x,y,at,n,dx,dy])=>{const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);X.lineWidth=10;X.strokeStyle=P.acc;circ(0,0,70);X.stroke();X.restore();label(n,Math.max(220,Math.min(800,x+dx)),y+dy,40,1,P.acc,P.ink);drops(x,y+30,4,t,50,90,5);});
 popLabel('UNDE NU AJUNGE PROSOPUL',W/2,600,MARK.prosopul??.3,42,'#24384c',P.white,t);
};
S.sz2=(t,d)=>{nightSky(1400);snowGround(1500);bigFlakes(t,40,6);const f=eo(prog(t,0,d*.7));
 bigCarDetail(540,1150,1300,2.04,-0.7,{});
 // door seam with drops turning to ice
 const R=rnd(5);for(let i=0;i<14;i++){const y=700+i*60;X.fillStyle=`rgba(${lerp(120,235,f)},${lerp(190,246,f)},${lerp(235,252,f)},.95)`;X.beginPath();X.ellipse(540+(R()-.5)*10,y,12+6*f,16,0,0,7);X.fill();if(f>.5){X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=3;X.beginPath();X.moveTo(530,y);X.lineTo(550,y+10);X.stroke();}}
 thermo(880,760,lerp(.5,.1,f),f>.5?'#6bb8ff':P.red);
 popLabel('ÎNGHEAȚĂ',W/2,1600,MARK.ingheata??d*.6,60,'#2f5d8a',P.white,t);
};
S.sz3=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,7,.4);ground(1660);
 car(40,1660,215,{});const pull=prog(t,MARK.tragi??d*.45,d);const sh=Math.sin(t*30)*6*cl(pull*3);
 person(560+sh,1720,.9,{t,flip:true,arm:-1.2,breath:true});
 magnifier(540,860,270,()=>{X.fillStyle='#0f1720';X.fillRect(200,560,700,700);sealSection(540,860,.8,1,0,t);
  const tear=prog(t,(MARK.rupe??d*.8),(MARK.rupe??d*.8)+.3);if(tear>0){X.strokeStyle=P.red;X.lineWidth=8;X.beginPath();X.moveTo(530,810);X.lineTo(555,860);X.lineTo(530,910);X.stroke();}
  if(pull>0)arrow(640,990,760,990,P.red,10);});
 popLabel('LIPITĂ DE GHEAȚĂ',W/2,560,MARK.lipeste??.3,46,'#2f5d8a',P.white,t);
 popLabel('SE RUPE GARNITURA',W/2,1710,MARK.rupe??d*.8,44,P.red,P.white,t);
};
S.sz4=(t,d)=>{nightSky(1400);snowGround(1500);bigFlakes(t,40,8);
 bigCarDetail(540,1100,1100,1.72,-0.86,{});
 X.fillStyle='rgba(214,236,247,.9)';X.beginPath();X.ellipse(440,1100,60,40,0,0,7);X.fill();X.fillStyle='#22282f';rr(432,1080,16,40,4);X.fill();
 const k=eo(prog(t,MARK.cheia??d*.4,(MARK.cheia??d*.4)+.6));const bounce=Math.max(0,Math.sin(t*14))*14*k;
 X.save();X.translate(440,lerp(600,840,k)-bounce);X.fillStyle='#c9ced4';rr(-12,0,24,220,6);X.fill();X.fillStyle='#2a3038';rr(-70,-160,140,160,40);X.fill();X.restore();
 hand(440,lerp(480,720,k)-bounce,1.3,0);
 popCross(700,700,55,(MARK.intra??d*.75),t);popLabel('YALA ÎNGHEȚATĂ',W/2,1600,MARK.yala??.2,48,'#2f5d8a',P.white,t);
};
S.sz5=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,5,.4);
 const tr=prog(t,MARK.bloca??d*.5,d);const sh=tr>0?Math.sin(t*30)*4:0;
 X.save();X.translate(sh,0);car(-1332,1612,600,{});
 // ice crust on mirror
 X.fillStyle='rgba(214,236,247,.85)';X.beginPath();X.ellipse(650,1005,110,48,-.2,0,7);X.fill();X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=4;for(let i=0;i<6;i++){X.beginPath();X.moveTo(580+i*25,985);X.lineTo(600+i*25,1025);X.stroke();}
 X.restore();
 if(tr>0){X.save();X.strokeStyle=P.red;X.lineWidth=10;X.beginPath();X.arc(540,1000,170,-2.6,-1.2);X.stroke();X.restore();arrow(620,850,700,905,P.red,10);popCross(800,800,55,MARK.bloca??d*.5,t);}
 popLabel('OGLINZI RABATABILE',W/2,640,MARK.oglinzile??.3,44,'#24384c',P.white,t);
};
S.sz6=(t,d)=>{washBay2(t);
 // closed roller door with snow outside, heaters glowing
 X.fillStyle='rgba(255,170,90,.25)';X.fillRect(SL,630,SWD,820);
 car(40,1660,215,{});lance(1000,1250,Math.PI*.9,t,true);foam(60,1330,950,200,.5,8);
 [[180,700],[900,700]].forEach(([x,y])=>{X.save();X.globalAlpha=.75+Math.sin(t*4)*.15;X.fillStyle='#ff8a3d';rr(x-80,y-30,160,60,20);X.fill();X.restore();for(let i=0;i<4;i++){const ph=(t*.8+i/4)%1;X.strokeStyle=`rgba(255,170,120,${1-ph})`;X.lineWidth=6;X.beginPath();X.moveTo(x-60,y+40+ph*140);X.quadraticCurveTo(x,y+70+ph*140,x+60,y+40+ph*140);X.stroke();}});
 thermo(540,880,.65,P.red);
 popLabel('ACOPERITĂ',W/2,560,MARK.acoperita??d*.5,46,P.acc,P.ink,t);popLabel('ÎNCĂLZITĂ',W/2,1120,MARK.incalzita??d*.8,50,P.acc,P.ink,t);
};
S.sz7=(t,d)=>{washBay2(t);X.save();X.translate(540,1450);X.scale(1.6,1.6);X.translate(-540,-1450);
 carD(-380,1700,232,{});openFrontDoor(-380,1700,232,{});X.restore();
 const spots=[[MARK.garniturile7??d*.3,'GARNITURI'],[MARK.pragurile??d*.55,'PRAGURI'],[MARK.portbagajului??d*.8,'MARGINI PORTBAGAJ']];
 const cur=spots.filter(s=>t>s[0]).length-1;const x=lerp(260,760,(Math.sin(t*2.4)+1)/2),y=cur>=1?1540:lerp(1050,1400,(Math.cos(t*1.2)+1)/2);
 towel(x,y,.9,Math.sin(t*3)*.2);hand(x+30,y+100,1,0);
 if(cur>=0)label(spots[cur][1],W/2,640,46,1,P.acc,P.ink);
};
S.sz8=(t,d)=>{washBay2(t);const s=215,x0=40,y0=1660;car(x0,y0,s,{});
 const op=eo(prog(t,0,.8));X.save();X.translate(x0+2.0*s,y0-.98*s);X.fillStyle='#c5ccd4';X.beginPath();X.moveTo(0,0);X.lineTo(-220*op,-30*op);X.lineTo(-240*op,140);X.lineTo(0,140);X.closePath();X.fill();X.restore();
 X.save();X.translate(x0+3.08*s,y0-.96*s);X.fillStyle='#c5ccd4';X.beginPath();X.moveTo(0,0);X.lineTo(200*op,-30*op);X.lineTo(220*op,140);X.lineTo(0,140);X.closePath();X.fill();X.restore();
 drops(x0+2.0*s,y0-.3*s,6,t,60,80,3);drops(x0+3.08*s,y0-.3*s,6,t,60,80,9);
 const sec=Math.round(prog(t,0,d)*60);label('0:'+String(Math.min(59,sec)).padStart(2,'0'),W/2,760,80,1,'#10161d','#fff');
 popLabel('UȘILE DESCHISE',W/2,1000,MARK.deschise??.3,48,P.acc,P.ink,t);
};
S.sz9=(t,d)=>{roadScene(t,{speed:1000,dawn:.35});drivingCar(30,1660,215,t,{spray:.6});
 for(let i=0;i<4;i++){const ph=(t*.7+i/4)%1;X.strokeStyle=`rgba(255,170,120,${(1-ph)*.9})`;X.lineWidth=7;X.beginPath();for(let k=0;k<=12;k++){X.lineTo(160+k*65,1300-ph*200+Math.sin(k+t*5)*10);}X.stroke();}
 label('10 MIN',W/2,760,90,1,'#10161d','#fff');
 popLabel('SE ÎNCĂLZEȘTE ȘI SE USUCĂ',W/2,960,MARK.usuce??d*.7,40,P.acc,P.ink,t);
};
nextCard('UȘA ÎNGHEȚATĂ?',(t)=>{X.save();X.scale(.3,.3);doorClose(0,0,1,{ice:1});X.restore();});
