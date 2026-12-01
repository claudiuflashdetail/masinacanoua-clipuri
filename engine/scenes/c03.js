// CLIP 03 — geamuri aburite (stil fx2) ; needs c02.js helpers (carFrontD, parkNight, crystal)
function cityStreet(t,G){nightSky(G);
 apartmentBlock(-260,G,460,820,21,t,true);apartmentBlock(700,G,500,880,23,t,true);apartmentBlock(160,G,420,640,25,t,false);
 // shop fronts at street level
 X.fillStyle='#1b2433';X.fillRect(SL,G-170,SWD,170);[[40,'#ffcf6e'],[330,'#7ad3ff'],[640,'#ff9f6e'],[900,'#b4f08a']].forEach(([x,c],i)=>{X.fillStyle=c;X.globalAlpha=.85;rr(x,G-150,220,110,10);X.fill();X.globalAlpha=1;glow(x+110,G-95,180,c.replace('#','rgba(').length?'rgba(255,220,150,A)':'',.25);});
 X.fillStyle='#2f3946';X.fillRect(SL,G,SWD,60); // sidewalk
 const rg=X.createLinearGradient(0,G+60,0,SB);rg.addColorStop(0,'#2b3240');rg.addColorStop(1,'#1a1f28');X.fillStyle=rg;X.fillRect(SL,G+60,SWD,SB-G-60);
 // slush + reflections
 const R=rnd(4);X.fillStyle='rgba(200,210,225,.25)';for(let i=0;i<26;i++){X.beginPath();X.ellipse(SL+R()*SWD,G+120+R()*(SB-G-160),40+R()*80,6+R()*8,0,0,7);X.fill();}
 // crosswalk
 X.fillStyle='rgba(235,240,245,.75)';for(let i=0;i<6;i++){X.beginPath();X.moveTo(980+i*0,G+80+i*60);X.lineTo(1160,G+80+i*60);X.lineTo(1200,G+110+i*60);X.lineTo(1000,G+110+i*60);X.fill();}}
function trafficLight(x,yb,h,t,state){X.fillStyle='#2b3342';X.fillRect(x-9,yb-h,18,h);X.fillStyle='#1a1f27';rr(x-45,yb-h-10,90,240,16);X.fill();
 ['#ff3b3b','#ffcc33','#3bd16f'].forEach((c,i)=>{const on=i==state;X.fillStyle=on?c:'#3a3f48';circ(x,yb-h+38+i*72,26);X.fill();if(on)glow(x,yb-h+38+i*72,140,c=='#ff3b3b'?'rgba(255,60,60,A)':c=='#ffcc33'?'rgba(255,200,60,A)':'rgba(60,210,110,A)',.55);});}
function h2o(x,y,r,a=1){X.save();X.globalAlpha=a;circ(x,y,r);X.fillStyle='#7ad3ff';X.fill();X.fillStyle='rgba(255,255,255,.6)';circ(x-r*.3,y-r*.3,r*.3);X.fill();txt('H₂O',x,y+1,r*.62,P.ink,'center',900);X.restore();}
function matHold(x,y,t,drip=true){X.save();X.translate(x,y);X.rotate(.1);X.fillStyle='#1e232a';rr(-70,-10,140,200,18);X.fill();X.strokeStyle='#2c323b';X.lineWidth=5;for(let i=0;i<7;i++){X.beginPath();X.moveTo(-60,10+i*25);X.lineTo(60,10+i*25);X.stroke();}
 X.fillStyle='rgba(120,190,230,.5)';X.beginPath();X.ellipse(0,120,50,30,0,0,7);X.fill();
 if(drip)for(let k=0;k<4;k++){const ph=(t*1.4+k/4)%1;X.fillStyle='rgba(140,200,240,.9)';circ(-45+k*30,195+ph*150,6);X.fill();}X.restore();}

S.fogHook=(t,d)=>{const z=lerp(1,1.06,t/d);X.save();X.translate(540,1500);X.scale(z,z);X.translate(-540,-1500);
 const G=1330;cityStreet(t,G);trafficLight(930,G+40,620,t,0);
 const fog=eo(prog(t,0,d*.5)),s=262,x0=-190,y0=1820;
 // car reflection on wet road
 X.save();X.globalAlpha=.25;X.translate(0,y0*2);X.scale(1,-1);carD(x0,y0,s,{col:'#8c2f39'});X.restore();
 carD(x0,y0,s,{col:'#8c2f39',brake:true,lights:true,fog,interior:()=>{X.fillStyle='#101419';X.fillRect(0,-1.5,4,.6);X.fillStyle='#22262e';circ(2.35,-1.17,.09);X.fill();}});
 // driver wipes a peephole with sleeve
 const wp=eo(prog(t,d*.35,d*.9));X.save();X.translate(x0,y0);X.scale(s,s);X.beginPath();X.ellipse(2.5,-1.18,.22*wp+.001,.12*wp+.001,0,0,7);X.clip();X.fillStyle='#0d1116';X.fillRect(2,-1.4,1,.5);X.fillStyle='#f2c6a2';circ(2.45,-1.17,.075);X.fill();X.fillStyle='#2a2f38';circ(2.5,-1.19,.008);X.fill();X.restore();
 if(wp>0&&wp<1){X.save();X.translate(x0,y0);X.scale(s,s);X.fillStyle='#24395f';const a=t*9;circ(2.5+Math.cos(a)*.12,-1.18+Math.sin(a)*.05,.06);X.fill();X.restore();}
 // headlight beams in drizzle
 X.save();X.globalAlpha=.18;X.fillStyle='#fff4d6';X.beginPath();X.moveTo(x0+4.7*s,y0-.72*s);X.lineTo(SR,y0-1.2*s);X.lineTo(SR,y0+.1*s);X.closePath();X.fill();X.restore();
 bigFlakes(t,40,8);X.restore();
 const a=popA(t,d*.5);if(a>0){X.save();X.translate(300,640);X.scale(a,a);circ(0,0,74);X.fillStyle=P.acc;X.fill();txt('?',0,6,100,P.ink,'center',900);X.restore();}
};
S.sources=(t,d)=>{ // top-down cabin cutaway, two occupants, water sources
 X.save();X.translate(540,920);X.scale(1.3,1.3);X.translate(-540,-700);
 X.fillStyle='#d9e3ee';X.fillRect(SL,ST,SWD,SHT);const R0=rnd(3);X.fillStyle='rgba(150,170,195,.35)';for(let i=0;i<14;i++){X.beginPath();X.ellipse(SL+R0()*SWD,ST+R0()*SHT,50,18,R0(),0,7);X.fill();}
 const body=()=>{X.beginPath();X.moveTo(170,330);X.quadraticCurveTo(540,240,910,330);X.quadraticCurveTo(990,1100,930,1850);X.quadraticCurveTo(540,1920,150,1850);X.quadraticCurveTo(90,1100,170,330);X.closePath();};
 X.fillStyle='rgba(0,0,0,.25)';X.beginPath();X.ellipse(540,1120,520,860,0,0,7);X.fill();
 // wheels + mirrors
 X.fillStyle='#14171b';[[120,620],[900,620],[120,1600],[900,1600]].forEach(([x,y])=>{rr(x-40,y-110,80,220,24);X.fill();});
 X.fillStyle='#6e2430';X.beginPath();X.ellipse(110,520,70,36,-.4,0,7);X.fill();X.beginPath();X.ellipse(970,520,70,36,.4,0,7);X.fill();
 body();const bg=X.createLinearGradient(120,0,960,0);bg.addColorStop(0,'#5d1f26');bg.addColorStop(.5,'#b0404c');bg.addColorStop(1,'#5d1f26');X.fillStyle=bg;X.fill();
 X.save();body();X.clip();X.fillStyle='#262c35';X.fillRect(200,560,680,1240);
 // windshield (fogging) at top
 const fog=eo(prog(t,MARK.respiratie??d*.3,d));const wg=X.createLinearGradient(0,380,0,560);wg.addColorStop(0,'#33495f');wg.addColorStop(1,'#56789a');X.fillStyle=wg;X.beginPath();X.moveTo(220,560);X.lineTo(860,560);X.lineTo(820,390);X.quadraticCurveTo(540,350,260,390);X.closePath();X.fill();
 X.fillStyle=`rgba(232,240,247,${.92*fog})`;X.fill();
 // dash
 X.fillStyle='#14181d';X.fillRect(200,560,680,110);X.fillStyle='#0b0e11';circ(380,720,95);X.fill();X.fillStyle='#262c35';circ(380,720,60);X.fill();
 // seats
 [[380,1000],[700,1000],[380,1460],[700,1460]].forEach(([x,y],i)=>{X.fillStyle='#39434e';rr(x-120,y-150,240,300,50);X.fill();X.fillStyle='#46515e';rr(x-100,y+90,200,60,24);X.fill();});
 // mats front with puddles
 const mp=cl((t-(MARK.covorase??d*.75))/.6);[[380,800],[700,800]].forEach(([x,y])=>{X.fillStyle='#1e232a';rr(x-110,y-70,220,140,20);X.fill();X.fillStyle=`rgba(120,190,230,${.35+.5*mp})`;X.beginPath();X.ellipse(x,y,70+30*mp,40+12*mp,0,0,7);X.fill();X.fillStyle='#f6f9fc';circ(x-30,y-10,14*(1-mp*.7));X.fill();});
 // occupants from above
 personTop(380,1010,2.0,-Math.PI/2,t);personTop(700,1010,2.0,-Math.PI/2,t);
 // wet jackets: drips
 if(t>(MARK.haine??d*.5)){for(let k=0;k<8;k++){const ph=(t*1.2+k/8)%1;X.fillStyle='rgba(120,190,230,.9)';circ(330+(k%4)*110+(k>3?320:0)*0,1080+ph*80,6);X.fill();}}
 // water molecules flowing to windshield
 const src=[[380,920,MARK.respiratie??d*.2],[700,920,MARK.respiratie??d*.2],[540,1080,MARK.haine??d*.5],[380,800,MARK.covorase??d*.75],[700,800,MARK.covorase??d*.75]];
 src.forEach(([sx,sy,at],i)=>{if(t<at-.05)return;for(let k=0;k<4;k++){const ph=((t-at)*.45+k/4)%1;h2o(lerp(sx,300+((i*130+k*90)%520),ph),lerp(sy,460,ph),22,1-ph*.4);}});
 // breath puffs
 if(t>(MARK.respiratie??d*.2))[380,700].forEach((x,i)=>{const ph=(t*.8+i*.5)%1;X.save();X.globalAlpha=(1-ph)*.7;X.fillStyle='#fff';X.beginPath();X.ellipse(x,900-ph*120,26+ph*40,18+ph*24,0,0,7);X.fill();X.restore();});
 X.restore();
 body();X.strokeStyle='#5d1f26';X.lineWidth=14;X.stroke();X.restore();
 [['RESPIRAȚIE',540,1500,'respiratie',d*.2],['HAINE UDE',540,1610,'haine',d*.5],['COVORAȘE UDE',540,1720,'covorase',d*.75]].forEach(([n,x,y,k,def])=>popLabel(n,x,y,MARK[k]??def,42,'#1f3c55',P.ice,t));
};
S.condense=(t,d)=>{ // windshield cross-section: warm cabin left, frozen night right
 // outside (right)
 const gx=600;X.save();X.beginPath();X.rect(gx,ST,SR-gx,SHT);X.clip();nightSky(1300);apartmentBlock(700,1300,420,600,4,t,true);pineTree(1000,1330,320,t);snowGround(1300);bigFlakes(t,30,5);X.restore();
 // inside (left): dashboard + vents glowing warm
 const ig=X.createLinearGradient(SL,0,gx,0);ig.addColorStop(0,'#3a2a22');ig.addColorStop(1,'#2a2430');X.fillStyle=ig;X.fillRect(SL,ST,gx-SL,SHT);
 X.fillStyle='#14181d';X.beginPath();X.moveTo(SL,1500);X.lineTo(gx-40,1380);X.lineTo(gx-40,SB);X.lineTo(SL,SB);X.fill();X.fillStyle='#0b0e11';rr(120,1440,280,30,12);X.fill();glow(260,1440,240,'rgba(255,140,80,A)',.35);
 // glass slab (slanted)
 X.save();X.translate(gx,1000);X.rotate(.18);X.fillStyle='rgba(160,200,230,.4)';X.fillRect(-26,-760,52,1520);X.strokeStyle='rgba(220,240,255,.9)';X.lineWidth=4;X.strokeRect(-26,-760,52,1520);
 // drops growing on inner surface
 const grow=eo(prog(t,MARK.condenseaza??d*.4,d));const R=rnd(21);for(let i=0;i<46;i++){const y=-720+R()*1440,r=(4+R()*14)*grow;if(r<1)continue;X.fillStyle='rgba(200,235,252,.95)';X.beginPath();X.ellipse(-26-r*.6,y,r*.7,r,0,0,7);X.fill();X.fillStyle='rgba(255,255,255,.85)';circ(-26-r*.8,y-r*.4,r*.25);X.fill();}
 // frost on outside surface
 X.fillStyle='rgba(235,247,255,.6)';X.fillRect(26,-760,10,1520);X.restore();
 // molecules travelling to glass
 const R2=rnd(13);for(let i=0;i<22;i++){const y=600+R2()*900,sp=.25+R2()*.3,ph=((t*sp)+R2())%1;h2o(lerp(60,gx-80,ph),y+ph*30,20,1-ph*.3);}
 // thermometers
 X.save();X.translate(170,520);X.scale(.7,.7);thermo(0,0,.8,'#ff6a4a');X.restore();txt('+20°C',300,520,46,'#ffb08a','left',900);
 X.save();X.translate(790,520);X.scale(.7,.7);thermo(0,0,.15,'#5aa9ff');X.restore();txt('−5°C',910,520,46,'#bfe6f5','left',900);
 const m=popA(t,(MARK.condenseaza??d*.4)+.4);if(m>0){X.save();X.translate(330,1150);X.scale(m,m);magnifier(0,0,150,()=>{X.fillStyle='#5f88aa';X.fillRect(-150,-150,300,300);const R3=rnd(8);for(let i=0;i<30;i++){const r=6+R3()*16;X.fillStyle='rgba(215,240,252,.95)';circ(-140+R3()*280,-140+R3()*280,r);X.fill();X.fillStyle='#fff';circ(-140+R3()*280,-140+R3()*280,r*.25);X.fill();}});X.restore();}
 popLabel('CONDENS',W/2,1720,MARK.condenseaza??d*.6,52,P.acc,P.ink,t);
};
S.acOn=(t,d)=>{ // center console close-up, finger presses A/C
 bgGrad('#171c23','#0d1116');
 // console surface + vents + screen
 X.fillStyle='#22272f';rr(60,340,960,1440,70);X.fill();X.fillStyle='#2b313a';rr(90,370,900,1380,60);X.fill();
 [[200,520],[640,520]].forEach(([x,y])=>{X.fillStyle='#0c0f13';rr(x,y,240,120,24);X.fill();X.strokeStyle='#3a414b';X.lineWidth=6;for(let i=0;i<5;i++){X.beginPath();X.moveTo(x+14,y+18+i*22);X.lineTo(x+226,y+18+i*22);X.stroke();}});
 X.fillStyle='#0a0d11';rr(250,720,580,300,26);X.fill();const sg=X.createLinearGradient(0,740,0,1000);sg.addColorStop(0,'#123049');sg.addColorStop(1,'#0a1a2a');X.fillStyle=sg;rr(270,740,540,260,18);X.fill();
 txt('AFARĂ −5°C',540,800,40,'#bfe6f5','center',900);crystal(540,900,60,t*.4,.9);
 const on=t>d*.35;climatePanel(W/2,1260,1.25,{ac:on,defrost:false,recirc:false,temp:.5});
 if(on){const p=prog(t,d*.35,d*.6);X.save();X.globalAlpha=1-p;X.strokeStyle=P.acc;X.lineWidth=8;circ(W/2-312,1260,90+p*140);X.stroke();X.restore();glow(W/2-312,1260,200,'rgba(47,227,207,A)',.35);}
 const f=eo(prog(t,0,d*.35));const fx=lerp(W/2+100,W/2-300,f),fy=lerp(1750,1300,f);
 X.save();X.fillStyle='#2f3d52';X.translate(fx,fy);X.rotate(-.5);rr(-50,60,100,400,30);X.fill();X.fillStyle='#f2c6a2';rr(-34,-40,68,140,30);X.fill();rr(-60,50,120,90,36);X.fill();X.restore();
 popLabel('A/C PORNIT',W/2,1560,d*.45,48,P.grn,P.ink,t);popLabel('CHIAR ȘI IARNA',W/2,1690,MARK.iarna??d*.6,48,P.acc,P.ink,t);
};
S.hvac=(t,d)=>{ // HVAC module x-ray under a translucent dashboard
 bgGrad('#0f1720','#18222e');
 // ghost dashboard + windshield
 X.strokeStyle='rgba(150,180,210,.35)';X.lineWidth=8;X.beginPath();X.moveTo(SL,760);X.quadraticCurveTo(300,700,1080,640);X.stroke();X.fillStyle='rgba(80,100,125,.18)';X.beginPath();X.moveTo(SL,800);X.quadraticCurveTo(540,700,SR,720);X.lineTo(SR,1500);X.lineTo(SL,1500);X.fill();
 const y=1120;rr(40,y-170,1000,340,60);X.fillStyle='#1c2531';X.fill();X.lineWidth=5;X.strokeStyle='#33404f';X.stroke();
 // blower fan
 X.save();X.translate(140,y);X.rotate(t*12);X.fillStyle='#8a96a3';for(let k=0;k<8;k++){X.rotate(Math.PI/4);rr(-8,8,16,80,6);X.fill();}X.restore();X.fillStyle='#3a434e';circ(140,y,22);X.fill();
 const ex=420,hx=700;X.fillStyle='#2f6fa8';rr(ex-50,y-160,100,320,16);X.fill();X.strokeStyle='#8fd0ff';X.lineWidth=4;for(let i=0;i<8;i++){X.beginPath();X.moveTo(ex-50,y-140+i*40);X.lineTo(ex+50,y-140+i*40);X.stroke();}
 X.fillStyle='#a63b2e';rr(hx-50,y-160,100,320,16);X.fill();X.strokeStyle='#ffb08a';for(let i=0;i<8;i++){X.beginPath();X.moveTo(hx-50,y-140+i*40);X.lineTo(hx+50,y-140+i*40);X.stroke();}
 // frost glint on evaporator
 X.fillStyle='rgba(235,247,255,.5)';for(let i=0;i<10;i++)circ(ex-40+(i%3)*40,y-140+i*30,5),X.fill();
 // duct up to windshield
 X.fillStyle='#1c2531';X.beginPath();X.moveTo(900,y-170);X.lineTo(980,y-170);X.lineTo(1000,720);X.lineTo(920,740);X.fill();
 label('RĂCIRE (A/C)',ex,y-250,34,1,'#2f5d8a',P.white);label('ÎNCĂLZIRE',hx,y-250,34,1,'#a63b2e',P.white);
 for(let i=0;i<26;i++){const ph=((t*.35)+i/26)%1;const x=lerp(200,960,ph),yy=y-120+((i*37)%240);
  if(x<ex){circ(x,yy,10);X.fillStyle='#cfd8e2';X.fill();h2o(x+16,yy-12,11);}
  else if(x<hx){circ(x,yy,10);X.fillStyle='#cfd8e2';X.fill();}
  else{circ(x,yy,10);X.fillStyle='#ffb36b';X.fill();}}
 for(let i=0;i<6;i++){const ph=((t*.5)+i/6)%1;X.fillStyle=`rgba(255,180,110,${1-ph})`;circ(lerp(950,960,ph),lerp(y-180,740,ph),12);X.fill();}
 // drain to the snow under the car
 X.fillStyle='#3a434e';X.fillRect(ex-8,y+170,16,240);X.fillStyle='#dfe8f1';X.fillRect(SL,1600,SWD,SB-1600);
 for(let k=0;k<3;k++){const ph=(t*1.2+k/3)%1;X.fillStyle='#7ad3ff';circ(ex,y+420+ph*160,10);X.fill();}X.fillStyle='rgba(120,190,230,.6)';X.beginPath();X.ellipse(ex,1610,90,14,0,0,7);X.fill();
 txt('APA IESE AFARĂ',ex+250,1500,34,'#7ad3ff','center',900);
 label('AER UMED',200,y+250,34,1,'#24384c',P.ice);label('AER USCAT + CALD',830,y+250,34,1,P.rust2,P.ink);
};
S.settings=(t,d)=>{ // windshield clears from bottom while 3 settings switch on
 const s1=t>(MARK.parbriz??d*.1),s2=t>(MARK.cald??d*.3),s3=t>(MARK.recirc??d*.55);
 const clr=eio(prog(t,MARK.parbriz??d*.1,d));
 // windshield view (top) - custom, outside: snowy street
 nightSky(900);apartmentBlock(-100,900,420,420,31,t,true);apartmentBlock(640,900,460,460,33,t,true);snowGround(900);
 X.save();X.beginPath();X.rect(SL,ST,SWD,1000-ST);X.clip();const yb=1000-clr*800;X.fillStyle='rgba(232,240,247,.94)';X.beginPath();X.moveTo(SL,ST);X.lineTo(SR,ST);X.lineTo(SR,yb);X.quadraticCurveTo(540,yb+60,SL,yb);X.closePath();X.fill();
 const R=rnd(5);X.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<260;i++){const x=SL+R()*SWD,y=ST+R()*(1000-ST);if(y<yb)circ(x,y,1+R()*3),X.fill();}X.restore();
 // warm air jets from bottom
 if(s2)for(let i=0;i<7;i++){const ph=(t*1.2+i/7)%1;X.save();X.globalAlpha=1-ph;X.strokeStyle='rgba(255,150,90,.8)';X.lineWidth=6;X.beginPath();for(let k=0;k<10;k++)X.lineTo(120+i*140+Math.sin(k*.8+t*6)*10,990-ph*300-k*12);X.stroke();X.restore();}
 // dashboard
 const gd=X.createLinearGradient(0,1000,0,SB);gd.addColorStop(0,'#252b33');gd.addColorStop(1,'#101418');X.fillStyle=gd;X.beginPath();X.moveTo(SL,1010);X.quadraticCurveTo(540,960,SR,1010);X.lineTo(SR,SB);X.lineTo(SL,SB);X.fill();
 X.fillStyle='#0e1216';rr(120,1010,260,22,10);X.fill();rr(700,1010,260,22,10);X.fill();
 climatePanel(W/2,1320,1.15,{ac:true,defrost:s1,recirc:false,temp:s2?.9:.3});
 if(s3)slash(W/2+104,1320,85,cl(popA(t,MARK.recirc??d*.55)));
 if(s3){for(let i=0;i<4;i++){const ph=(t*.8+i/4)%1;X.save();X.globalAlpha=1-ph;X.strokeStyle='#bfe6f5';X.lineWidth=10;X.lineCap='round';const x=lerp(1100,760,ph),y=1560+i*36;X.beginPath();X.moveTo(x,y);X.lineTo(x-80,y);X.lineTo(x-55,y-22);X.moveTo(x-80,y);X.lineTo(x-55,y+22);X.stroke();X.restore();}}
 const steps=['1 · PE PARBRIZ','2 · LA CALD','3 · FĂRĂ RECIRCULARE'];const cur=s3?2:s2?1:s1?0:-1;if(cur>=0)label(steps[cur],W/2,1700,44,1,'#1e2a38',P.white,P.acc);
 if(s3)popLabel('AER USCAT DE AFARĂ',W/2,560,(MARK.recirc??d*.55)+.6,44,P.acc,P.ink,t);
};
S.wipe=(t,d)=>{ // seen from outside: hand wipes inside of windshield with microfiber
 const G=1440;parkNight(t,G,{right:false,lampX:1000});
 const f=eio(prog(t,d*.1,d*.95));
 X.save();X.translate(540,2050);X.scale(1.45,1.45);X.translate(-540,-2050);
 carFrontD(540,2050,1.1,{col:'#8c2f39',t,wsAfter:()=>{
  // greasy film + fog, cleaned in a growing swept area
  const R=rnd(8);for(let i=0;i<60;i++){const x=-320+R()*640,y=-580+R()*280;if((x+320)/640<f)continue;X.fillStyle='rgba(210,200,180,.28)';X.beginPath();X.ellipse(x,y,40+R()*70,5+R()*6,R()*.6-.3,0,7);X.fill();}
  X.save();X.beginPath();X.rect(-340+680*f,-600,700,320);X.clip();X.fillStyle='rgba(225,232,238,.55)';X.fillRect(-340,-600,680,320);X.restore();
  // hand + towel inside
  if(f<1){const tt=t*3;const x=-320+640*f+Math.sin(tt)*30,y=-440+Math.cos(tt)*80;X.fillStyle='#2fe3cf';rr(x-60,y-50,120,100,24);X.fill();X.fillStyle='#24bfb0';for(let i=0;i<5;i++)X.fillRect(x-50+i*24,y-44,8,88);X.fillStyle='#f2c6a2';circ(x+10,y+30,26);X.fill();X.fillStyle='#3a2f4a';rr(x-10,y+40,60,140,24);X.fill();}}});
 X.restore();
 popLabel('PE INTERIOR',W/2,560,MARK.interior??d*.5,50,P.acc,P.ink,t);popLabel('MICROFIBRĂ CURATĂ',W/2,690,d*.3,40,'#1e2a38',P.white,t);
 bigFlakes(t,20,4);
};
S.film=(t,d)=>{ // two magnifiers on the glass: dirty fogs fast, clean stays clear
 const G=1500;parkNight(t,G,{right:false});
 X.save();X.translate(540,2150);X.scale(1.6,1.6);X.translate(-540,-2150);carFrontD(540,2150,1.1,{col:'#8c2f39',t,wsAfter:()=>{X.fillStyle='rgba(225,232,238,.35)';X.fillRect(-340,-600,340,320);}});X.restore();
 const grow=eo(prog(t,d*.1,d*.85));
 [[290,'MURDAR',true],[790,'CURAT',false]].forEach(([x,n,dirty],k)=>{const a=popA(t,d*.05+k*.2);if(a<=0)return;X.save();X.translate(x,1080);X.scale(a,a);magnifier(0,0,210,()=>{const g=X.createLinearGradient(0,-210,0,210);g.addColorStop(0,'#5d84a6');g.addColorStop(1,'#3d6385');X.fillStyle=g;X.fillRect(-210,-210,420,420);
   if(dirty){const R=rnd(5);for(let i=0;i<22;i++){X.fillStyle='rgba(210,200,180,.4)';X.beginPath();X.ellipse(-200+R()*400,-200+R()*400,30+R()*40,6+R()*8,R()*3,0,7);X.fill();}}
   const R=rnd(30+k);const nd=dirty?120:30,gg=grow*(dirty?1:.35);for(let i=0;i<nd;i++){const r=(3+R()*10)*gg;if(r<.8)continue;X.fillStyle='rgba(232,242,250,.92)';circ(-200+R()*400,-200+R()*400,r);X.fill();}
   X.fillStyle=`rgba(230,238,245,${(dirty?.55:.08)*grow})`;X.fillRect(-210,-210,420,420);});X.restore();
  label(n,x,780,44,1,dirty?P.red:P.grn,dirty?P.white:P.ink);});
 popLabel('ABUR MAI REPEDE',290,1420,MARK.repede??d*.7,40,P.red,P.white,t);
 popLabel('GRĂSIME + PRAF',W/2,1620,d*.35,42,'#5a4a36',P.white,t);
};
S.mats=(t,d)=>{ // person carries wet mats out of the car into the block at night
 const G=1420;nightSky(G);apartmentBlock(-120,G,600,900,41,t,false);apartmentBlock(720,G,460,760,43,t,true);
 // block entrance with warm light
 X.fillStyle='#2a3240';rr(160,G-300,260,300,10);X.fill();X.fillStyle='#ffd58a';rr(190,G-270,200,270,6);X.fill();glow(290,G-150,260,'rgba(255,210,140,A)',.5);X.fillStyle='#3a4352';X.fillRect(140,G-330,300,40);
 pineTree(1000,G+30,320,t);streetLamp(560,G+40,620,t);snowGround(G);
 // moon + clock "peste noapte"
 X.fillStyle='#f3f0d8';circ(900,420,60);X.fill();X.fillStyle='#1c2c52';circ(925,405,52);X.fill();
 carD(380,1820,180,{col:'#8c2f39',snow:1});openFrontDoor(380,1820,180,{t});
 const p=eo(prog(t,0,d*.9));const px=lerp(860,420,p);
 footprints(900,1860,px+40,1840,6);
 personD(px,1840,.95,{t,face:-1,walk:true,breath:true,snowBoots:true,arm:.3,hold:(hx,hy)=>matHold(hx-10,hy-10,t)});
 popLabel('SCOATE COVORAȘELE UDE',W/2,600,d*.15,44,P.acc,P.ink,t);popLabel('PESTE NOAPTE',700,420,MARK.noapte??d*.6,40,'#1e2a38',P.white,t);
 bigFlakes(t,30,3);
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(0,10);rr(-330,-120,660,260,24);X.fillStyle='#24384c';X.fill();
 X.save();X.translate(-220,0);X.fillStyle='#e9eef3';rr(-50,-60,100,90,20);X.fill();X.fillStyle='#bfe6f5';for(let i=0;i<3;i++){const ph=(t*.8+i/3)%1;X.globalAlpha=1-ph;X.beginPath();X.ellipse(-10+i*12,-80-ph*40,10,14,0,0,7);X.fill();}X.restore();X.globalAlpha=1;
 txt('APĂ FIERBINTE?',60,5,44,'#fff','center',900);X.restore();};
