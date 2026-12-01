// CLIP 5 — protecție înainte de sare
function layers(x,y,w,o={}){ // paint cross-section, top = coat
 const L=[['METAL','#8f9aa6',90],['GRUND','#b9c2cc',40],['CULOARE',P.paint,50],['LAC','rgba(200,230,255,.55)',36]];
 let yy=y;X.save();
 for(const [n,c,h] of L){X.fillStyle=c;X.fillRect(x,yy-h,w,h);txt(n,x+w-20,yy-h/2,26,n==='LAC'?P.ink:'#fff','right',900);yy-=h;}
 if(o.coat>0){X.fillStyle=`rgba(47,227,207,${.75*o.coat})`;X.fillRect(x,yy-26*o.coat,w,26*o.coat);}
 if(o.chip){const cx=x+w*.4;X.fillStyle=P.bg;X.beginPath();X.moveTo(cx-60,yy-1);X.lineTo(cx-20,y-90);X.lineTo(cx+30,y-90);X.lineTo(cx+70,yy-1);X.closePath();X.fill();}
 X.restore();return yy;}
function saltDrop(x,y,r){circ(x,y,r);X.fillStyle='rgba(150,210,240,.9)';X.fill();X.fillStyle='#fff';X.fillRect(x-r*.3,y-r*.3,r*.3,r*.3);X.fillRect(x+r*.1,y,r*.25,r*.25);}
function shelf2(t){bgGrad('#2b3442','#1a212b');X.fillStyle='#e9eef3';X.fillRect(SL,ST,SWD,560-ST);X.fillStyle='#ffd34d';X.fillRect(SL,540,SWD,24);[1440].forEach(y=>{X.fillStyle='#8f9aa6';X.fillRect(SL,y,SWD,30);X.fillStyle='#5b6672';X.fillRect(SL,y+30,SWD,14);});X.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<6;i++)X.fillRect(SL+i*260,560,8,880);}
S.pr0=(t,d)=>{roadScene(t,{speed:900,dawn:.2});
 const ts=135,tx=560+Math.sin(t*1.5)*10,ty=1640;
 // salt fan thrown backwards onto the car
 const R2=rnd(33);for(let i=0;i<110;i++){const ph=(t*2.2+R2())%1;const px=tx-20-ph*(420+R2()*260),py=ty-80+(R2()-.5)*60+260*ph*ph-120*ph;X.fillStyle='#f6f6f2';circ(px,py,3+R2()*2);X.fill();}
 truck(tx,ty,ts,t);
 const cs=170;drivingCar(-260,1660,cs,t,{dirt:eo(prog(t,0,d))*.9});
 // salt hits on car body
 const R=rnd(Math.floor(t*14));for(let i=0;i<10;i++){X.fillStyle='rgba(255,255,255,.9)';circ(-260+cs*(2.5+R()*2),1660-cs*(.4+R()*.6),4);X.fill();}
 snowfall(t,50,9,.6);
 const sa=popA(t,d*.55);if(sa>0){X.save();X.translate(540,820);X.scale(sa,sa);X.fillStyle=P.grn;X.beginPath();X.moveTo(0,-110);X.lineTo(90,-75);X.quadraticCurveTo(90,40,0,110);X.quadraticCurveTo(-90,40,-90,-75);X.closePath();X.fill();txt('?',0,0,90,'#fff','center',900);X.restore();}
};
S.pr1=(t,d)=>{nightSky(1400);snowGround(1500);bigFlakes(t,30,2);
 bigCarDetail(540,1180,900,1.9,-0.55,{dirt:.6});
 // scratch to metal on the door
 X.fillStyle='#b9c2cc';X.beginPath();X.moveTo(300,1150);X.lineTo(760,1180);X.lineTo(755,1205);X.lineTo(296,1172);X.fill();
 if(popA(t,MARK.metal??d*.5)>0)label('METAL',530,1060,44,1,'#8f9aa6',P.white);
 if(t>(MARK.umezeala??d*.75)-.6){for(let i=0;i<7;i++){const ph=(t*1.2+i/7)%1;X.fillStyle='rgba(150,210,240,.9)';circ(330+i*62,lerp(640,1175,ph),13);X.fill();X.fillStyle='#fff';X.fillRect(326+i*62,lerp(640,1175,ph)-4,6,6);}}
 const r=eo(prog(t,MARK.rugina??d*.3,d));const R=rnd(4);for(let i=0;i<10;i++){const x=320+R()*430;X.fillStyle=P.rust;X.beginPath();X.ellipse(x,1180+(R()-.5)*20,26*r+4*r*R(),12*r,0,0,7);X.fill();X.fillStyle=P.rust3;circ(x,1180,8*r);X.fill();}
 if(popA(t,MARK.umezeala??d*.75)>0)label('+ APĂ CU SARE',W/2,580,44,1,'#5aa9ff',P.ink);
 popLabel('RUGINĂ',W/2,1420,MARK.rugina??d*.3,60,P.rust,P.white,t);
};
S.pr2=(t,d)=>{roadScene(t,{speed:0,dawn:.2});
 const c=eo(prog(t,MARK.ascunzi??d*.35,d*.95));
 car(40,1660,215,{});
 // protective sheen sweeping across the body
 X.save();X.beginPath();X.rect(40,1250,4.7*215*c,420);X.clip();X.globalAlpha=.55;car(40,1660,215,{col:'#7fe9dc',dark:'#2fb8a8'});X.restore();
 if(c>0&&c<1){const sx=40+4.7*215*c;const g=X.createLinearGradient(sx-60,0,sx+20,0);g.addColorStop(0,'rgba(47,227,207,0)');g.addColorStop(1,'rgba(255,255,255,.9)');X.fillStyle=g;X.fillRect(sx-60,1300,80,360);}
 // salt grains bouncing off
 const R=rnd(4);for(let i=0;i<14;i++){const ph=(t*1.3+R())%1;const x=140+R()*820;const hitY=1400+R()*180;const y=ph<.6?lerp(700,hitY,ph/.6):hitY-Math.sin((ph-.6)/.4*Math.PI)*90;X.fillStyle='#f6f6f2';circ(x+(ph>.6?(ph-.6)*120:0),y,6);X.fill();}
 popLabel('ASCUNDE METALUL',W/2,780,MARK.ascunzi??d*.35,50,P.acc,P.ink,t);
};
S.pr3=(t,d)=>{washBay2(t);const m2=MARK.decontamineaza??d*.4;
 car(40,1660,215,{});
 if(t<m2){foam(80,1350,900,280,1,5);const ax=lerp(300,820,(Math.sin(t*3)+1)/2);personD(1000,1760,.95,{t,face:-1,arm:-1.4,coat:'#2f4a6b'});lance(870,1340,Math.PI*1.02,t,true);
  drops(540,1610,8,t,700,60,6);label('SPALĂ BINE (FĂRĂ PERII)',W/2,780,46,1,'#24384c',P.white);}
 else{magnifier(W/2,1050,300,()=>{X.fillStyle='#0f1720';X.fillRect(W/2-320,730,640,640);const p=prog(t,m2,d);layers(W/2-280,1220,560,{});
   const R=rnd(9);for(let i=0;i<24;i++){const x=W/2-270+R()*540;if(x<W/2-280+560*eo(p))continue;X.fillStyle=i%3?'#6b4a2e':'#c8b896';circ(x,1176,8+R()*6);X.fill();}
   X.save();X.translate(W/2-280+560*eo(p),1140);rr(-70,-40,140,60,26);X.fillStyle='#4fb0ff';X.fill();X.restore();});
  label('SCOATE MURDĂRIA LIPITĂ',W/2,640,46,1,P.acc,P.ink);popLabel('DIRECT PE VOPSEA',W/2,1450,MARK.lac??d*.8,44,P.acc,P.ink,t);}
};
S.pr4=(t,d)=>{shelf2(t);
 const opts=[['CEARĂ','#e8c66a',MARK.ceara??d*.4,220],['SPRAY','#7ad3ff',MARK.sealant??d*.6,540],['PASTĂ',P.acc,MARK.ceramica??d*.8,860]];
 opts.forEach(([n,c,at,x])=>{const a=popA(t,at);X.save();X.translate(x,1150);const sc=.9*(a>0?1+.15*Math.max(0,1-prog(t,at,at+.6)):1);X.scale(sc,sc);bottle(0,0,1,{col:c,level:.85,tag:n,tagSize:36});X.restore();if(a>0){X.strokeStyle=c;X.lineWidth=8;X.globalAlpha=cl(a);rr(x-150,840,300,560,30);X.stroke();X.globalAlpha=1;}});
 const R=rnd(Math.floor(t*4));for(let i=0;i<5;i++){const x=120+R()*840,y=820+R()*500;X.save();X.translate(x,y);X.rotate(t);X.fillStyle='rgba(255,255,255,.9)';for(let k=0;k<4;k++){X.rotate(Math.PI/2);X.beginPath();X.moveTo(0,0);X.lineTo(6,-26);X.lineTo(-6,-26);X.fill();}X.restore();}
};
S.pr5=(t,d)=>{bgGrad('#1d2838','#0f1620');{const R=rnd(12);X.strokeStyle='rgba(170,210,240,.5)';X.lineWidth=3;for(let i=0;i<90;i++){const x=SL+R()*SWD,y=((R()*SHT+t*1400)%SHT)+ST;X.beginPath();X.moveTo(x,y);X.lineTo(x-10,y+40);X.stroke();}}
 // two panels: unprotected (drops sit) vs protected (drops slide)
 [[100,false,'FĂRĂ'],[570,true,'CU PROTECȚIE']].forEach(([x,prot,n])=>{X.save();X.translate(x+205,1100);X.rotate(-.25);rr(-205,-260,410,520,30);X.fillStyle=P.paint;X.fill();if(prot){X.lineWidth=10;X.strokeStyle=P.acc;X.stroke();}
  const R=rnd(prot?3:4);for(let i=0;i<9;i++){const bx=-160+R()*320,by0=-220+R()*300;const by=prot?((by0+260+t*260*(.8+R()*.4))%520)-260:by0;
   X.fillStyle='rgba(180,225,250,.9)';if(prot){circ(bx,by,22);X.fill();}else{X.beginPath();X.ellipse(bx,by,34,18,0,0,7);X.fill();X.fillStyle='#fff';X.fillRect(bx-6,by-4,8,8);}}
  X.restore();label(n,x+205,700,40,1,prot?P.acc:P.red,prot?P.ink:P.white);});
 popLabel('ALUNECĂ',785,1520,MARK.aluneca??d*.4,48,P.acc,P.ink,t);popLabel('STĂ PE VOPSEA',315,1520,MARK.stea??d*.8,44,P.red,P.white,t);
};
S.pr6=(t,d)=>{const hit=MARK.capota??d*.5;
 if(t<hit+.6){roadScene(t,{speed:900,dawn:.2});truck(560,1640,135,t);drivingCar(-260,1660,170,t,{dirt:.5});
  const pp=prog(t,hit-1,hit);if(pp>0&&pp<1){X.fillStyle='#6b5a48';circ(lerp(520,260,pp),lerp(1560,1430,pp)-Math.sin(pp*Math.PI)*160,12);X.fill();}
  if(t>hit&&t<hit+.15){X.fillStyle='rgba(255,255,255,.5)';X.fillRect(SL,ST,SWD,SHT);}
  popLabel('CAUTĂ CIUPITURILE',W/2,800,MARK.ciupiturile??.3,46,P.acc,P.ink,t);}
 else{garage(t);car(40,1660,215,{});
  const spots=[[880,1470,hit,'CAPOTĂ',-130],[500,1585,MARK.praguri??d*.8,'PRAGURI',-150]];
  spots.forEach(([x,y,at,n,dy])=>{const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);X.lineWidth=10;X.strokeStyle=P.yel;circ(0,0,60);X.stroke();X.fillStyle=P.rust;circ(0,0,10);X.fill();X.restore();label(n,x,y+dy,40,1,P.yel,P.ink);});}
};
const pr7in=(t,d)=>{bgNight();
 const y=1250;layers(140,y,800,{chip:true});
 // salt water enters the chip, rust grows
 const p=prog(t,MARK.poarta??d*.4,d);
 for(let i=0;i<5;i++){const ph=(t*.9+i/5)%1;saltDrop(lerp(430,460,ph),lerp(780,y-90,ph),14);}
 X.fillStyle=P.rust;X.beginPath();X.ellipse(460,y-60,50+180*eo(p),26+20*eo(p),0,0,7);X.fill();
 
};
S.pr7=(t,d)=>{nightSky(1400);snowGround(1500);bigCarDetail(540,1500,520,4.0,-0.86,{});X.strokeStyle=P.yel;X.lineWidth=8;circ(560,1500,40);X.stroke();X.strokeStyle='rgba(233,238,243,.6)';X.lineWidth=6;X.beginPath();X.moveTo(560,1500);X.lineTo(540,1330);X.stroke();
 magnifier(540,1000,330,()=>{X.save();X.translate(540,1000);X.scale(.78,.78);X.translate(-540,-1150);pr7in(t,d);X.restore();});
 popLabel('PÂNĂ LA METAL',W/2,590,MARK.metal7??d*.3,44,P.red,P.white,t);popLabel('POARTĂ PENTRU RUGINĂ',W/2,1740,MARK.poarta??d*.4,44,P.rust,P.white,t);};
const pr8in=(t,d)=>{bgNight();
 const y=1250;const f=eo(prog(t,MARK.creion??d*.25,d*.85));
 layers(140,y,800,{chip:f<.95});
 if(f>0){X.save();X.beginPath();X.rect(370,y-260,180,260);X.clip();X.fillStyle=P.paint;X.fillRect(370,y-262+ (1-f)*80,180,180*f);X.restore();}
 // pen
 X.save();X.translate(560-f*80,y-300);X.rotate(.6);X.fillStyle='#e9eef3';rr(-20,-260,40,260,12);X.fill();X.fillStyle=P.paint;rr(-20,-20,40,40,8);X.fill();X.restore();
 
};
S.pr8=(t,d)=>{nightSky(1400);snowGround(1500);bigCarDetail(540,1500,520,4.0,-0.86,{});X.strokeStyle=P.yel;X.lineWidth=8;circ(560,1500,40);X.stroke();X.strokeStyle='rgba(233,238,243,.6)';X.lineWidth=6;X.beginPath();X.moveTo(560,1500);X.lineTo(540,1330);X.stroke();
 magnifier(540,1000,330,()=>{X.save();X.translate(540,1000);X.scale(.78,.78);X.translate(-540,-1150);pr8in(t,d);X.restore();});
 popLabel('CREION DE RETUȘ',W/2,590,MARK.creion??d*.25,46,P.acc,P.ink,t);popCheck(860,700,55,d*.88,t);};
S.pr9=(t,d)=>{garage(t);const up=eo(prog(t,0,d*.8));const y=1660-up*480;
 liftPosts(y+10);car(40,y,215,{});
 if(up>.3){X.fillStyle='#4a525c';rr(160,y-40,760,34,10);X.fill();X.fillStyle='#2a3038';for(let i=0;i<6;i++){rr(200+i*120,y-20,80,14,6);X.fill();}X.fillStyle=P.rust;for(let i=0;i<8;i++){circ(200+i*95,y-10,8);X.fill();}}
 popLabel('DEDESUBTUL MAȘINII',W/2,700,MARK.dedesubtul??d*.3,52,P.acc,P.ink,t);
};
S.pr10=(t,d)=>{garage(t);const y=1080;liftPosts(y+10);car(40,y,215,{});
 const f=eo(prog(t,MARK.tratament??d*.15,d*.9));
 // underside rail with coating spreading
 X.fillStyle='#6b737d';rr(160,y-36,760,40,12);X.fill();X.fillStyle='#1a1d21';rr(160,y-36,760*f,40,12);X.fill();X.strokeStyle=P.acc;X.lineWidth=4;if(f>0)rr(160,y-36,760*f,40,12),X.stroke();
 const gx=160+760*f;sprayMist(gx,y+40,-Math.PI/2,t,140,'rgba(40,40,40,');
 // mechanic with spray gun
 person(gx+40,1720,.95,{t,arm:-2.6,coat:'#2f4a6b',hat:'#ffcc33',hold:(hx,hy)=>{X.fillStyle='#2a3038';rr(hx-14,hy-60,28,90,8);X.fill();}});
 popLabel('ANTI-RUGINĂ',W/2,640,MARK.tratament??d*.15,50,P.acc,P.ink,t);
 popLabel('DEDESUBT + PRAGURI',W/2,1420,MARK.sasiu??d*.45,44,'#24384c',P.white,t);
};
nextCard('CÂT DE DES\nSPELI IARNA?',(t)=>{X.save();X.scale(.5,.5);calendar(0,0,.5,[3,10,17],t);X.restore();});
