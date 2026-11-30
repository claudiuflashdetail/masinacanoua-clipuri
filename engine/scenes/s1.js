// ================= SCENES =================
// 0 HOOK: car on salted winter road, spray
S.hook=(t,d)=>{
 bgGrad('#2c3a4f','#7b8da3');
 X.fillStyle='#c9d4df';X.beginPath();X.moveTo(SL,1300);for(let x=SL;x<=SR+60;x+=60)X.lineTo(x,1250-Math.sin(x*.006+1)*60);X.lineTo(SR,1400);X.lineTo(SL,1400);X.fill();
 const off=(t*300)%260;for(let i=-2;i<9;i++){const x=i*260-off+80;X.fillStyle='#4b5a6b';X.fillRect(x-8,1180,16,140);X.fillStyle='#e8eef4';X.beginPath();X.moveTo(x,1000);X.lineTo(x-75,1200);X.lineTo(x+75,1200);X.fill();X.beginPath();X.moveTo(x,930);X.lineTo(x-55,1080);X.lineTo(x+55,1080);X.fill();}
 X.fillStyle=P.snow;X.fillRect(SL,1300,SWD,90);
 X.fillStyle=P.road;X.fillRect(SL,1390,SWD,380);
 const R=rnd(5);X.fillStyle='rgba(240,240,235,.6)';for(let i=0;i<420;i++){const x=((R()*SWD)-t*1000)%SWD;circ(SL+(x+SWD)%SWD,1400+R()*360,1.5+R()*3.5);X.fill();}
 X.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<7;i++){const x=((i*260-t*1000)%1820+1820)%1820+SL-200;X.fillRect(x,1600,140,16);}
 X.fillStyle=P.snow;X.fillRect(SL,1770,SWD,SB-1770);
 X.fillStyle='#dfe7ef';for(let i=0;i<9;i++){const x=((i*230-t*1300)%2070+2070)%2070+SL-250;X.beginPath();X.ellipse(x,1790,140,40,0,0,7);X.fill();}
 const s=222,cx=28+Math.sin(t*2)*6,cy=1580;
 const dirt=cl(t/d*1.2);
 spray(cx+0.85*s-0.3*s,cy-6,s,t,-1,1.4,3);spray(cx+3.55*s-0.3*s,cy-6,s,t,-1,1.4,4);
 car(cx,cy,s,{spin:-t*14,dirt});
 const a=popA(t,d*.45);if(a>0){X.save();X.translate(860,1020);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
 snowfall(t,60,9,.7);
};
// 1 salt spreader truck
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
S.truck=(t,d)=>{
 bgGrad('#24324a','#5f7490');
 X.fillStyle=P.snow;X.fillRect(SL,1240,SWD,160);
 X.fillStyle=P.road;X.fillRect(SL,1400,SWD,380);X.fillStyle=P.snow;X.fillRect(SL,1780,SWD,SB-1780);
 const tx=lerp(1150,-560,t/d),s=135,ty=1660;
 // ice layer on road (to the left of spreader = untreated ... truck moves left so treated area is right)
 const sx=tx; // spinner x
 X.fillStyle='rgba(190,230,245,.85)';X.fillRect(SL,1410,Math.max(0,sx-SL),370);
 X.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<24;i++){if(SL+(i*137)%1500<sx-70)X.fillRect(SL+(i*137)%1500,1430+(i*53)%320,70,7);}
 // treated: wet dark + salt grains
 const R=rnd(21);for(let i=0;i<700;i++){const x=SL+R()*SWD,y=1410+R()*370;if(x>sx+20){X.fillStyle='rgba(245,245,240,.9)';circ(x,y,2+R()*3);X.fill();}}
 X.fillStyle='rgba(40,55,70,.35)';X.fillRect(Math.max(SL,sx+20),1410,SR-Math.max(SL,sx+20),370);
 // flying grains
 const R2=rnd(33);for(let i=0;i<90;i++){const ph=(t*2+R2())%1,ang=Math.PI*.5+(R2()-.5)*2.4,v=320*R2()+120;const px=sx+Math.cos(ang)*v*ph+50*ph,py=ty-80+Math.sin(ang)*v*ph*.4+300*ph*ph;X.fillStyle='#f6f6f2';circ(px,py,3.5);X.fill();}
 truck(tx,ty,s,t);
 snowfall(t,50,4,.6);
};
// 2 ice + salt -> brine
S.brine=(t,d)=>{
 bgGrad('#0f1a26','#1d2c3d');
 const cx=W/2,cy=1180;
 // surface
 X.fillStyle='#3b424c';X.fillRect(SL,cy+140,SWD,SB-cy-140);
 const m=eio(prog(t,d*.25,d*.85));
 // puddle
 const pw=lerp(330,500,m),ph=lerp(40,90,m);X.fillStyle=`rgba(120,190,220,${.25+.5*m})`;X.beginPath();X.ellipse(cx,cy+150,pw,ph,0,0,7);X.fill();
 X.fillStyle=`rgba(255,255,255,${.25*m})`;X.beginPath();X.ellipse(cx-pw*.3,cy+140,pw*.25,ph*.25,0,0,7);X.fill();
 // ice block shrinking
 const sz=lerp(400,40,m);if(sz>45){X.save();X.translate(cx,cy+140-sz/2);X.fillStyle='rgba(200,235,250,.92)';rr(-sz/2,-sz/2,sz,sz,sz*.12);X.fill();X.fillStyle='rgba(255,255,255,.6)';X.fillRect(-sz*.35,-sz*.38,sz*.2,sz*.5);X.strokeStyle='rgba(130,190,220,.9)';X.lineWidth=5;rr(-sz/2,-sz/2,sz,sz,sz*.12);X.stroke();X.restore();}
 // salt crystals falling
 const R=rnd(8);for(let i=0;i<22;i++){const st=R()*d*.4,x=cx+(R()-.5)*380;const f=prog(t,st,st+.7);const y=lerp(620,cy+140-sz-6+R()*10,eo(f));const sc=1-m*cl((t-st-.7)/1.5);if(t<st||sc<=0.05)continue;X.save();X.translate(x,y);X.rotate(R()*1.5);X.fillStyle=P.salt;X.strokeStyle='#bfc8d0';X.lineWidth=2;const q=26*sc;X.fillRect(-q/2,-q/2,q,q);X.strokeRect(-q/2,-q/2,q,q);X.restore();}
 // drops
 if(m>0.1){for(let i=0;i<6;i++){const ph=(t*1.5+i/6)%1;X.fillStyle='rgba(150,210,235,.8)';circ(cx-sz/2+((i*53)%Math.max(sz,1)),cy+140-sz+ph*sz,7);X.fill();}}
 // labels
 const la=popA(t,d*.05);if(la>0){X.save();X.globalAlpha=cl(la);label('GHEAȚĂ',cx-280,cy-400,46,1,'#1f3c55',P.ice);label('SARE',cx+280,cy-400,46,1,'#2e3440',P.salt);X.restore();}
 const lb=popA(t,d*.62);if(lb>0){X.save();X.translate(cx,cy+360);X.scale(lb,lb);label('SARAMURĂ',0,0,58,1,P.acc,P.ink);X.restore();
  X.save();X.globalAlpha=cl(lb);txt('H₂O + NaCl',cx,cy+470,50,'#9fb3c6','center',700);X.restore();}
};
// 3 spray into arches/sills/underbody
S.zones=(t,d)=>{
 bgGrad('#1b2533','#2b394b');
 X.fillStyle=P.road;X.fillRect(SL,1330,SWD,SB-1330);
 const R=rnd(2);X.fillStyle='rgba(240,240,235,.5)';for(let i=0;i<220;i++){const x=((R()*SWD)-t*700)%SWD;circ(SL+(x+SWD)%SWD,1340+R()*600,1.5+R()*2.5);X.fill();}
 const s=218,cx=40,cy=1335;
 // spray (behind body for arches)
 spray(cx+.62*s,cy-8,s,t,-1,1.3,5);spray(cx+3.32*s,cy-8,s,t,-1,1.3,6);
 car(cx,cy,s,{spin:-t*14,dirt:cl(t/d)});
 // zone highlights
 const zones=[{k:'z1',n:'ARIPI',x:cx+3.55*s,y:cy-.42*s,r:.48*s,ly:820},{k:'z2',n:'PRAGURI',x:cx+2.2*s,y:cy-.33*s,w:1.9*s,ly:1600},{k:'z3',n:'DEDESUBT',x:cx+2.2*s,y:cy-.15*s,w:4.4*s,ly:1760}];
 const at=[MARK.aripi??d*.55,MARK.praguri??d*.7,MARK.dedesubt??d*.85];
 zones.forEach((z,i)=>{const a=prog(t,at[i]-.05,at[i]+.25);if(a<=0)return;const pulse=.6+.4*Math.sin(t*8);
  X.save();X.globalAlpha=a;X.strokeStyle=P.red;X.lineWidth=8;X.setLineDash([18,12]);X.lineDashOffset=-t*40;
  if(z.r){circ(z.x,z.y,z.r*1.05);X.stroke();X.globalAlpha=a*.25*pulse;X.fillStyle=P.red;X.fill();}
  else{rr(z.x-z.w/2,z.y-28,z.w,56,28);X.stroke();X.globalAlpha=a*.25*pulse;X.fillStyle=P.red;X.fill();}
  X.restore();
  X.save();X.globalAlpha=a;X.strokeStyle='rgba(255,255,255,.7)';X.lineWidth=4;X.beginPath();X.moveTo(z.x,z.r?z.y-z.r:z.y+28);X.lineTo(z.x,z.ly+(z.ly<z.y?40:-40));X.stroke();X.restore();
  const b=popA(t,at[i]);X.save();X.translate(z.x>900?900:z.x,z.ly);X.scale(b,b);label(z.n,0,0,48,1,P.red,P.white);X.restore();});
};
// 4 battery / electrolyte
S.battery=(t,d)=>{
 bgGrad('#0e1620','#17222f');
 const y0=1380;
 // steel plate
 const g=X.createLinearGradient(0,y0,0,y0+260);g.addColorStop(0,'#9aa6b2');g.addColorStop(1,'#5d6874');X.fillStyle=g;X.fillRect(40,y0,1000,330);
 X.strokeStyle='rgba(255,255,255,.12)';X.lineWidth=2;for(let i=0;i<16;i++){X.beginPath();X.moveTo(80,y0+15*i+8);X.lineTo(1000,y0+15*i+8+Math.sin(i)*3);X.stroke();}
 txt('METAL',90,y0+280,40,'rgba(255,255,255,.55)','left',800);
 // droplet dome
 const da=eo(prog(t,0,.5));X.save();X.beginPath();X.ellipse(W/2,y0,460*da,320*da,0,Math.PI,0);X.closePath();X.fillStyle='rgba(80,170,210,.45)';X.fill();X.strokeStyle='rgba(170,225,245,.8)';X.lineWidth=4;X.stroke();X.clip();
 const R=rnd(44);for(let i=0;i<18;i++){const plus=i%2==0;const x=W/2+Math.sin(t*1.2+i*2.1)*360*R(),y=y0-50-Math.abs(Math.cos(t*.9+i))*200*R()-20;circ(x,y,36);X.fillStyle=plus?'#ffb347':'#7ad3ff';X.fill();txt(plus?'Na⁺':'Cl⁻',x,y+2,26,P.ink,'center',900);}X.restore();
 // electrons flowing in metal
 const ea=prog(t,d*.3,d*.45);if(ea>0){for(let i=0;i<24;i++){const ph=(t*.6+i/14)%1;const x=lerp(160,900,ph),y=y0+110+Math.sin(ph*12)*10;X.globalAlpha=ea;circ(x,y,22);X.fillStyle=P.yel;X.fill();txt('e⁻',x,y+1,22,P.ink,'center',900);X.globalAlpha=1;}
  X.save();X.globalAlpha=ea;X.strokeStyle=P.yel;X.lineWidth=6;X.beginPath();X.moveTo(780,y0+170);X.lineTo(880,y0+170);X.lineTo(860,y0+155);X.moveTo(880,y0+170);X.lineTo(860,y0+185);X.stroke();X.restore();}
 // battery icon
 const ba=popA(t,MARK.baterie??d*.7);if(ba>0){X.save();X.translate(W/2,720);X.scale(ba*1.25,ba*1.25);
  rr(-170,-90,320,180,26);X.fillStyle='#1e2a38';X.fill();X.lineWidth=10;X.strokeStyle=P.acc;X.stroke();rr(150,-35,30,70,8);X.fillStyle=P.acc;X.fill();
  const lvl=(t*1.5)%1;X.fillStyle=P.acc;for(let i=0;i<3;i++){if(lvl>i/3){rr(-145+i*95,-62,80,124,10);X.fill();}}
  txt('+',115,-125,56,P.yel,'center',900);txt('−',-135,-125,56,P.yel,'center',900);X.restore();}
 const la=popA(t,d*.15);X.save();X.globalAlpha=cl(la);label('APĂ SĂRATĂ',W/2,y0-380,46,1,'#1f3c55',P.ice);X.restore();
};
// 5 plain water vs salt water rust race
function plate(x,y,w,h,amt,seed){const g=X.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#a3aeb9');g.addColorStop(1,'#6c7783');rr(x,y,w,h,18);X.fillStyle=g;X.fill();
 X.save();rr(x,y,w,h,18);X.clip();const R=rnd(seed);for(let i=0;i<40;i++){const px=x+R()*w,py=y+R()*h,rad=(20+R()*70)*amt*(.4+R());if(rad<2)continue;const gg=X.createRadialGradient(px,py,0,px,py,rad);gg.addColorStop(0,P.rust3);gg.addColorStop(.5,P.rust);gg.addColorStop(1,'rgba(217,120,45,0)');X.fillStyle=gg;circ(px,py,rad);X.fill();}X.restore();}
S.race=(t,d)=>{
 bgGrad('#0f1720','#1a2531');
 const k=eio(prog(t,d*.15,d*.95));
 label('APĂ SIMPLĂ',290,640,44,1,'#24384c',P.ice);label('APĂ SĂRATĂ',790,640,44,1,P.red,P.white);
 plate(90,720,400,760,k*.35,3);plate(590,720,400,760,k*1.35,5);
 // droplets on plates
 [[290,820],[790,820]].forEach(([x,y],i)=>{X.fillStyle='rgba(120,200,235,.7)';X.beginPath();X.ellipse(x,y,70,30,0,0,7);X.fill();});
 // day counter
 const days=Math.round(k*30);label(`${days} zile`,W/2,1580,54,1,'#1e2a38',P.white,P.acc);
 // speed arrows
 const ar=popA(t,d*.55);if(ar>0){X.save();X.translate(W/2,1700);X.scale(ar,ar);label('MULT MAI REPEDE',0,0,44,1,P.rust2,P.ink);X.restore();}
};
// 6 stone chip
S.chip=(t,d)=>{
 bgGrad('#2b3a4e','#1a2433');
 // big car side, front half filling frame
 const cs=430,ox=-900,oy=1560;
 X.fillStyle=P.road;X.fillRect(SL,oy,SWD,SB-oy);
 car(ox,oy,cs,{col:'#3f7fc6',dark:'#24507f'});
 // stones flying from front-left toward door/sill
 const hits=[[560,1300,.2],[760,1180,.38],[640,1420,.55]];
 hits.forEach(([hx,hy,ht],i)=>{const tt=d*ht;const f=prog(t,tt-.35,tt);
  if(t<tt){if(f>0){const sx=lerp(1150,hx,f),sy=lerp(1800,hy,f),sc=lerp(1.2,2.2,f);X.save();X.translate(sx,sy);X.rotate(t*10);X.fillStyle='#8a8070';X.beginPath();X.moveTo(-18*sc,-10*sc);X.lineTo(5*sc,-20*sc);X.lineTo(22*sc,0);X.lineTo(8*sc,18*sc);X.lineTo(-16*sc,12*sc);X.fill();X.restore();}}
  else{const a=cl((t-tt)/.15);X.save();X.globalAlpha=a;X.fillStyle='#d5dae0';X.beginPath();for(let k=0;k<11;k++){const an=k/11*7,r=(k%2?14:24);X.lineTo(hx+Math.cos(an)*r,hy+Math.sin(an)*r*.8);}X.fill();X.fillStyle='#7d858e';circ(hx+2,hy+2,8);X.fill();
   const fl=prog(t,tt,tt+.3);if(fl<1){X.globalAlpha=1-fl;X.strokeStyle='#fff';X.lineWidth=5;circ(hx,hy,24+fl*80);X.stroke();}X.restore();}});
 // magnifier bubble
 const mg=popA(t,d*.62);if(mg>0){const mx=380,my=850,mr=230*mg;X.save();X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=5;X.beginPath();X.moveTo(760,1180);X.lineTo(mx+mr*.7,my+mr*.7);X.stroke();
  circ(mx,my,mr);X.save();X.clip();const g=X.createLinearGradient(mx-mr,my-mr,mx+mr,my+mr);g.addColorStop(0,'#4b8fd6');g.addColorStop(1,'#2a5f9c');X.fillStyle=g;X.fillRect(mx-mr,my-mr,mr*2,mr*2);
  X.fillStyle='#d5dae0';X.beginPath();for(let k=0;k<13;k++){const an=k/13*7,r=(k%2?70:110)*mg;X.lineTo(mx+Math.cos(an)*r,my+Math.sin(an)*r*.8);}X.fill();X.fillStyle='#9aa3ad';X.beginPath();for(let k=0;k<9;k++){const an=k/9*7,r=(k%2?35:55)*mg;X.lineTo(mx+Math.cos(an)*r,my+Math.sin(an)*r*.8);}X.fill();
  X.fillStyle='#6f7882';circ(mx+8,my+4,22*mg);X.fill();X.restore();X.lineWidth=12;X.strokeStyle=P.acc;circ(mx,my,mr);X.stroke();X.restore();
  X.save();X.globalAlpha=cl(mg);label('METAL LA VEDERE',mx,my+mr+60,42,1,P.acc,P.ink);X.restore();}
};
// 7 cross-section rust under paint
S.blister=(t,d)=>{
 bgGrad('#0f1720','#18222e');
 const L=[{n:'LAC',c:'rgba(200,230,255,.35)',h:60},{n:'CULOARE',c:P.paint,h:95},{n:'GRUND',c:'#8c949c',h:75},{n:'METAL',c:'#5c6670',h:330}];
 const x0=30,x1=1050,yTop=1000,gap0=465,gap1=615;
 const r=eio(prog(t,d*.25,d*.95)); // rust spread
 const spread=lerp(0,360,r),bulge=lerp(0,110,r);
 // rust region inside metal top
 // compute layer tops with bulge for paint layers
 function bump(x){const cxm=(gap0+gap1)/2;const dx=Math.abs(x-cxm);const R2=spread+65;if(dx>R2)return 0;return bulge*Math.cos(dx/R2*Math.PI/2)**2*((dx<65)?0.2:1);}
 let y=yTop;const tops=[];L.forEach(l=>{tops.push(y);y+=l.h;});
 // metal
 X.fillStyle=L[3].c;X.fillRect(x0,tops[3],x1-x0,L[3].h);X.strokeStyle='rgba(255,255,255,.08)';for(let i=0;i<10;i++){X.beginPath();X.moveTo(x0,tops[3]+20*i+10);X.lineTo(x1,tops[3]+20*i+10);X.stroke();}
 // rust under paint
 if(spread>2){const cxm=(gap0+gap1)/2;X.save();X.beginPath();X.moveTo(cxm-spread-65,tops[3]);for(let x=cxm-spread-65;x<=cxm+spread+65;x+=8)X.lineTo(x,tops[3]-bump(x));
  for(let x=cxm+spread+65;x>=cxm-spread-65;x-=8)X.lineTo(x,tops[3]+30*r*Math.cos((x-cxm)/(spread+65)*Math.PI/2)+6);X.closePath();X.fillStyle=P.rust;X.fill();
  const R=rnd(9);X.fillStyle=P.rust3;for(let i=0;i<60*r;i++){const px=cxm+(R()-.5)*2*(spread+50);circ(px,tops[3]-bump(px)*R()+R()*20,3+R()*6);X.fill();}X.restore();}
 // paint layers (with bulge, gap at chip)
 for(let i=2;i>=0;i--){const l=L[i];X.beginPath();
  // left part
  [[x0,gap0],[gap1,x1]].forEach(([a,b])=>{X.moveTo(a,tops[i]-bump(a));for(let x=a;x<=b;x+=6)X.lineTo(x,tops[i]-bump(x));for(let x=b;x>=a;x-=6)X.lineTo(x,tops[i]+l.h-bump(x));X.closePath();});
  X.fillStyle=l.c;X.fill();}
 // labels left
 const la=prog(t,0,.4);X.save();X.globalAlpha=la;[0,1,2,3].forEach(i=>{const yy=tops[i]+L[i].h/2;txt(L[i].n,x0+24,yy+(i==3?-80:0),38,i==1?'#fff':'#e7eef5','left',800);});X.restore();
 // brine drop falling into chip
 const df=prog(t,d*.05,d*.25);if(df<1){X.fillStyle='rgba(110,200,235,.9)';const yy=lerp(600,tops[3]-10,eo(df));X.beginPath();X.moveTo((gap0+gap1)/2,yy-50);X.quadraticCurveTo((gap0+gap1)/2+45,yy,(gap0+gap1)/2,yy+30);X.quadraticCurveTo((gap0+gap1)/2-45,yy,(gap0+gap1)/2,yy-50);X.fill();}
 else{X.fillStyle='rgba(110,200,235,.55)';X.fillRect(gap0+4,tops[0]+30,gap1-gap0-8,tops[3]-tops[0]-30);}
 // arrows of spread
 if(r>.15){X.save();X.globalAlpha=cl((r-.15)*3);X.strokeStyle=P.rust2;X.lineWidth=8;X.lineCap='round';const cxm=(gap0+gap1)/2;[[-1],[1]].forEach(([s])=>{const xa=cxm+s*(80),xb=cxm+s*(spread+40);X.beginPath();X.moveTo(xa,tops[3]+60);X.lineTo(xb,tops[3]+60);X.lineTo(xb-s*22,tops[3]+44);X.moveTo(xb,tops[3]+60);X.lineTo(xb-s*22,tops[3]+76);X.stroke();});X.restore();}
 const ba=popA(t,MARK.umfla??d*.7);if(ba>0){X.save();X.translate(W/2,740);X.scale(ba,ba);label('VOPSEAUA SE UMFLĂ',0,0,46,1,P.rust2,P.ink);X.restore();}
};
// 8 underbody brake lines & exhaust
S.under=(t,d)=>{
 bgGrad('#1a222c','#0f141a');
 const cx=W/2;
 // chassis silhouette from below
 X.fillStyle='#2a323c';rr(cx-300,560,600,1280,140);X.fill();X.strokeStyle='#3c4652';X.lineWidth=6;X.stroke();
 // wheels
 [[cx-330,760],[cx+330,760],[cx-330,1620],[cx+330,1620]].forEach(([x,y])=>{X.fillStyle='#111';rr(x-55,y-110,110,220,30);X.fill();});
 // exhaust
 X.strokeStyle='#8d949c';X.lineWidth=34;X.lineCap='round';X.beginPath();X.moveTo(cx+60,700);X.lineTo(cx+60,1500);X.lineTo(cx+140,1760);X.stroke();X.fillStyle='#7d848c';rr(cx+10,1300,100,240,40);X.fill();
 // brake lines
 X.strokeStyle='#c98a4a';X.lineWidth=10;X.beginPath();X.moveTo(cx-120,700);X.lineTo(cx-120,1600);X.lineTo(cx-280,1620);X.moveTo(cx-120,760);X.lineTo(cx-280,760);X.stroke();
 X.strokeStyle='#c98a4a';X.lineWidth=10;X.beginPath();X.moveTo(cx-150,700);X.lineTo(cx-150,1560);X.lineTo(cx+280,1600);X.moveTo(cx-150,740);X.lineTo(cx+280,740);X.stroke();
 // rust spots growing
 const r=eio(prog(t,MARK.sarea_ataca??d*.4,d));const R=rnd(17);
 for(let i=0;i<26;i++){const onEx=i%2==0;const y=700+R()*900,x=onEx?cx+60+(R()-.5)*20:cx-135+(R()-.5)*30;const rad=(10+R()*22)*r;if(rad<1)continue;const gg=X.createRadialGradient(x,y,0,x,y,rad);gg.addColorStop(0,P.rust3);gg.addColorStop(.6,P.rust);gg.addColorStop(1,'rgba(181,84,28,0)');X.fillStyle=gg;circ(x,y,rad);X.fill();}
 const a1=popA(t,MARK.frana??d*.65);if(a1>0){X.save();X.translate(cx-240,1150);X.scale(a1,a1);label('FRÂNĂ',0,0,46,1,P.red,P.white);X.restore();}
 const a2=popA(t,MARK.esapament??d*.82);if(a2>0){X.save();X.translate(cx+250,1100);X.scale(a2,a2);label('EȘAPAMENT',0,0,46,1,P.red,P.white);X.restore();}
 // warning triangle
 const wa=popA(t,d*.1);if(wa>0&&t<(MARK.sarea_ataca??d*.4)+.3){X.save();X.translate(cx,1150);X.scale(wa,wa);X.globalAlpha=cl(1-prog(t,(MARK.sarea_ataca??d*.4),(MARK.sarea_ataca??d*.4)+.3));X.beginPath();X.moveTo(0,-110);X.lineTo(120,100);X.lineTo(-120,100);X.closePath();X.fillStyle=P.yel;X.fill();txt('!',0,30,130,P.ink,'center',900);X.restore();}
};
// 9 stat card
S.stat=(t,d)=>{
 bgGrad('#0f1720','#141d27');
 // flag stripes subtle
 X.save();X.globalAlpha=.08;for(let i=0;i<13;i++){X.fillStyle=i%2?'#fff':'#e03c3c';X.fillRect(SL,520+i*70,SWD,70);}X.restore();
 const cnt=eo(prog(t,d*.3,d*.75));
 X.save();X.translate(W/2,960);const sc=popA(t,.1);X.scale(sc,sc);
 rr(-420,-260,840,520,40);X.fillStyle='#1b2633';X.fill();X.lineWidth=6;X.strokeStyle=P.acc;X.stroke();
 txt('🇺🇸',0,-170,80,'#fff');
 txt(`${(3*cnt).toFixed(1).replace('.',',')} MILIARDE $`,0,-30,92,P.acc,'center',900);
 txt('PE AN, DOAR PE RUGINĂ',0,70,44,'#fff','center',800);
 txt('CAUZATĂ DE SAREA DE PE DRUM',0,130,36,'#9fb3c6','center',700);
 X.restore();
 const sa=popA(t,d*.65);if(sa>0){X.save();X.translate(W/2,1340);X.scale(sa,sa);rr(-330,-60,660,120,22);X.fillStyle='#fff';X.fill();X.fillStyle=P.acc;X.fillRect(-330,-60,14,120);txt('Sursa: AAA · studiu 2017',8,-8,36,P.ink,'center',800);txt('~490 $ / reparație',8,34,30,'#55606b','center',700);X.restore();}
};
// 10 heated garage
S.garage=(t,d)=>{
 // outside
 bgGrad('#1d2a3c','#3c4f66');snowfall(t,50,3,.6);
 // garage
 X.fillStyle='#3a2e28';X.beginPath();X.moveTo(70,760);X.lineTo(W/2,520);X.lineTo(W-70,760);X.lineTo(W-70,1560);X.lineTo(70,1560);X.closePath();X.fill();
 const warm=eio(prog(t,d*.3,d*.8));
 const gi=X.createLinearGradient(0,800,0,1520);gi.addColorStop(0,`rgba(255,170,80,${.25+.35*warm})`);gi.addColorStop(1,`rgba(255,120,40,${.1+.25*warm})`);X.fillStyle='#211a17';X.fillRect(120,800,W-240,720);X.fillStyle=gi;X.fillRect(120,800,W-240,720);
 // heater waves
 X.save();X.globalAlpha=warm*.6;X.strokeStyle='#ffb36b';X.lineWidth=5;for(let i=0;i<3;i++){X.beginPath();for(let y=0;y<200;y+=5)X.lineTo(200+i*30+Math.sin(y*.06+t*5)*8,1000+y);X.stroke();}X.restore();
 X.fillStyle='#55606b';X.fillRect(120,1520,W-240,40);
 // car rolling in
 const cx=lerp(-1100,170,eo(prog(t,0,d*.25))),s=160;
 car(cx,1515,s,{dirt:1,spin:-(cx/ s)/0.33});
 // drips
 if(cx>100){for(let i=0;i<8;i++){const ph=(t*1.2+i/8)%1;X.fillStyle='rgba(225,230,235,.85)';circ(cx+(.5+i*.5)*s,1460+ph*55,6);X.fill();}}
 // thermometer
 const temp=Math.round(lerp(-5,20,warm));X.save();X.translate(900,600);X.fillStyle='#fff';rr(-28,-160,56,260,28);X.fill();circ(0,110,48);X.fill();
 X.fillStyle=temp>0?P.red:'#6bb8ff';const hh=lerp(30,220,(temp+5)/25);rr(-14,90-hh,28,hh,14);X.fill();circ(0,110,34);X.fill();X.restore();
 label(`${temp>0?'+':''}${temp}°C`,900,800,44,1,temp>0?P.red:'#2f5d8a',P.white);
 // rust speed gauge
 const ga=popA(t,MARK.mai_repede??d*.75);if(ga>0){X.save();X.translate(W/2,1720);X.scale(ga,ga);label('RUGINA ACCELEREAZĂ',0,0,46,1,P.rust2,P.ink);X.restore();}
};
// 11 self-wash underbody
S.wash=(t,d)=>{
 bgGrad('#1e2a38','#2d3c4f');
 X.fillStyle='#4c5966';X.fillRect(SL,640,SWD,60);X.fillStyle='#2b3440';X.fillRect(SL,1500,SWD,SB-1500);
 X.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<9;i++)X.fillRect(SL+i*200,700,6,800);
 X.fillStyle='#f0a13a';rr(60,740,300,90,16);X.fill();txt('SPĂLĂTORIE',210,787,38,P.ink,'center',900);
 const s=222,cx=28,cy=1500;
 const clean=eio(prog(t,d*.25,d*.95));
 car(cx,cy,s,{dirt:1-clean,spin:0});
 const targets=[[cx+3.55*s,cy-.5*s],[cx+2.2*s,cy-.3*s],[cx+.85*s,cy-.5*s]];
 const seg=cl((t-d*.1)/(d*.85))*3;const ti=Math.min(2,Math.floor(seg));
 const tg=targets[ti];const nx=tg[0]+40+Math.sin(t*6)*12,ny=cy+170;
 // jet first (behind wand)
 X.save();X.strokeStyle='rgba(200,235,255,.9)';X.lineWidth=12;X.beginPath();X.moveTo(nx,ny);X.lineTo(tg[0],tg[1]);X.stroke();
 const R=rnd(4);for(let i=0;i<50;i++){const ph=(t*3+R())%1;X.fillStyle=`rgba(210,240,255,${1-ph})`;circ(tg[0]+(R()-.5)*160*ph,tg[1]+(R()-.2)*160*ph,4+R()*6);X.fill();}X.restore();
 // wand from bottom-right
 X.strokeStyle='#cfd5db';X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(nx,ny);X.lineTo(nx+300,ny+190);X.stroke();
 X.fillStyle='#e8892b';X.save();X.translate(nx+300,ny+190);X.rotate(.56);rr(-20,-35,150,70,18);X.fill();X.restore();
 X.fillStyle='#f2c7a5';circ(nx+330,ny+215,34);X.fill();
 X.fillStyle=`rgba(150,130,100,${.55*(1-clean)+.15})`;X.beginPath();X.ellipse(tg[0],cy+20,200,26,0,0,7);X.fill();
 const ca=popA(t,d*.82);if(ca>0){check(900,960,80*ca,1);}
 const la=popA(t,MARK.dedesubtul2??d*.45);if(la>0){X.save();X.translate(W/2,1760);X.scale(la,la);label('DEDESUBT + ARIPI',0,0,52,1,P.acc,P.ink);X.restore();}
};
// 12 +3°C & wipe door seals
S.seals=(t,d)=>{
 bgGrad('#17212c','#223042');
 const ta=popA(t,.05);X.save();X.translate(W/2,660);X.scale(ta,ta);rr(-230,-90,460,180,40);X.fillStyle='#1e2a38';X.fill();X.lineWidth=6;X.strokeStyle=P.grn;X.stroke();txt('🌡 +3°C',-10,4,74,'#fff','center',900);X.restore();
 if(ta>0)check(W/2+250,580,46*cl(popA(t,.4)));
 // big car front half: door contour = seal line
 const cs=430,ox=-680,oy=1600;X.fillStyle=P.road;X.fillRect(SL,oy,SWD,SB-oy);
 car(ox,oy,cs,{});
 // door gap path (front door) in screen coords
 const pts=[[2.0,-0.98],[2.0,-0.36],[3.02,-0.36],[3.12,-0.6],[3.08,-0.96],[2.0,-0.98]].map(([x,y])=>[ox+x*cs,oy+y*cs]);
 const segs=[];let tot=0;for(let i=0;i<pts.length-1;i++){const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);segs.push(l);tot+=l;}
 function at(p){for(let i=0;i<segs.length;i++){if(p<=segs[i]){const f=p/segs[i];return[lerp(pts[i][0],pts[i+1][0],f),lerp(pts[i][1],pts[i+1][1],f)];}p-=segs[i];}return pts[pts.length-1];}
 X.save();X.strokeStyle='#14181d';X.lineWidth=16;X.lineJoin='round';X.beginPath();pts.forEach(([x,y],i)=>i?X.lineTo(x,y):X.moveTo(x,y));X.stroke();X.restore();
 const wf=eio(prog(t,d*.3,d*.95)),pos=wf*tot;
 const R=rnd(6);for(let i=0;i<120;i++){const p=R()*tot;if(p<pos)continue;const[x,y]=at(p);X.fillStyle='rgba(230,245,255,.95)';circ(x+(R()-.5)*22,y+(R()-.5)*22,3+R()*5);X.fill();}
 X.save();X.strokeStyle=P.acc;X.lineWidth=8;X.beginPath();for(let p=0;p<=pos;p+=8){const[x,y]=at(p);p?X.lineTo(x,y):X.moveTo(x,y);}X.stroke();X.restore();
 if(wf>0&&wf<1){const[x,y]=at(pos);X.save();X.translate(x,y);X.rotate(Math.sin(t*10)*.15);X.fillStyle='#8a96a3';rr(-85,-60,170,120,24);X.fill();X.fillStyle='#9fabb8';for(let i=0;i<5;i++){X.fillRect(-72+i*32,-54,9,108);}X.fillStyle='#f2c7a5';rr(-30,-100,95,64,28);X.fill();X.restore();}
 const la=popA(t,MARK.garnituri??d*.55);if(la>0){X.save();X.translate(W/2,1760);X.scale(la,la);label('GARNITURILE UȘILOR',0,0,50,1,P.acc,P.ink);X.restore();}
};
