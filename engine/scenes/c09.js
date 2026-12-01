// CLIP 9 — ușa înghețată
function palm(x,y,sc){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#f2c7a5';rr(-70,-90,140,170,50);X.fill();for(let i=0;i<4;i++){rr(-66+i*36,-170,30,100,14);X.fill();}rr(60,-40,70,40,18);X.fill();X.restore();}
function doorScene(t,o={}){winterSky(t,.5);blocks(t,1300);parkingGround(1300);snowfall(t,50,4,.6);}
function carClose(t,o={}){winterSky(t,.4);blocks(t,1200);parkingGround(1440);snowfall(t,40,5,.5);X.save();if(o.shake)X.translate(o.shake,0);car(-344,1447,520,{});
 if(o.ice>0){X.save();X.translate(-344,1447);X.scale(520,520);X.strokeStyle=`rgba(214,236,247,${o.ice})`;X.lineWidth=.03;X.beginPath();X.moveTo(1.02,-0.98);X.quadraticCurveTo(0.95,-0.6,1.25,-0.4);X.moveTo(2.0,-0.98);X.lineTo(2.0,-0.36);X.stroke();X.restore();}
 X.restore();}
function xr9(t){bgGrad('#0e1620','#0a0f15');X.save();X.globalAlpha=.18;X.drawImage(FROST,SL,ST,SWD,SHT);X.restore();X.strokeStyle='rgba(47,227,207,.18)';X.lineWidth=2;for(let y=500;y<1800;y+=60){X.beginPath();X.moveTo(SL,y);X.lineTo(SR,y);X.stroke();}}
S.dr0=(t,d)=>{doorScene(t);const pull=prog(t,d*.3,d);const sh=Math.sin(t*30)*5*cl(pull*4);
 X.save();X.translate(sh,0);frostCarSide(60,1640,200,1,t);X.restore();
 person(520,1700,.92,{t,flip:true,arm:-1.25,breath:true});
 const a=popA(t,d*.7);if(a>0){X.save();X.translate(880,760);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
S.dr1=(t,d)=>{carClose(t,{ice:eo(prog(t,0,d))});
 const kx=-344+1.7*520,ky=1447-0.86*520;X.strokeStyle=P.yel;X.lineWidth=8;circ(kx,ky,70);X.stroke();popCross(kx+90,ky-90,45,MARK.yala??d*.6,t);
 popLabel('NU E YALA',W/2,640,MARK.yala??d*.6,46,P.red,P.white,t);
};
S.dr2=(t,d)=>{xr9(t);const ice=eo(prog(t,MARK.gheata??d*.5,(MARK.gheata??d*.5)+.8));
 sealSection(W/2,1080,1.45,ice,0,t);
 if(ice>.3){const R=rnd(4);X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=3;for(let i=0;i<10;i++){const x=W/2-150+R()*120,y=960+R()*240;X.beginPath();X.moveTo(x,y);X.lineTo(x+20,y+14);X.stroke();}}
 popLabel('GARNITURĂ DE CAUCIUC',W/2,700,MARK.garnitura??.2,46,'#24384c',P.white,t);
 popLabel('STRAT DE GHEAȚĂ',W/2,1460,MARK.gheata??d*.5,48,'#2f5d8a',P.white,t);
};
S.dr3=(t,d)=>{const p=prog(t,MARK.tragi??.3,d);const tear=prog(t,MARK.rupe??d*.75,(MARK.rupe??d*.75)+.4);const sh=Math.sin(t*30)*8*cl(p*3);
 X.save();X.translate(540,1500);X.scale(1.7,1.7);X.translate(-540,-1500);nightSky(1400);apartmentBlock(-100,1400,500,700,4,t,true);snowGround(1400);
 X.save();X.translate(sh,0);carD(-360,1700,232,{snow:1,fog:1});X.restore();
 personD(560,1770,1.0,{t,face:-1,arm:-1.35,breath:true});
 if(tear>0){X.strokeStyle='#1b1f24';X.lineWidth=10;X.beginPath();X.moveTo(-360+3.2*232,1700-0.98*232);X.quadraticCurveTo(470+tear*60,1400-tear*80,520+tear*90,1460+tear*40);X.stroke();}
 X.restore();
 popLabel('GHEAȚA ȚINE MAI BINE',W/2,640,MARK.tine??d*.45,44,'#2f5d8a',P.white,t);
 popLabel('GARNITURA SE RUPE',W/2,1700,MARK.rupe??d*.75,52,P.red,P.white,t);
};
S.dr4=(t,d)=>{const pts=[[300,900],[300,1150],[560,1300],[820,1250],[820,950],[560,880]];const i=Math.floor((t*1.6)%pts.length);const ph=(t*1.6)%1;
 carClose(t,{ice:1,shake:ph<.2?Math.sin(t*80)*4:0});const [px,py]=pts[i];
 palm(px,py,.9+Math.sin(ph*Math.PI)*.08);if(ph<.3){X.strokeStyle=`rgba(255,255,255,${1-ph/.3})`;X.lineWidth=6;circ(px,py,90+ph*200);X.stroke();}
 popLabel('ÎMPINGE SPRE INTERIOR',W/2,640,MARK.impinge??.3,42,P.acc,P.ink,t);
};
S.dr5=(t,d)=>{xr9(t);const b=prog(t,.2,d*.7);
 sealSection(W/2,1080,1.45,1-b,0,t);
 if(b>0){const R=rnd(7);for(let i=0;i<22;i++){const an=R()*Math.PI*2,sp=120+R()*320;X.save();X.globalAlpha=1-b;X.fillStyle=ICE;X.translate(W/2-120+Math.cos(an)*sp*b,1080+Math.sin(an)*sp*b);X.rotate(an+b*5);rr(-18,-7,36,14,4);X.fill();X.restore();}}
 const pp=Math.abs(Math.sin(t*6));palm(880-pp*30,1200,1.0);
 popLabel('SPARGE GHEAȚA',W/2,1460,MARK.sparge??.2,56,P.acc,P.ink,t);
};
S.dr6=(t,d)=>{doorScene(t);const o=eo(prog(t,.3,d));const s=200,x0=60,y0=1640;frostCarSide(x0,y0,s,.6,t);
 X.save();X.translate(x0+2.0*s,y0-.98*s);X.fillStyle='#c5ccd4';X.beginPath();X.moveTo(0,0);X.lineTo(-190*o,-25*o);X.lineTo(-205*o,130);X.lineTo(0,130);X.closePath();X.fill();X.restore();
 person(x0+2.0*s+120-o*60,y0+60,.92,{t,flip:true,arm:-1.3});
 popLabel('UȘOR',W/2,640,MARK.usor??.4,56,P.acc,P.ink,t);popCheck(870,640,50,d*.8,t);
};
S.dr7=(t,d)=>{snowGround(ST);const R=rnd(3);X.fillStyle='rgba(150,175,210,.3)';for(let i=0;i<20;i++){X.beginPath();X.ellipse(SL+R()*SWD,ST+R()*SHT,80,14,0,0,7);X.fill();}
 carTop(-200,780,150,{snow:true});carTop(1280,780,150,{snow:true});
 carTop(540,1080,180,{snow:true});
 // path walked around the car
 const f=prog(t,0,(MARK.incalzirea??d*.7));const path=[[700,1340],[960,1300],[960,880],[100,880],[100,1080]];const seg=Math.min(path.length-2,Math.floor(f*(path.length-1)));const lf=f*(path.length-1)-seg;
 const px=lerp(path[seg][0],path[seg+1][0],lf),py=lerp(path[seg][1],path[seg+1][1],lf);
 X.setLineDash([14,14]);X.strokeStyle='rgba(47,227,207,.7)';X.lineWidth=6;X.beginPath();path.forEach(([x,y],i)=>i?X.lineTo(x,y):X.moveTo(x,y));X.stroke();X.setLineDash([]);
 personTop(px,py,1.2,Math.atan2(path[seg+1][1]-path[seg][1],path[seg+1][0]-path[seg][0]),t);
 const steps=[[MARK.celelalte??d*.15,800,1270,'ALTĂ UȘĂ'],[MARK.portbagajul??d*.35,150,1080,'PORTBAGAJ']];
 steps.forEach(([at,x,y,n])=>{const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);X.lineWidth=9;X.strokeStyle=P.acc;circ(0,0,60);X.stroke();X.restore();label(n,x,y+110,38,1,P.acc,P.ink);});
 const h=prog(t,MARK.incalzirea??d*.7,d);if(h>0){for(let i=0;i<4;i++){const ph=(t*.8+i/4)%1;X.strokeStyle=`rgba(255,170,120,${1-ph})`;X.lineWidth=8;circ(540,1080,60+ph*200);X.stroke();}label('ÎNCĂLZIREA',W/2,640,48,1,P.red,P.white);}
};
S.dr8=(t,d)=>{X.save();X.translate(540,1450);X.scale(1.6,1.6);X.translate(-540,-1450);nightSky(1400);apartmentBlock(560,1400,520,700,6,t,true);snowGround(1400);
 carD(-380,1700,232,{});openFrontDoor(-380,1700,232,{});
 const f=eo(prog(t,MARK.spray??.3,d*.9));const sx=-380+3.2*232,y0=1700-0.98*232,y1=1700-0.34*232;
 X.strokeStyle='rgba(47,227,207,.85)';X.lineWidth=8;X.beginPath();X.moveTo(sx,y0);X.lineTo(sx-8,lerp(y0,y1,f));X.stroke();
 sprayCan(sx+70,lerp(y0,y1,f)-40,.4,'#e9eef3','',-.9);sprayMist(sx+30,lerp(y0,y1,f)-10,Math.PI,t,80);
 X.restore();popLabel('SPRAY DE SILICON PE GARNITURI',W/2,640,MARK.silicon??d*.5,42,P.acc,P.ink,t);
};
S.dr9=(t,d)=>{nightSky(1400);snowGround(1500);
 bigCarDetail(540,1150,1100,2.1,-0.7,{});
 {const R=rnd(12);X.strokeStyle='rgba(170,210,240,.6)';X.lineWidth=3;for(let i=0;i<90;i++){const x=SL+R()*SWD,y=((R()*SHT+t*1400)%SHT)+ST;X.beginPath();X.moveTo(x,y);X.lineTo(x-10,y+40);X.stroke();}}
 X.strokeStyle='rgba(47,227,207,.8)';X.lineWidth=10;X.beginPath();X.moveTo(540+(2.04-2.1)*1100,600);X.lineTo(540+(2.04-2.1)*1100,1700);X.stroke();
 for(let i=0;i<8;i++){const ph=(t*1.1+i/8)%1;X.fillStyle='rgba(150,210,240,.95)';circ(470+Math.sin(i)*20,lerp(620,1650,ph),14);X.fill();}
 popLabel('APA NU SE MAI PRINDE',W/2,1580,MARK.prinde??.3,48,P.acc,P.ink,t);popCheck(840,700,55,d*.6,t);
};
nextCard('YALA\nÎNGHEȚATĂ?',(t)=>{X.save();X.scale(.6,.6);lockKey(0,0,1,{ice:1});X.restore();});
