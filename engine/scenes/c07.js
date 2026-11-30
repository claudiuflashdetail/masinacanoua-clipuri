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
S.sz1=(t,d)=>{washBay2(t);const s=215,x0=40,y0=1660;car(x0,y0,s,{});
 const R=rnd(4);for(let i=0;i<40;i++){X.fillStyle='rgba(150,210,240,.85)';circ(x0+s*(.3+R()*4),y0-s*(.4+R()*.9),5+R()*5);X.fill();}
 const pts=[[x0+2.0*s,y0-.7*s,MARK.garniturile??d*.3,'GARNITURI',0,170],[x0+1.7*s,y0-.86*s,MARK.yale??d*.55,'YALE',-40,-180],[x0+3.12*s,y0-1.02*s,MARK.oglinzilor??d*.8,'OGLINZI',60,-160]];
 pts.forEach(([x,y,at,n,dx,dy])=>{const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);X.lineWidth=8;X.strokeStyle=P.acc;circ(0,0,55);X.stroke();X.restore();label(n,x+dx,y+dy,38,1,P.acc,P.ink);drops(x,y+20,3,t,40,70,5);});
 popLabel('UNDE NU AJUNGE PROSOPUL',W/2,640,MARK.prosopul??.3,40,'#24384c',P.white,t);
};
S.sz2=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,40,6,.5);const f=eo(prog(t,0,d*.7));
 doorClose(W/2,1100,1,{ice:f});
 const R=rnd(5);for(let i=0;i<22;i++){const s=R()*4;let px,py;if(s<1){px=200+R()*680;py=700;}else if(s<2){px=200+R()*680;py=1500;}else if(s<3){px=198;py=700+R()*800;}else{px=882;py=700+R()*800;}
  X.fillStyle=`rgba(${lerp(120,235,f)},${lerp(190,246,f)},${lerp(235,252,f)},.95)`;X.beginPath();X.ellipse(px,py,10+4*f,13,0,0,7);X.fill();}
 thermo(900,620,lerp(.5,.1,f),f>.5?'#6bb8ff':P.red);
 popLabel('ÎNGHEAȚĂ',W/2,1620,MARK.ingheata??d*.6,56,'#2f5d8a',P.white,t);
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
S.sz4=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,8,.4);ground(1660);
 car(40,1660,215,{});person(470,1720,.9,{t,flip:true,arm:-1.3,breath:true});
 magnifier(540,860,270,()=>{X.fillStyle='#2c5280';X.fillRect(200,560,700,700);lockKey(540,900,1.2,{ice:1});
  const k=eo(prog(t,MARK.cheia??d*.4,(MARK.cheia??d*.4)+.6));const bounce=Math.max(0,Math.sin(t*14))*12*k;X.save();X.translate(540,900-310+k*90-bounce);X.fillStyle='#c9ced4';rr(-14,0,28,200,6);X.fill();X.fillStyle='#2a3038';rr(-80,-180,160,180,40);X.fill();X.restore();});
 popCross(790,650,55,(MARK.intra??d*.75),t);popLabel('YALA ÎNGHEȚATĂ',W/2,1710,MARK.yala??.2,46,'#2f5d8a',P.white,t);
};
S.sz5=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,5,.4);
 const tr=prog(t,MARK.bloca??d*.5,d);const sh=tr>0?Math.sin(t*30)*4:0;
 X.save();X.translate(sh,0);car(-1332,1612,600,{});
 // ice crust on mirror
 X.fillStyle='rgba(214,236,247,.85)';X.beginPath();X.ellipse(540,1000,95,50,-.2,0,7);X.fill();X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=4;for(let i=0;i<6;i++){X.beginPath();X.moveTo(470+i*25,980);X.lineTo(490+i*25,1020);X.stroke();}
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
S.sz7=(t,d)=>{washBay2(t);
 doorClose(W/2,1080,.95,{open:1});
 const spots=[[MARK.garniturile7??d*.3,'GARNITURI'],[MARK.pragurile??d*.55,'PRAGURI'],[MARK.portbagajului??d*.8,'MARGINI PORTBAGAJ']];
 const cur=spots.filter(s=>t>s[0]).length-1;
 const path=[[540-340,1080-380],[540+330,1080+380],[540-330,1080+380]];
 const ph=(t*.6)%1;const x=lerp(220,860,(Math.sin(t*2.4)+1)/2),y=cur>=1?1460:lerp(720,1400,(Math.cos(t*1.2)+1)/2);
 towel(x,y,.8,Math.sin(t*3)*.2);hand(x+30,y+90,.9,0);
 if(cur>=0)label(spots[cur][1],W/2,600,44,1,P.acc,P.ink);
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
