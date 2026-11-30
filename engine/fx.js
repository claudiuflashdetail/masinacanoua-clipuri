// rich illustration helpers (v2)
// ---- offscreen frost texture (scene coords 1080x1920) ----
const FROST=document.createElement('canvas');FROST.width=1080;FROST.height=1920;
(function(){const c=FROST.getContext('2d');const R=rnd(77);
 c.fillStyle='rgba(225,240,250,.82)';c.fillRect(0,0,1080,1920);
 for(let i=0;i<5000;i++){c.fillStyle=`rgba(255,255,255,${.15+R()*.5})`;c.beginPath();c.arc(R()*1080,R()*1920,.6+R()*2.4,0,7);c.fill();}
 function br(x,y,a,l,d){if(d>5||l<6)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;c.lineWidth=Math.max(.6,3.2-d*.55);c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();
  const n=2+Math.floor(R()*2);for(let k=0;k<n;k++){const t=.3+R()*.6;br(x+(x2-x)*t,y+(y2-y)*t,a+(R()<.5?-1:1)*(0.5+R()*.5),l*(.45+R()*.2),d+1);}br(x2,y2,a+(R()-.5)*.4,l*.7,d+1);}
 c.strokeStyle='rgba(255,255,255,.75)';c.lineCap='round';
 for(let i=0;i<70;i++){br(R()*1080,R()*1920,R()*Math.PI*2,60+R()*110,0);}
})();
const LAY=document.createElement('canvas');LAY.width=1080;LAY.height=1920;const LX=LAY.getContext('2d');
// frost over a clip path, minus "clear" shapes drawn by fn(ctx)
function frostLayer(amount,clearFn){if(amount<=0)return;LX.setTransform(1,0,0,1,0,0);LX.clearRect(0,0,1080,1920);LX.globalCompositeOperation='source-over';LX.globalAlpha=1;LX.drawImage(FROST,0,0);
 if(clearFn){LX.globalCompositeOperation='destination-out';LX.fillStyle='#000';LX.strokeStyle='#000';clearFn(LX);LX.globalCompositeOperation='source-over';}
 X.save();X.globalAlpha*=cl(amount);X.drawImage(LAY,0,0);X.restore();}
// ---- people ----
function person(x,y,sc,o={}){ // side view facing right, y = feet
 const t=o.t||0,walk=o.walk?Math.sin(t*9):0;X.save();X.translate(x,y);X.scale(o.flip?-sc:sc,sc);
 const coat=o.coat||'#2f4a6b',pants='#1d2330',skin='#f0c3a0';
 // legs
 X.strokeStyle=pants;X.lineWidth=34;X.lineCap='round';
 X.beginPath();X.moveTo(0,-230);X.lineTo(walk*45,-20);X.stroke();X.beginPath();X.moveTo(0,-230);X.lineTo(-walk*45,-20);X.stroke();
 X.fillStyle='#14171b';rr(walk*45-20,-30,64,30,12);X.fill();rr(-walk*45-20,-30,64,30,12);X.fill();
 // body (coat)
 X.fillStyle=coat;rr(-62,-470,124,270,50);X.fill();X.fillStyle='rgba(0,0,0,.15)';X.fillRect(-4,-460,8,250);
 // scarf
 X.fillStyle=o.scarf||'#c94a3b';rr(-58,-480,116,36,16);X.fill();rr(20,-470,30,90,12);X.fill();
 // head
 X.fillStyle=skin;circ(8,-540,58);X.fill();X.fillStyle='#2a2f38';circ(40,-548,6);X.fill();
 // beanie
 X.fillStyle=o.hat||'#2fe3cf';X.beginPath();X.arc(4,-556,62,Math.PI,0);X.fill();rr(-62,-566,132,26,10);X.fill();circ(4,-626,16);X.fill();
 // breath
 if(o.breath){const ph=(t*.8)%1;X.save();X.globalAlpha=(1-ph)*.6;X.fillStyle='#fff';X.beginPath();X.ellipse(90+ph*70,-530-ph*30,20+ph*30,14+ph*16,0,0,7);X.fill();X.restore();}
 // arm
 const arm=o.arm??0.3;X.save();X.translate(10,-440);X.rotate(arm);X.strokeStyle=coat;X.lineWidth=36;X.beginPath();X.moveTo(0,0);X.lineTo(0,170);X.stroke();X.fillStyle=skin;circ(0,185,22);X.fill();
 if(o.hold)o.hold(0,185);X.restore();
 X.restore();}
function steam(x,y,t,n=4,s=1,a=.6){for(let i=0;i<n;i++){const ph=(t*.7+i/n)%1;X.save();X.globalAlpha=(1-ph)*a;X.fillStyle='#fff';X.beginPath();X.ellipse(x+Math.sin(ph*5+i)*20*s,y-ph*160*s,(18+ph*40)*s,(24+ph*30)*s,0,0,7);X.fill();X.restore();}}
// ---- environments ----
function winterSky(t,dawn=0){const g=X.createLinearGradient(0,ST,0,1300);g.addColorStop(0,lerpCol('#1a2740','#2c3f63',dawn));g.addColorStop(1,lerpCol('#3d5272','#e0a37a',dawn));X.fillStyle=g;X.fillRect(SL,ST,SWD,1300-ST);}
function lerpCol(a,b,f){const pa=[1,3,5].map(i=>parseInt(a.substr(i,2),16)),pb=[1,3,5].map(i=>parseInt(b.substr(i,2),16));return `rgb(${pa.map((v,i)=>Math.round(lerp(v,pb[i],f))).join(',')})`;}
function blocks(t,yb){ // apartment blocks silhouette with lit windows
 const B=[[-160,520,420],[300,600,360],[700,480,460],[1100,560,380]];
 B.forEach(([x,h,w],k)=>{X.fillStyle=k%2?'#24324a':'#2b3a55';X.fillRect(x,yb-h,w,h);X.fillStyle='#eef3f8';X.fillRect(x-6,yb-h-14,w+12,18);
  const R=rnd(10+k);for(let r=0;r<Math.floor(h/70);r++)for(let c=0;c<Math.floor(w/60);c++){const lit=R()<.35;X.fillStyle=lit?'#ffd98a':'#1a2436';X.fillRect(x+22+c*60,yb-h+30+r*70,30,40);}});}
function parkingGround(y){X.fillStyle='#e9eff5';X.fillRect(SL,y,SWD,SB-y);X.fillStyle='rgba(160,175,190,.35)';for(let i=0;i<6;i++){X.fillRect(SL+i*300+40,y+120,200,10);}
 const R=rnd(3);X.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<60;i++){X.beginPath();X.ellipse(SL+R()*SWD,y+R()*40,40+R()*60,8,0,0,7);X.fill();}}
function frostCarSide(x,y,s,frost,t){car(x,y,s,{});X.save();X.translate(x,y);X.scale(s,s);
 X.beginPath();X.moveTo(0.78,-0.99);X.quadraticCurveTo(1.12,-1.33,1.48,-1.36);X.lineTo(2.40,-1.35);X.quadraticCurveTo(2.62,-1.32,3.05,-0.99);X.closePath();X.fillStyle=`rgba(225,240,250,${.92*frost})`;X.fill();
 X.fillStyle=`rgba(244,248,252,${frost})`;X.beginPath();X.moveTo(1.45,-1.44);X.quadraticCurveTo(1.95,-1.58,2.45,-1.42);X.closePath();X.fill();X.beginPath();X.moveTo(3.25,-0.98);X.quadraticCurveTo(3.8,-1.02,4.3,-0.86);X.lineTo(3.25,-0.95);X.fill();X.restore();}
// big windshield close-up from outside: returns nothing; o.frost amount, o.clear(ctx) shapes, o.after()
const WS={x0:120,x1:960,y0:560,yb0:-40,yb1:1120,y1:1480};
function wsPath(c){c.beginPath();c.moveTo(170,560);c.quadraticCurveTo(540,520,910,560);c.lineTo(1040,1480);c.quadraticCurveTo(540,1440,40,1480);c.closePath();}
function windshieldClose(t,o={}){
 // roof + pillars + hood (dark blue car so frost reads)
 const cc=o.col||'#2c5280',cd='#1b3556';
 const gr=X.createLinearGradient(0,ST,0,600);gr.addColorStop(0,cd);gr.addColorStop(1,cc);X.fillStyle=gr;X.fillRect(SL,ST,SWD,600-ST);
 X.fillStyle='rgba(255,255,255,.18)';X.beginPath();X.ellipse(540,470,380,26,0,0,7);X.fill();
 X.fillStyle=cd;X.beginPath();X.moveTo(SL,560);X.lineTo(170,560);X.lineTo(40,1480);X.lineTo(SL,1480);X.fill();X.beginPath();X.moveTo(SR,560);X.lineTo(910,560);X.lineTo(1040,1480);X.lineTo(SR,1480);X.fill();
 const gh=X.createLinearGradient(0,1440,0,SB);gh.addColorStop(0,'#4a76a8');gh.addColorStop(.35,cc);gh.addColorStop(1,cd);X.fillStyle=gh;X.beginPath();X.moveTo(SL,1480);X.lineTo(40,1480);X.quadraticCurveTo(540,1440,1040,1480);X.lineTo(SR,1480);X.lineTo(SR,SB);X.lineTo(SL,SB);X.fill();
 X.fillStyle='rgba(255,255,255,.22)';X.beginPath();X.ellipse(540,1620,440,34,0,0,7);X.fill();
 if(o.snowHood!==false){X.fillStyle='rgba(244,248,252,.95)';const R=rnd(31);X.beginPath();X.moveTo(SL,1700);for(let x=SL;x<=SR;x+=50)X.lineTo(x,1680-R()*40);X.lineTo(SR,SB);X.lineTo(SL,SB);X.fill();}
 // glass
 X.save();wsPath(X);X.clip();
 const g=X.createLinearGradient(0,540,0,1480);g.addColorStop(0,'#33495f');g.addColorStop(1,'#6e8aa6');X.fillStyle=g;X.fillRect(0,500,1080,1000);
 // interior hints: mirror, dash
 X.fillStyle='rgba(20,26,32,.55)';rr(450,600,180,60,24);X.fill();X.fillRect(530,560,20,50);X.fillStyle='rgba(20,26,32,.5)';X.fillRect(0,1330,1080,160);
 X.fillStyle='rgba(255,255,255,.12)';X.beginPath();X.moveTo(220,560);X.lineTo(360,560);X.lineTo(160,1480);X.lineTo(40,1480);X.fill();
 if(o.under)o.under();
 frostLayer(o.frost||0,o.clear);
 if(o.after)o.after();
 X.restore();
 // wipers
 if(o.wipers===false)return;X.strokeStyle='#111418';X.lineWidth=16;X.lineCap='round';const wa=o.wiper||0;
 [[200,1490],[560,1490]].forEach(([px,py])=>{X.save();X.translate(px,py);X.rotate(-wa);X.beginPath();X.moveTo(0,0);X.lineTo(420,-20);X.stroke();X.restore();});
}
function spiderCrack(x,y,f,seed=3,len=420){if(f<=0)return;const R=rnd(seed);X.save();X.strokeStyle='rgba(255,255,255,.95)';X.lineCap='round';
 const arms=9;const ends=[];for(let b=0;b<arms;b++){let px=x,py=y,an=b/arms*Math.PI*2+R()*.4;X.lineWidth=4;X.beginPath();X.moveTo(px,py);const L=len*(.6+R()*.6)*f;let s=0;const pts=[];while(s<L){const st=20+R()*30;an+=(R()-.5)*.35;px+=Math.cos(an)*st;py+=Math.sin(an)*st;s+=st;X.lineTo(px,py);pts.push([px,py]);}X.stroke();ends.push(pts);}
 // concentric rings
 X.lineWidth=2.5;for(let r=1;r<=3;r++){const k=r*4;X.beginPath();ends.forEach((pts,i)=>{const p=pts[Math.min(pts.length-1,k)];if(!p)return;if(i===0)X.moveTo(p[0],p[1]);else X.lineTo(p[0],p[1]);});X.closePath();X.globalAlpha=.6;X.stroke();X.globalAlpha=1;}
 X.fillStyle='#fff';circ(x,y,10);X.fill();X.restore();}
function shake(t,amp){X.translate(Math.sin(t*61)*amp,Math.cos(t*47)*amp);}
function waterStream(x0,y0,x1,y1,t,w=14,col='rgba(160,215,245,.9)'){X.save();X.strokeStyle=col;X.lineWidth=w;X.lineCap='round';X.beginPath();X.moveTo(x0,y0);X.quadraticCurveTo(x0+60,y0+(y1-y0)*.2,x1,y1);X.stroke();
 for(let i=0;i<8;i++){const ph=(t*2+i/8)%1;X.fillStyle=col;circ(lerp(x0,x1,ph)+Math.sin(i*3)*8,lerp(y0,y1,ph*ph),w*.45);X.fill();}X.restore();}
function magnifier(cx,cy,r,draw){X.save();circ(cx,cy,r);X.fillStyle='#0f1720';X.fill();X.save();circ(cx,cy,r);X.clip();draw();X.restore();X.lineWidth=16;X.strokeStyle='#e9eef3';circ(cx,cy,r);X.stroke();X.lineWidth=26;X.lineCap='round';X.beginPath();X.moveTo(cx+r*.72,cy+r*.72);X.lineTo(cx+r*1.1,cy+r*1.1);X.stroke();X.restore();}
// ---- salt truck (from clip 1) ----
function truck(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);
 X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(3.2,0.02,3.4,.08,0,0,7);X.fill();
 // body (bed) left side, cab right
 X.fillStyle='#e8892b';rr(0.3,-2.6,3.9,1.9,.08);X.fill();X.fillStyle='#c96f1a';X.fillRect(0.3,-1.1,3.9,.18);
 X.fillStyle='rgba(0,0,0,.15)';for(let i=0;i<5;i++)X.fillRect(0.6+i*.75,-2.45,.08,1.5);
 X.fillStyle='#2e3440';X.fillRect(0.2,-0.75,6.0,.35);
 // cab
 X.fillStyle='#f0a13a';X.beginPath();X.moveTo(4.35,-0.6);X.lineTo(4.35,-2.7);X.lineTo(5.6,-2.7);X.lineTo(6.3,-1.6);X.lineTo(6.35,-0.6);X.fill();
 X.fillStyle='#34485e';X.beginPath();X.moveTo(4.6,-2.5);X.lineTo(5.5,-2.5);X.lineTo(6.05,-1.7);X.lineTo(4.6,-1.7);X.fill();
 X.fillStyle='#ffcc33';rr(4.6,-2.95,.9,.22,.08);X.fill(); // beacon
 X.globalAlpha=.5+.5*Math.sin(t*12);X.fillStyle='#ffe066';circ(5.05,-2.85,.25);X.fill();X.globalAlpha=1;
 // spinner at rear
 X.fillStyle='#2e3440';X.fillRect(-0.2,-0.9,.5,.3);X.save();X.translate(0,-0.6);X.rotate(t*20);X.fillStyle='#555';X.fillRect(-.3,-.04,.6,.08);X.restore();
 [1.0,2.2,5.3].forEach(wx=>{X.fillStyle='#14171b';circ(wx,-.48,.48);X.fill();X.fillStyle='#9aa4ae';circ(wx,-.48,.24);X.fill();});
 X.restore();}
// ---- moving winter road (side view) ----
function roadScene(t,o={}){const sp=o.speed??1000,dawn=o.dawn??.3;
 winterSky(t,dawn);
 // far hills
 X.fillStyle='#c9d4df';X.beginPath();X.moveTo(SL,1300);for(let x=SL;x<=SR+60;x+=60)X.lineTo(x,1210-Math.sin(x*.006+1)*60);X.lineTo(SR,1400);X.lineTo(SL,1400);X.fill();
 // trees scrolling (parallax)
 const off=(t*sp*.3)%260;for(let i=-2;i<9;i++){const x=i*260-off+80;X.fillStyle='#4b5a6b';X.fillRect(x-8,1180,16,140);X.fillStyle='#e8eef4';X.beginPath();X.moveTo(x,1000);X.lineTo(x-75,1200);X.lineTo(x+75,1200);X.fill();X.beginPath();X.moveTo(x,930);X.lineTo(x-55,1080);X.lineTo(x+55,1080);X.fill();}
 // poles
 const po=(t*sp*.6)%700;for(let i=-1;i<4;i++){const x=i*700-po+300;X.fillStyle='#3d4650';X.fillRect(x,1040,12,260);X.fillRect(x-30,1040,70,10);}
 X.fillStyle=P.snow;X.fillRect(SL,1300,SWD,90);
 X.fillStyle=o.road||P.road;X.fillRect(SL,1390,SWD,380);
 const R=rnd(5);X.fillStyle=o.salt===false?'rgba(0,0,0,0)':'rgba(240,240,235,.55)';for(let i=0;i<380;i++){const x=((R()*SWD)-t*sp)%SWD;circ(SL+(x+SWD)%SWD,1400+R()*360,1.5+R()*3.5);X.fill();}
 if(o.slush){X.fillStyle='rgba(150,140,125,.55)';const R2=rnd(8);for(let i=0;i<40;i++){const x=((R2()*SWD)-t*sp)%SWD;X.beginPath();X.ellipse(SL+(x+SWD)%SWD,1420+R2()*330,60+R2()*90,10+R2()*8,0,0,7);X.fill();}}
 X.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<9;i++){const x=((i*260-t*sp)%2340+2340)%2340+SL-300;X.fillRect(x,1600,140,16);}
 X.fillStyle=P.snow;X.fillRect(SL,1770,SWD,SB-1770);
 X.fillStyle='#dfe7ef';for(let i=0;i<9;i++){const x=((i*230-t*sp*1.3)%2070+2070)%2070+SL-250;X.beginPath();X.ellipse(x,1790,140,40,0,0,7);X.fill();}}
function drivingCar(x,y,s,t,o={}){spray(x+0.85*s-0.3*s,y-6,s,t,-1,o.spray??1.3,3,o.sprayCol);spray(x+3.55*s-0.3*s,y-6,s,t,-1,o.spray??1.3,4,o.sprayCol);car(x+Math.sin(t*2)*5,y+Math.sin(t*9)*1.5,s,{spin:-t*14,dirt:o.dirt||0,col:o.col});}
// ---- self-service wash bay ----
function washBay2(t,o={}){bgGrad('#2b3646','#1b232f');
 X.fillStyle='#3a4757';X.fillRect(SL,ST,SWD,620-ST);X.fillStyle='#4f5d6e';X.fillRect(SL,600,SWD,30);
 X.fillStyle='#ffd34d';X.fillRect(SL,580,SWD,20);
 for(let i=0;i<3;i++){X.fillStyle='rgba(255,255,230,.18)';X.beginPath();X.moveTo(150+i*360,630);X.lineTo(60+i*360,1450);X.lineTo(320+i*360,1450);X.fill();X.fillStyle='#fff7d6';rr(110+i*360,610,90,20,8);X.fill();}
 // walls tiles
 X.strokeStyle='rgba(255,255,255,.05)';X.lineWidth=2;for(let y=640;y<1450;y+=60){X.beginPath();X.moveTo(SL,y);X.lineTo(SR,y);X.stroke();}
 X.fillStyle='#5b6672';X.fillRect(SL,1450,SWD,SB-1450);X.fillStyle='#4a545f';for(let i=0;i<14;i++)X.fillRect(SL+i*120,1500,60,10);
 // puddles
 X.fillStyle='rgba(140,190,225,.35)';X.beginPath();X.ellipse(300,1520,260,24,0,0,7);X.fill();X.beginPath();X.ellipse(800,1560,200,18,0,0,7);X.fill();
 if(o.icicles){const R=rnd(3);X.fillStyle='rgba(225,242,252,.95)';for(let i=0;i<24;i++){const x=SL+i*70+R()*30,l=(30+R()*90)*o.icicles;X.beginPath();X.moveTo(x-10,630);X.lineTo(x+10,630);X.lineTo(x,630+l);X.fill();}}}
function lance(x,y,ang,t,on){X.save();X.translate(x,y);X.rotate(ang);X.fillStyle='#2a3038';rr(-20,-14,220,28,10);X.fill();X.fillStyle='#ffcc33';rr(-60,-24,60,48,10);X.fill();X.restore();
 if(on){const ex=x+Math.cos(ang)*220,ey=y+Math.sin(ang)*220;for(let i=0;i<26;i++){const ph=(t*3+i/26)%1;const sp=(i%5-2)*.05;X.fillStyle=`rgba(190,225,250,${1-ph})`;circ(ex+Math.cos(ang+sp)*ph*380,ey+Math.sin(ang+sp)*ph*380+ph*ph*60,5+ph*8);X.fill();}}}
function foam(x,y,w,h,amt,seed=2){if(amt<=0)return;const R=rnd(seed);X.fillStyle=`rgba(255,255,255,${.92*amt})`;for(let i=0;i<70;i++){circ(x+R()*w,y+R()*h,(14+R()*26)*amt);X.fill();}}
// ---- garage with lift ----
function garage(t){bgGrad('#2a3340','#161c24');X.fillStyle='#3a4552';X.fillRect(SL,ST,SWD,560-ST);X.fillStyle='#ffd34d';for(let i=0;i<4;i++)rr(120+i*240,520,160,16,8),X.fill();
 X.fillStyle='#525d6a';X.fillRect(SL,1660,SWD,SB-1660);X.fillStyle='#ffd34d';for(let i=0;i<10;i++){X.save();X.translate(SL+i*200,1680);X.rotate(-.6);X.fillRect(0,0,80,18);X.restore();}
 // tool wall
 X.fillStyle='#2f3946';rr(700,640,320,300,14);X.fill();X.strokeStyle='#8f9aa6';X.lineWidth=8;for(let i=0;i<5;i++){X.beginPath();X.moveTo(740+i*60,680);X.lineTo(740+i*60,800+(i%2)*40);X.stroke();}}
function liftPosts(y){X.fillStyle='#d64545';rr(60,y-40,60,1700-y+40,10);X.fill();rr(960,y-40,60,1700-y+40,10);X.fill();X.fillStyle='#3d4650';rr(60,y,960,30,8);X.fill();}
// ---- cabin side view with sitting driver ----
function cabinSide(t,o={}){bgGrad('#141c26','#0d1218');
 // car shell
 X.fillStyle='#2c5280';X.beginPath();X.moveTo(-200,1650);X.lineTo(-200,1100);X.quadraticCurveTo(100,1050,300,760);X.quadraticCurveTo(540,640,900,660);X.lineTo(1300,680);X.lineTo(1300,1650);X.closePath();X.fill();
 X.fillStyle='#1b2733';X.beginPath();X.moveTo(-160,1610);X.lineTo(-160,1130);X.quadraticCurveTo(120,1080,320,800);X.quadraticCurveTo(540,700,900,710);X.lineTo(1260,720);X.lineTo(1260,1610);X.closePath();X.fill();
 // windshield
 X.save();X.strokeStyle=o.fog>0?`rgba(225,232,238,${.4+.55*o.fog})`:'rgba(130,175,215,.8)';X.lineWidth=34;X.beginPath();X.moveTo(-120,1110);X.quadraticCurveTo(140,1040,330,790);X.stroke();X.restore();
 // side window
 X.fillStyle=o.fog>0?`rgba(225,232,238,${.3+.6*o.fog})`:'rgba(100,140,180,.5)';X.beginPath();X.moveTo(380,780);X.quadraticCurveTo(560,700,880,720);X.lineTo(880,960);X.lineTo(360,960);X.closePath();X.fill();
 // dash
 X.fillStyle='#252b33';X.beginPath();X.moveTo(-160,1130);X.lineTo(260,1130);X.lineTo(300,1250);X.lineTo(-160,1260);X.fill();
 // seat + driver
 X.fillStyle='#39434e';rr(620,1000,150,520,40);X.fill();rr(380,1380,400,130,40);X.fill();
 seated(600,1380,1,{t,breath:o.breath,hat:o.hat});
 // floor mat
 X.fillStyle='#14181d';rr(60,1570,760,40,10);X.fill();
 if(o.puddle>0){X.fillStyle=`rgba(120,190,230,${.75*o.puddle})`;X.beginPath();X.ellipse(330,1575,240*o.puddle,16,0,0,7);X.fill();}}

function seated(x,y,sc,o={}){const t=o.t||0;X.save();X.translate(x,y);X.scale(sc,sc);
 X.strokeStyle='#1d2330';X.lineWidth=40;X.lineCap='round';X.beginPath();X.moveTo(0,0);X.lineTo(-200,10);X.lineTo(-230,180);X.stroke();X.fillStyle='#14171b';rr(-290,170,90,34,12);X.fill();
 X.fillStyle=o.coat||'#3a2f4a';rr(-50,-300,120,320,50);X.fill();
 X.strokeStyle=o.coat||'#3a2f4a';X.lineWidth=34;X.beginPath();X.moveTo(0,-250);X.lineTo(-110,-140);X.lineTo(-230,-170);X.stroke();X.fillStyle='#f0c3a0';circ(-240,-172,20);X.fill();
 X.fillStyle='#f0c3a0';circ(-10,-370,56);X.fill();X.fillStyle='#2a2f38';circ(-44,-378,6);X.fill();
 X.fillStyle=o.hat||'#c94a3b';X.beginPath();X.arc(-10,-386,60,Math.PI,0);X.fill();rr(-72,-396,124,24,10);X.fill();
 if(o.breath){for(let i=0;i<2;i++){const ph=(t*.8+i/2)%1;X.save();X.globalAlpha=(1-ph)*.6;X.fillStyle='#fff';X.beginPath();X.ellipse(-90-ph*120,-360-ph*40,20+ph*34,14+ph*20,0,0,7);X.fill();X.restore();}}
 X.restore();}
