// CLIP 12 — pete de sare pe covorașe
function fibers(x,y,w,h,o={}){ // close-up carpet fibers with salt crystals
 X.save();X.translate(x,y);X.fillStyle='#22272e';X.fillRect(0,h-40,w,40);
 const R=rnd(3);for(let i=0;i<46;i++){const fx=10+i*(w-20)/45,fh=h-80-R()*60;X.strokeStyle='#3a414b';X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(fx,h-40);X.quadraticCurveTo(fx+(R()-.5)*20,h-40-fh/2,fx+(R()-.5)*14,h-40-fh);X.stroke();}
 if(o.water>0){X.fillStyle=`rgba(120,190,230,${.55*o.water})`;X.fillRect(0,h*(1-o.water*.8),w,h*o.water*.8);}
 if(o.salt>0){const R2=rnd(8);for(let i=0;i<60;i++){const s=(6+R2()*12)*o.salt;const px=R2()*w,py=60+R2()*(h-120);X.save();X.translate(px,py);X.rotate(R2()*3);X.fillStyle='rgba(245,242,235,.95)';X.fillRect(-s/2,-s/2,s,s);X.restore();}}
 X.restore();}
function xray2(t){bgGrad('#0e1620','#0a0f15');X.save();X.globalAlpha=.15;X.drawImage(FROST,SL,ST,SWD,SHT);X.restore();}

function matRack(t){washBay2(t);X.fillStyle='#8f9aa6';X.fillRect(140,700,800,20);X.fillRect(150,700,16,980);X.fillRect(914,700,16,980);X.fillStyle='#ffd34d';[300,540,780].forEach(x=>{rr(x-30,690,60,40,10);X.fill();});}
function hangingMat(x,y,w,h,o){X.save();X.translate(x,y);matTop(-w/2,0,w,h,o);X.restore();}
function kitchen(t){bgGrad('#2b2f38','#1a1d23');X.fillStyle='#8fc3ef';rr(620,560,380,360,20);X.fill();X.strokeStyle='#3a4552';X.lineWidth=16;rr(620,560,380,360,20);X.stroke();X.beginPath();X.moveTo(810,560);X.lineTo(810,920);X.stroke();X.fillStyle='#f6f9fc';X.fillRect(620,880,380,40);
 X.fillStyle='#6b4a32';X.fillRect(SL,1300,SWD,60);X.fillStyle='#3a2a20';X.fillRect(SL,1360,SWD,SB-1360);X.fillStyle='#4a3628';for(let i=0;i<6;i++)rr(SL+40+i*260,1400,220,300,12),X.fill();}
S.mt0=(t,d)=>{winterSky(t,.9);blocks(t,1400);snowGround(1400);
 X.save();X.translate(540,1500);X.scale(1.4,1.4);X.translate(-540,-1500);carD(-260,1700,232,{});openFrontDoor(-260,1700,232,{});X.restore();
 const mx=540+(-260+2.75*232-540)*1.4,my=1500+(1700-0.42*232-1500)*1.4;
 magnifier(540,820,260,()=>{X.fillStyle='#14181d';X.fillRect(260,540,560,560);matTop(330,600,420,440,{salt:eo(prog(t,0,d*.6)),seed:4});});
 X.strokeStyle='rgba(233,238,243,.7)';X.lineWidth=6;X.beginPath();X.moveTo(mx,my);X.lineTo(540,1080);X.stroke();X.fillStyle='rgba(255,255,255,.9)';circ(mx,my,10);X.fill();
 const a=popA(t,d*.7);if(a>0){X.save();X.translate(880,600);X.scale(a,a);circ(0,0,70);X.fillStyle=P.acc;X.fill();txt('?',0,6,96,P.ink,'center',900);X.restore();}
};
S.mt1=(t,d)=>{winterSky(t,.5);blocks(t,1300);parkingGround(1300);
 const R=rnd(2);X.fillStyle='rgba(250,248,240,.95)';for(let i=0;i<260;i++){circ(SL+R()*SWD,1320+R()*500,2+R()*3);X.fill();}
 X.fillStyle='rgba(140,130,115,.4)';for(let i=0;i<8;i++){X.beginPath();X.ellipse(SL+R()*SWD,1400+R()*300,120,18,0,0,7);X.fill();}
 car(500,1640,180,{});
 const f=eo(prog(t,0,d*.85));person(lerp(-60,520,f),1720,.92,{t,walk:f<1,breath:true});
 shoe(lerp(-40,540,f)+40,1720,.5,1);
 popLabel('SAREA DE PE DRUM',W/2,620,MARK.sarea??.3,48,P.rust,P.white,t);popLabel('PE PANTOFI',W/2,1700,MARK.pantofi??d*.7,46,'#24384c',P.white,t);
};
S.mt2=(t,d)=>{xray2(t);
 const m1=MARK.topeste??d*.15,m2=MARK.usuca??d*.6;const water=t<m2?eo(prog(t,m1,m1+.8)):1-eo(prog(t,m2,m2+1));const salt=eo(prog(t,m2,m2+1.2));
 fibers(140,800,800,700,{water,salt});
 if(t<m1+.6){X.fillStyle='#f4f8fc';X.beginPath();X.ellipse(540,800,300*(1-prog(t,0,m1+.6)),60,0,0,7);X.fill();}
 popLabel(salt>.5?'CRISTALE DE SARE':'APA INTRĂ ÎN FIBRE',W/2,700,m1,44,salt>.5?P.salt:'#5aa9ff',P.ink,t);
};
S.mt3=(t,d)=>{washBay2(t);
 // vacuum station + hose, mat on floor
 X.fillStyle='#d64545';rr(860,900,160,560,30);X.fill();X.fillStyle='#ffd34d';rr(880,940,120,80,14);X.fill();txt('VACUUM',940,1100,26,'#fff','center',900);
 X.save();X.translate(560,1560);X.rotate(-.05);matTop(-300,-90,600,180,{salt:1,seed:3});X.restore();
 const nx=lerp(320,800,(Math.sin(t*2)+1)/2);X.strokeStyle='#1d232b';X.lineWidth=26;X.beginPath();X.moveTo(940,1300);X.quadraticCurveTo(800,1100,nx,1450);X.stroke();X.fillStyle='#3a434e';rr(nx-60,1450,120,40,12);X.fill();
 personD(nx+120,1760,.95,{t,face:-1,arm:-.9});
 const R=rnd(9);for(let i=0;i<8;i++){const ph=(t*1.4+R())%1;X.fillStyle='rgba(140,120,100,.8)';circ(nx+(R()-.5)*100,lerp(1540,1470,ph),5);X.fill();}
 popLabel('PRAFUL: DA',300,700,MARK.praful??.3,42,P.grn,P.ink,t);popLabel('SAREA: NU',760,700,MARK.ramane??d*.6,42,P.red,P.white,t);
};
S.mt4=(t,d)=>{kitchen(t);
 // beaker with salt dissolving + vinegar bottle
 const f=eo(prog(t,MARK.dizolva??.3,(MARK.dizolva??.3)+1.6));
 X.save();X.translate(360,1100);rr(-170,-260,340,520,30);X.fillStyle='rgba(235,242,248,.15)';X.fill();X.fillStyle='rgba(120,190,230,.6)';X.fillRect(-170,-120,340,380);
 const R=rnd(5);for(let i=0;i<20;i++){const s=12*(1-f);if(s>.5){X.fillStyle='#f4f2ec';X.fillRect(-140+R()*280,140+R()*100,s,s);}}X.restore();
 txt('APĂ',360,1430,40,'#fff','center',900);
 const a=popA(t,MARK.otetul??d*.55);if(a>0){X.save();X.translate(780,1100);X.scale(a,a);bottle(0,0,.9,{col:'#f1e7c4',level:.85,tag:'OȚET',tagSize:48});X.restore();}
 popLabel('PETE VECHI',780,1480,MARK.vechi??d*.8,40,P.acc,P.ink,t);
};
S.mt5=(t,d)=>{const m1=MARK.amesteca??.2,m2=MARK.pulverizeaza??d*.45,m3=MARK.minut??d*.8;
 if(t<m2){kitchen(t);X.save();X.translate(W/2,1150);X.scale(1.4,1.4);sprayCan(0,0,1,'#5aa9ff','APĂ + OȚET');X.restore();
  if(t>m1){X.fillStyle='#ff9f5a';X.save();X.translate(300,1000);rr(-60,-120,120,200,20);X.fill();X.restore();steam(300,880,t,3,.8,.6);}
  popLabel('APĂ CALDĂ',300,700,m1,42,P.red,P.white,t);popLabel('PUȚIN OȚET ALB',780,700,m1+.6,42,'#f1e7c4',P.ink,t);}
 else{matRack(t);hangingMat(540,730,520,820,{salt:1,seed:4});sprayCan(870,980,.9,'#5aa9ff','',-.6);if(t<m3)sprayMist(790,900,Math.PI*.8,t,320);
  if(t>m3){X.save();X.translate(W/2,1180);circ(0,0,110);X.fillStyle='rgba(10,14,19,.85)';X.fill();X.restore();txt('1:00',W/2,1186,70,'#fff','center',900);}}
};
S.mt6=(t,d)=>{const m2=MARK.absoarbe??d*.55;const clean=eo(prog(t,0,d));matRack(t);
 hangingMat(540,730,520,820,{salt:1-clean*.6,seed:4});
 if(t<m2){const x=lerp(380,700,(Math.sin(t*6)+1)/2);X.save();X.translate(x,1150);X.fillStyle='#8a5a2e';rr(-120,-50,240,80,20);X.fill();X.fillStyle='#e9eef3';for(let i=0;i<10;i++)X.fillRect(-110+i*22,-80,8,40);X.restore();hand(x,1230,1.1,0);foam(x-120,1050,240,120,.6,4);label('PERIE',W/2,640,46,1,P.acc,P.ink);}
 else{const x=lerp(380,700,(Math.sin(t*3)+1)/2);towel(x,1200,1.2,0);hand(x+30,1300,1.1,0);label('MICROFIBRĂ CURATĂ',W/2,640,46,1,P.acc,P.ink);}
};
S.mt7=(t,d)=>{matRack(t);const f=eo(prog(t,0,d*.9));
 hangingMat(540,730,520,820,{salt:(1-f)*.6,seed:4});const R=rnd(Math.floor(t*3));for(let i=0;i<4;i++){const x=320+R()*440,y=800+R()*600;X.save();X.translate(x,y);X.rotate(t);X.fillStyle='rgba(255,255,255,.9)';for(let k=0;k<4;k++){X.rotate(Math.PI/2);X.beginPath();X.moveTo(0,0);X.lineTo(6,-26);X.lineTo(-6,-26);X.fill();}X.restore();}
 const n=Math.min(3,1+Math.floor(prog(t,0,d)*3));bigText('×'+n,W/2,640,90,'#fff',.05,t);popCheck(860,700,50,d*.85,t);
};
S.mt8=(t,d)=>{garage(t);
 // window with sun, mat hanging on a rack drying
 X.fillStyle='#8fc3ef';rr(640,600,340,300,20);X.fill();sun(860,700,46,t);X.strokeStyle='#3a4552';X.lineWidth=14;rr(640,600,340,300,20);X.stroke();X.beginPath();X.moveTo(810,600);X.lineTo(810,900);X.stroke();
 X.fillStyle='#8f9aa6';X.fillRect(120,980,560,16);X.fillRect(140,980,14,700);X.fillRect(646,980,14,700);
 const dry=eo(prog(t,0,d*.6));X.save();X.translate(170,996);matTop(0,0,460,560,{wet:1-dry});X.restore();
 if(dry<1)drops(400,1560,6,t,300,120,4);
 popLabel('USCAT COMPLET',W/2,1700,MARK.complet??.3,46,P.acc,P.ink,t);
 const a=popA(t,MARK.mirosul??d*.6);if(a>0){popCross(860,1100,45,MARK.mirosul??d*.6,t);label('FĂRĂ MIROS DE UMEZEALĂ',740,1220,32,1,'#5d7a3a',P.white);}
};
S.mt9=(t,d)=>{const f=eo(prog(t,MARK.cauciuc??.3,(MARK.cauciuc??.3)+.9));
 X.save();X.translate(540,1450);X.scale(2.0,2.0);X.translate(-540,-1450);nightSky(1400);snowGround(1400);
 carD(-200,1700,232,{});openFrontDoor(-200,1700,232,{});
 const fx=-200+2.45*232,fy=1700-0.45*232;X.save();X.translate(lerp(fx,fx+420,f),fy-8);X.fillStyle='#3a414b';rr(0,0,0.62*232,12,3);X.fill();X.restore();
 X.save();X.translate(lerp(fx+400,fx,f),fy-12);X.fillStyle='#0b0d10';rr(0,0,0.62*232,14,4);X.fill();X.strokeStyle='#2c323b';X.lineWidth=3;rr(0,0,0.62*232,14,4);X.stroke();X.restore();
 X.restore();if(f<1)hand(lerp(1000,640,f),1300,1.3,-.4);
 popLabel('CAUCIUC ÎN LOC DE TEXTIL',W/2,640,MARK.cauciuc??.3,46,P.acc,P.ink,t);
};
nextCard('INTERIOR\nUSCAT IARNA',(t)=>{X.save();X.scale(.5,.5);X.fillStyle='#5aa9ff';X.beginPath();X.moveTo(0,-130);X.quadraticCurveTo(110,20,0,110);X.quadraticCurveTo(-110,20,0,-130);X.fill();slash(0,0,140,1);X.restore();});
