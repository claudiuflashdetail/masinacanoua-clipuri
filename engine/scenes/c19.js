// CLIP 19 — scaune de piele la frig
function cabinBg(t,fog){ // interior view from rear seat toward front: windshield, dash, wheel, door panel
 bgGrad('#1a1612','#0f0c0a');
 const wg=X.createLinearGradient(0,ST,0,900);wg.addColorStop(0,'#0c1530');wg.addColorStop(1,'#33496f');X.fillStyle=wg;X.beginPath();X.moveTo(60,ST);X.lineTo(1020,ST);X.lineTo(1080,900);X.lineTo(0,900);X.fill();
 X.save();X.beginPath();X.moveTo(60,ST);X.lineTo(1020,ST);X.lineTo(1080,900);X.lineTo(0,900);X.clip();apartmentBlock(80,900,300,420,71,t,true);apartmentBlock(640,900,320,460,73,t,true);X.fillStyle='#e7eef5';X.fillRect(0,860,1080,60);if(fog>0){X.fillStyle=`rgba(225,232,238,${.85*fog})`;X.fillRect(0,ST,1080,900);}X.restore();
 X.fillStyle='#120e0b';X.beginPath();X.moveTo(SL,ST);X.lineTo(60,ST);X.lineTo(0,900);X.lineTo(SL,900);X.fill();X.beginPath();X.moveTo(SR,ST);X.lineTo(1020,ST);X.lineTo(1080,900);X.lineTo(SR,900);X.fill();
 const dg=X.createLinearGradient(0,880,0,1100);dg.addColorStop(0,'#2b241e');dg.addColorStop(1,'#16110d');X.fillStyle=dg;X.beginPath();X.moveTo(SL,880);X.quadraticCurveTo(540,840,SR,880);X.lineTo(SR,1100);X.lineTo(SL,1100);X.fill();
 X.fillStyle='#0b0e11';rr(380,930,320,26,10);X.fill();glow(540,1000,160,'rgba(90,169,255,A)',.25);X.fillStyle='#123049';rr(450,960,180,90,12);X.fill();
 X.strokeStyle='#0b0908';X.lineWidth=36;X.beginPath();X.ellipse(250,1080,170,110,0,Math.PI,0);X.stroke();
 X.fillStyle='#2a221c';X.fillRect(SL,1100,SWD,SB-1100);X.fillStyle='#1d1814';rr(900,1100,300,700,30);X.fill();X.fillStyle='#3a3029';rr(930,1300,60,200,20);X.fill();
 X.fillStyle='#16110d';rr(440,1500,200,400,30);X.fill();}
S.l0=(t,d)=>{const G=1400;parkNight(t,G,{lampX:120});
 const s=250;carD(-260,1800,s,{col:'#2a2f38'});openFrontDoor(-260,1800,s,{t});
 personD(860,1850,1.0,{t,face:-1,breath:true,arm:.3});
 bigFlakes(t,30,3);X.save();X.translate(150,640);X.scale(.5,.5);thermo(0,0,.1,'#5aa9ff');X.restore();txt('−10°C',230,640,40,'#bfe6f5','left',900);
 const a=popA(t,d*.5);if(a>0){X.save();X.translate(820,600);X.scale(a,a);circ(0,0,74);X.fillStyle=P.acc;X.fill();txt('?',0,6,100,P.ink,'center',900);X.restore();}
};
S.l1=(t,d)=>{ // macro: leather fibres lose water, tighten
 bgGrad('#1a1310','#0e0a08');const f=eo(prog(t,d*.15,d*.9));
 X.save();X.translate(540,1050);magnifier(0,0,460,()=>{X.fillStyle='#6a3f26';X.fillRect(-460,-460,920,920);
  for(let i=0;i<14;i++){X.strokeStyle=lerpCol('#b9774d','#7e4a2c',f);X.lineWidth=22-8*f;X.beginPath();const y0=-400+i*60;for(let x=-460;x<=460;x+=30)X.lineTo(x,y0+Math.sin(x*.02+i)*(30-18*f));X.stroke();}
  const R=rnd(3);for(let i=0;i<18;i++){const ph=(t*.4+R())%1;const show=(1-f)*.9+.1;h2o(-380+R()*760,lerp(-300+R()*600,-520,ph*f),22,show*(1-ph*f));}
  X.fillStyle='rgba(255,255,255,.08)';X.fillRect(-460,-460,920,120);});X.restore();
 const a=popA(t,d*.1);if(a>0){X.save();X.translate(W/2,530);X.scale(a,a);X.fillStyle='rgba(20,30,45,.85)';rr(-230,-55,460,110,30);X.fill();txt('UMIDITATE '+Math.round(lerp(55,20,f))+'%',0,3,44,'#bfe6f5','center',900);X.restore();}
 popLabel('SE ÎNTĂREȘTE',W/2,1660,MARK.intareste??d*.6,50,P.red,P.white,t);
};
S.l2=(t,d)=>{ // outside, door open: person drops into the seat; cracks on bolster
 const G=1300;parkNight(t,G,{lampX:1000,right:false});const c=eo(prog(t,d*.35,d*.9));
 const s=380,x=-520,y=1900;carD(x,y,s,{col:'#2a2f38'});openFrontDoor(x,y,s,{t});
 const sx=x+2.2*s,sy=y-.42*s;X.save();X.translate(sx,sy);X.scale(.38,.38);leatherSeat(0,0,1,{cracks:c});X.restore();
 const sit=(Math.sin(t*2.2)+1)/2;X.save();X.translate(sx+50,sy-40-(1-sit)*50);seated(0,0,.55,{t,coat:'#24395f',hat:'#1f8a8f'});X.restore();
 X.save();X.strokeStyle=`rgba(255,120,90,${.7*sit})`;X.lineWidth=6;X.beginPath();X.ellipse(sx-50,sy-120,34,70,0,0,7);X.stroke();X.restore();
 const m=popA(t,d*.4);if(m>0){X.save();X.translate(820,700);X.scale(m,m);magnifier(0,0,200,()=>{X.fillStyle='#7a4a2e';X.fillRect(-200,-200,400,400);X.strokeStyle='#2a140a';X.lineWidth=5;const R=rnd(5);for(let i=0;i<14;i++){const x0=-180+R()*360,y0=-180+R()*360;X.beginPath();X.moveTo(x0,y0);for(let k=0;k<5;k++)X.lineTo(x0+(R()-.3)*60*c,y0+(R()-.5)*50*c);X.stroke();}});X.restore();}
 popLabel('CRAPĂ PE MARGINI',W/2,1000,MARK.margini??d*.7,46,P.red,P.white,t);bigFlakes(t,20,4);
};
S.l3=(t,d)=>{ // top-down macro of seat cushion: drips from coat hem leave white rings
 const f=eo(prog(t,d*.2,d*.95));X.fillStyle='#7a4a2e';X.fillRect(SL,ST,SWD,SHT);
 const R0=rnd(2);for(let i=0;i<500;i++){X.fillStyle='rgba(60,30,15,.25)';circ(SL+R0()*SWD,ST+R0()*SHT,1.5);X.fill();}
 X.setLineDash([14,12]);X.strokeStyle='rgba(255,230,200,.35)';X.lineWidth=5;[300,780].forEach(x=>{X.beginPath();X.moveTo(x,ST);X.lineTo(x,SB);X.stroke();});X.setLineDash([]);
 X.fillStyle='#24395f';X.beginPath();X.moveTo(SL,ST);X.lineTo(SR,ST);X.lineTo(SR,560);for(let x=SR;x>=SL;x-=80)X.lineTo(x,560+Math.sin(x*.05)*30);X.fill();const R=rnd(4);for(let i=0;i<60;i++){X.fillStyle='rgba(240,240,232,.85)';circ(SL+R()*SWD,480+R()*80,2+R()*4);X.fill();}
 for(let i=0;i<10;i++){const ph=(t*1.2+i/10)%1;X.fillStyle='rgba(150,200,235,.9)';circ(120+i*90,580+ph*700,8);X.fill();}
 const R2=rnd(8);for(let i=0;i<9;i++){const x=150+R2()*780,y=900+R2()*700,r=(50+R2()*70)*f;X.strokeStyle=`rgba(245,245,238,${.85*f})`;X.lineWidth=8;X.beginPath();X.ellipse(x,y,r,r*.7,R2(),0,7);X.stroke();X.lineWidth=3;X.beginPath();X.ellipse(x,y,r*.7,r*.5,R2(),0,7);X.stroke();}
 popLabel('APĂ + SARE DIN HAINE',W/2,680,MARK.haine3??d*.3,42,'#24384c',P.ice,t);popLabel('PETE ALBE',W/2,1700,MARK.pete3??d*.7,48,P.red,P.white,t);
};
S.l4=(t,d)=>{ // spray leather cleaner on microfiber, wipe stains away
 cabinBg(t,0);const w=eo(prog(t,d*.3,d*.95));
 X.save();X.translate(560,1600);X.scale(1.1,1.1);leatherSeat(0,0,1,{salt:1-w});X.restore();
 if(t<d*.35){sprayBottle(820,820,1.2,'#c89b6d','PIELE',.4);sprayCone(740,760,2.7,t,200,'rgba(255,240,220,',24);microfiber(600,900,1,0,'#2fe3cf');}
 else{const mx=lerp(380,760,(Math.sin(t*3)+1)/2),my=lerp(1150,1500,w);microfiber(mx,my,1.1,.2,'#2fe3cf');hand(mx+60,my+80,1.1,-.3);}
 popLabel('SOLUȚIE BLÂNDĂ PENTRU PIELE',W/2,560,MARK.neutru??d*.3,38,P.acc,P.ink,t);
};
S.l5=(t,d)=>{ // macro surface: towel dries beads away
 const f=eo(prog(t,0,d*.9));X.fillStyle='#7a4a2e';X.fillRect(SL,ST,SWD,SHT);const R0=rnd(2);for(let i=0;i<500;i++){X.fillStyle='rgba(60,30,15,.25)';circ(SL+R0()*SWD,ST+R0()*SHT,1.5);X.fill();}
 const wx=lerp(-40,1120,f);const R=rnd(6);for(let i=0;i<60;i++){const x=SL+R()*SWD,y=ST+200+R()*1400,r=8+R()*16;if(x<wx)continue;X.fillStyle='rgba(170,215,245,.7)';circ(x,y,r);X.fill();X.fillStyle='rgba(255,255,255,.8)';circ(x-r*.3,y-r*.3,r*.3);X.fill();}
 X.fillStyle='rgba(255,255,255,.1)';X.fillRect(SL,ST,wx-SL,SHT);
 X.save();X.translate(wx,1050);X.fillStyle='#e9eef3';rr(-140,-500,180,1000,30);X.fill();X.strokeStyle='#cfd8e2';X.lineWidth=4;for(let i=0;i<14;i++){X.beginPath();X.moveTo(-130,-470+i*70);X.lineTo(30,-470+i*70);X.stroke();}X.restore();hand(wx+20,1100,1.3,-1.57);
 popLabel('USUCĂ IMEDIAT',W/2,560,0.1,48,P.acc,P.ink,t);popCheck(W/2,1660,48,d*.8,t);
};
S.l6=(t,d)=>{ // balm only in heated car; calendar every few months
 const ph2=(MARK.incalzita??d*.55);
 if(t<ph2){bgGrad('#141b25','#0c1118');X.save();X.translate(W/2,1000);X.scale(.9,.9);calendar(0,0,1,[3,15,27].filter((v,i)=>i<1+Math.floor(eo(prog(t,0,ph2))*3)),t);X.restore();popLabel('O DATĂ LA CÂTEVA LUNI',W/2,560,0.1,44,P.acc,P.ink,t);popLabel('CREMĂ HIDRATANTĂ PENTRU PIELE',W/2,1560,MARK.balsam??d*.3,44,'#7a4a2e',P.white,t);}
 else{const G=1420;parkNight(t,G,{lampX:120});carD(-120,1800,240,{col:'#2a2f38',lights:true,t,interior:()=>{X.fillStyle='rgba(255,170,90,.5)';X.fillRect(0,-1.5,4,.6);}});steam(-120+.1*240,1790,t,4,1.2,.5);
  const m=popA(t,ph2+.1);if(m>0){X.save();X.translate(700,820);X.scale(m,m);magnifier(0,0,230,()=>{X.fillStyle='#2a221c';X.fillRect(-230,-230,460,460);X.save();X.translate(0,330);X.scale(.6,.6);leatherSeat(0,0,1,{shine:1});X.restore();const mx=lerp(-80,60,(Math.sin(t*3)+1)/2);X.fillStyle='#e9eef3';X.beginPath();X.ellipse(mx,0,70,46,0,0,7);X.fill();X.fillStyle='#c89b6d';X.beginPath();X.ellipse(mx,-6,46,22,0,0,7);X.fill();hand(mx+30,60,.9,-.3);});X.restore();}
  X.save();X.translate(170,620);X.scale(.5,.5);thermo(0,0,.7,'#ff6a4a');X.restore();txt('+20°C',250,620,40,'#ffb08a','left',900);
  popLabel('ÎN MAȘINA ÎNCĂLZITĂ',W/2,1180,ph2,46,P.grn,P.ink,t);bigFlakes(t,25,3);}
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-210,20);foam(-110,-80,220,140,1,3);X.restore();txt('SPUMA ACTIVĂ',90,5,44,'#fff','center',900);};
