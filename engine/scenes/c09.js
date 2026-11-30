// CLIP 9 — ușa înghețată
function palm(x,y,sc){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#f2c7a5';rr(-70,-90,140,170,50);X.fill();for(let i=0;i<4;i++){rr(-66+i*36,-170,30,100,14);X.fill();}rr(60,-40,70,40,18);X.fill();X.restore();}
function doorScene(t,o={}){winterSky(t,.5);blocks(t,1300);parkingGround(1300);snowfall(t,50,4,.6);}
function carClose(t,o={}){winterSky(t,.4);blocks(t,1200);parkingGround(1440);snowfall(t,40,5,.5);X.save();if(o.shake)X.translate(o.shake,0);car(-344,1447,520,{});
 if(o.ice>0){X.save();X.translate(-344,1447);X.scale(520,520);X.strokeStyle=`rgba(214,236,247,${o.ice})`;X.lineWidth=.03;X.beginPath();X.moveTo(1.02,-0.98);X.quadraticCurveTo(0.95,-0.6,1.25,-0.4);X.moveTo(2.0,-0.98);X.lineTo(2.0,-0.36);X.stroke();X.restore();}
 X.restore();}
S.dr0=(t,d)=>{doorScene(t);const pull=prog(t,d*.3,d);const sh=Math.sin(t*30)*5*cl(pull*4);
 X.save();X.translate(sh,0);frostCarSide(60,1640,200,1,t);X.restore();
 person(520,1700,.92,{t,flip:true,arm:-1.25,breath:true});
 const a=popA(t,d*.7);if(a>0){X.save();X.translate(880,760);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
S.dr1=(t,d)=>{carClose(t,{ice:eo(prog(t,0,d))});
 const kx=-344+1.7*520,ky=1447-0.86*520;X.strokeStyle=P.yel;X.lineWidth=8;circ(kx,ky,70);X.stroke();popCross(kx+90,ky-90,45,MARK.yala??d*.6,t);
 popLabel('NU E YALA',W/2,640,MARK.yala??d*.6,46,P.red,P.white,t);
};
S.dr2=(t,d)=>{carClose(t,{ice:1});const ice=eo(prog(t,MARK.gheata??d*.5,(MARK.gheata??d*.5)+.8));
 magnifier(540,900,300,()=>{X.fillStyle='#0f1720';X.fillRect(200,560,700,700);sealSection(540,900,.85,ice,0,t);});
 popLabel('GARNITURĂ DE CAUCIUC',W/2,560,MARK.garnitura??.2,44,'#24384c',P.white,t);
 popLabel('STRAT DE GHEAȚĂ',W/2,1280,MARK.gheata??d*.5,46,'#2f5d8a',P.white,t);
};
S.dr3=(t,d)=>{doorScene(t);const p=prog(t,MARK.tragi??.3,d);const tear=prog(t,MARK.rupe??d*.75,(MARK.rupe??d*.75)+.3);const sh=Math.sin(t*30)*6*cl(p*3);
 X.save();X.translate(sh,0);frostCarSide(60,1640,200,1,t);X.restore();person(520,1700,.92,{t,flip:true,arm:-1.25});
 magnifier(540,860,270,()=>{X.fillStyle='#0f1720';X.fillRect(200,560,700,700);sealSection(540,860,.8,1,tear*50,t);if(tear>0){X.fillStyle='#454c56';X.save();X.translate(500,860);X.rotate(.5);rr(-26,-18,52,36,10);X.fill();X.restore();}});
 popLabel('GHEAȚA ȚINE MAI BINE',W/2,560,MARK.tine??d*.45,42,'#2f5d8a',P.white,t);
 popLabel('SE RUPE',W/2,1700,MARK.rupe??d*.75,56,P.red,P.white,t);
};
S.dr4=(t,d)=>{const pts=[[300,900],[300,1150],[560,1300],[820,1250],[820,950],[560,880]];const i=Math.floor((t*1.6)%pts.length);const ph=(t*1.6)%1;
 carClose(t,{ice:1,shake:ph<.2?Math.sin(t*80)*4:0});const [px,py]=pts[i];
 palm(px,py,.9+Math.sin(ph*Math.PI)*.08);if(ph<.3){X.strokeStyle=`rgba(255,255,255,${1-ph/.3})`;X.lineWidth=6;circ(px,py,90+ph*200);X.stroke();}
 popLabel('ÎMPINGE SPRE INTERIOR',W/2,640,MARK.impinge??.3,42,P.acc,P.ink,t);
};
S.dr5=(t,d)=>{carClose(t,{ice:1-eo(prog(t,.2,d*.7))});const b=prog(t,.2,d*.7);
 magnifier(540,900,300,()=>{X.fillStyle='#0f1720';X.fillRect(200,560,700,700);sealSection(540,900,.85,1-b,0,t);
  if(b>0){const R=rnd(7);for(let i=0;i<14;i++){const an=R()*Math.PI*2,sp=80+R()*160;X.save();X.globalAlpha=1-b;X.fillStyle=ICE;X.translate(500+Math.cos(an)*sp*b,900+Math.sin(an)*sp*b);X.rotate(an+b*4);rr(-12,-5,24,10,3);X.fill();X.restore();}}});
 popLabel('SPARGE GHEAȚA',W/2,1280,MARK.sparge??.2,52,P.acc,P.ink,t);
};
S.dr6=(t,d)=>{doorScene(t);const o=eo(prog(t,.3,d));const s=200,x0=60,y0=1640;frostCarSide(x0,y0,s,.6,t);
 X.save();X.translate(x0+2.0*s,y0-.98*s);X.fillStyle='#c5ccd4';X.beginPath();X.moveTo(0,0);X.lineTo(-190*o,-25*o);X.lineTo(-205*o,130);X.lineTo(0,130);X.closePath();X.fill();X.restore();
 person(x0+2.0*s+120-o*60,y0+60,.92,{t,flip:true,arm:-1.3});
 popLabel('UȘOR',W/2,640,MARK.usor??.4,56,P.acc,P.ink,t);popCheck(870,640,50,d*.8,t);
};
S.dr7=(t,d)=>{doorScene(t);const s=200,x0=60,y0=1640;frostCarSide(x0,y0,s,1-eo(prog(t,MARK.incalzirea??d*.7,d)),t);
 const ph=t<(MARK.portbagajul??d*.35)?0:1;person(ph?x0-30:x0+2.9*s+120,y0+60,.92,{t,flip:!ph,arm:ph?-1.3:-1.3,breath:true});
 const steps=[[MARK.celelalte??d*.15,x0+2.7*s,y0-.7*s,'ALTĂ UȘĂ'],[MARK.portbagajul??d*.35,x0+.2*s,y0-.8*s,'PORTBAGAJ']];
 steps.forEach(([at,x,y,n])=>{const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);X.lineWidth=9;X.strokeStyle=P.acc;circ(0,0,60);X.stroke();X.restore();label(n,x,y-120,38,1,P.acc,P.ink);});
 const h=prog(t,MARK.incalzirea??d*.7,d);if(h>0){for(let i=0;i<4;i++){const ph2=(t*.8+i/4)%1;X.strokeStyle=`rgba(255,170,120,${1-ph2})`;X.lineWidth=7;X.beginPath();for(let k=0;k<=8;k++)X.lineTo(x0+1.2*s+k*40,y0-1.1*s-ph2*140+Math.sin(k+t*5)*10);X.stroke();}label('ÎNCĂLZIREA',W/2,640,46,1,P.red,P.white);}
};
S.dr8=(t,d)=>{garage(t);
 doorClose(W/2,1080,.95,{open:1});
 const f=eo(prog(t,MARK.spray??.3,d*.9));
 // seal gets glossy green tint progressively
 X.save();X.beginPath();X.rect(SL,ST,(W/2-340-SL)+680*f,SHT);X.clip();X.strokeStyle='rgba(47,227,207,.8)';X.lineWidth=12;rr(540-325,1080-382,650,764,34);X.stroke();X.restore();
 const sx=lerp(180,900,f);sprayCan(sx,640,.7,'#e9eef3','SILICON',.5);sprayMist(sx-60,700,Math.PI*.6,t,240);
 popLabel('SPRAY DE SILICON',W/2,1580,MARK.silicon??d*.5,46,P.acc,P.ink,t);
};
S.dr9=(t,d)=>{carClose(t,{});{const R=rnd(12);X.strokeStyle='rgba(170,210,240,.5)';X.lineWidth=3;for(let i=0;i<90;i++){const x=SL+R()*SWD,y=((R()*SHT+t*1400)%SHT)+ST;X.beginPath();X.moveTo(x,y);X.lineTo(x-10,y+40);X.stroke();}}
 magnifier(540,900,300,()=>{X.fillStyle='#0f1720';X.fillRect(200,560,700,700);sealSection(540,900,.85,0,0,t);X.strokeStyle=P.acc;X.lineWidth=8;X.beginPath();X.ellipse(548,900,58,54,0,0,7);X.stroke();
  for(let i=0;i<5;i++){const ph=(t*1.1+i/5)%1;X.fillStyle='rgba(150,210,240,.9)';circ(548+Math.sin(i)*44,lerp(740,1060,ph),12);X.fill();}});
 popLabel('APA NU SE PRINDE',W/2,1280,MARK.prinde??.3,48,P.acc,P.ink,t);popCheck(840,660,50,d*.6,t);
};
nextCard('YALA\nÎNGHEȚATĂ?',(t)=>{X.save();X.scale(.6,.6);lockKey(0,0,1,{ice:1});X.restore();});
