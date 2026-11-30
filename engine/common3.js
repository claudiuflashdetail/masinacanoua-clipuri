// shared helpers for clips 4+ (front-view car, glass, tools, bottles, door, lock, mats)
const ICE='#cfe9f6',ICE2='#a9d4ea',GL1='#5d84a6',GL2='#3d6385';
function bgNight(){bgGrad('#141c26','#0d1218');}
function bgCold(){bgGrad('#1b2a3d','#0f1722');snowfall(0,0);}
function ground(y,col='#e6edf3'){X.fillStyle=col;X.fillRect(SL,y,SWD,SB-y);}
// labels popping at a time
function popLabel(s,x,y,at,size=46,bg=P.acc,fg=P.ink,t){const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);label(s,0,0,size,1,bg,fg);X.restore();}
function popCheck(x,y,r,at,t){const a=popA(t,at);if(a>0)check(x,y,r*a,1);}
function popCross(x,y,r,at,t){const a=popA(t,at);if(a>0)cross(x,y,r*a,1);}
// front view of a car with windshield; returns windshield quad
function carFront(cx,cy,sc,o={}){
 X.save();X.translate(cx,cy);X.scale(sc,sc);
 const col=o.col||P.car;
 // body
 X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(0,8,430,26,0,0,7);X.fill();
 X.fillStyle=col;rr(-420,-250,840,250,60);X.fill();
 // roof/cabin
 X.beginPath();X.moveTo(-330,-250);X.lineTo(-250,-560);X.quadraticCurveTo(0,-590,250,-560);X.lineTo(330,-250);X.closePath();X.fill();
 // windshield
 X.beginPath();X.moveTo(-300,-270);X.lineTo(-232,-535);X.quadraticCurveTo(0,-560,232,-535);X.lineTo(300,-270);X.closePath();
 const g=X.createLinearGradient(0,-560,0,-270);g.addColorStop(0,'#2a3a4c');g.addColorStop(1,'#5d7a96');X.fillStyle=g;X.fill();
 X.save();X.clip();
 if(o.inside)o.inside();
 if(o.ice>0){X.fillStyle=`rgba(214,236,247,${.95*o.ice})`;X.fillRect(-320,-580,640,320);const R=rnd(o.seed||5);for(let i=0;i<160;i++){X.fillStyle=`rgba(255,255,255,${.7*o.ice})`;circ(-300+R()*600,-560+R()*290,1+R()*4);X.fill();}
  X.strokeStyle=`rgba(255,255,255,${.5*o.ice})`;X.lineWidth=3;for(let i=0;i<14;i++){const x0=-280+R()*560,y0=-540+R()*260;X.beginPath();X.moveTo(x0,y0);for(let k=0;k<4;k++)X.lineTo(x0+(R()-.5)*70,y0+(R()-.5)*50);X.stroke();}}
 if(o.after)o.after();
 X.restore();
 // mirror, grille, lights, plate
 X.fillStyle='#22282f';rr(-30,-520,60,30,10);X.fill();
 X.fillStyle='#2a3038';rr(-210,-170,420,90,30);X.fill();X.strokeStyle='#3c444e';X.lineWidth=6;for(let i=0;i<4;i++){X.beginPath();X.moveTo(-190,-150+i*20);X.lineTo(190,-150+i*20);X.stroke();}
 X.fillStyle='#ffe9b0';rr(-400,-200,150,60,24);X.fill();rr(250,-200,150,60,24);X.fill();
 X.fillStyle='#f4f6f8';rr(-90,-60,180,46,8);X.fill();
 // wheels
 X.fillStyle='#14171b';rr(-400,-30,110,70,20);X.fill();rr(290,-30,110,70,20);X.fill();
 // wipers (resting)
 if(o.wipers!==false){const wa=o.wiperAng||0;[[-260,-282],[20,-282]].forEach(([wx,wy])=>{X.save();X.translate(wx,wy);X.rotate(-wa);X.strokeStyle='#111';X.lineWidth=10;X.lineCap='round';X.beginPath();X.moveTo(0,0);X.lineTo(250,-10);X.stroke();X.restore();});}
 if(o.snowRoof){X.fillStyle='#f4f8fc';X.beginPath();X.moveTo(-250,-556);X.quadraticCurveTo(0,-590-60*o.snowRoof,250,-556);X.quadraticCurveTo(0,-575,-250,-556);X.fill();}
 X.restore();
}
function crackLines(x,y,len,f,seed=9,w=5){if(f<=0)return;const R=rnd(seed);X.save();X.strokeStyle='rgba(255,255,255,.95)';X.lineWidth=w;X.lineCap='round';
 for(let b=0;b<5;b++){let px=x,py=y;let an=R()*Math.PI*2;X.beginPath();X.moveTo(px,py);const n=6;for(let k=0;k<n*f;k++){an+=(R()-.5)*.9;const s=len/n*(.6+R()*.6);px+=Math.cos(an)*s;py+=Math.sin(an)*s;X.lineTo(px,py);}X.stroke();}
 X.fillStyle='#fff';circ(x,y,w*1.6);X.fill();X.restore();}
function thermo(x,y,val,col){X.save();X.translate(x,y);rr(-26,-160,52,220,26);X.fillStyle='#e9eef3';X.fill();circ(0,70,46);X.fill();X.fillStyle=col;circ(0,70,32);X.fill();const h=cl(val)*170;rr(-12,40-h,24,h+30,12);X.fill();X.restore();}
function kettle(x,y,sc,pour,t){X.save();X.translate(x,y);X.rotate(-pour*.7);X.scale(sc,sc);X.fillStyle='#d8dde4';rr(-90,-80,180,160,50);X.fill();X.fillStyle='#aeb7c1';rr(-60,-110,120,36,14);X.fill();
 X.strokeStyle='#aeb7c1';X.lineWidth=18;X.beginPath();X.arc(-100,0,50,Math.PI*.5,Math.PI*1.5);X.stroke();X.fillStyle='#d8dde4';X.beginPath();X.moveTo(80,-30);X.lineTo(170,-90);X.lineTo(180,-70);X.lineTo(90,20);X.fill();
 for(let i=0;i<3;i++){const ph=((t||0)*.8+i/3)%1;X.save();X.globalAlpha=(1-ph)*.6;X.fillStyle='#fff';X.beginPath();X.ellipse(170-ph*20,-120-ph*90,16+ph*14,24+ph*16,0,0,7);X.fill();X.restore();}
 X.restore();}
function sprayCan(x,y,sc,col,lab,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle=col;rr(-55,-150,110,300,30);X.fill();X.fillStyle='#e9eef3';rr(-35,-195,70,50,12);X.fill();X.fillStyle='#22282f';rr(-12,-215,30,24,6);X.fill();
 X.fillStyle='rgba(255,255,255,.85)';rr(-48,-40,96,90,10);X.fill();if(lab)txt(lab,0,5,26,P.ink,'center',900);X.restore();}
function sprayMist(x,y,dir,t,len=260,col='rgba(220,240,255,'){const R=rnd(4);for(let i=0;i<50;i++){const ph=((t*1.6)+R())%1;const sp=(R()-.5)*.6;const px=x+Math.cos(dir+sp)*len*ph,py=y+Math.sin(dir+sp)*len*ph;X.fillStyle=col+(1-ph)*.8+')';circ(px,py,3+ph*9);X.fill();}}
function scraper(x,y,sc,rot){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle='#ffcc33';X.beginPath();X.moveTo(-90,-20);X.lineTo(90,-20);X.lineTo(70,40);X.lineTo(-70,40);X.closePath();X.fill();X.fillStyle='#2f6fb5';rr(-22,40,44,150,16);X.fill();X.restore();}
function towel(x,y,sc,rot=0,col='#2fe3cf'){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle=col;rr(-110,-80,220,160,28);X.fill();X.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<6;i++)X.fillRect(-96+i*36,-72,10,144);X.restore();}
function arrow(x0,y0,x1,y1,col=P.acc,w=10){const an=Math.atan2(y1-y0,x1-x0);X.save();X.strokeStyle=col;X.fillStyle=col;X.lineWidth=w;X.lineCap='round';X.beginPath();X.moveTo(x0,y0);X.lineTo(x1-Math.cos(an)*w*2,y1-Math.sin(an)*w*2);X.stroke();X.beginPath();X.moveTo(x1,y1);X.lineTo(x1-Math.cos(an-.5)*w*3.5,y1-Math.sin(an-.5)*w*3.5);X.lineTo(x1-Math.cos(an+.5)*w*3.5,y1-Math.sin(an+.5)*w*3.5);X.closePath();X.fill();X.restore();}
function bottle(x,y,sc,o={}){X.save();X.translate(x,y);X.scale(sc,sc);
 X.beginPath();X.moveTo(-110,-190);X.lineTo(70,-190);X.lineTo(70,-260);X.lineTo(110,-260);X.lineTo(110,-190);X.lineTo(120,-190);X.quadraticCurveTo(130,-190,130,-170);X.lineTo(130,200);X.quadraticCurveTo(130,220,110,220);X.lineTo(-110,220);X.quadraticCurveTo(-130,220,-130,200);X.lineTo(-130,-170);X.quadraticCurveTo(-130,-190,-110,-190);X.closePath();
 X.fillStyle='rgba(235,242,248,.28)';X.fill();X.save();X.clip();const lv=o.level??.8;const top=220-lv*410;X.fillStyle=o.col||'#5aa9ff';X.fillRect(-140,top,280,500);
 if(o.frozen){X.fillStyle=`rgba(230,245,252,${o.frozen})`;X.fillRect(-140,top,280,500);const R=rnd(3);X.strokeStyle=`rgba(255,255,255,${o.frozen})`;X.lineWidth=4;for(let i=0;i<10;i++){X.beginPath();X.moveTo(-120+R()*240,top+R()*300);X.lineTo(-120+R()*240,top+R()*300);X.stroke();}}
 X.restore();X.lineWidth=6;X.strokeStyle='rgba(255,255,255,.6)';X.stroke();X.fillStyle='#e9eef3';rr(66,-290,48,34,8);X.fill();
 if(o.tag){X.fillStyle='#fff';rr(-100,-60,200,150,16);X.fill();txt(o.tag,0,15,o.tagSize||54,o.tagCol||P.ink,'center',900);}
 if(o.flake){X.save();X.translate(0,-120);X.strokeStyle='#fff';X.lineWidth=6;for(let k=0;k<3;k++){X.rotate(Math.PI/3);X.beginPath();X.moveTo(-30,0);X.lineTo(30,0);X.stroke();}X.restore();}
 X.restore();}
// side view of a door with rubber seal (close-up)
function doorClose(x,y,sc,o={}){X.save();X.translate(x,y);X.scale(sc,sc);
 X.fillStyle=o.col||P.car;rr(-360,-420,720,840,40);X.fill(); // body opening frame
 const gap=o.open||0;X.save();X.translate(-gap*60,0);
 X.fillStyle='#b9c2cc';rr(-330,-390,660,780,30);X.fill();X.fillStyle='#2a3a4c';rr(-290,-370,580,300,24);X.fill();
 X.fillStyle='rgba(0,0,0,.3)';rr(120,-20,140,36,14);X.fill(); // handle
 X.restore();
 // seal
 X.strokeStyle='#15181c';X.lineWidth=22;rr(-342,-402,684,804,36);X.stroke();
 if(o.ice>0){X.strokeStyle=`rgba(214,236,247,${o.ice})`;X.lineWidth=12;rr(-342,-402,684,804,36);X.stroke();const R=rnd(8);X.fillStyle=`rgba(255,255,255,${o.ice})`;for(let i=0;i<60;i++){const s=R()*4;let px,py;if(s<1){px=-342+R()*684;py=-402;}else if(s<2){px=-342+R()*684;py=402;}else if(s<3){px=-342;py=-402+R()*804;}else{px=342;py=-402+R()*804;}circ(px,py,3+R()*6);X.fill();}}
 X.restore();}
// seal cross-section (door + body + rubber + ice)
function sealSection(x,y,sc,ice,sep,t){X.save();X.translate(x,y);X.scale(sc,sc);
 X.fillStyle='#8f9aa6';rr(-400,-70,330,140,12);X.fill();txt('CAROSERIE',-235,0,32,'#fff','center',900);
 if(ice>0){X.fillStyle=`rgba(200,232,248,${ice})`;rr(-80,-80,120+0,160,14);X.fill();X.strokeStyle=`rgba(255,255,255,${ice})`;X.lineWidth=4;X.beginPath();X.moveTo(-70,-60);X.lineTo(-30,-20);X.moveTo(-60,30);X.lineTo(-20,60);X.stroke();}
 X.save();X.translate(sep,0);X.fillStyle='#b9c2cc';rr(70,-70,330,140,12);X.fill();txt('UȘĂ',235,0,32,P.ink,'center',900);
 X.fillStyle='#454c56';X.beginPath();X.ellipse(10,0,62,58,0,0,7);X.fill();X.fillStyle='#2a2f36';X.beginPath();X.ellipse(10,0,30,26,0,0,7);X.fill();X.restore();
 if(ice>0){X.fillStyle=`rgba(200,232,248,${ice*.85})`;X.beginPath();X.ellipse(10+sep*0,0,70,66,0,Math.PI*.55,Math.PI*1.45);X.lineTo(-60,-66);X.lineTo(-60,66);X.fill();}
 X.restore();}
function lockKey(x,y,sc,o={}){X.save();X.translate(x,y);X.scale(sc,sc);
 X.fillStyle='#aeb7c1';circ(0,0,120);X.fill();X.fillStyle='#6b7580';circ(0,0,92);X.fill();X.fillStyle='#22282f';rr(-14,-60,28,120,8);X.fill();
 if(o.ice>0){X.fillStyle=`rgba(214,236,247,${.9*o.ice})`;circ(0,0,96);X.fill();X.strokeStyle=`rgba(255,255,255,${o.ice})`;X.lineWidth=4;const R=rnd(2);for(let i=0;i<8;i++){X.beginPath();X.moveTo((R()-.5)*160,(R()-.5)*160);X.lineTo((R()-.5)*160,(R()-.5)*160);X.stroke();}}
 if(o.key!=null){const k=o.key;X.save();X.translate(0,0);X.rotate(o.rot||0);X.fillStyle=o.hot?`rgb(${200+55*o.hot},${190-90*o.hot},${170-130*o.hot})`:'#c9ced4';rr(-10,-k,20,k*0+300,6);X.restore();
  X.save();X.rotate(o.rot||0);X.fillStyle='#2a3038';rr(-70,-k-170,140,170,40);X.fill();X.restore();}
 X.restore();}
function pins(x,y,sc,stuck,keyIn){X.save();X.translate(x,y);X.scale(sc,sc);rr(-380,-150,760,300,40);X.fillStyle='#8f9aa6';X.fill();rr(-360,-30,720,60,10);X.fillStyle='#2a3038';X.fill();
 for(let i=0;i<5;i++){const px=-260+i*130;const up=keyIn&&!stuck?((i%2)?40:20):0;X.fillStyle='#d9b24a';rr(px-22,-130-up,44,110,8);X.fill();X.fillStyle='#c9ced4';rr(px-22,-20-up,44,40,6);X.fill();
  if(stuck){X.fillStyle='rgba(214,236,247,.95)';rr(px-30,-30,60,50,8);X.fill();}}
 if(keyIn){X.fillStyle='#c9ced4';rr(-400+(1-keyIn)*-600,-20,680*keyIn,40,8);X.fill();}
 X.restore();}
function matTop(x,y,w,h,o={}){X.save();X.translate(x,y);rr(0,0,w,h,30);X.fillStyle=o.rubber?'#15181c':'#2b3138';X.fill();
 if(o.rubber){X.strokeStyle='#2a3038';X.lineWidth=10;rr(10,10,w-20,h-20,24);X.stroke();for(let i=1;i<8;i++){X.beginPath();X.moveTo(i*w/8,30);X.lineTo(i*w/8,h-30);X.stroke();}}
 else{X.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<40;i++)X.fillRect(0,i*h/40,w,2);}
 if(o.salt>0){const R=rnd(o.seed||6);for(let i=0;i<9;i++){const cx=60+R()*(w-120),cy=60+R()*(h-120),r=40+R()*70;X.save();X.globalAlpha=o.salt;X.strokeStyle='rgba(240,236,226,.95)';X.lineWidth=8+R()*6;X.beginPath();X.ellipse(cx,cy,r,r*.6,R()*3,0,7);X.stroke();X.fillStyle='rgba(240,236,226,.35)';X.fill();X.restore();}}
 if(o.wet>0){X.fillStyle=`rgba(120,190,230,${.7*o.wet})`;X.beginPath();X.ellipse(w/2,h/2,w*.35,h*.25,0,0,7);X.fill();}
 X.restore();}
function shoe(x,y,sc,snow=0){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#3a2b22';X.beginPath();X.moveTo(-120,0);X.lineTo(-120,-120);X.quadraticCurveTo(-100,-160,-40,-150);X.lineTo(40,-90);X.quadraticCurveTo(140,-80,150,-20);X.lineTo(150,0);X.closePath();X.fill();X.fillStyle='#1b1410';rr(-125,-14,280,24,8);X.fill();
 if(snow>0){X.fillStyle=`rgba(244,248,252,${snow})`;X.beginPath();X.ellipse(10,10,150,26*snow+4,0,0,7);X.fill();X.beginPath();X.ellipse(70,-50,60,18,0.3,0,7);X.fill();}X.restore();}
function drops(x,y,n,t,spread=200,len=180,seed=2){const R=rnd(seed);for(let i=0;i<n;i++){const ph=(t*1.1+R())%1;X.fillStyle='rgba(120,190,230,.9)';circ(x+(R()-.5)*spread,y+ph*len,6+R()*4);X.fill();}}
function bigText(s,x,y,size,col,at,t){const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);txt(s,0,0,size,col,'center',900);X.restore();}
function stepBadge(n,t){const a=popA(t,.05);if(a<=0)return;X.save();X.translate(W/2,560);X.scale(a,a);circ(0,0,70);X.fillStyle=P.acc;X.fill();txt(String(n),0,6,84,P.ink,'center',900);X.restore();}
function sun(x,y,r,t){X.save();X.translate(x,y);X.rotate(t*.3);X.strokeStyle='#ffcc33';X.lineWidth=12;X.lineCap='round';for(let i=0;i<10;i++){X.rotate(Math.PI/5);X.beginPath();X.moveTo(r*1.25,0);X.lineTo(r*1.6,0);X.stroke();}X.restore();X.fillStyle='#ffcc33';circ(x,y,r);X.fill();}
function calendar(x,y,sc,marks,t){X.save();X.translate(x,y);X.scale(sc,sc);rr(-300,-260,600,520,30);X.fillStyle='#e9eef3';X.fill();X.fillStyle=P.red;rr(-300,-260,600,100,30);X.fill();X.fillRect(-300,-200,600,40);
 for(let r=0;r<4;r++)for(let c=0;c<7;c++){const i=r*7+c;const px=-255+c*85,py=-110+r*90;X.fillStyle='#cfd6de';rr(px-30,py-30,60,60,10);X.fill();if(marks.includes(i)){const a=popA(t,.3+marks.indexOf(i)*.4);if(a>0){X.save();X.translate(px,py);X.scale(a,a);circ(0,0,30);X.fillStyle=P.acc;X.fill();X.restore();}}}
 X.restore();}
function nextCard(title,icon){window.NEXT_LABEL='URMEAZĂ';window.NEXT_ICON=(t)=>{X.save();rr(-330,-120,660,260,24);X.fillStyle='#24384c';X.fill();if(icon){X.save();X.translate(-210,20);icon(t);X.restore();}
 const words=title.split('\n');words.forEach((w,i)=>txt(w,110,20+(i-(words.length-1)/2)*52,40,'#fff','center',900));X.restore();};}
