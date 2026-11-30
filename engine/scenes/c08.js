// CLIP 8 — ștergătoare pe parbriz înghețat
function glassBg(ice){const g=X.createLinearGradient(0,ST,0,SB);g.addColorStop(0,'#3e5f80');g.addColorStop(1,'#25405b');X.fillStyle=g;X.fillRect(SL,ST,SWD,SHT);
 if(ice>0){X.fillStyle=`rgba(214,236,247,${.85*ice})`;X.fillRect(SL,ST,SWD,SHT);const R=rnd(14);X.strokeStyle=`rgba(255,255,255,${.6*ice})`;X.lineWidth=3;for(let i=0;i<60;i++){const x0=SL+R()*SWD,y0=ST+R()*SHT;X.beginPath();X.moveTo(x0,y0);for(let k=0;k<4;k++)X.lineTo(x0+(R()-.5)*90,y0+(R()-.5)*60);X.stroke();}}}
// big wiper close-up: pivot (px,py), angle, rubber state
function bigWiper(px,py,ang,o={}){X.save();X.translate(px,py);X.rotate(-ang);
 X.fillStyle='#15181c';circ(0,0,46);X.fill();rr(0,-16,820,32,14);X.fill();
 // blade frame
 X.fillStyle='#22272d';rr(60,-6,740,40,12);X.fill();
 // rubber
 const torn=o.torn||0;X.fillStyle='#0b0d10';
 if(torn>0){rr(60,30,330,22,6);X.fill();X.save();X.translate(390,40);X.rotate(torn*.9);rr(0,-10,410,22,6);X.fill();X.restore();}
 else rr(60,30,740,22,6),X.fill();
 if(o.worn){X.fillStyle='#3a3f46';for(let i=0;i<9;i++){rr(90+i*78,40,30,14,4);X.fill();}}
 if(o.iceRubber>0){X.fillStyle=`rgba(214,236,247,${o.iceRubber})`;rr(50,36,760,34,10);X.fill();}
 X.restore();}

function povWipers(ang,o={}){[[240,1265],[580,1265]].forEach(([px,py],k)=>{X.save();X.translate(px,py);X.rotate(-ang-.1);X.strokeStyle='#0d1013';X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(0,0);X.lineTo(380,-10);X.stroke();
 if(o.torn&&k==0){X.save();X.translate(200,-6);X.rotate(o.torn*.9);X.strokeStyle='#0d1013';X.lineWidth=9;X.beginPath();X.moveTo(0,0);X.lineTo(190,8);X.stroke();X.restore();}X.restore();});}
function stalkPOV(pos,t){X.save();X.translate(720,1560);X.rotate(lerp(-.35,.15,pos));X.fillStyle='#55606d';rr(0,-26,330,52,26);X.fill();X.fillStyle='#7a8592';rr(260,-34,90,68,24);X.fill();X.restore();X.fillStyle='#3a434e';circ(720,1560,46);X.fill();}
S.wip0=(t,d)=>{const go=d*.45;const jud=t>go?Math.abs(Math.sin(t*28))*.08:0;
 pov(t,0,{snow:true,wheel:true,after:()=>{frostLayer(1,null);povWipers(jud);}});
 stalkPOV(eo(prog(t,go-.4,go)),t);if(t<go+.3)hand(1010,1520,1.1,-.6);
 if(t>go){X.save();X.globalAlpha=.9;label('!',900,640,70,1,P.red,P.white);X.restore();}
 const a=popA(t,d*.7);if(a>0){X.save();X.translate(200,640);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
S.wip1=(t,d)=>{windshieldClose(t,{frost:.15,wipers:false});bigWiper(140,1380,.12,{});
 // zoom circle on rubber
 const a=popA(t,MARK.cauciuc??d*.4);if(a>0){X.save();X.translate(560,1000);X.scale(a,a);circ(0,0,190);X.fillStyle='#1c2531';X.fill();X.lineWidth=10;X.strokeStyle=P.acc;X.stroke();
  X.fillStyle='#22272d';rr(-150,-90,300,70,12);X.fill();X.fillStyle='#0b0d10';X.beginPath();X.moveTo(-150,-20);X.lineTo(150,-20);X.lineTo(20,90);X.lineTo(-20,90);X.closePath();X.fill();X.restore();}
 popLabel('CAUCIUC MOALE',W/2,1640,MARK.moale??d*.6,50,P.acc,P.ink,t);
};
S.wip2=(t,d)=>{const ice=eo(prog(t,0,d*.8));windshieldClose(t,{frost:.2+ice*.8,wipers:false});snowfall(t,40,3,.5);bigWiper(140,1380,.12,{iceRubber:ice});
 const a=popA(t,.2);if(a>0){X.save();X.translate(860,640);X.scale(a,a);X.fillStyle='#ffe9a8';circ(0,0,70);X.fill();X.fillStyle='#1c2a3b';circ(30,-20,62);X.fill();X.restore();}
 popLabel('LIPITĂ DE GEAM',W/2,1640,MARK.lipita??d*.6,50,'#2f5d8a',P.white,t);
};
S.wip3=(t,d)=>{windshieldClose(t,{frost:1,wipers:false});
 const pull=prog(t,MARK.trage??d*.3,d);const ang=.12+Math.sin(t*30)*.02*pull;
 bigWiper(140,1380,ang,{iceRubber:1});
 // motor icon pulling
 X.save();X.translate(880,1180);circ(0,0,90);X.fillStyle='#2a3038';X.fill();X.save();X.rotate(t*6*pull);X.fillStyle='#8f9aa6';for(let i=0;i<8;i++){X.rotate(Math.PI/4);rr(-14,-100,28,30,6);X.fill();}X.restore();txt('M',0,4,60,'#fff','center',900);X.restore();
 if(pull>0){arrow(420,1300,600,1060,P.red,12);}
 popLabel('PRINSĂ ÎN GHEAȚĂ',W/2,700,MARK.prinsa??d*.7,46,'#2f5d8a',P.white,t);
};
S.wip4=(t,d)=>{X.save();if(t>(MARK.rupe??.3)&&t<(MARK.rupe??.3)+.4)shake(t,8);windshieldClose(t,{frost:1,wipers:false});const tr=back(prog(t,MARK.rupe??.3,(MARK.rupe??.3)+.5));
 bigWiper(140,1380,.12+tr*.25,{torn:tr,iceRubber:1-tr*.4});X.restore();
 if(tr>.2){X.fillStyle='#0b0d10';X.save();X.translate(600,1280);X.rotate(.15);rr(0,0,330,22,6);X.fill();X.restore();}
 popCross(860,700,70,(MARK.rupe??.3)+.2,t);
 popLabel('SE RUPE',W/2,1640,MARK.rupe??.3,60,P.red,P.white,t);
};
S.wip5=(t,d)=>{garage(t);
 // motor close-up with smoke
 const burn=prog(t,MARK.motorasul??d*.4,d);
 X.save();X.translate(W/2,1050);rr(-260,-170,520,340,60);X.fillStyle='#2a3038';X.fill();X.strokeStyle='#3d4650';X.lineWidth=8;X.stroke();
 for(let i=0;i<5;i++){X.fillStyle='#1a1f25';rr(-200+i*90,-130,40,260,10);X.fill();}
 X.fillStyle='#c48a3a';circ(300,0,70);X.fill();X.restore();
 if(burn>0){for(let i=0;i<6;i++){const ph=(t*.6+i/6)%1;X.save();X.globalAlpha=(1-ph)*.7*cl(burn*3);X.fillStyle='#6b737d';X.beginPath();X.ellipse(W/2-100+i*40,860-ph*300,40+ph*60,30+ph*40,0,0,7);X.fill();X.restore();}}
 popLabel('MOTORAȘUL ȘTERGĂTOARELOR',W/2,1400,MARK.motorasul??d*.4,42,P.red,P.white,t);
};
S.wip6=(t,d)=>{const sw=(Math.sin(t*2.5)+1)/2;const ang=lerp(.05,1.25,sw);const s=eo(prog(t,MARK.dungi??d*.6,d));
 pov(t,0,{snow:false,wheel:true,sky:'#33414f',after:()=>{
  const R=rnd(Math.floor(t*8));X.fillStyle='rgba(200,225,245,.6)';for(let i=0;i<60;i++){circ(R()*1080,540+R()*760,3+R()*4);X.fill();}
  X.save();X.globalAlpha=s;X.strokeStyle='rgba(220,235,245,.6)';X.lineWidth=7;for(let i=0;i<7;i++){X.beginPath();X.arc(260,1300,150+i*45,-1.3,-.05);X.stroke();X.beginPath();X.arc(600,1300,150+i*45,-1.3,-.05);X.stroke();}X.restore();
  povWipers(ang);}});
 popLabel('SE TOCEȘTE',W/2,640,MARK.toceste??d*.3,46,P.red,P.white,t);
 popLabel('DUNGI PE PARBRIZ',W/2,1680,MARK.dungi??d*.6,46,P.red,P.white,t);
};
S.wip7=(t,d)=>{const p=eo(prog(t,MARK.maneta??d*.4,(MARK.maneta??d*.4)+.8));
 pov(t,0,{snow:true,wheel:true,sky:'#0e1622',after:()=>{X.fillStyle='rgba(255,220,140,.6)';for(let i=0;i<6;i++){X.fillRect(150+i*150,820,40,30);}}});
 stalkPOV(1-p,t);hand(1010,1520,1.1,-.6);
 const a=popA(t,MARK.seara??.2);if(a>0){X.save();X.translate(820,620);X.scale(a,a);X.fillStyle='#ffe9a8';circ(0,0,60);X.fill();X.fillStyle='#14181d';circ(26,-18,54);X.fill();X.restore();label('SEARA',600,620,44,1,'#24384c',P.white);}
 popLabel('ȘTERGĂTOARE PE OPRIT',W/2,1720,MARK.oprit??d*.7,44,P.acc,P.ink,t);
};
S.wip8=(t,d)=>{const melt=eo(prog(t,0,d*.55)),go=t>(MARK.apoi??d*.6);
 windshieldClose(t,{frost:1,clear:(c)=>{const top=1480-melt*960;c.beginPath();c.moveTo(0,1500);for(let x=0;x<=1080;x+=40)c.lineTo(x,top+Math.sin(x*.02+t*2)*30);c.lineTo(1080,1500);c.closePath();c.fill();},wiper:go?(Math.sin(t*4)+1)/2*1.1:0});
 label(melt<1?'1 · DEZGHEAȚĂ COMPLET':'1 · DEZGHEAȚĂ ✓',W/2,1580,42,1,melt<1?'#24384c':P.grn,melt<1?P.white:P.ink);
 popLabel('2 · ABIA APOI PORNEȘTE-LE',W/2,1690,MARK.apoi??d*.6,40,P.acc,P.ink,t);
};
S.wip9=(t,d)=>{winterSky(t,0);blocks(t,1300);parkingGround(1300);
 const s=200,x0=60,y0=1640;car(x0,y0,s,{});
 const f=eo(prog(t,MARK.folie??d*.3,(MARK.folie??d*.3)+1.4));
 if(f>0){X.save();X.translate(x0,y0);X.scale(s,s);X.translate(0,-(1-f)*.8);X.strokeStyle='#8a96a3';X.lineWidth=.16;X.lineCap='round';X.beginPath();X.moveTo(3.32,-0.93);X.quadraticCurveTo(2.9,-1.2,2.38,-1.46);X.stroke();X.restore();}
 person(1000,y0+60,.9,{t,flip:true,arm:-1.6,breath:true});
 snowfall(t,80,5,.7);
 popLabel('GER',260,700,MARK.ger??.2,60,'#2f5d8a',P.white,t);
 popLabel('FOLIE PE PARBRIZ',W/2,1700,MARK.folie??d*.3,48,P.acc,P.ink,t);
};
nextCard('LICHID DE PARBRIZ\nLA −20°C?',(t)=>{X.save();X.scale(.42,.42);bottle(0,0,1,{col:'#ff6fae',level:.8,tag:'−20',tagSize:60});X.restore();});
