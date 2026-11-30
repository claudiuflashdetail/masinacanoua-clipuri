// CLIP 9 — ușa înghețată
function palm(x,y,sc){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#f2c7a5';rr(-70,-90,140,170,50);X.fill();for(let i=0;i<4;i++){rr(-66+i*36,-170,30,100,14);X.fill();}rr(60,-40,70,40,18);X.fill();X.restore();}
S.dr0=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,40,3,.5);
 const pull=prog(t,d*.3,d);doorClose(W/2,1080,.95,{ice:1,open:Math.sin(t*25)*.04*cl(pull*4)});
 hand(W/2+180,1130,1,-.3);
 const a=popA(t,d*.7);if(a>0){X.save();X.translate(240,640);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
S.dr1=(t,d)=>{bgNight();
 lockKey(320,1050,1.1,{});popCross(320,800,55,MARK.yala??d*.6,t);
 X.save();X.translate(760,1050);X.strokeStyle='#15181c';X.lineWidth=40;rr(-150,-260,300,520,60);X.stroke();X.strokeStyle=ICE;X.lineWidth=14;rr(-150,-260,300,520,60);X.stroke();X.restore();
 popLabel('NU E YALA',320,1350,MARK.yala??d*.6,42,P.red,P.white,t);
};
S.dr2=(t,d)=>{bgNight();const ice=eo(prog(t,MARK.gheata??d*.5,(MARK.gheata??d*.5)+.8));
 sealSection(W/2,1050,1.15,ice,0,t);
 popLabel('GARNITURĂ DE CAUCIUC',W/2,760,MARK.garnitura??.2,44,'#24384c',P.white,t);
 popLabel('STRAT DE GHEAȚĂ',W/2,1400,MARK.gheata??d*.5,46,'#2f5d8a',P.white,t);
};
S.dr3=(t,d)=>{bgNight();
 const p=prog(t,MARK.tragi??.3,d);const tear=prog(t,MARK.rupe??d*.75,(MARK.rupe??d*.75)+.3);
 sealSection(W/2,1050,1.15,1,tear*60,t);
 if(tear>0){X.fillStyle='#1b1f24';X.save();X.translate(W/2-40,1050);X.rotate(.5);rr(-30,-20,60,40,10);X.fill();X.restore();}
 if(p>0)arrow(820,1300,1010,1300,P.red,12);
 popLabel('GHEAȚA ȚINE MAI BINE',W/2,760,MARK.tine??d*.45,42,'#2f5d8a',P.white,t);
 popLabel('SE RUPE',W/2,1450,MARK.rupe??d*.75,56,P.red,P.white,t);
};
S.dr4=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,6,.4);
 doorClose(W/2,1080,.95,{ice:1});
 // palm pushing at points along the edge
 const pts=[[230,780],[230,1080],[230,1380],[540,1420],[850,1380],[850,780]];
 const i=Math.floor((t*1.6)%pts.length);const ph=(t*1.6)%1;const [px,py]=pts[i];
 palm(px,py,.8+Math.sin(ph*Math.PI)*.08);
 if(ph<.3){X.strokeStyle=`rgba(255,255,255,${1-ph/.3})`;X.lineWidth=6;circ(px,py,90+ph*200);X.stroke();}
 popLabel('ÎMPINGE SPRE INTERIOR',W/2,620,MARK.impinge??.3,42,P.acc,P.ink,t);
};
S.dr5=(t,d)=>{bgNight();const b=prog(t,.2,d*.7);
 sealSection(W/2,1050,1.15,1-b,0,t);
 // ice shards flying
 if(b>0){const R=rnd(7);for(let i=0;i<14;i++){const an=R()*Math.PI*2,sp=120+R()*220;X.save();X.globalAlpha=1-b;X.fillStyle=ICE;X.translate(W/2-90+Math.cos(an)*sp*b,1050+Math.sin(an)*sp*b);X.rotate(an+b*4);rr(-14,-6,28,12,3);X.fill();X.restore();}}
 popLabel('SPARGE GHEAȚA',W/2,1450,MARK.sparge??.2,52,P.acc,P.ink,t);
};
S.dr6=(t,d)=>{bgGrad('#1b2a3d','#101823');
 const o=eo(prog(t,.3,d));doorClose(W/2,1080,.95,{open:o*1.2});hand(W/2+180-o*70,1130,1,-.3);
 popLabel('UȘOR',W/2,620,MARK.usor??.4,56,P.acc,P.ink,t);popCheck(870,640,50,d*.8,t);
};
S.dr7=(t,d)=>{bgGrad('#1b2a3d','#101823');ground(1350);
 car(80,1350,198,{});
 const steps=[[MARK.celelalte??d*.15,620,1200,'ALTĂ UȘĂ'],[MARK.portbagajul??d*.35,150,1150,'PORTBAGAJ']];
 steps.forEach(([at,x,y,n])=>{const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);X.lineWidth=9;X.strokeStyle=P.acc;circ(0,0,70);X.stroke();X.restore();label(n,x,y+150,38,1,P.acc,P.ink);});
 const h=prog(t,MARK.incalzirea??d*.7,d);if(h>0){for(let i=0;i<4;i++){const ph=(t*.8+i/4)%1;X.strokeStyle=`rgba(255,170,120,${1-ph})`;X.lineWidth=7;X.beginPath();for(let k=0;k<=8;k++)X.lineTo(300+k*50,1040-ph*140+Math.sin(k+t*5)*10);X.stroke();}
  label('ÎNCĂLZIREA',W/2,700,46,1,P.red,P.white);}
};
S.dr8=(t,d)=>{bgNight();
 doorClose(W/2,1080,.95,{open:1});
 const f=eo(prog(t,MARK.spray??.3,d*.9));
 // seal gets glossy green tint progressively
 X.save();X.beginPath();X.rect(SL,ST,(W/2-340-SL)+680*f,SHT);X.clip();X.strokeStyle='rgba(47,227,207,.8)';X.lineWidth=12;rr(540-325,1080-382,650,764,34);X.stroke();X.restore();
 const sx=lerp(180,900,f);sprayCan(sx,640,.7,'#e9eef3','SILICON',.5);sprayMist(sx-60,700,Math.PI*.6,t,240);
 popLabel('SPRAY DE SILICON',W/2,1580,MARK.silicon??d*.5,46,P.acc,P.ink,t);
};
S.dr9=(t,d)=>{bgNight();
 // seal section with water beading off
 sealSection(W/2,1050,1.15,0,0,t);X.save();X.translate(W/2+12,1050);X.strokeStyle=P.acc;X.lineWidth=8;X.beginPath();X.ellipse(0,0,84,78,0,0,7);X.stroke();X.restore();
 for(let i=0;i<5;i++){const ph=(t*1.1+i/5)%1;X.fillStyle='rgba(150,210,240,.9)';circ(W/2+12+Math.sin(i)*50,lerp(880,1300,ph),14);X.fill();}
 popLabel('APA NU SE PRINDE',W/2,1450,MARK.prinde??.3,48,P.acc,P.ink,t);popCheck(860,760,50,d*.6,t);
};
nextCard('YALA\nÎNGHEȚATĂ?',(t)=>{X.save();X.scale(.6,.6);lockKey(0,0,1,{ice:1});X.restore();});
