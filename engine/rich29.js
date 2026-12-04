// ===== Varianta 2D mai bogat — test clip 29 (0–15.25s) =====
// helpers noi: camera, lumina, luciu pe caroserie, reflexii pe ud, particule, raze de lumina
function cam(cx,cy,z,draw){X.save();X.translate(540,960);X.scale(z,z);X.translate(-cx,-cy);draw();X.restore();}
function shimmerT(t){return t;}
// lumina volumetrica (con)
function lightCone(x,y,wTop,wBot,len,col,a){X.save();X.globalCompositeOperation='lighter';const g=X.createLinearGradient(0,y,0,y+len);g.addColorStop(0,col+(.32*a)+')');g.addColorStop(1,col+'0)');X.fillStyle=g;X.beginPath();X.moveTo(x-wTop/2,y);X.lineTo(x+wTop/2,y);X.lineTo(x+wBot/2,y+len);X.lineTo(x-wBot/2,y+len);X.closePath();X.fill();X.restore();}
function addGlow(x,y,r,col,a){X.save();X.globalCompositeOperation='lighter';glow(x,y,r,col,a);X.restore();}
// praf/ceata in lumina
function haze(t,x0,y0,w,h,n,seed,col='rgba(255,255,255,'){const R=rnd(seed);X.save();X.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const px=x0+((R()*w+t*(8+R()*18))%w),py=y0+((R()*h-t*(4+R()*10))%h+h)%h,r=2+R()*4,a=.15+.25*Math.sin(t*2+i);X.fillStyle=col+cl(a,0,.4)+')';circ(px,py,r);X.fill();}X.restore();}
// masina lucioasa: carD + reflexii + streak care se misca + picaturi/pete
function glossCar(x,y,s,t,o={}){const col=o.col||'#141a22';carD(x,y,s,{col,t});
 X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();
 // reflexia orizontului (banda luminoasa) pe usi
 const env=o.env||['rgba(255,170,110,','rgba(120,150,210,'];
 let g=X.createLinearGradient(0,y-1.1*s,0,y-.3*s);g.addColorStop(0,env[1]+'.0)');g.addColorStop(.38,env[0]+'.55)');g.addColorStop(.46,env[1]+'.25)');g.addColorStop(.7,'rgba(0,0,0,.0)');g.addColorStop(1,'rgba(0,0,0,.35)');X.fillStyle=g;X.fillRect(x-50,y-1.5*s,5*s,1.3*s);
 // streak specular care alunecă
 const sw=((t*(o.sweep??.35))%1.6)-.3;X.globalCompositeOperation='lighter';
 g=X.createLinearGradient(x+sw*4.7*s-90,0,x+sw*4.7*s+90,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,245,230,.38)');g.addColorStop(1,'rgba(255,255,255,0)');
 X.save();X.transform(1,0,-.5,1,0,0);X.translate(y*.5,0);X.fillStyle=g;X.fillRect(x-200,y-1.6*s,5.4*s+400,1.6*s);X.restore();
 X.globalCompositeOperation='source-over';
 if(o.spots){spotField(x+.3*s,y-1.0*s,4.1*s,.62*s,o.n||70,o.spots,5,s/230);}
 if(o.wet){const R=rnd(11);for(let i=0;i<26;i++){const px=x+(.4+R()*3.9)*s,ph=(t*.25*(0.6+R())+R())%1,py=y-(1.0-ph*.62)*s;X.fillStyle=`rgba(220,240,255,${.55*o.wet})`;X.beginPath();X.ellipse(px,py,4,7,0,0,7);X.fill();X.fillStyle=`rgba(220,240,255,${.18*o.wet})`;X.fillRect(px-1.5,py-40,3,40);}}
 X.restore();
 // muchia de sus luminata
 X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle=o.rim||'rgba(255,200,150,.55)';X.lineWidth=3/s;X.beginPath();X.moveTo(.62,-1.02);X.quadraticCurveTo(1.0,-1.38,1.45,-1.45);X.lineTo(2.5,-1.44);X.quadraticCurveTo(2.85,-1.4,3.35,-.98);X.lineTo(4.35,-.88);X.stroke();X.restore();}
// reflexia masinii in balta / pe beton ud
function wetReflection(drawFn,yMirror,a=.28,blur=5){X.save();X.beginPath();X.rect(SL,yMirror,SWD,SB-yMirror);X.clip();X.translate(0,yMirror*2);X.scale(1,-1);X.globalAlpha=a;X.filter=`blur(${blur}px)`;drawFn();X.filter='none';X.restore();}
function puddle(x,y,w,h,t,sky){X.save();X.beginPath();X.ellipse(x,y,w,h,0,0,7);X.clip();const g=X.createLinearGradient(0,y-h,0,y+h);g.addColorStop(0,sky[0]);g.addColorStop(1,sky[1]);X.fillStyle=g;X.fillRect(x-w,y-h,w*2,h*2);X.restore();}
function ripple(x,y,t,period,seed){const ph=((t+seed)%period)/period;X.save();X.strokeStyle=`rgba(255,255,255,${.5*(1-ph)})`;X.lineWidth=3;X.beginPath();X.ellipse(x,y,10+ph*70,(10+ph*70)*.22,0,0,7);X.stroke();X.restore();}
// picatura care cade din prag
function dripFall(x,y0,y1,t,period,seed){const ph=((t+seed)%period)/period;const yy=lerp(y0,y1,ph*ph);X.fillStyle='rgba(210,235,255,.85)';X.beginPath();X.ellipse(x,yy,5,8,0,0,7);X.fill();if(ph>.92)ripple(x,y1,t,period,seed);}
// soare cu lens flare
function sunFlare(x,y,t,a=1){addGlow(x,y,380,'rgba(255,190,120,A)',.55*a);addGlow(x,y,120,'rgba(255,240,210,A)',.95*a);X.save();X.globalCompositeOperation='lighter';const dx=540-x,dy=960-y;[[.35,40,'rgba(255,180,120,'],[.6,70,'rgba(120,200,255,'],[.85,26,'rgba(255,230,150,'],[1.2,110,'rgba(160,120,255,']].forEach(([k,r,c])=>{X.fillStyle=c+(.12*a)+')';circ(x+dx*k,y+dy*k,r);X.fill();});X.restore();}
// cladirea self-service la apus
function selfWashExterior(t,G){
 let g=X.createLinearGradient(0,ST,0,G);g.addColorStop(0,'#2b2a55');g.addColorStop(.45,'#a3506a');g.addColorStop(.8,'#f08a5a');g.addColorStop(1,'#ffc078');X.fillStyle=g;X.fillRect(SL,ST,SWD,G-ST);
 sunFlare(880,G-260,t,.9);
 // nori
 X.fillStyle='rgba(255,170,140,.35)';const R=rnd(4);for(let i=0;i<5;i++){const cx=SL+((R()*SWD+t*14)%SWD),cy=ST+260+R()*300;X.beginPath();X.ellipse(cx,cy,160+R()*90,22,0,0,7);X.fill();}
 // cladire
 X.fillStyle='#1b2130';X.fillRect(SL,G-560,SWD,560);
 X.fillStyle='#262e40';X.fillRect(SL,G-620,SWD,70);
 X.fillStyle='#ffcc33';X.fillRect(SL,G-560,SWD,14);
 // firma luminata
 X.save();X.shadowColor='#2fe3cf';X.shadowBlur=30;txt('SELF SERVICE',540,G-585,46,'#bff9f2','center',900);X.restore();
 for(let i=0;i<4;i++){const bx=SL+60+i*(SWD-120)/4,bw=(SWD-120)/4-30;g=X.createLinearGradient(0,G-530,0,G);g.addColorStop(0,'#3a6f9a');g.addColorStop(1,'#122030');X.fillStyle=g;X.fillRect(bx,G-530,bw,530);lightCone(bx+bw/2,G-520,40,bw*.9,500,'rgba(180,225,255,',.8);txt(String(i+1),bx+bw/2,G-500,30,'#ffcc33','center',900);}
 // asfalt ud
 g=X.createLinearGradient(0,G,0,SB);g.addColorStop(0,'#3a3440');g.addColorStop(1,'#1c1a22');X.fillStyle=g;X.fillRect(SL,G,SWD,SB-G);
}
// spuma bogata cu bule irizate
function richFoam(x0,y0,w,h,t,amt,seed=3){if(amt<=0)return;const R=rnd(seed);X.save();
 for(let i=0;i<1100;i++){const px=x0+R()*w,py=y0+R()*h+t*6*R(),r=(5+R()*12)*amt;const g=X.createRadialGradient(px-r*.3,py-r*.35,r*.1,px,py,r);g.addColorStop(0,'rgba(255,255,255,.98)');g.addColorStop(.7,'rgba(232,240,248,.95)');g.addColorStop(1,'rgba(190,205,222,.9)');X.fillStyle=g;circ(px,py,r);X.fill();}
 X.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const px=x0+R()*w,py=y0+R()*h,r=4+R()*7,hue=(i*37+t*60)%360;X.strokeStyle=`hsla(${hue},90%,70%,.45)`;X.lineWidth=2;circ(px,py,r);X.stroke();X.fillStyle='rgba(255,255,255,.8)';circ(px-r*.35,py-r*.35,2);X.fill();}
 X.restore();}
// boxa self-service, interior, mai bogata
function bayInterior(t,G){let g=X.createLinearGradient(0,ST,0,G);g.addColorStop(0,'#0d1622');g.addColorStop(1,'#1e2c3c');X.fillStyle=g;X.fillRect(SL,ST,SWD,G-ST);
 // pereti cu panouri
 X.strokeStyle='rgba(255,255,255,.05)';X.lineWidth=4;for(let x=SL;x<SR;x+=150){X.beginPath();X.moveTo(x,ST+180);X.lineTo(x,G);X.stroke();}
 // tuburi neon in tavan
 for(let i=0;i<3;i++){const lx=200+i*340;X.fillStyle='#eaf6ff';rr(lx-90,ST+120,180,16,8);X.fill();addGlow(lx,ST+128,160,'rgba(190,230,255,A)',.6);lightCone(lx,ST+136,180,520,G-ST-130,'rgba(190,230,255,',.9);}
 // panou de comanda pe perete
 X.fillStyle='#16202c';rr(SR-260,G-760,170,300,16);X.fill();X.fillStyle='#ffcc33';rr(SR-245,G-740,140,40,8);X.fill();for(let k=0;k<5;k++){X.fillStyle=k==2?'#2fe3cf':'#2a3a4c';rr(SR-245,G-685+k*40,140,30,8);X.fill();}
 // podea ud cu canal
 g=X.createLinearGradient(0,G,0,SB);g.addColorStop(0,'#3c4a5a');g.addColorStop(1,'#1a222c');X.fillStyle=g;X.fillRect(SL,G,SWD,SB-G);
 X.fillStyle='#10161e';X.fillRect(SL,G+170,SWD,24);X.fillStyle='rgba(255,255,255,.08)';for(let x=SL;x<SR;x+=30)X.fillRect(x,G+174,14,16);
}
// jet de apa cu particule si ceata
function richSpray(x0,y0,x1,y1,t,seed=2,w=1){X.save();X.globalCompositeOperation='lighter';const R=rnd(seed);
 for(let i=0;i<160;i++){const ph=(t*2.2+R())%1,spread=(R()-.5)*ph*140*w;const px=lerp(x0,x1,ph)+spread*.4,py=lerp(y0,y1,ph)+spread;X.fillStyle=`rgba(190,230,255,${.55*(1-ph*.6)})`;circ(px,py,2+ph*5);X.fill();}
 const g=X.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(220,245,255,.85)');g.addColorStop(1,'rgba(220,245,255,0)');X.strokeStyle=g;X.lineWidth=10*w;X.lineCap='round';X.beginPath();X.moveTo(x0,y0);X.lineTo(x1,y1);X.stroke();
 // ceata la impact
 for(let i=0;i<30;i++){const ph=(t*.6+R())%1;X.fillStyle=`rgba(200,230,255,${.12*(1-ph)})`;circ(x1+(R()-.5)*220,y1-ph*160,30+ph*60);X.fill();}
 X.restore();}
function lanceGun(x,y,ang,sc=1){X.save();X.translate(x,y);X.rotate(ang);X.scale(sc,sc);X.fillStyle='#1d2229';rr(-10,-10,280,20,8);X.fill();X.fillStyle='#c9d1da';rr(260,-7,36,14,5);X.fill();X.fillStyle='#ffcc33';rr(-70,-26,70,52,12);X.fill();X.fillStyle='#d9a600';rr(-40,20,22,60,8);X.fill();X.restore();}
// ion stralucitor
function ion(x,y,r,col,lab,a=1){X.save();X.globalAlpha*=a;addGlow(x,y,r*2.2,col.replace(')',',A)').replace('rgb','rgba'),.5);const g=X.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(1,col);X.fillStyle=g;circ(x,y,r);X.fill();txt(lab,x,y+2,r*.8,'#14202e','center',900);X.restore();}
function h2o(x,y,s,rot,a){X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.fillStyle='rgba(230,245,255,.7)';circ(0,0,10*s);X.fill();X.fillStyle='rgba(255,255,255,.55)';circ(-11*s,8*s,6*s);X.fill();circ(11*s,8*s,6*s);X.fill();X.restore();}
// suprafata capotei, macro, cu reflexia cerului
function hoodMacro(t,y0){let g=X.createLinearGradient(0,ST,0,y0);g.addColorStop(0,'#3d73c8');g.addColorStop(1,'#bcd9f2');X.fillStyle=g;X.fillRect(SL,ST,SWD,y0-ST);
 g=X.createLinearGradient(0,y0,0,SB);g.addColorStop(0,'#2a3446');g.addColorStop(.06,'#0c1118');g.addColorStop(.5,'#131a24');g.addColorStop(1,'#06090d');X.fillStyle=g;X.fillRect(SL,y0,SWD,SB-y0);
 // reflexia cerului si a soarelui in vopsea
 X.save();X.globalAlpha=.5;g=X.createLinearGradient(0,y0,0,y0+260);g.addColorStop(0,'rgba(140,180,240,.55)');g.addColorStop(1,'rgba(140,180,240,0)');X.fillStyle=g;X.fillRect(SL,y0,SWD,260);X.restore();
 // fulgi metalizati in vopsea
 const R=rnd(9);X.save();X.globalCompositeOperation='lighter';for(let i=0;i<220;i++){const px=SL+R()*SWD,py=y0+20+R()*(SB-y0),tw=.5+.5*Math.sin(t*3+i);X.fillStyle=`rgba(200,220,255,${.18*tw})`;X.fillRect(px,py,2,2);}X.restore();}
// picatura macro: refractie, highlight, minerale care migreaza spre margine
function bigDrop(x,y,r,ev,t,mineralA){const h=r*.62*(1-ev*.92),wr=r*(1-ev*.12);
 if(h>3){X.save();X.beginPath();X.moveTo(x-wr,y);X.bezierCurveTo(x-wr,y-h*1.25,x+wr,y-h*1.25,x+wr,y);X.closePath();
 const g=X.createLinearGradient(0,y-h,0,y);g.addColorStop(0,'rgba(200,230,255,.55)');g.addColorStop(.6,'rgba(110,160,220,.35)');g.addColorStop(1,'rgba(40,70,110,.6)');X.fillStyle=g;X.fill();X.save();X.clip();
 // refractia cerului inversata
 const g2=X.createLinearGradient(0,y-h,0,y);g2.addColorStop(0,'rgba(20,30,50,.35)');g2.addColorStop(1,'rgba(190,220,255,.5)');X.fillStyle=g2;X.fillRect(x-wr,y-h,wr*2,h);
 X.restore();X.strokeStyle='rgba(255,255,255,.75)';X.lineWidth=3;X.stroke();
 X.fillStyle='rgba(255,255,255,.95)';X.beginPath();X.ellipse(x-wr*.35,y-h*.62,wr*.16,h*.12,-.4,0,7);X.fill();X.fillStyle='rgba(255,255,255,.6)';circ(x+wr*.42,y-h*.35,5);X.fill();X.restore();}
 // umbra caustica
 X.save();X.globalCompositeOperation='lighter';const cg=X.createRadialGradient(x+wr*.2,y+14,2,x+wr*.2,y+14,wr*.8);cg.addColorStop(0,`rgba(180,220,255,${.35*(1-ev)})`);cg.addColorStop(1,'rgba(180,220,255,0)');X.fillStyle=cg;X.beginPath();X.ellipse(x+wr*.2,y+14,wr*.9,18,0,0,7);X.fill();X.restore();
 // minerale: in picatura -> margine
 const R=rnd(21);for(let i=0;i<46;i++){const ang=R()*Math.PI,rad=R(),edge=ev;const fx=lerp(Math.cos(ang)*rad*wr*.85,(R()>.5?1:-1)*wr*(.9+R()*.08),eo(edge));const fy=lerp(-Math.sin(ang)*rad*h*.8-4,-3-R()*5,eo(edge));X.fillStyle=i%2?'#f6f8fa':'#d8e6f2';circ(x+fx,y+fy,3+R()*2.5);X.fill();}
 if(mineralA>0){X.save();X.globalAlpha=mineralA;X.strokeStyle='rgba(245,248,250,.95)';X.lineWidth=9;X.beginPath();X.moveTo(x-wr,y-3);X.lineTo(x-wr*.82,y-3);X.moveTo(x+wr*.82,y-3);X.lineTo(x+wr,y-3);X.stroke();X.restore();}
}
function vaporWisps(x,y,w,t,a){X.save();X.lineCap='round';for(let i=0;i<6;i++){const ph=(t*.7+i/6)%1;X.strokeStyle=`rgba(235,245,255,${.35*a*(1-ph)})`;X.lineWidth=10+ph*16;X.beginPath();const bx=x+(i-2.5)*w/6;X.moveTo(bx,y-ph*40);X.bezierCurveTo(bx+30*Math.sin(t*2+i),y-120-ph*220,bx-30,y-200-ph*240,bx+20*Math.sin(t+i),y-260-ph*300);X.stroke();}X.restore();}
function heatShimmer(y0,y1,t){X.save();X.globalAlpha=.06;X.strokeStyle='#fff';X.lineWidth=2;for(let k=0;k<12;k++){X.beginPath();for(let x=SL;x<SR;x+=20){const yy=lerp(y0,y1,k/12)+Math.sin(x*.02+t*6+k)*6;x==SL?X.moveTo(x,yy):X.lineTo(x,yy);}X.stroke();}X.restore();}
function grade(warm){X.save();X.globalCompositeOperation='soft-light';X.fillStyle=warm?'rgba(255,150,80,.18)':'rgba(80,140,255,.16)';X.fillRect(SL,ST,SWD,SHT);X.restore();}
function lineTo2(x0,y0,x1,y1,a){X.save();X.globalAlpha=a;X.strokeStyle=P.acc;X.lineWidth=5;X.setLineDash([14,10]);X.beginPath();X.moveTo(x0,y0);X.lineTo(x1,y1);X.stroke();X.setLineDash([]);circ(x1,y1,10);X.fillStyle=P.acc;X.fill();X.restore();}

function mSpot(x,y,r,seed,a=1){const R=rnd(seed);X.save();X.globalAlpha*=a;X.fillStyle='rgba(235,240,245,.10)';X.beginPath();X.ellipse(x,y,r,r*.9,0,0,7);X.fill();
 for(let k=0;k<26;k++){const a0=k/26*6.283,a1=a0+.3,rr2=r*(.92+R()*.12);X.strokeStyle=`rgba(245,248,250,${.45+R()*.5})`;X.lineWidth=Math.max(1.5,r*(.06+R()*.08));X.beginPath();X.ellipse(x,y,rr2,rr2*.9,0,a0,a1);X.stroke();}
 for(let k=0;k<8;k++){X.fillStyle='rgba(255,255,255,.5)';circ(x+(R()-.5)*r,y+(R()-.5)*r*.8,Math.max(1,r*.05));X.fill();}X.restore();}
function spotField(x0,y0,w,h,n,a,seed,sc){const R=rnd(seed);for(let i=0;i<n;i++){const ap=cl(a*n-i);if(ap<=0)break;mSpot(x0+R()*w,y0+R()*h,(5+R()*13)*sc,seed+i,ap);}}
// ================= SCENE =================
// r0 — hook: masina neagra la self-service, la apus; camera intra pe usa; petele apar pe masura ce se usuca
S.r0=(t,d)=>{const G=1180;const k=eio(prog(t,0,d));const z=lerp(1.12,1.6,k),cx=lerp(560,430,k),cy=lerp(1130,1300,k);
 cam(cx,cy,z,()=>{selfWashExterior(t,G);
  puddle(300,1560,260,40,t,['#f0a070','#5a3a60']);puddle(840,1640,180,30,t,['#f6b27c','#4a3252']);
  const carF=()=>glossCar(30,1560,215,t,{spots:lerp(.2,1,eo(prog(t,0,d*.8))),wet:.8,n:90});
  wetReflection(carF,1560,.3,6);carF();
  dripFall(330,1505,1600,t,.9,0);dripFall(560,1505,1600,t,1.1,.4);dripFall(800,1505,1600,t,.8,.2);
  personD(1010,1700,.7,{t,face:-1,arm:-.2,coat:'#3a2f4a'});
  haze(t,SL,ST+300,SWD,900,40,3,'rgba(255,210,170,');});
 grade(true);
 const m=popA(t,MARK.albe??.75);if(m>0){lineTo2(540,690+170*m,500,1150,cl(m));X.save();X.translate(540,620);X.scale(m,m);magnifier(0,0,190,()=>{let g=X.createLinearGradient(0,-190,0,190);g.addColorStop(0,'#2a2230');g.addColorStop(.35,'#c4705a');g.addColorStop(.42,'#2a2230');g.addColorStop(1,'#0d0f14');X.fillStyle=g;X.fillRect(-190,-190,380,380);spotField(-180,-170,360,340,14,1,8,3.2);addGlow(-60,-60,120,'rgba(255,200,150,A)',.35);});X.restore();}
 popLabel('PETE ALBE PE VOPSEA',W/2,1680,MARK.albe??.75,44,P.white,P.ink,t);
};
// r1 — nu e de la sampon: prim-plan jos pe usa plina de spuma, in boxa
S.r1=(t,d)=>{const G=1280;const z=lerp(1.25,1.12,eo(prog(t,0,d)));
 cam(560,1060,z,()=>{bayInterior(t,G);const carF=()=>glossCar(-160,1600,230,t,{col:'#141a22',env:['rgba(190,230,255,','rgba(60,90,130,'],rim:'rgba(190,230,255,.5)',sweep:.5});
  wetReflection(carF,1600,.32,5);carF();
  X.save();X.translate(-160,1600);X.scale(230,230);carBodyPath();X.restore();X.save();X.clip();richFoam(-160,1080,1150,560,t,1,4);X.restore();
  // spuma care curge pe podea
  X.fillStyle='rgba(235,242,250,.85)';for(let i=0;i<14;i++){X.beginPath();X.ellipse(-100+i*80,1612,40,10,0,0,7);X.fill();}
  personD(960,1720,.75,{t,face:-1,arm:-1.1,hold:(hx,hy)=>sprayBottle(hx,hy+20,.6,'#2fe3cf','ȘAMPON',0)});
  haze(t,SL,ST+150,SWD,1100,50,6,'rgba(200,235,255,');});
 const a=popA(t,MARK.sampon??.5);if(a>0){X.save();X.translate(540,980);X.rotate(-.12);X.scale(a*1.1,a*1.1);X.globalAlpha=cl(a);X.strokeStyle=P.red;X.lineWidth=18;rr(-300,-70,600,140,24);X.stroke();txt('NU E ȘAMPONUL',0,6,62,P.red,'center',900);X.restore();}
 popLabel('SPUMĂ = OK',W/2,1690,.15,42,'#e9eef3',P.ink,t);
};
// r2 — apa de la robinet are minerale: omul cu lancea, apoi camera intra in jet
S.r2=(t,d)=>{const G=1280;const zm=eio(prog(t,(MARK.minerale??1.45)-.5,(MARK.minerale??1.45)+.4));const z=lerp(1.05,3.2,zm),cx=lerp(560,700,zm),cy=lerp(1050,1260,zm);
 cam(cx,cy,z,()=>{bayInterior(t,G);const carF=()=>glossCar(-260,1620,200,t,{col:'#141a22',env:['rgba(190,230,255,','rgba(60,90,130,'],rim:'rgba(190,230,255,.5)',wet:1,sweep:.6});
  wetReflection(carF,1620,.32,5);carF();
  personD(1000,1720,.78,{t,face:-1,arm:-1.25});lanceGun(905,1205,2.62,1);
  const sway=Math.sin(t*2.2)*60;richSpray(670,1340,380+sway,1480,t,3,1.2);
  haze(t,SL,ST+150,SWD,1100,50,8,'rgba(200,235,255,');});
 if(zm>.6){const a=prog(zm,.6,1);X.save();X.globalAlpha=a;const g=X.createRadialGradient(540,900,50,540,900,700);g.addColorStop(0,'rgba(80,150,220,.95)');g.addColorStop(1,'rgba(20,60,110,.98)');X.fillStyle=g;X.fillRect(SL,ST,SWD,SHT);
  // caustice
  X.globalCompositeOperation='lighter';X.strokeStyle='rgba(180,230,255,.25)';X.lineWidth=4;for(let k=0;k<9;k++){X.beginPath();for(let x=SL;x<SR;x+=24){const yy=ST+200+k*180+Math.sin(x*.012+t*2+k)*30;x==SL?X.moveTo(x,yy):X.lineTo(x,yy);}X.stroke();}X.globalCompositeOperation='source-over';
  const R=rnd(5);for(let i=0;i<34;i++){const px=SL+((R()*SWD+t*60*(R()+.3))%SWD),py=ST+200+R()*1500+Math.sin(t*2+i)*20;h2o(px,py,1.3+R(),t+i,.8);}
  // bule care urca
  for(let i=0;i<20;i++){const ph=(t*.5+i/20)%1;X.strokeStyle=`rgba(255,255,255,${.5*(1-ph)})`;X.lineWidth=3;circ(SL+100+i*60,1700-ph*1400,8+i%3*4);X.stroke();}
  X.restore();
  const ca=popA(t,MARK.calciu??2.4),mg=popA(t,(MARK.magneziu??3.17));
  if(ca>0){X.save();X.translate(330+Math.sin(t*1.5)*20,980+Math.cos(t*1.3)*20);X.scale(ca,ca);ion(0,0,150,'rgb(246,248,250)','Ca',1);X.restore();}
  if(mg>0){X.save();X.translate(740+Math.sin(t*1.7)*20,1120+Math.cos(t*1.1)*20);X.scale(mg,mg);ion(0,0,135,'rgb(190,215,240)','Mg',1);X.restore();}
  popLabel('CALCIU',360,1190,MARK.calciu??2.4,46,P.white,P.ink,t);popLabel('MAGNEZIU',720,1320,MARK.magneziu??3.17,46,'#cfe2f4',P.ink,t);
 }
 popLabel('APĂ DE LA ROBINET',W/2,520,.15,42,'#3fb8e6',P.ink,t);
};
// r3 — picatura se evapora pe capota, mineralele raman ca cercuri
S.r3=(t,d)=>{const intro=1.0;
 if(t<intro){const k=eio(prog(t,0,intro));cam(lerp(540,600,k),lerp(1100,1270,k),lerp(1,4.2,k),()=>{const G=1300;let g=X.createLinearGradient(0,ST,0,G);g.addColorStop(0,'#3d73c8');g.addColorStop(1,'#bcd9f2');X.fillStyle=g;X.fillRect(SL,ST,SWD,G-ST);sunFlare(900,500,t,1);X.fillStyle='#8a929c';X.fillRect(SL,G,SWD,SB-G);const carF=()=>glossCar(80,1600,195,t,{env:['rgba(255,255,255,','rgba(120,170,230,'],rim:'rgba(255,255,255,.6)'});carF();
   // picaturi pe capota
   for(let i=0;i<8;i++){X.fillStyle='rgba(220,240,255,.9)';X.beginPath();X.ellipse(620+i*26,1278+(i%2)*4,7,4,0,0,7);X.fill();}});
  return;}
 const tt=t-intro;const tilt=eio(prog(t,(MARK.vopsea??3.95)-.1,(MARK.vopsea??3.95)+.6));
 const y0=lerp(700,ST-10,tilt);hoodMacro(t,y0);
 addGlow(lerp(860,980,tilt),lerp(380,200,tilt),380,'rgba(255,240,210,A)',.8*(1-tilt*.5));addGlow(lerp(860,980,tilt),lerp(380,200,tilt),110,'rgba(255,255,240,A)',1-tilt*.5);heatShimmer(y0-300,y0,t);
 const ev=eio(prog(t,MARK.evap??.95,(MARK.raman??3.1)));
 if(tilt<1){X.save();X.globalAlpha=1-tilt;bigDrop(540,1220,360,ev,t,prog(ev,.85,1));vaporWisps(540,1220-220*(1-ev),480,t,cl(ev*3)*(1-ev*.5));X.restore();
  popLabel('APA PLEACĂ',W/2,560,MARK.pleaca??1.7,44,'#3fb8e6',P.ink,t);
  popLabel('MINERALELE RĂMÂN',W/2,1420,MARK.raman??3.1,44,P.white,P.ink,t);}
 if(tilt>0){X.save();X.globalAlpha=tilt;
  // vedere de sus: cercurile raman pe vopsea
  const R=rnd(14);for(let i=0;i<34;i++){const px=80+R()*920,py=380+R()*1250,r=(18+R()*40)*(i==0?4.2:1),ap=popA(t,(MARK.cercuri??4.75)-.3+i*.04);if(i>0&&ap<=0)continue;const x=i==0?540:px,y=i==0?980:py;X.save();X.translate(x,y);X.scale(i==0?1:ap,i==0?1:ap);
   mSpot(0,0,r,i+40,1);X.restore();}
  X.restore();
  popLabel('CERCURI ALBE',W/2,1620,MARK.cercuri??4.75,48,P.white,P.ink,t);
  popLabel('VĂZUT DE SUS',W/2,500,(MARK.vopsea??3.95)+.4,38,'#1e2a38',P.white,t);}
 grade(false);
};
S.a0=S.r0;S.a1=S.r1;S.a2=S.r2;S.a3=S.r3;
