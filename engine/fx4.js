// fx4 — helpers for clips 26–33
function ironDots(x0,y0,w,h,n,seed,a=1,sc=1,col){const R=rnd(seed);X.save();X.globalAlpha*=a;for(let i=0;i<n;i++){const x=x0+R()*w,y=y0+R()*h,r=(2.5+R()*5)*sc;X.fillStyle=col||['#c0582c','#d9782d','#a8461c','#e08a3c'][i%4];circ(x,y,r);X.fill();X.fillStyle='rgba(90,30,10,.5)';circ(x+r*.25,y+r*.25,r*.45);X.fill();}X.restore();}
function metalFlake(x,y,r,rot,col='#8d949c'){X.save();X.translate(x,y);X.rotate(rot);X.fillStyle=col;X.beginPath();X.moveTo(-r,-r*.3);X.lineTo(r*.2,-r*.7);X.lineTo(r,r*.1);X.lineTo(-r*.1,r*.6);X.closePath();X.fill();X.fillStyle='rgba(255,255,255,.45)';X.fillRect(-r*.4,-r*.3,r*.6,r*.18);X.restore();}
// brake close-up: disc side view with pad, sparks/dust flying right
function brakeClose(cx,cy,r,t,dust=1){X.save();X.translate(cx,cy);
 X.fillStyle='#1b1f25';circ(0,0,r*1.15);X.fill();
 X.save();X.rotate(t*6);const dg=X.createRadialGradient(0,0,r*.2,0,0,r);dg.addColorStop(0,'#9aa1a9');dg.addColorStop(.7,'#6e757d');dg.addColorStop(1,'#4b5158');X.fillStyle=dg;circ(0,0,r);X.fill();
 X.strokeStyle='rgba(30,34,40,.5)';X.lineWidth=r*.03;for(let i=0;i<10;i++){const a=i/10*6.28;X.beginPath();X.moveTo(Math.cos(a)*r*.45,Math.sin(a)*r*.45);X.lineTo(Math.cos(a+.25)*r*.95,Math.sin(a+.25)*r*.95);X.stroke();}
 X.fillStyle='#2b3037';circ(0,0,r*.35);X.fill();X.fillStyle='#14171b';for(let i=0;i<5;i++){const a=i/5*6.28;circ(Math.cos(a)*r*.22,Math.sin(a)*r*.22,r*.05);X.fill();}X.restore();
 // caliper
 X.fillStyle='#d6453d';rr(r*.55,-r*.55,r*.55,r*1.1,r*.18);X.fill();X.fillStyle='#a5302a';rr(r*.62,-r*.45,r*.12,r*.9,r*.05);X.fill();
 // dust particles
 const R=rnd(31);for(let i=0;i<70*dust;i++){const ph=(t*.9+R())%1,ang=-.9+R()*1.8,sp=r*(1.1+R()*2.6);const x=r*.8+Math.cos(ang)*sp*ph,y=Math.sin(ang)*sp*ph-ph*ph*r*.3;X.globalAlpha=(1-ph)*.9;metalFlake(x,y,3+R()*5,R()*6+t*3,i%3?'#7d848c':'#c0582c');}X.globalAlpha=1;X.restore();}
function railScene(t,G){daySky(G);X.fillStyle='#7d8a6a';X.fillRect(SL,G,SWD,SB-G);
 X.fillStyle='#5b5148';X.fillRect(SL,G+120,SWD,90);X.fillStyle='#3e352d';for(let i=0;i<24;i++)X.fillRect(SL+i*70,G+125,36,80);
 X.fillStyle='#9aa3ad';X.fillRect(SL,G+140,SWD,10);X.fillRect(SL,G+182,SWD,10);
 // freight train moving left
 const off=-((t*260)%3600);for(let k=0;k<6;k++){const x=off+k*600+200;X.fillStyle=k==0?'#c9a227':'#7a3d2a';rr(x,G-190,560,250,14);X.fill();X.fillStyle='rgba(0,0,0,.25)';for(let j=0;j<6;j++)X.fillRect(x+30+j*88,G-170,10,200);X.fillStyle='#1c1f24';circ(x+90,G+80,40);X.fill();circ(x+470,G+80,40);X.fill();}
 // sparks at wheels
 const R=rnd(4);for(let i=0;i<40;i++){const ph=(t*1.5+R())%1;X.fillStyle=`rgba(255,${160+R()*80|0},60,${1-ph})`;circ(SL+R()*SWD,G+100-ph*180,3+R()*3);X.fill();}}
function crane(x,yb,h,t){X.strokeStyle='#f2b134';X.lineWidth=10;for(let i=0;i<h/60;i++){X.beginPath();X.moveTo(x-20,yb-i*60);X.lineTo(x+20,yb-i*60-60);X.moveTo(x+20,yb-i*60);X.lineTo(x-20,yb-i*60-60);X.stroke();}
 X.fillStyle='#f2b134';X.fillRect(x-24,yb-h,48,h);X.fillRect(x-300,yb-h-20,700,30);X.strokeStyle='#333';X.lineWidth=4;const hx=x+260+Math.sin(t)*30;X.beginPath();X.moveTo(hx,yb-h+10);X.lineTo(hx,yb-h+260);X.stroke();X.fillStyle='#555';rr(hx-30,yb-h+260,60,40,6);X.fill();}
function dustCloud(x,y,r,t,col='rgba(170,110,70,',seed=5){const R=rnd(seed);for(let i=0;i<26;i++){const a=R()*6.28,d=R()*r,ph=(t*.4+R())%1;X.fillStyle=col+(.18*(1-ph))+')';circ(x+Math.cos(a)*d+ph*80,y+Math.sin(a)*d*.5-ph*60,r*.35+R()*r*.3);X.fill();}}
// white car side with orange specks on lower/rear panels
function speckledCar(x,y,s,t,amt=1,o={}){carD(x,y,s,{col:o.col||'#f1f3f5',t});X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();ironDots(x,y-1.4*s,4.8*s,1.1*s,Math.round(420*amt),12,1,s/240*.55);X.restore();}
// purple bleeding effect for iron remover on a panel area
function purpleBleed(x0,y0,w,h,f,t,seed=8){const R=rnd(seed);X.save();for(let i=0;i<46;i++){const x=x0+R()*w,y=y0+R()*h*.6,l=(40+R()*160)*f;X.strokeStyle=`rgba(150,40,190,${.75*f})`;X.lineWidth=5+R()*7;X.lineCap='round';X.beginPath();X.moveTo(x,y);X.quadraticCurveTo(x+Math.sin(i+t)*6,y+l*.5,x+Math.sin(i)*8,y+l);X.stroke();X.fillStyle=`rgba(170,60,210,${.85*f})`;circ(x,y,7+R()*5);X.fill();}X.restore();}
// ---- headlights ----
function headlightClose(cx,cy,sc,o={}){const y=o.yel||0,hz=o.haze||0,uv=o.uv||0,lit=o.lit||0;X.save();X.translate(cx,cy);X.scale(sc,sc);
 X.beginPath();X.moveTo(-420,-120);X.quadraticCurveTo(-200,-210,300,-190);X.quadraticCurveTo(440,-170,440,-40);X.quadraticCurveTo(430,120,200,150);X.lineTo(-380,150);X.quadraticCurveTo(-460,40,-420,-120);X.closePath();
 X.save();X.clip();X.fillStyle='#1b222c';X.fillRect(-500,-260,1000,460);
 // reflectors
 [[-200,0,120],[120,-10,110]].forEach(([x,yy,r])=>{const g=X.createRadialGradient(x,yy,10,x,yy,r);g.addColorStop(0,'#fff');g.addColorStop(.25,'#c8d2dc');g.addColorStop(1,'#59636e');X.fillStyle=g;circ(x,yy,r);X.fill();X.fillStyle=lit?'#fffbe0':'#eef3f8';circ(x,yy,r*.3);X.fill();});
 X.strokeStyle='rgba(255,255,255,.25)';X.lineWidth=5;X.beginPath();X.moveTo(-380,100);X.lineTo(380,90);X.stroke();
 if(lit){glow(-200,0,240,'rgba(255,250,220,A)',.7*lit);glow(120,-10,230,'rgba(255,250,220,A)',.7*lit);}
 if(y>0){X.fillStyle=`rgba(214,170,60,${.72*y})`;X.fillRect(-500,-260,1000,460);}
 if(hz>0){const R=rnd(7);for(let i=0;i<120;i++){X.fillStyle=`rgba(235,225,200,${.18*hz})`;circ(-440+R()*880,-200+R()*360,10+R()*40);X.fill();}X.fillStyle=`rgba(230,220,195,${.35*hz})`;X.fillRect(-500,-260,1000,460);}
 // gloss streak
 X.fillStyle=`rgba(255,255,255,${.35*(1-hz*.8)})`;X.beginPath();X.moveTo(-300,-170);X.lineTo(-180,-170);X.lineTo(-330,130);X.lineTo(-420,130);X.fill();
 if(uv>0){X.fillStyle=`rgba(80,200,255,${.28*uv})`;X.fillRect(-500,-260,1000,460);}
 X.restore();X.lineWidth=14;X.strokeStyle='#0d1117';X.stroke();X.restore();}
function lensSection(x0,y,w,o={}){ // cross-section: UV coat over plastic
 const yel=o.yel||0,coat=o.coat??1,worn=o.worn||0;const ph=150;
 const g=X.createLinearGradient(0,y,0,y+ph);g.addColorStop(0,yel?`rgb(${220},${200-60*yel|0},${150-110*yel|0})`:'#d8ecf7');g.addColorStop(1,'#a9c6d8');X.fillStyle=g;X.fillRect(x0,y,w,ph);
 if(yel>0){X.fillStyle=`rgba(200,150,40,${.6*yel})`;X.fillRect(x0,y,w,40+30*yel);}
 if(coat>0){const R=rnd(3);X.fillStyle=`rgba(60,190,255,${.85*coat})`;for(let x=x0;x<x0+w;x+=10){const gap=worn>0&&R()<worn;if(!gap)X.fillRect(x,y-24,10,24);}}
 txt('PLASTIC',x0+w-24,y+ph/2,26,'rgba(20,30,40,.8)','right',800);if(coat>0)txt('STRAT UV',x0+w-24,y-40,24,'#7fd6ff','right',800);}
function sandBlock(x,y,sc,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle='#2a3038';rr(-90,-60,180,70,14);X.fill();X.fillStyle='#c9a46a';rr(-96,6,192,22,6);X.fill();X.fillStyle='rgba(120,90,50,.5)';for(let i=0;i<30;i++){circ(-90+(i*37)%180,10+(i*13)%16,2);X.fill();}X.restore();}
function polisherTool(x,y,sc,t,col='#e5484d'){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#22262e';rr(-60,-260,120,200,30);X.fill();X.fillStyle='#ffcc33';rr(-50,-300,240,70,30);X.fill();X.fillStyle='#3a414b';rr(-20,-70,40,40,8);X.fill();X.save();X.rotate(Math.sin(t*30)*.06);X.fillStyle=col;X.beginPath();X.ellipse(0,-20,130,26,0,0,7);X.fill();X.restore();X.restore();}
function headBeam(x,y,len,spread,a){X.save();const g=X.createLinearGradient(x,y,x+len,y);g.addColorStop(0,`rgba(255,250,215,${a})`);g.addColorStop(1,'rgba(255,250,215,0)');X.fillStyle=g;X.beginPath();X.moveTo(x,y-20);X.lineTo(x+len,y-spread);X.lineTo(x+len,y+spread);X.lineTo(x,y+20);X.fill();X.restore();}
function nightRoad(t,G){nightSky(G);X.fillStyle='#22272e';X.fillRect(SL,G,SWD,SB-G);X.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<8;i++){const x=((i*260-t*400)%2200+2200)%2200-400;X.fillRect(x,G+300,140,14);}}
// ---- smells / AC ----
function stink(x,y,t,col='rgba(140,170,60,',n=3,sc=1){X.save();X.lineWidth=10*sc;X.lineCap='round';for(let i=0;i<n;i++){const ph=(t*.6+i/n)%1;X.strokeStyle=col+(1-ph)*.85+')';X.beginPath();const yy=y-ph*220*sc;for(let k=0;k<=20;k++){const xx=x+(i-1)*60*sc+Math.sin(k*.6+t*3+i)*18*sc;k?X.lineTo(xx,yy-k*8*sc):X.moveTo(xx,yy);}X.stroke();}X.restore();}
function evaporator(x,y,sc,o={}){X.save();X.translate(x,y);X.scale(sc,sc);const wet=o.wet||0,mold=o.mold||0;
 X.fillStyle='#8d959e';rr(-200,-140,400,280,16);X.fill();X.strokeStyle='#6a737d';X.lineWidth=6;for(let i=0;i<22;i++){X.beginPath();X.moveTo(-190+i*18,-130);X.lineTo(-190+i*18,130);X.stroke();}
 X.strokeStyle='#b8793a';X.lineWidth=14;X.beginPath();X.moveTo(-200,-100);X.lineTo(-260,-100);X.moveTo(-200,100);X.lineTo(-260,100);X.stroke();
 if(wet>0){const R=rnd(5);for(let i=0;i<40;i++){X.fillStyle=`rgba(150,210,250,${.9*wet})`;const px=-180+R()*360,py=-120+R()*240;X.beginPath();X.ellipse(px,py,6,9,0,0,7);X.fill();}}
 if(mold>0){const R=rnd(9);for(let i=0;i<30;i++){const px=-180+R()*360,py=-120+R()*240,r=(8+R()*20)*mold;X.fillStyle=i%3?'rgba(40,70,40,.85)':'rgba(90,110,60,.85)';circ(px,py,r);X.fill();X.fillStyle='rgba(200,220,170,.35)';circ(px-r*.3,py-r*.3,r*.3);X.fill();}}
 X.restore();}
function fanWheel(x,y,r,t){X.save();X.translate(x,y);X.fillStyle='#2b313a';circ(0,0,r);X.fill();X.rotate(t*12);X.fillStyle='#9aa3ad';for(let i=0;i<12;i++){X.save();X.rotate(i/12*6.28);rr(r*.3,-r*.08,r*.6,r*.16,r*.05);X.fill();X.restore();}X.fillStyle='#55606c';circ(0,0,r*.28);X.fill();X.restore();}
function cabinFilter(x,y,sc,dirt=0,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle='#d9dde2';rr(-200,-120,400,240,12);X.fill();
 const c=dirt>0?`rgb(${238-150*dirt|0},${236-160*dirt|0},${226-170*dirt|0})`:'#f3f0e6';X.fillStyle=c;rr(-185,-105,370,210,8);X.fill();X.strokeStyle=dirt>0?`rgba(60,50,35,${.5+.4*dirt})`:'rgba(150,140,120,.6)';X.lineWidth=5;for(let i=0;i<18;i++){X.beginPath();X.moveTo(-175+i*20.5,-100);X.lineTo(-165+i*20.5,100);X.stroke();}
 if(dirt>.3){const R=rnd(3);for(let i=0;i<40;i++){X.fillStyle=`rgba(50,70,40,${.6*dirt})`;circ(-180+R()*360,-100+R()*200,4+R()*10);X.fill();}}X.restore();}
function ventFreshener(x,y,sc,t){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#2b313a';rr(-120,-40,240,80,14);X.fill();X.strokeStyle='#4a525d';X.lineWidth=8;for(let i=0;i<4;i++){X.beginPath();X.moveTo(-110,-25+i*16);X.lineTo(110,-25+i*16);X.stroke();}
 X.fillStyle='#ff7aa8';circ(0,70,52);X.fill();X.fillStyle='#ffd1e1';circ(-14,58,16);X.fill();X.fillStyle='#9aa3ad';X.fillRect(-8,30,16,22);X.restore();}
function dashCutaway(t,o={}){ // car interior with dashboard cut open
 bgGrad('#1a222d','#0f141b');
 X.fillStyle='#2a3440';X.beginPath();X.moveTo(SL,760);X.quadraticCurveTo(540,620,SR,760);X.lineTo(SR,1300);X.lineTo(SL,1300);X.fill();
 X.fillStyle='#3a4655';X.beginPath();X.moveTo(SL,760);X.quadraticCurveTo(540,620,SR,760);X.lineTo(SR,800);X.quadraticCurveTo(540,670,SL,800);X.fill();
 X.fillStyle='#5f7a96';X.beginPath();X.moveTo(SL+60,ST+80);X.lineTo(SR-60,ST+80);X.lineTo(SR,700);X.quadraticCurveTo(540,600,SL,700);X.fill();
 X.fillStyle='rgba(255,255,255,.12)';X.beginPath();X.moveTo(200,ST+100);X.lineTo(330,ST+100);X.lineTo(160,690);X.lineTo(40,690);X.fill();
 // cut window into dash
 X.fillStyle='#0b0f14';rr(140,840,800,420,30);X.fill();X.strokeStyle=P.acc;X.setLineDash([18,12]);X.lineWidth=6;rr(140,840,800,420,30);X.stroke();X.setLineDash([]);
 // floor
 X.fillStyle='#1d242e';X.fillRect(SL,1300,SWD,SB-1300);}
function matWet(x,y,w,h,wet,t){X.save();X.fillStyle='#2a2f36';rr(x,y,w,h,24);X.fill();X.strokeStyle='#3d444e';X.lineWidth=6;for(let i=1;i<8;i++){X.beginPath();X.moveTo(x+20,y+i*h/8);X.lineTo(x+w-20,y+i*h/8);X.stroke();}
 if(wet>0){X.fillStyle=`rgba(120,170,210,${.35*wet})`;X.beginPath();X.ellipse(x+w*.5,y+h*.55,w*.35,h*.3,0,0,7);X.fill();const R=rnd(4);for(let i=0;i<14;i++){X.fillStyle=`rgba(190,225,250,${.8*wet})`;circ(x+30+R()*(w-60),y+30+R()*(h-60),5+R()*6);X.fill();}}X.restore();}
// ---- water / minerals ----
function waterDrop(x,y,r,evap=0,o={}){ // side profile drop on surface; leaves mineral ring
 const k=1-evap;if(k>0.02){const g=X.createRadialGradient(x-r*.3,y-r*.6*k,r*.1,x,y-r*.3*k,r);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.3,'rgba(170,215,245,.75)');g.addColorStop(1,'rgba(90,150,200,.55)');X.fillStyle=g;X.beginPath();X.ellipse(x,y,r*(0.9+.1*k),r*.75*k+2,0,Math.PI,0);X.fill();}
 if(o.min){const R=rnd(o.seed||2);const n=Math.round(14*o.min);for(let i=0;i<n;i++){const a=R()*3.14;const d=r*(.2+R()*.8)*(evap>.7?1:.6);X.fillStyle=i%2?'#f4f6f8':'#dfe6ec';circ(x+Math.cos(a)*d*(R()<.5?-1:1),y-Math.sin(a)*r*.6*k-3,(3+R()*4)*Math.min(1,o.min));X.fill();}}
 if(evap>.6){X.save();X.globalAlpha=prog(evap,.6,1);X.strokeStyle='#f4f6f8';X.lineWidth=6;X.beginPath();X.ellipse(x,y-2,r*.95,6,0,0,7);X.stroke();X.restore();}}
function spotRings(x0,y0,w,h,n,a,seed=3,sc=1){const R=rnd(seed);X.save();X.globalAlpha*=a;for(let i=0;i<n;i++){const x=x0+R()*w,y=y0+R()*h,r=(10+R()*22)*sc;X.strokeStyle='rgba(245,248,250,.9)';X.lineWidth=3*sc;X.beginPath();X.ellipse(x,y,r,r*.85,R(),0,7);X.stroke();X.fillStyle='rgba(245,248,250,.18)';X.fill();}X.restore();}
function mineralIcons(x,y,a,t){const it=[['Ca','#f4f6f8'],['Mg','#d6e3ee']];it.forEach(([s,c],i)=>{const k=popA(t,a+i*.25);if(k<=0)return;X.save();X.translate(x+(i-.5)*200,y);X.scale(k,k);circ(0,0,70);X.fillStyle=c;X.fill();X.strokeStyle='#9fb2c3';X.lineWidth=6;X.stroke();txt(s,0,4,54,'#1b2533','center',900);X.restore();});}
function tap(x,y,sc,t,on=1){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#c9d1da';rr(-30,-160,60,120,14);X.fill();rr(-30,-70,190,50,22);X.fill();rr(110,-40,50,60,10);X.fill();X.fillStyle='#9aa5b1';rr(-60,-190,120,40,14);X.fill();
 if(on){const R=rnd(2);for(let i=0;i<24;i++){const ph=(t*2+i/24)%1;X.fillStyle='rgba(160,215,245,.85)';circ(135+Math.sin(i)*6,30+ph*300,7);X.fill();}}X.restore();}
function selfServiceBoard(x,y,sc,sel,t){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#1d2632';rr(-220,-330,440,660,30);X.fill();X.strokeStyle='#ffd34d';X.lineWidth=8;rr(-220,-330,440,660,30);X.stroke();txt('PROGRAME',0,-280,34,'#ffd34d','center',900);
 const L=['PRESPĂLARE','SPUMĂ ACTIVĂ','APĂ','CEARĂ','APĂ DEMINERALIZATĂ'];L.forEach((s,i)=>{const on=i===sel;X.fillStyle=on?P.acc:'#2c3845';rr(-190,-220+i*105,380,82,18);X.fill();txt(s,0,-178+i*105,i==4?24:30,on?P.ink:'#dfe6ec','center',900);if(on){X.fillStyle=`rgba(47,227,207,${.4+.3*Math.sin(t*6)})`;circ(160,-178+i*105,10);X.fill();}});X.restore();}
// ---- drying ----
function chamois(x,y,sc,rot=0,o={}){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle=o.col||'#e2c58f';X.beginPath();X.moveTo(-150,-90);X.quadraticCurveTo(-60,-110,40,-96);X.quadraticCurveTo(150,-100,160,-70);X.quadraticCurveTo(170,30,150,90);X.quadraticCurveTo(0,110,-140,92);X.quadraticCurveTo(-170,0,-150,-90);X.fill();X.fillStyle='rgba(150,110,60,.25)';for(let i=0;i<20;i++){circ(-120+(i*53)%250,-70+(i*31)%150,8);X.fill();}X.restore();}
function plushTowel(x,y,sc,rot=0,col='#2fa8e3'){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle=col;rr(-170,-110,340,220,40);X.fill();const R=rnd(6);for(let i=0;i<220;i++){X.fillStyle=i%2?lighten(col,.25):lighten(col,-.15);circ(-160+R()*320,-100+R()*200,5+R()*5);X.fill();}X.restore();}
function fiberSection(x0,y,w,grab,t){ // microfiber cross-section: fibers above paint, grit pulled up into fibers
 X.fillStyle='#2fa8e3';X.fillRect(x0,y-260,w,90);const R=rnd(4);
 for(let i=0;i<w/14;i++){const x=x0+i*14+R()*6;X.strokeStyle=i%2?'#55c0f0':'#2a90c8';X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(x,y-175);X.quadraticCurveTo(x+Math.sin(i+t*2)*12,y-90,x+Math.sin(i)*8,y-14);X.stroke();}
 const R2=rnd(8);for(let i=0;i<10;i++){const gx=x0+80+i*(w-160)/9,gy=lerp(y-14,y-150-R2()*40,grab);X.save();X.translate(gx,gy);X.fillStyle=['#a08f73','#c9b99a','#8a7a62'][i%3];X.beginPath();for(let k=0;k<7;k++){const a=k/7*6.28,rr2=12*(.7+R2()*.4);X.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2);}X.fill();X.restore();}}
// ---- wax / layers ----
function waxLayer(x0,y,w,th,a,col='rgba(255,205,90,'){X.fillStyle=col+(.75*a)+')';X.fillRect(x0,y-th,w,th);X.fillStyle=col+(.95*a)+')';X.fillRect(x0,y-th,w,4);}
function beads(x0,y0,w,h,n,t,seed=3,sc=1,a=1){const R=rnd(seed);X.save();X.globalAlpha*=a;for(let i=0;i<n;i++){const x=x0+R()*w,y=y0+R()*h,r=(6+R()*14)*sc;const g=X.createRadialGradient(x-r*.3,y-r*.3,1,x,y,r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.4,'rgba(180,220,245,.6)');g.addColorStop(1,'rgba(80,130,170,.4)');X.fillStyle=g;circ(x,y,r);X.fill();}X.restore();}
function sheetFilm(x0,y0,w,h,a){X.fillStyle=`rgba(150,200,235,${.35*a})`;X.fillRect(x0,y0,w,h);X.strokeStyle=`rgba(220,240,255,${.5*a})`;X.lineWidth=3;for(let i=0;i<8;i++){X.beginPath();X.moveTo(x0,y0+i*h/8);X.quadraticCurveTo(x0+w/2,y0+i*h/8+10,x0+w,y0+i*h/8);X.stroke();}}
function waxTin(x,y,sc,open=1){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#c9d1da';X.beginPath();X.ellipse(0,0,140,40,0,0,7);X.fill();X.fillRect(-140,-60,280,60);X.fillStyle='#ffcc66';X.beginPath();X.ellipse(0,-60,128,34,0,0,7);X.fill();X.fillStyle='rgba(255,255,255,.4)';X.beginPath();X.ellipse(-30,-66,50,10,0,0,7);X.fill();if(open<1){X.fillStyle='#2f6fb5';X.beginPath();X.ellipse(0,-60-80*(1-open),142,40,0,0,7);X.fill();}X.restore();}
function applicatorPad(x,y,sc,col='#ffcc66'){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#f2f2ee';X.beginPath();X.ellipse(0,0,90,40,0,0,7);X.fill();X.fillStyle=col;X.beginPath();X.ellipse(0,12,80,20,0,0,7);X.fill();X.restore();}
function weekStrip(x,y,n,lit,lab){for(let i=0;i<n;i++){const on=i<lit;X.fillStyle=on?P.grn:'#2c3845';rr(x+i*92,y,78,78,14);X.fill();txt(String(i+1),x+i*92+39,y+42,30,on?P.ink:'#8fa0b2','center',900);}if(lab)txt(lab,x+(n*92)/2-7,y+120,30,'#dfe6ec','center',800);}
// ---- ceramic ----
function ceramicLayer(x0,y,w,a){const g=X.createLinearGradient(0,y-34,0,y);g.addColorStop(0,`rgba(140,240,255,${.9*a})`);g.addColorStop(1,`rgba(60,180,230,${.6*a})`);X.fillStyle=g;X.fillRect(x0,y-34,w,34);X.fillStyle=`rgba(255,255,255,${.8*a})`;X.fillRect(x0,y-34,w,3);for(let i=0;i<w/40;i++){X.strokeStyle=`rgba(255,255,255,${.25*a})`;X.lineWidth=2;X.beginPath();X.moveTo(x0+i*40,y-30);X.lineTo(x0+i*40+20,y-4);X.stroke();}}
function stone(x,y,r,rot,col='#7d7368'){X.save();X.translate(x,y);X.rotate(rot);X.fillStyle=col;X.beginPath();for(let k=0;k<8;k++){const a=k/8*6.28,rr2=r*(.75+((k*37)%10)/25);X.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2);}X.closePath();X.fill();X.fillStyle='rgba(255,255,255,.25)';circ(-r*.3,-r*.3,r*.3);X.fill();X.restore();}
function chipMark(x,y,r){X.fillStyle='#8c949c';X.beginPath();for(let k=0;k<9;k++){const a=k/9*6.28,rr2=r*(.6+((k*29)%10)/20);X.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2);}X.fill();X.fillStyle='#5c6670';circ(x,y,r*.4);X.fill();}
function shield(x,y,sc,crack=0){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#3fb8e6';X.beginPath();X.moveTo(0,-140);X.lineTo(120,-90);X.quadraticCurveTo(120,60,0,150);X.quadraticCurveTo(-120,60,-120,-90);X.closePath();X.fill();X.fillStyle='rgba(255,255,255,.3)';X.beginPath();X.moveTo(0,-120);X.lineTo(100,-80);X.quadraticCurveTo(95,20,0,120);X.fill();
 if(crack>0){X.strokeStyle='#0b0f14';X.lineWidth=8;X.beginPath();X.moveTo(0,-140);X.lineTo(-20,-60);X.lineTo(30,0);X.lineTo(-10,80*crack);X.stroke();}X.restore();}
// ---- polish ----
function lacGrooves(x0,y,w,depth,level,seed=5){ // clear coat top with V scratches; level 0..1 shaves top down to groove bottom
 const tops=paintSection(x0,y,w,{col:'#2f6fb5'});const cut=depth*level;X.fillStyle='#11161d';X.fillRect(x0,tops[0]-10,w,10+cut);
 const R=rnd(seed);X.fillStyle='#11161d';for(let i=0;i<9;i++){const x=x0+90+i*(w-180)/8+R()*20,ww=16+R()*14,h=Math.max(0,depth*(0.7+R()*.3)-cut);if(h>1){X.beginPath();X.moveTo(x-ww,tops[0]+cut);X.lineTo(x,tops[0]+cut+h);X.lineTo(x+ww,tops[0]+cut);X.fill();}}
 X.fillStyle='rgba(255,255,255,.55)';X.fillRect(x0,tops[0]+cut,w,4);return tops[0]+cut;}
function abrasiveParticles(x,y,r,t,n=40,seed=3){const R=rnd(seed);for(let i=0;i<n;i++){const a=R()*6.28+t*(R()-.5)*2,d=R()*r;X.fillStyle=i%3?'#f2f2ee':'#c9d1da';X.save();X.translate(x+Math.cos(a)*d,y+Math.sin(a)*d);X.rotate(R()*3+t);X.fillRect(-4,-4,8,8);X.restore();}}
function paperSheet(x,y,w,h,col='#f7f5ef'){X.fillStyle=col;X.fillRect(x,y,w,h);X.strokeStyle='rgba(0,0,0,.15)';X.lineWidth=2;X.strokeRect(x,y,w,h);}
// ---- shared camera ----
function zoomOn(fx,fy,z,draw){X.save();X.translate(540,1000);X.scale(z,z);X.translate(-fx,-fy);draw();X.restore();}
// ---- car cutaway (side, facing LEFT): interior, driver, dash, HVAC behind dash, filter, mats ----
// key points: vent (470,1150), hvac (395,1235), filter slot (395,1175), face (~595,1035), footwell mat (430..560,1375), cowl intake (330,1140)
function cabinCut(t,o={}){const col=o.col||'#3f6fa8',G=1500;
 // shadow + wheels
 X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(560,G+6,520,22,0,0,7);X.fill();
 [260,860].forEach(wx=>{X.save();X.translate(wx,G-95);X.rotate(o.spin?-t*6:0);X.fillStyle='#14171b';circ(0,0,95);X.fill();X.fillStyle='#9aa3ad';circ(0,0,55);X.fill();X.fillStyle='#5d666f';for(let i=0;i<5;i++){X.save();X.rotate(i/5*6.28);rr(-8,-50,16,40,6);X.fill();X.restore();}X.fillStyle='#2b313a';circ(0,0,14);X.fill();X.restore();});
 // body shell
 const body=()=>{X.beginPath();X.moveTo(60,1420);X.lineTo(50,1300);X.quadraticCurveTo(55,1220,110,1200);X.lineTo(330,1150);X.quadraticCurveTo(420,1010,520,915);X.lineTo(880,905);X.quadraticCurveTo(980,960,1040,1140);X.lineTo(1080,1190);X.quadraticCurveTo(1100,1300,1090,1420);X.lineTo(965,1420);X.arc(860,G-95,108,-0.05,Math.PI+0.05,true);X.lineTo(365,1420);X.arc(260,G-95,108,-0.05,Math.PI+0.05,true);X.closePath();};
 body();const g=X.createLinearGradient(0,900,0,1420);g.addColorStop(0,lighten(col,.25));g.addColorStop(.6,col);g.addColorStop(1,lighten(col,-.3));X.fillStyle=g;X.fill();
 // cut-open cabin (x-ray of interior)
 const cab=()=>{X.beginPath();X.moveTo(340,1160);X.quadraticCurveTo(425,1030,525,935);X.lineTo(870,925);X.quadraticCurveTo(960,975,1010,1150);X.lineTo(1010,1385);X.lineTo(340,1385);X.closePath();};
 cab();X.fillStyle='#d9d2c6';X.fill();X.save();cab();X.clip();
 X.fillStyle='#c9c0b2';X.fillRect(330,1280,700,110); // door trim lower
 // floor + mats
 X.fillStyle='#5a5148';X.fillRect(330,1372,700,20);
 const wet=o.wet||0;X.fillStyle='#2a2f36';rr(400,1360,170,16,6);X.fill();rr(760,1360,150,16,6);X.fill();
 if(wet>0){X.fillStyle=`rgba(120,175,215,${.7*wet})`;X.beginPath();X.ellipse(480,1362,90,9,0,0,7);X.fill();X.beginPath();X.ellipse(830,1362,70,8,0,0,7);X.fill();}
 // rear seat
 X.fillStyle='#4b5563';rr(850,1000,90,300,30);X.fill();rr(780,1250,210,70,24);X.fill();
 // dashboard + steering wheel
 X.fillStyle='#2b313a';X.beginPath();X.moveTo(340,1160);X.lineTo(500,1135);X.quadraticCurveTo(520,1180,500,1230);X.lineTo(430,1270);X.lineTo(340,1300);X.closePath();X.fill();
 X.fillStyle='#14181e';rr(455,1140,40,22,6);X.fill(); // vent
 if(o.hvac!==false){X.save();X.globalAlpha=o.xray??.95;X.fillStyle='#11161d';rr(345,1180,120,110,12);X.fill();X.strokeStyle=P.acc;X.setLineDash([8,6]);X.lineWidth=3;rr(345,1180,120,110,12);X.stroke();X.setLineDash([]);
  evaporator(380,1240,.16,{wet:o.evWet||0,mold:o.mold||0});fanWheel(440,1240,22,t);cabinFilter(395,1193,.12,o.fdirt||0);
  X.strokeStyle='#59636e';X.lineWidth=10;X.beginPath();X.moveTo(450,1215);X.quadraticCurveTo(470,1180,470,1158);X.stroke();X.restore();}
 X.strokeStyle='#1b1f26';X.lineWidth=12;X.beginPath();X.ellipse(520,1120,14,62,-.35,0,7);X.stroke();X.lineWidth=10;X.beginPath();X.moveTo(520,1120);X.lineTo(480,1165);X.stroke();
 // pedals
 X.strokeStyle='#1b1f26';X.lineWidth=8;X.beginPath();X.moveTo(400,1300);X.lineTo(415,1360);X.stroke();
 // front seat + driver
 X.fillStyle='#4b5563';X.save();X.translate(690,1300);X.rotate(.18);rr(-40,-330,80,330,30);X.fill();X.restore();rr(560,1260,170,60,22);X.fill();X.fillStyle='#3d4652';rr(675,940,70,70,20);X.fill();
 X.save();X.translate(640,1268);X.scale(.62,.62);seated(0,0,1,{t,coat:o.coat||'#24395f',hat:'#1f8a8f'});X.restore();
 X.restore();
 // windows glass tint over upper cabin
 X.save();X.beginPath();X.moveTo(355,1150);X.quadraticCurveTo(430,1035,525,945);X.lineTo(865,935);X.quadraticCurveTo(940,985,990,1120);X.lineTo(990,1140);X.lineTo(355,1140);X.closePath();X.fillStyle='rgba(120,170,215,.18)';X.fill();X.strokeStyle=lighten(col,-.2);X.lineWidth=10;X.stroke();X.restore();
 X.fillStyle=lighten(col,-.15);X.fillRect(700,935,14,210); // B pillar
 // headlight/taillight
 X.fillStyle='#fff3c4';rr(52,1235,40,26,8);X.fill();X.fillStyle='#d6453d';rr(1060,1215,30,40,8);X.fill();
 X.strokeStyle='rgba(0,0,0,.35)';X.lineWidth=4;body();X.stroke();}
function ventFlow(t,col,n=8,toX=590,toY=1040){for(let i=0;i<n;i++){const ph=(t*.9+i/n)%1;const x=lerp(470,toX,ph),y=lerp(1152,toY,ph)+Math.sin(ph*8+i)*8;X.fillStyle=col.replace('A',String(.85*(1-ph)));circ(x,y,4+ph*10);X.fill();}}
function cowlFlow(t,n=6){for(let i=0;i<n;i++){const ph=(t*.8+i/n)%1;const x=lerp(250,395,ph),y=lerp(1120,1192,ph);X.fillStyle=`rgba(225,235,245,${.8*(1-ph)})`;circ(x,y,5);X.fill();}}
// zoom from the whole car into the paint before a cross-section; returns true while intro plays
function carIntro(t,col,bg,dur=1.0){if(t>=dur)return false;const k=eio(prog(t,0,dur));(bg||((tt)=>dayStreet(tt,1100)))(t);
 zoomOn(lerp(540,520,k),lerp(1000,1460,k),lerp(1,5,k),()=>{carD(60,1600,200,{col,t});});
 X.save();X.strokeStyle=P.acc;X.lineWidth=8;circ(540,1000,lerp(60,700,k));X.globalAlpha=1-k;X.stroke();X.restore();
 if(k>.8){X.fillStyle=`rgba(16,24,32,${(k-.8)*5})`;X.fillRect(SL,ST,SWD,SHT);}return true;}
// ===== new backgrounds (variety) =====
function parkedSil(x,yb,w,col){X.fillStyle=col;X.beginPath();X.moveTo(x,yb);X.lineTo(x,yb-w*.22);X.quadraticCurveTo(x+w*.25,yb-w*.42,x+w*.55,yb-w*.42);X.quadraticCurveTo(x+w*.85,yb-w*.4,x+w,yb-w*.2);X.lineTo(x+w,yb);X.fill();X.fillStyle='#14171b';circ(x+w*.22,yb,w*.09);X.fill();circ(x+w*.8,yb,w*.09);X.fill();}
function parkingLot(t,G){daySky(G);
 X.fillStyle='#d9d4c8';X.fillRect(SL,G-420,SWD,420);X.fillStyle='#c0392b';X.fillRect(SL,G-440,SWD,60);txt('MARKET',540,G-405,46,'#fff','center',900);
 X.fillStyle='#8fb3c9';for(let i=0;i<5;i++)X.fillRect(80+i*200,G-330,150,240);X.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<5;i++)X.fillRect(90+i*200,G-320,30,220);
 X.fillStyle='#7d858f';X.fillRect(SL,G,SWD,SB-G);X.strokeStyle='rgba(255,255,255,.75)';X.lineWidth=8;for(let i=0;i<7;i++){X.beginPath();X.moveTo(SL+i*190,G+40);X.lineTo(SL+i*190-60,G+260);X.stroke();}
 parkedSil(-60,G+30,300,'#8e9aa8');parkedSil(820,G+30,320,'#b8463c');
 X.strokeStyle='#9aa5b1';X.lineWidth=6;X.strokeRect(500,G-60,140,70);for(let i=0;i<5;i++){X.beginPath();X.moveTo(510+i*28,G-58);X.lineTo(510+i*28,G+8);X.stroke();}}
function gasStation(t,G){daySky(G);X.fillStyle='#7d858f';X.fillRect(SL,G,SWD,SB-G);
 X.fillStyle='#e9eef3';X.fillRect(SL,G-560,SWD,90);X.fillStyle='#16a085';X.fillRect(SL,G-480,SWD,24);for(let i=0;i<5;i++){X.fillStyle='#fffbe0';rr(80+i*210,G-470,120,12,6);X.fill();}
 X.fillStyle='#b9c2cc';X.fillRect(140,G-456,40,456);X.fillRect(900,G-456,40,456);
 [[300],[760]].forEach(([x])=>{X.fillStyle='#e9eef3';rr(x-60,G-260,120,260,14);X.fill();X.fillStyle='#16a085';rr(x-60,G-260,120,50,14);X.fill();X.fillStyle='#1d2632';rr(x-40,G-190,80,50,8);X.fill();txt('7.89',x,G-163,22,'#2fe3cf','center',900);X.strokeStyle='#2b313a';X.lineWidth=8;X.beginPath();X.moveTo(x+60,G-150);X.quadraticCurveTo(x+110,G-40,x+80,G);X.stroke();});}
function washLot(t,G){daySky(G);X.fillStyle='#6f7884';X.fillRect(SL,G,SWD,SB-G);
 X.fillStyle='#2b3646';X.fillRect(SL,G-520,SWD,520);X.fillStyle='#ffd34d';X.fillRect(SL,G-560,SWD,60);txt('SELF SERVICE',540,G-528,44,'#1d2632','center',900);
 for(let i=0;i<4;i++){const x=40+i*270;X.fillStyle='#1b232f';X.fillRect(x,G-480,230,480);X.fillStyle='rgba(255,255,255,.08)';X.fillRect(x,G-480,230,30);txt(String(i+1),x+115,G-430,40,'#ffd34d','center',900);X.fillStyle='#3a4757';X.fillRect(x+230,G-480,40,480);}
 const R=rnd(4);for(let i=0;i<14;i++){const ph=(t*.8+R())%1;X.fillStyle=`rgba(200,230,250,${.5*(1-ph)})`;circ(80+R()*900,G-400+ph*380,4);X.fill();}
 X.fillStyle='#1d2632';X.fillRect(SL,G+300,SWD,14);}
function studio(t){bgGrad('#e9edf2','#c9d1da');X.fillStyle='#f4f6f8';X.fillRect(SL,ST,SWD,520-ST);
 for(let i=0;i<6;i++){X.save();X.translate(150+i*160,420);X.fillStyle='#ffffff';X.beginPath();for(let k=0;k<6;k++){const a=k/6*6.28;X.lineTo(Math.cos(a)*60,Math.sin(a)*60);}X.closePath();X.strokeStyle='#fff';X.lineWidth=10;X.stroke();X.restore();}
 glow(540,420,500,'rgba(255,255,255,A)',.5);X.fillStyle='#aeb7c2';X.fillRect(SL,1660,SWD,SB-1660);X.fillStyle='rgba(255,255,255,.25)';X.fillRect(SL,1660,SWD,30);
 X.fillStyle='#2b3646';rr(60,800,140,700,14);X.fill();X.fillStyle='#ffcc66';for(let i=0;i<4;i++){rr(80,840+i*150,100,110,10);X.fill();}}
function panelWall(t){bgGrad('#2b3646','#1b232f');X.strokeStyle='rgba(255,255,255,.05)';X.lineWidth=3;for(let i=0;i<20;i++){X.beginPath();X.moveTo(SL,ST+i*100);X.lineTo(SR,ST+i*100);X.stroke();}}
function rainLines(t,n=60,a=.5){X.save();X.strokeStyle=`rgba(200,225,245,${a})`;X.lineWidth=3;const R=rnd(2);for(let i=0;i<n;i++){const ph=(t*1.6+R())%1;const rx=SL+R()*SWD,ry=ST+ph*SHT;X.beginPath();X.moveTo(rx,ry);X.lineTo(rx-8,ry+40);X.stroke();}X.restore();}
