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
S.wip0=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,3,.5);ground(1560);
 const go=t>d*.45;const sh=go?Math.sin(t*40)*.03:0;
 carFront(W/2,1560,1.05,{ice:1,wiperAng:sh+(go?.05:0)});
 if(go){X.save();X.globalAlpha=.9;txt('!',820,820,120,P.red,'center',900);X.restore();}
 const a=popA(t,d*.7);if(a>0){X.save();X.translate(230,700);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
S.wip1=(t,d)=>{glassBg(0);bigWiper(140,1250,.12,{});
 // zoom circle on rubber
 const a=popA(t,MARK.cauciuc??d*.4);if(a>0){X.save();X.translate(560,1000);X.scale(a,a);circ(0,0,190);X.fillStyle='#1c2531';X.fill();X.lineWidth=10;X.strokeStyle=P.acc;X.stroke();
  X.fillStyle='#22272d';rr(-150,-90,300,70,12);X.fill();X.fillStyle='#0b0d10';X.beginPath();X.moveTo(-150,-20);X.lineTo(150,-20);X.lineTo(20,90);X.lineTo(-20,90);X.closePath();X.fill();X.restore();}
 popLabel('CAUCIUC MOALE',W/2,1500,MARK.moale??d*.6,50,P.acc,P.ink,t);
};
S.wip2=(t,d)=>{const ice=eo(prog(t,0,d*.8));glassBg(ice*.8);bigWiper(140,1250,.12,{iceRubber:ice});
 const a=popA(t,.2);if(a>0){X.save();X.translate(860,640);X.scale(a,a);X.fillStyle='#ffe9a8';circ(0,0,70);X.fill();X.fillStyle='#1c2a3b';circ(30,-20,62);X.fill();X.restore();}
 popLabel('LIPITĂ DE GEAM',W/2,1500,MARK.lipita??d*.6,50,'#2f5d8a',P.white,t);
};
S.wip3=(t,d)=>{glassBg(.8);
 const pull=prog(t,MARK.trage??d*.3,d);const ang=.12+Math.sin(t*30)*.02*pull;
 bigWiper(140,1250,ang,{iceRubber:1});
 // motor icon pulling
 X.save();X.translate(170,1500);circ(0,0,90);X.fillStyle='#2a3038';X.fill();X.save();X.rotate(t*6*pull);X.fillStyle='#8f9aa6';for(let i=0;i<8;i++){X.rotate(Math.PI/4);rr(-14,-100,28,30,6);X.fill();}X.restore();txt('M',0,4,60,'#fff','center',900);X.restore();
 if(pull>0){arrow(320,1150,520,900,P.red,12);}
 popLabel('PRINSĂ ÎN GHEAȚĂ',W/2,700,MARK.prinsa??d*.7,46,'#2f5d8a',P.white,t);
};
S.wip4=(t,d)=>{glassBg(.8);const tr=back(prog(t,MARK.rupe??.3,(MARK.rupe??.3)+.5));
 bigWiper(140,1250,.12+tr*.25,{torn:tr,iceRubber:1-tr*.4});
 if(tr>.2){X.fillStyle='#0b0d10';X.save();X.translate(600,1150);X.rotate(.15);rr(0,0,330,22,6);X.fill();X.restore();}
 popCross(860,700,70,(MARK.rupe??.3)+.2,t);
 popLabel('SE RUPE',W/2,1550,MARK.rupe??.3,60,P.red,P.white,t);
};
S.wip5=(t,d)=>{bgNight();
 // motor close-up with smoke
 const burn=prog(t,MARK.motorasul??d*.4,d);
 X.save();X.translate(W/2,1050);rr(-260,-170,520,340,60);X.fillStyle='#2a3038';X.fill();X.strokeStyle='#3d4650';X.lineWidth=8;X.stroke();
 for(let i=0;i<5;i++){X.fillStyle='#1a1f25';rr(-200+i*90,-130,40,260,10);X.fill();}
 X.fillStyle='#c48a3a';circ(300,0,70);X.fill();X.restore();
 if(burn>0){for(let i=0;i<6;i++){const ph=(t*.6+i/6)%1;X.save();X.globalAlpha=(1-ph)*.7*cl(burn*3);X.fillStyle='#6b737d';X.beginPath();X.ellipse(W/2-100+i*40,860-ph*300,40+ph*60,30+ph*40,0,0,7);X.fill();X.restore();}}
 popLabel('MOTORAȘUL ȘTERGĂTOARELOR',W/2,1400,MARK.motorasul??d*.4,42,P.red,P.white,t);
};
S.wip6=(t,d)=>{glassBg(0);
 const sw=(Math.sin(t*2.5)+1)/2;const ang=lerp(.05,1.2,sw);
 // streaks left on glass
 const s=eo(prog(t,MARK.dungi??d*.6,d));X.save();X.globalAlpha=s;X.strokeStyle='rgba(220,235,245,.55)';X.lineWidth=7;for(let i=0;i<7;i++){X.beginPath();X.arc(140,1250,250+i*80,-1.25,-.05);X.stroke();}X.restore();
 bigWiper(140,1250,ang,{worn:true});
 popLabel('SE TOCEȘTE',W/2,640,MARK.toceste??d*.3,46,P.red,P.white,t);
 popLabel('DUNGI PE PARBRIZ',W/2,1550,MARK.dungi??d*.6,46,P.red,P.white,t);
};
function stalk(x,y,sc,pos){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#1a1f25';circ(0,0,70);X.fill();X.save();X.rotate(lerp(-.5,0,pos));rr(0,-28,520,56,28);X.fill();X.restore();
 const labs=['AUTO','OFF','1','2'];labs.forEach((l,i)=>{const an=-.55+i*.22-.22;});X.restore();}
S.wip7=(t,d)=>{bgGrad('#111821','#0a0f14');
 // dashboard + stalk
 X.fillStyle='#262d36';X.fillRect(SL,1200,SWD,SB-1200);X.strokeStyle='#0b0e11';X.lineWidth=46;circ(380,1550,330);X.stroke();
 const p=eo(prog(t,MARK.maneta??d*.4,(MARK.maneta??d*.4)+.8));
 X.save();X.translate(660,1150);X.rotate(lerp(-.35,.12,p));X.fillStyle='#55606d';rr(0,-34,380,68,34);X.fill();X.fillStyle='#7a8592';rr(310,-42,100,84,28);X.fill();X.restore();X.fillStyle='#55606d';circ(660,1150,60);X.fill();
 // positions
 [['0 · OPRIT',-.0],['AUTO',-.25]].forEach(([l,o],i)=>{});
 popLabel('OPRIT',840,1000,(MARK.oprit??d*.7),56,P.acc,P.ink,t);
 const a=popA(t,MARK.seara??.2);if(a>0){X.save();X.translate(820,620);X.scale(a,a);X.fillStyle='#ffe9a8';circ(0,0,70);X.fill();X.fillStyle='#111821';circ(30,-20,62);X.fill();X.restore();label('SEARA',600,620,44,1,'#24384c',P.white);}
 if(p>0)hand(1000,1170,1.1,-.6);
};
S.wip8=(t,d)=>{bgGrad('#1b2a3d','#101823');ground(1560);
 const melt=eo(prog(t,0,d*.55)),go=t>(MARK.apoi??d*.6);
 carFront(W/2,1560,1.05,{ice:1-melt,wiperAng:go?(Math.sin(t*4)+1)/2*1.1:0});
 sun(860,640,50,t);
 label(melt<1?'1 · DEZGHEAȚĂ':'1 · DEZGHEAȚĂ ✓',W/2,1590,44,1,melt<1?'#24384c':P.grn,melt<1?P.white:P.ink);
 popLabel('2 · ABIA APOI ȘTERGĂTOARELE',W/2,1700,MARK.apoi??d*.6,40,P.acc,P.ink,t);
};
S.wip9=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,50,5,.6);ground(1560);
 const f=eo(prog(t,MARK.folie??d*.4,(MARK.folie??d*.4)+1));
 carFront(W/2,1560,1.05,{ice:0,after:()=>{if(f>0){X.fillStyle='#9aa5b1';X.fillRect(-320,-580,640*f,330);X.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<8;i++)X.fillRect(-320+i*80*f,-580,6,330);}}});
 popLabel('FOLIE PE PARBRIZ',W/2,1700,MARK.folie??d*.4,50,P.acc,P.ink,t);
 popLabel('GER',260,700,MARK.ger??.2,60,'#2f5d8a',P.white,t);
};
nextCard('LICHID DE PARBRIZ\nLA −20°C?',(t)=>{X.save();X.scale(.42,.42);bottle(0,0,1,{col:'#ff6fae',level:.8,tag:'−20',tagSize:60});X.restore();});
