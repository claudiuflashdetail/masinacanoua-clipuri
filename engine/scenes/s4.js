// VIDEO 4 — geamuri aburite
S.fogHook=(t,d)=>{
 const fog=eio(prog(t,0,d*.8));
 pov(t,fog,{seed:4});
 // breath puffs from below
 for(let i=0;i<3;i++){const ph=(t*.7+i/3)%1;X.save();X.globalAlpha=(1-ph)*.6;X.fillStyle='#fff';X.beginPath();X.ellipse(620+ph*80,1500-ph*300,60+ph*90,40+ph*50,0,0,7);X.fill();X.restore();}
 const a=popA(t,d*.5);if(a>0){X.save();X.translate(860,420);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
function personSide(x,y,sc){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#2f3d52';rr(-110,-40,220,330,70);X.fill();X.fillStyle='#f2c7a5';circ(0,-130,90);X.fill();X.fillStyle='#3a2b22';X.beginPath();X.arc(0,-150,92,Math.PI*1.05,Math.PI*1.95);X.fill();X.restore();}
S.sources=(t,d)=>{
 bgGrad('#141c26','#1d2835');
 // cabin cross-section
 X.fillStyle='#232b35';X.beginPath();X.moveTo(60,1700);X.lineTo(60,980);X.quadraticCurveTo(200,700,520,660);X.lineTo(1020,660);X.lineTo(1020,1700);X.closePath();X.fill();
 // windshield (left, slanted) fogging
 X.save();X.strokeStyle='rgba(225,232,238,.9)';X.lineWidth=30;X.beginPath();X.moveTo(80,990);X.quadraticCurveTo(210,720,520,680);X.stroke();X.restore();
 personSide(620,1150,1.2);
 // seat
 X.fillStyle='#39434e';rr(700,1000,140,560,40);X.fill();rr(420,1420,420,140,40);X.fill();
 // floor mat with puddle
 X.fillStyle='#14181d';rr(160,1600,560,60,14);X.fill();X.fillStyle='rgba(120,190,230,.7)';X.beginPath();X.ellipse(420,1600,220,18,0,0,7);X.fill();
 const marks=[MARK.respiratie??d*.2,MARK.haine??d*.5,MARK.covorase??d*.75];
 // H2O particles rising from sources toward windshield
 const src=[[520,1010],[620,1250],[420,1590]];
 src.forEach((p,i)=>{if(t<marks[i]-.1)return;for(let k=0;k<6;k++){const ph=((t-marks[i])*.5+k/6)%1;const x=lerp(p[0],230+k*30,ph),y=lerp(p[1],820+k*20,ph);X.save();X.globalAlpha=(1-ph*.6);circ(x,y,26);X.fillStyle='#7ad3ff';X.fill();txt('H₂O',x,y+1,16,P.ink,'center',900);X.restore();}});
 // breath
 if(t>marks[0]){const ph=(t*.8)%1;X.save();X.globalAlpha=(1-ph)*.7;X.fillStyle='#fff';X.beginPath();X.ellipse(500-ph*120,1010-ph*60,40+ph*60,25+ph*30,0,0,7);X.fill();X.restore();}
 // wet jacket drips
 if(t>marks[1]){for(let k=0;k<4;k++){const ph=(t*1.3+k/4)%1;X.fillStyle='rgba(120,190,230,.9)';circ(540+k*40,1450+ph*140,7);X.fill();}}
 const L=[['RESPIRAȚIE',300,560],['HAINE UDE',860,880],['COVORAȘE UDE',420,1700]];
 L.forEach((l,i)=>{const a=popA(t,marks[i]);if(a>0){X.save();X.translate(l[1],l[2]);X.scale(a,a);label(l[0],0,0,42,1,'#1f3c55',P.ice);X.restore();}});
};
S.condense=(t,d)=>{
 bgGrad('#0f1720','#18222e');
 // glass vertical in middle
 const gx=W/2;X.fillStyle='rgba(160,200,230,.35)';X.fillRect(gx-30,560,60,1160);X.strokeStyle='rgba(200,230,250,.8)';X.lineWidth=4;X.strokeRect(gx-30,560,60,1160);
 // left warm inside, right cold outside
 X.fillStyle='rgba(255,140,80,.08)';X.fillRect(0,560,gx-30,1160);X.fillStyle='rgba(90,160,255,.08)';X.fillRect(gx+30,560,W,1160);
 label('ÎNĂUNTRU +20°C',260,640,36,1,P.red,P.white);label('AFARĂ −5°C',820,640,36,1,'#2f5d8a',P.white);
 snowfall(t,25,6,.4);
 // vapour molecules moving to glass, sticking as drops
 const R=rnd(13);const grow=eo(prog(t,d*.2,d));
 for(let i=0;i<26;i++){const y=700+R()*980,sp=.25+R()*.3,ph=((t*sp)+R())%1;const x=lerp(40,gx-40,ph);X.save();X.globalAlpha=1-ph*.3;circ(x,y,14);X.fillStyle='#7ad3ff';X.fill();X.restore();}
 const R2=rnd(21);for(let i=0;i<40;i++){const y=600+R2()*1100,r=(4+R2()*14)*grow;if(r<1)continue;X.fillStyle='rgba(190,230,250,.95)';X.beginPath();X.ellipse(gx-30-r*.6,y,r*.7,r,0,0,7);X.fill();X.fillStyle='rgba(255,255,255,.8)';circ(gx-30-r*.8,y-r*.4,r*.25);X.fill();}
 const a=popA(t,MARK.condenseaza??d*.6);if(a>0){X.save();X.translate(W/2,1700);X.scale(a,a);label('CONDENS',0,0,52,1,P.acc,P.ink);X.restore();}
};
S.acOn=(t,d)=>{
 bgGrad('#121a22','#0c1116');
 const on=t>d*.3;
 X.save();X.translate(0,0);climatePanel(W/2,1120,1.3,{ac:on,defrost:false,recirc:false,temp:.5});X.restore();
 if(on){const p=prog(t,d*.3,d*.5);X.save();X.globalAlpha=1-p;X.strokeStyle=P.acc;X.lineWidth=8;circ(W/2-325,1120,90+p*120);X.stroke();X.restore();}
 // finger
 const f=eo(prog(t,0,d*.3));X.fillStyle='rgba(255,255,255,.9)';circ(lerp(W/2,W/2-325,f),lerp(1600,1150,f),36);X.fill();
 const a=popA(t,MARK.iarna??d*.6);if(a>0){X.save();X.translate(W/2,1550);X.scale(a,a);label('❄ CHIAR ȘI IARNA',0,0,52,1,P.acc,P.ink);X.restore();}
 snowfall(t,25,2,.35);
};
S.hvac=(t,d)=>{
 bgGrad('#0f1720','#18222e');
 // duct
 const y=1120;rr(40,y-170,1000,340,60);X.fillStyle='#1c2531';X.fill();X.lineWidth=5;X.strokeStyle='#33404f';X.stroke();
 // evaporator
 const ex=390,hx=700;X.fillStyle='#2f6fa8';rr(ex-50,y-160,100,320,16);X.fill();X.strokeStyle='#8fd0ff';X.lineWidth=4;for(let i=0;i<8;i++){X.beginPath();X.moveTo(ex-50,y-140+i*40);X.lineTo(ex+50,y-140+i*40);X.stroke();}
 X.fillStyle='#a63b2e';rr(hx-50,y-160,100,320,16);X.fill();X.strokeStyle='#ffb08a';for(let i=0;i<8;i++){X.beginPath();X.moveTo(hx-50,y-140+i*40);X.lineTo(hx+50,y-140+i*40);X.stroke();}
 label('RĂCIRE (AC)',ex,y-240,34,1,'#2f5d8a',P.white);label('ÎNCĂLZIRE',hx,y-240,34,1,'#a63b2e',P.white);
 // air particles: wet (with H2O drops) before evaporator, dry after
 for(let i=0;i<24;i++){const ph=((t*.35)+i/24)%1;const x=lerp(60,1020,ph),yy=y-120+((i*37)%240);
  if(x<ex){circ(x,yy,10);X.fillStyle='#cfd8e2';X.fill();circ(x+14,yy-10,8);X.fillStyle='#7ad3ff';X.fill();}
  else if(x<hx){circ(x,yy,10);X.fillStyle='#cfd8e2';X.fill();}
  else{circ(x,yy,10);X.fillStyle='#ffb36b';X.fill();}}
 // drain drips
 for(let k=0;k<3;k++){const ph=(t*1.2+k/3)%1;X.fillStyle='#7ad3ff';circ(ex,y+180+ph*220,10);X.fill();}
 txt('APA IESE AFARĂ',ex,y+460,32,'#7ad3ff','center',800);
 // windshield target at right
 label('AER UMED',180,y+260,36,1,'#24384c',P.ice);label('AER USCAT + CALD',830,y+260,36,1,P.rust2,P.ink);
};
S.settings=(t,d)=>{
 bgGrad('#121a22','#0c1116');
 const s1=t>(MARK.parbriz??d*.1),s2=t>(MARK.cald??d*.3),s3=t>(MARK.recirc??d*.55);
 climatePanel(W/2,1000,1.3,{ac:true,defrost:s1,recirc:false,temp:s2?eo(prog(t,MARK.cald??d*.3,(MARK.cald??d*.3)+.5))*.9+.5*0:0.3});
 if(s3){slash(W/2+117,1000,95,cl(popA(t,MARK.recirc??d*.55)));}
 // outside air arrows entering
 if(s3){for(let i=0;i<4;i++){const ph=(t*.8+i/4)%1;X.save();X.globalAlpha=1-ph;X.strokeStyle='#bfe6f5';X.lineWidth=10;X.lineCap='round';const x=lerp(1100,700,ph),y=1450+i*40;X.beginPath();X.moveTo(x,y);X.lineTo(x-80,y);X.lineTo(x-55,y-22);X.moveTo(x-80,y);X.lineTo(x-55,y+22);X.stroke();X.restore();}
  const a=popA(t,(MARK.recirc??d*.55)+.6);if(a>0){X.save();X.translate(W/2,1700);X.scale(a,a);label('AER USCAT DE AFARĂ',0,0,46,1,P.acc,P.ink);X.restore();}}
 // numbered steps
 const steps=[['1 · PE PARBRIZ'],['2 · LA CALD'],['3 · FĂRĂ RECIRCULARE']];
 const cur=s3?2:s2?1:s1?0:-1;if(cur>=0)label(steps[cur][0],W/2,640,46,1,'#1e2a38',P.white,P.acc);
};
S.wipe=(t,d)=>{
 const f=eio(prog(t,d*.15,d*.95));
 pov(t,0,{snow:true,after:()=>{
  // greasy film with smudges, cleaned where towel passed (left to right in rows)
  const R=rnd(8);for(let i=0;i<70;i++){const x=R()*W,y=540+R()*740;const cleaned=(x/W*.5+(y-540)/740*.5)<f;if(cleaned)continue;X.fillStyle='rgba(200,190,170,.16)';X.beginPath();X.ellipse(x,y,60+R()*90,6+R()*6,R()*.6-.3,0,7);X.fill();}
  X.fillStyle=`rgba(190,180,160,${.18*(1-f)})`;X.fillRect(0,520,W,780);
 }});
 // towel
 if(f<1){const tt=t*2.2;const x=lerp(150,930,(Math.sin(tt)+1)/2),y=lerp(620,1200,f);X.save();X.translate(x,y);X.rotate(Math.sin(tt)*.2);X.fillStyle='#8a96a3';rr(-110,-80,220,160,28);X.fill();X.fillStyle='#9fabb8';for(let i=0;i<6;i++)X.fillRect(-96+i*36,-72,10,144);X.restore();hand(x+40,y+120,1.1,0);}
 const a=popA(t,MARK.interior??d*.55);if(a>0){X.save();X.translate(W/2,430);X.scale(a,a);label('PE INTERIOR',0,0,48,1,P.acc,P.ink);X.restore();}
};
S.film=(t,d)=>{
 bgGrad('#0f1720','#18222e');
 const fy=760,fh=900;
 [[60,'MURDAR',true],[570,'CURAT',false]].forEach(([x,n,dirty],k)=>{
  rr(x,fy,450,fh,30);const g=X.createLinearGradient(0,fy,0,fy+fh);g.addColorStop(0,'#5d84a6');g.addColorStop(1,'#3d6385');X.fillStyle=g;X.fill();
  X.save();rr(x,fy,450,fh,30);X.clip();
  if(dirty){const R=rnd(5);for(let i=0;i<30;i++){X.fillStyle='rgba(200,190,170,.35)';X.beginPath();X.ellipse(x+R()*450,fy+R()*fh,30+R()*50,8+R()*10,R()*3,0,7);X.fill();}}
  const grow=eo(prog(t,d*.1,d*.85))*(dirty?1:.3);const R=rnd(30+k);const nd=dirty?160:50;
  for(let i=0;i<nd;i++){const r=(3+R()*9)*grow;if(r<.8)continue;const px=x+R()*450,py=fy+R()*fh;X.fillStyle='rgba(230,240,248,.9)';circ(px,py,r);X.fill();}
  X.fillStyle=`rgba(230,238,245,${(dirty?.6:.12)*grow})`;X.fillRect(x,fy,450,fh);X.restore();
  label(n,x+225,fy-60,44,1,dirty?P.red:P.grn,dirty?P.white:P.ink);
  const tm=Math.round(dirty?lerp(0,5,prog(t,d*.1,d*.85))*10/10:lerp(0,20,prog(t,d*.1,d*.85)));
 });
 const a=popA(t,MARK.repede??d*.7);if(a>0){X.save();X.translate(285,fy+fh+80);X.scale(a,a);label('ABUR MAI REPEDE',0,0,40,1,P.red,P.white);X.restore();}
};
S.mats=(t,d)=>{
 bgGrad('#141c26','#1d2835');
 // open car door footwell view
 X.fillStyle='#232b35';rr(80,700,920,1000,60);X.fill();
 X.fillStyle='#39434e';rr(500,760,420,520,40);X.fill(); // seat
 X.fillStyle='#1a1f26';rr(120,1300,800,300,30);X.fill(); // floor
 const f=eio(prog(t,d*.2,d*.75));
 const mx=lerp(200,1200,f),my=lerp(1360,1100,f);
 X.save();X.translate(mx,my);X.rotate(-f*.4);X.fillStyle='#0e1114';rr(0,0,520,200,26);X.fill();X.strokeStyle='#2a3038';X.lineWidth=6;for(let i=0;i<6;i++){X.beginPath();X.moveTo(40+i*80,20);X.lineTo(40+i*80,180);X.stroke();}
 X.fillStyle='rgba(120,190,230,.75)';X.beginPath();X.ellipse(260,100,180,50,0,0,7);X.fill();X.restore();
 for(let k=0;k<5;k++){const ph=(t*1.4+k/5)%1;X.fillStyle='rgba(120,190,230,.9)';circ(mx+80+k*90,my+200+ph*160,8);X.fill();}
 if(f>0.05&&f<1)hand(mx+40,my-40,1.1,.4);
 // moon
 const a=popA(t,MARK.noapte??d*.6);if(a>0){X.save();X.translate(820,520);X.scale(a,a);X.fillStyle='#ffe9a8';circ(0,0,70);X.fill();X.fillStyle='#141c26';circ(30,-20,62);X.fill();X.restore();X.save();X.translate(W/2,1700);X.scale(a,a);label('PESTE NOAPTE',0,0,48,1,P.acc,P.ink);X.restore();}
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{
 X.save();rr(-330,-120,660,260,24);const g=X.createLinearGradient(0,-120,0,140);g.addColorStop(0,'#bcd9ee');g.addColorStop(1,'#8fb7d6');X.fillStyle=g;X.fill();
 // crack
 X.strokeStyle='#fff';X.lineWidth=5;X.beginPath();X.moveTo(-40,-120);X.lineTo(10,-40);X.lineTo(-20,20);X.lineTo(40,90);X.moveTo(10,-40);X.lineTo(90,-10);X.stroke();
 // kettle
 X.fillStyle='#d8dde4';X.save();X.translate(-200,-10);rr(-60,-50,120,110,30);X.fill();X.fillRect(55,-30,60,16);X.restore();
 X.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<3;i++){X.beginPath();X.ellipse(-80+i*20,-70-((t*40+i*20)%60),14,22,0,0,7);X.fill();}
 txt('APĂ FIERBINTE?',150,80,40,P.ink,'center',900);X.restore();
};
