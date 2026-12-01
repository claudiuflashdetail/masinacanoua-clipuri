// fx3 — extra high-detail props for clips 14+
function carRearD(cx,cy,sc,o={}){X.save();X.translate(cx,cy);X.scale(sc,sc);const col=o.col||'#3f6fa8';
 X.fillStyle='rgba(10,20,40,.45)';X.beginPath();X.ellipse(0,10,470,34,0,0,7);X.fill();
 X.fillStyle='#14171b';rr(-420,-40,120,80,22);X.fill();rr(300,-40,120,80,22);X.fill();
 const bg=X.createLinearGradient(-440,0,440,0);bg.addColorStop(0,lighten(col,-.3));bg.addColorStop(.5,lighten(col,.15));bg.addColorStop(1,lighten(col,-.3));X.fillStyle=bg;
 X.beginPath();X.moveTo(-440,-40);X.lineTo(-440,-230);X.quadraticCurveTo(-430,-300,-330,-310);X.lineTo(330,-310);X.quadraticCurveTo(430,-300,440,-230);X.lineTo(440,-40);X.quadraticCurveTo(0,-10,-440,-40);X.fill();
 const cg=X.createLinearGradient(0,-600,0,-300);cg.addColorStop(0,lighten(col,.1));cg.addColorStop(1,col);X.fillStyle=cg;X.beginPath();X.moveTo(-340,-310);X.lineTo(-250,-570);X.quadraticCurveTo(0,-600,250,-570);X.lineTo(340,-310);X.closePath();X.fill();
 // rear window
 X.beginPath();X.moveTo(-290,-330);X.lineTo(-226,-548);X.quadraticCurveTo(0,-574,226,-548);X.lineTo(290,-330);X.closePath();const g=X.createLinearGradient(0,-574,0,-330);g.addColorStop(0,'#1d2b3d');g.addColorStop(1,'#4d6a88');X.fillStyle=g;X.fill();
 if(o.winSnow>0){X.fillStyle=`rgba(244,248,252,${o.winSnow})`;X.fill();}
 X.strokeStyle='rgba(255,140,120,.35)';X.lineWidth=3;for(let i=0;i<6;i++){X.beginPath();X.moveTo(-250+i*6,-360-i*30);X.lineTo(250-i*6,-360-i*30);X.stroke();}
 // tail lights
 [-1,1].forEach(sd=>{X.save();X.translate(sd*330,-230);X.fillStyle='#2a0d10';rr(-90,-34,180,68,20);X.fill();X.fillStyle=o.brake?'#ff2a35':'#a3121d';rr(-80,-26,160,52,16);X.fill();X.fillStyle='rgba(255,255,255,.3)';rr(-64,-20,50,8,4);X.fill();
  if(o.lightSnow>0){X.fillStyle=`rgba(244,248,252,${o.lightSnow})`;rr(-92,-36,184,72,22);X.fill();}X.restore();if(o.brake)glow(sd*330,-230,260,'rgba(255,40,50,A)',.5);});
 // trunk line + badge
 X.strokeStyle='rgba(0,0,0,.25)';X.lineWidth=4;X.beginPath();X.moveTo(-250,-170);X.lineTo(250,-170);X.stroke();X.fillStyle='#c9d1da';circ(0,-200,16);X.fill();
 X.fillStyle='#f4f6f8';rr(-120,-120,240,58,8);X.fill();X.fillStyle='#1f4fb0';rr(-120,-120,34,58,6);X.fill();txt(o.plate||'MCN 14',14,-90,36,'#111','center',900);
 if(o.plateSnow>0){X.fillStyle=`rgba(244,248,252,${o.plateSnow})`;rr(-126,-126,252,70,10);X.fill();}
 if(o.roofSnow>0){X.fillStyle='#f4f8fc';X.beginPath();X.moveTo(-256,-566);X.quadraticCurveTo(-240,-630-90*o.roofSnow,0,-640-110*o.roofSnow);X.quadraticCurveTo(240,-630-90*o.roofSnow,256,-566);X.quadraticCurveTo(0,-596,-256,-566);X.fill();}
 if(o.trunkSnow>0){X.fillStyle='#f4f8fc';X.beginPath();X.moveTo(-330,-306);X.quadraticCurveTo(0,-350-60*o.trunkSnow,330,-306);X.quadraticCurveTo(0,-316,-330,-306);X.fill();}
 if(o.exhaust)steam(280,0,o.t||0,4,1.2,.4);
 X.restore();}
function policeCar(x,y,s,t){carD(x,y,s,{col:'#e9eef3',lights:true,t});X.save();X.translate(x,y);X.scale(s,s);
 X.fillStyle='#1f4fb0';X.fillRect(0.3,-0.72,4.2,.12);txt('POLIȚIA',2.4*1,-0.62,0.11,'#fff','center',900);
 X.fillStyle='#22262e';rr(1.7,-1.5,0.8,0.08,0.03);X.fill();const ph=Math.floor(t*6)%2;X.fillStyle=ph?'#ff3040':'#5a1010';rr(1.72,-1.56,0.36,0.08,0.03);X.fill();X.fillStyle=ph?'#1a2a60':'#3a7bff';rr(2.12,-1.56,0.36,0.08,0.03);X.fill();X.restore();
 glow(x+(ph?1.9:2.3)*s,y-1.52*s,220,ph?'rgba(255,50,60,A)':'rgba(80,140,255,A)',.45);}
function crackStar(x,y,f,seed=2,len=160){if(f<=0)return;const R=rnd(seed);X.save();X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=3;for(let i=0;i<9;i++){const a=R()*6.28,l=len*(.5+R()*.5)*f;X.beginPath();X.moveTo(x,y);let px=x,py=y;for(let k=1;k<=4;k++){px=x+Math.cos(a+(R()-.5)*.3)*l*k/4;py=y+Math.sin(a+(R()-.5)*.3)*l*k/4;X.lineTo(px,py);}X.stroke();}X.strokeStyle='rgba(255,255,255,.6)';circ(x,y,len*.18*f);X.stroke();X.restore();}
// big wheel close-up (front view of rim with brake disc behind)
function wheelClose(cx,cy,r,o={}){X.save();X.translate(cx,cy);
 X.fillStyle='#14171b';circ(0,0,r);X.fill();X.fillStyle='#22262d';circ(0,0,r*.97);X.fill();
 X.strokeStyle='#2c3138';X.lineWidth=r*.04;for(let i=0;i<40;i++){const a=i/40*6.28;X.beginPath();X.moveTo(Math.cos(a)*r*.86,Math.sin(a)*r*.86);X.lineTo(Math.cos(a)*r*.98,Math.sin(a)*r*.98);X.stroke();}
 // disc + caliper
 const dg=X.createRadialGradient(0,0,r*.1,0,0,r*.56);dg.addColorStop(0,'#8d949c');dg.addColorStop(1,o.hot?'#c0503a':'#5d646c');X.fillStyle=dg;circ(0,0,r*.56);X.fill();
 X.fillStyle=o.caliper||'#c8323c';X.save();X.rotate(-.6);rr(r*.32,-r*.16,r*.22,r*.32,r*.06);X.fill();X.restore();
 // rim
 const rg=X.createLinearGradient(-r,-r,r,r);rg.addColorStop(0,'#e6ebf0');rg.addColorStop(.5,'#9aa3ad');rg.addColorStop(1,'#dfe5ea');X.strokeStyle=rg;X.lineWidth=r*.1;circ(0,0,r*.7);X.stroke();
 X.fillStyle=rg;for(let i=0;i<5;i++){X.save();X.rotate(i/5*6.28+(o.rot||0));X.beginPath();X.moveTo(-r*.07,-r*.12);X.lineTo(-r*.1,-r*.66);X.lineTo(r*.1,-r*.66);X.lineTo(r*.07,-r*.12);X.fill();X.restore();}
 X.fillStyle='#c9d1da';circ(0,0,r*.14);X.fill();X.fillStyle='#3a414b';for(let i=0;i<5;i++){const a=i/5*6.28+.6;circ(Math.cos(a)*r*.1,Math.sin(a)*r*.1,r*.02);X.fill();}
 // dirt layers
 if(o.dust>0){X.save();circ(0,0,r*.76);X.clip();X.fillStyle=`rgba(90,62,40,${.55*o.dust})`;X.fillRect(-r,-r,2*r,2*r);const R=rnd(4);for(let i=0;i<200;i++){X.fillStyle=`rgba(${R()<.5?'120,80,50':'60,45,35'},${.7*o.dust})`;circ((R()-.5)*1.5*r,(R()-.5)*1.5*r,1+R()*3);X.fill();}X.restore();}
 if(o.salt>0){X.save();circ(0,0,r*.76);X.clip();const R=rnd(9);for(let i=0;i<120;i++){X.fillStyle=`rgba(240,240,232,${.8*o.salt})`;circ((R()-.5)*1.5*r,(R()-.5)*1.5*r,1.5+R()*4);X.fill();}X.restore();}
 if(o.purple>0){X.save();circ(0,0,r*.76);X.clip();const R=rnd(13);for(let i=0;i<90;i++){X.fillStyle=`rgba(150,40,170,${.75*o.purple})`;X.beginPath();X.ellipse((R()-.5)*1.5*r,(R()-.5)*1.5*r+o.purple*20*R(),6+R()*14,10+R()*22,0,0,7);X.fill();}X.restore();}
 X.restore();}
function sprayBottle(x,y,sc,col,lab,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle=col;rr(-50,-40,100,200,22);X.fill();X.fillStyle='rgba(255,255,255,.25)';rr(-38,-30,16,170,8);X.fill();X.fillStyle='#f4f6f8';rr(-40,20,80,80,10);X.fill();txt(lab,0,60,20,'#111','center',900);
 X.fillStyle='#2a3038';rr(-22,-90,44,54,10);X.fill();rr(-22,-104,110,30,10);X.fill();rr(10,-80,18,46,8);X.fill();X.restore();}
function sprayCone(x,y,ang,t,len=280,col='rgba(220,240,255,',n=30){for(let i=0;i<n;i++){const ph=(t*2.2+i/n)%1,sp=((i*7)%11-5)*.035;X.fillStyle=col+(1-ph)+')';circ(x+Math.cos(ang+sp)*ph*len,y+Math.sin(ang+sp)*ph*len,3+ph*7);X.fill();}}
function bucket(x,y,sc,o={}){X.save();X.translate(x,y);X.scale(sc,sc);const col=o.col||'#2f6fb5';
 X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(0,10,130,22,0,0,7);X.fill();
 const g=X.createLinearGradient(-120,0,120,0);g.addColorStop(0,lighten(col,-.3));g.addColorStop(.5,lighten(col,.15));g.addColorStop(1,lighten(col,-.3));X.fillStyle=g;X.beginPath();X.moveTo(-120,-260);X.lineTo(120,-260);X.lineTo(100,0);X.lineTo(-100,0);X.closePath();X.fill();
 X.fillStyle=lighten(col,-.4);X.beginPath();X.ellipse(0,-260,120,26,0,0,7);X.fill();
 X.fillStyle=o.water||'rgba(140,200,240,.9)';X.beginPath();X.ellipse(0,-250,108,20,0,0,7);X.fill();
 if(o.suds){X.fillStyle='#fff';for(let i=0;i<14;i++){circ(-90+i*14,-258-Math.sin(i)*8,14);X.fill();}}
 if(o.label){X.fillStyle='rgba(255,255,255,.9)';rr(-80,-170,160,60,10);X.fill();txt(o.label,0,-140,30,'#111','center',900);}
 X.strokeStyle='#ccd3da';X.lineWidth=6;X.beginPath();X.arc(0,-250,130,Math.PI*1.1,Math.PI*1.9);X.stroke();X.restore();}
function mitt(x,y,sc,rot=0,col='#2fe3cf',dirt=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle=col;X.beginPath();X.ellipse(0,0,80,60,0,0,7);X.fill();X.fillStyle=lighten(col,-.15);for(let i=0;i<16;i++){circ(-60+(i%8)*17,-20+Math.floor(i/8)*30,10);X.fill();}
 X.fillStyle='#1d2430';rr(-50,40,100,60,14);X.fill();if(dirt>0){const R=rnd(3);for(let i=0;i<30;i++){X.fillStyle=`rgba(110,85,60,${dirt})`;circ(-70+R()*140,-50+R()*100,3+R()*4);X.fill();}}X.restore();}
function microfiber(x,y,sc,rot=0,col='#2fe3cf'){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle=col;rr(-110,-80,220,160,24);X.fill();X.strokeStyle=lighten(col,-.2);X.lineWidth=4;for(let i=0;i<7;i++){X.beginPath();X.moveTo(-100,-66+i*22);X.quadraticCurveTo(0,-60+i*22,100,-66+i*22);X.stroke();}X.restore();}
function leatherSeat(x,y,sc,o={}){X.save();X.translate(x,y);X.scale(sc,sc);const col=o.col||'#7a4a2e';
 const g=X.createLinearGradient(-200,0,200,0);g.addColorStop(0,lighten(col,-.3));g.addColorStop(.5,lighten(col,.12));g.addColorStop(1,lighten(col,-.3));
 X.fillStyle=g;rr(-170,-640,300,560,90);X.fill();rr(-230,-120,420,200,70);X.fill();X.fillStyle=lighten(col,-.15);rr(-120,-780,200,140,50);X.fill();
 X.strokeStyle=lighten(col,-.35);X.lineWidth=5;for(let i=0;i<5;i++){X.beginPath();X.moveTo(-120,-560+i*90);X.lineTo(100,-560+i*90);X.stroke();}
 X.setLineDash([8,8]);X.strokeStyle='rgba(255,230,200,.35)';X.lineWidth=3;rr(-150,-620,260,520,80);X.stroke();X.setLineDash([]);
 X.fillStyle='rgba(255,255,255,.12)';rr(-140,-600,40,460,20);X.fill();
 if(o.cracks>0){X.strokeStyle=`rgba(40,20,10,${.8*o.cracks})`;X.lineWidth=3;const R=rnd(5);for(let i=0;i<14;i++){const x0=-180+R()*80,y0=-500+R()*380;X.beginPath();X.moveTo(x0,y0);for(let k=0;k<4;k++)X.lineTo(x0+R()*40,y0+(R()-.5)*30);X.stroke();}}
 if(o.salt>0){const R=rnd(8);for(let i=0;i<5;i++){X.strokeStyle=`rgba(245,245,238,${.8*o.salt})`;X.lineWidth=6;X.beginPath();X.ellipse(-60+R()*160,-60+R()*80,40+R()*40,14+R()*10,0,0,6.28);X.stroke();}}
 if(o.shine>0){X.fillStyle=`rgba(255,255,255,${.18*o.shine})`;rr(-140,-600,40,460,20);X.fill();}
 X.restore();}
function sunBig(x,y,r,t){glow(x,y,r*3.2,'rgba(255,230,150,A)',.7);X.fillStyle='#fff3c4';circ(x,y,r);X.fill();X.strokeStyle='rgba(255,230,150,.6)';X.lineWidth=6;for(let i=0;i<12;i++){const a=i/12*6.28+t*.2;X.beginPath();X.moveTo(x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3);X.lineTo(x+Math.cos(a)*r*1.8,y+Math.sin(a)*r*1.8);X.stroke();}}
function swirlHalo(cx,cy,rad,a,seed=3,n=160){if(a<=0)return;const R=rnd(seed);X.save();for(let i=0;i<n;i++){const r=30+R()*rad,a0=R()*6.28,l=.15+R()*.35;X.strokeStyle=`rgba(255,255,255,${(.25+R()*.55)*a*(1-r/rad*.6)})`;X.lineWidth=1.4+R()*1.2;X.beginPath();X.arc(cx,cy,r,a0,a0+l);X.stroke();}X.restore();}
function hoodPlane(hz,col='#1a1d24',sunX=700){const hg=X.createLinearGradient(0,hz,0,SB);hg.addColorStop(0,lighten(col,.35));hg.addColorStop(.3,col);hg.addColorStop(1,lighten(col,-.4));X.fillStyle=hg;X.beginPath();X.moveTo(SL,hz+40);X.quadraticCurveTo(540,hz-30,SR,hz+40);X.lineTo(SR,SB);X.lineTo(SL,SB);X.fill();}
function dayStreet(t,G){daySky(G);apartmentBlock(-200,G,440,700,51,t,true);apartmentBlock(720,G,480,760,53,t,true);pineTree(1000,G+30,300,t);X.fillStyle='#8a929c';X.fillRect(SL,G,SWD,SB-G);X.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<6;i++)X.fillRect(SL+i*260,G+200,140,12);}

function bucketCut(x,y,sc,o={}){X.save();X.translate(x,y);X.scale(sc,sc);const col=o.col||'#2f6fb5';
 X.fillStyle=lighten(col,-.35);X.beginPath();X.moveTo(-200,-480);X.lineTo(200,-480);X.lineTo(170,0);X.lineTo(-170,0);X.closePath();X.fill();
 X.save();X.beginPath();X.moveTo(-185,-460);X.lineTo(185,-460);X.lineTo(158,-14);X.lineTo(-158,-14);X.closePath();X.clip();
 const wc=o.dirty>0?lerpCol('#8fc4e6','#7a6448',o.dirty):'#8fc4e6';X.fillStyle=wc;X.fillRect(-200,-420,400,420);
 if(o.suds){X.fillStyle='#fff';for(let i=0;i<16;i++){circ(-180+i*24,-424-Math.sin(i)*10,20);X.fill();}}
 if(o.grit){const R=rnd(4);for(let i=0;i<o.grit;i++){const ph=o.settle?cl(((o.t||0)*.3+R())%1.2):R();const y=o.guard?lerp(-380,-30,ph):-380+R()*360;gritStones(-150+R()*300,-150+R()*300+1,y,1,i+2,0,1,1);}}
 if(o.guard){X.fillStyle='#22262e';X.fillRect(-170,-90,340,14);for(let i=0;i<10;i++)X.fillRect(-160+i*34,-90,10,60);X.fillStyle='rgba(122,98,70,.9)';X.fillRect(-160,-40,320,26);}
 X.restore();X.strokeStyle=lighten(col,.2);X.lineWidth=10;X.beginPath();X.moveTo(-200,-480);X.lineTo(-170,0);X.lineTo(170,0);X.lineTo(200,-480);X.stroke();
 if(o.label){label(o.label,0,-560,44,1,col,P.white);}X.restore();}
