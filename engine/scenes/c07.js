// CLIP 7 — spălat sub zero grade
function mirror(x,y,sc,o={}){X.save();X.translate(x,y);X.scale(sc,sc);X.rotate(o.fold||0);X.fillStyle=P.car;rr(-20,-90,260,180,50);X.fill();X.fillStyle='#2a3a4c';rr(10,-65,200,130,36);X.fill();
 if(o.ice>0){X.fillStyle=`rgba(214,236,247,${o.ice})`;rr(-24,-94,268,188,52);X.globalAlpha=.6;X.fill();X.globalAlpha=1;}X.restore();
 X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#8f9aa6';rr(-60,-30,60,60,12);X.fill();X.restore();}
function washBay(){X.fillStyle='#2a3340';X.fillRect(SL,ST,SWD,SHT);X.fillStyle='#3a4552';X.fillRect(SL,480,SWD,40);X.fillStyle='#4f5b69';for(let x=-200;x<1300;x+=160)X.fillRect(x,520,12,900);X.fillStyle='#5b6672';X.fillRect(SL,1350,SWD,SB-1350);}
S.sz0=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,3,.5);ground(1350);
 car(80,1350,198,{});
 // water drops on car
 const R=rnd(4);for(let i=0;i<30;i++){X.fillStyle='rgba(150,210,240,.85)';circ(140+R()*800,1100+R()*200,6+R()*5);X.fill();}
 thermo(880,760,.12,'#6bb8ff');bigText('−5°C',700,700,70,'#fff',.3,t);
 const a=popA(t,d*.7);if(a>0){X.save();X.translate(230,700);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
S.sz1=(t,d)=>{bgGrad('#1b2a3d','#101823');ground(1350);car(80,1350,198,{});
 const pts=[[400,1240,MARK.garniturile??d*.3,'GARNITURI',300,1480],[620,1170,MARK.yale??d*.55,'YALE',640,1480],[700,1145,MARK.oglinzilor??d*.8,'OGLINZI',820,960]];
 pts.forEach(([x,y,at,n,lx,ly])=>{const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);X.lineWidth=8;X.strokeStyle=P.acc;circ(0,0,50);X.stroke();X.restore();label(n,lx,ly,38,1,P.acc,P.ink);drops(x,y+20,3,t,40,60,5);});
 popLabel('UNDE NU AJUNGE PROSOPUL',W/2,700,MARK.prosopul??.3,40,'#24384c',P.white,t);
};
S.sz2=(t,d)=>{bgNight();const f=eo(prog(t,0,d*.7));
 // water drop turning into ice crystal
 X.save();X.translate(W/2,1050);const s=1+f*.1;X.scale(s,s);
 X.fillStyle=`rgb(${lerp(90,214,f)},${lerp(169,236,f)},${lerp(255,247,f)})`;X.beginPath();X.moveTo(0,-200);X.quadraticCurveTo(180,40,0,180);X.quadraticCurveTo(-180,40,0,-200);X.fill();
 if(f>.3){X.strokeStyle=`rgba(255,255,255,${f})`;X.lineWidth=10;for(let k=0;k<3;k++){X.save();X.rotate(k*Math.PI/3);X.beginPath();X.moveTo(-90,0);X.lineTo(90,0);X.stroke();X.restore();}}
 X.restore();thermo(860,800,lerp(.5,.1,f),f>.5?'#6bb8ff':P.red);
 popLabel('ÎNGHEAȚĂ',W/2,1450,MARK.ingheata??d*.6,56,'#2f5d8a',P.white,t);
};
S.sz3=(t,d)=>{bgNight();
 const pull=prog(t,MARK.tragi??d*.45,d);
 sealSection(W/2,1050,1.3,1,0,t);
 if(pull>0){const sh=Math.sin(t*30)*6*cl(pull*3);X.save();X.translate(sh,0);arrow(820,1250,1000,1250,P.red,12);X.restore();}
 const tear=prog(t,(MARK.rupe??d*.8),(MARK.rupe??d*.8)+.3);if(tear>0){X.strokeStyle=P.red;X.lineWidth=8;X.beginPath();X.moveTo(560,990);X.lineTo(590,1050);X.lineTo(560,1110);X.stroke();}
 popLabel('LIPITĂ',W/2,760,MARK.lipeste??.3,52,'#2f5d8a',P.white,t);
 popLabel('SE RUPE GARNITURA',W/2,1450,MARK.rupe??d*.8,46,P.red,P.white,t);
};
S.sz4=(t,d)=>{bgNight();
 const k=eo(prog(t,MARK.cheia??d*.4,(MARK.cheia??d*.4)+.6));
 lockKey(W/2,1050,1.6,{ice:1,key:null});
 X.save();X.translate(W/2,1050-480+ k*120);X.fillStyle='#c9ced4';rr(-14,0,28,200,6);X.fill();X.fillStyle='#2a3038';rr(-80,-180,160,180,40);X.fill();X.restore();
 popCross(820,800,60,(MARK.intra??d*.75),t);popLabel('YALA ÎNGHEȚATĂ',W/2,1500,MARK.yala??.2,46,'#2f5d8a',P.white,t);
};
S.sz5=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,5,.4);
 const tr=prog(t,MARK.bloca??d*.5,d);const fold=tr>0?Math.sin(t*30)*.03:0;
 mirror(360,1050,2.2,{ice:1,fold});
 X.fillStyle=P.car;X.fillRect(SL,1050-40*2.2,360-SL-120,80*2.2);
 if(tr>0){arrow(900,820,900,1200,P.red,10);popCross(900,700,55,MARK.bloca??d*.5,t);}
 popLabel('OGLINZI RABATABILE',W/2,1500,MARK.oglinzile??.3,44,'#24384c',P.white,t);
};
S.sz6=(t,d)=>{washBay();
 car(80,1350,198,{});
 // heater glow
 X.save();X.globalAlpha=.6+Math.sin(t*4)*.1;X.fillStyle='#ff9f5a';rr(860,600,120,60,20);X.fill();X.restore();
 for(let i=0;i<4;i++){const ph=(t*.8+i/4)%1;X.strokeStyle=`rgba(255,170,120,${1-ph})`;X.lineWidth=6;X.beginPath();X.moveTo(860,690+ph*120);X.quadraticCurveTo(920,720+ph*120,980,690+ph*120);X.stroke();}
 popLabel('ACOPERITĂ',300,700,MARK.acoperita??d*.5,46,P.acc,P.ink,t);popLabel('ÎNCĂLZITĂ',W/2,1550,MARK.incalzita??d*.8,50,P.acc,P.ink,t);
};
S.sz7=(t,d)=>{bgNight();
 doorClose(W/2,1080,.95,{open:1});
 const spots=[[MARK.garniturile7??d*.3,'GARNITURI'],[MARK.pragurile??d*.55,'PRAGURI'],[MARK.portbagajului??d*.8,'MARGINI PORTBAGAJ']];
 const cur=spots.filter(s=>t>s[0]).length-1;
 const path=[[540-340,1080-380],[540+330,1080+380],[540-330,1080+380]];
 const ph=(t*.6)%1;const x=lerp(220,860,(Math.sin(t*2.4)+1)/2),y=cur>=1?1460:lerp(720,1400,(Math.cos(t*1.2)+1)/2);
 towel(x,y,.8,Math.sin(t*3)*.2);hand(x+30,y+90,.9,0);
 if(cur>=0)label(spots[cur][1],W/2,600,44,1,P.acc,P.ink);
};
S.sz8=(t,d)=>{bgGrad('#1b2a3d','#101823');ground(1350);
 car(80,1350,198,{});
 // open door + drips
 X.save();X.translate(80+2.0*198,1350-0.98*198);X.fillStyle='#b9c2cc';X.beginPath();X.moveTo(0,0);X.lineTo(-210,-30);X.lineTo(-230,120);X.lineTo(0,120);X.closePath();X.fill();X.restore();
 drops(400,1290,6,t,120,60,3);
 const sec=Math.round(prog(t,0,d)*60);bigText('0:'+String(Math.min(59,sec)).padStart(2,'0'),W/2,700,90,'#fff',.1,t);
 popLabel('UȘILE DESCHISE',W/2,1550,MARK.deschise??.3,48,P.acc,P.ink,t);
};
S.sz9=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,20,8,.3);X.fillStyle=P.road;X.fillRect(SL,1350,SWD,SB-1350);
 X.fillStyle='#fff';for(let i=0;i<8;i++){const x=((i*200-t*500)%1600+1600)%1600-300;X.fillRect(x,1420,100,14);}
 car(80,1350,198,{spin:t*10});
 // heat glow
 for(let i=0;i<4;i++){const ph=(t*.7+i/4)%1;X.strokeStyle=`rgba(255,170,120,${(1-ph)*.9})`;X.lineWidth=7;X.beginPath();for(let k=0;k<=12;k++){X.lineTo(260+k*45,1020-ph*160+Math.sin(k+t*5)*10);}X.stroke();}
 bigText('10 MIN',W/2,700,90,'#fff',MARK.zece??.3,t);
 popLabel('SE ÎNCĂLZEȘTE ȘI SE USUCĂ',W/2,1550,MARK.usuce??d*.7,40,P.acc,P.ink,t);
};
nextCard('UȘA ÎNGHEȚATĂ?',(t)=>{X.save();X.scale(.3,.3);doorClose(0,0,1,{ice:1});X.restore();});
