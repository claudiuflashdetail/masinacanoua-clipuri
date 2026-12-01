// CLIP 27 v2 — faruri îngălbenite (mereu pe mașină)
function hlOverlay(x,y,sc,o={}){const yel=o.yel||0,hz=o.haze||0,uv=o.uv||0;X.save();X.translate(x,y);X.scale(sc,sc);rr(-86,-26,172,52,22);X.save();X.clip();
 if(yel>0){X.fillStyle=`rgba(214,165,50,${.8*yel})`;X.fillRect(-90,-30,180,60);}
 if(hz>0){const R=rnd(7);for(let i=0;i<26;i++){X.fillStyle=`rgba(240,228,200,${.35*hz})`;circ(-80+R()*160,-24+R()*48,6+R()*12);X.fill();}X.fillStyle=`rgba(235,225,200,${.35*hz})`;X.fillRect(-90,-30,180,60);}
 if(uv>0){X.fillStyle=`rgba(80,200,255,${.35*uv})`;X.fillRect(-90,-30,180,60);X.fillStyle=`rgba(255,255,255,${.7*uv})`;rr(-70,-20,70,10,5);X.fill();}
 X.restore();if(o.sparkle){X.fillStyle='#fff';X.save();X.translate(60,-30);X.rotate(o.t||0);X.beginPath();for(let k=0;k<8;k++){const r=k%2?6:22,a=k/8*6.28;X.lineTo(Math.cos(a)*r,Math.sin(a)*r);}X.fill();X.restore();}X.restore();}
function frontCar(cx,cy,sc,o={}){carFrontD(cx,cy,sc,{col:o.col||'#5b6b7c',lights:o.lights});[-1,1].forEach(sd=>{const k=sd<0?(o.L||{}):(o.R||o.L||{});hlOverlay(cx+sd*320*sc,cy-210*sc,sc,{...k,t:o.t});});}
S.f0=(t,d)=>{const G=1180;gasStation(t,G);const k=eio(prog(t,d*.35,d*.85));
 zoomOn(540,lerp(1000,1560-210*.95,k),lerp(1,1.45,k),()=>{frontCar(540,1560,.95,{L:{yel:.95,haze:.8},R:{yel:0,uv:.6,sparkle:1},t});});
 popLabel('ÎNGĂLBENIT',250,700,d*.15,40,'#c9a227',P.ink,t);popLabel('CA NOU',830,700,d*.3,40,P.acc,P.ink,t);};
S.f1=(t,d)=>{const G=1120;dayStreet(t,G);frontCar(540,1600,1.15,{L:{yel:.7,haze:.5},R:{yel:.7,haze:.5},t});
 const hx=540-320*1.15,hy=1600-210*1.15;const out=eo(prog(t,.3,d*.6));X.save();X.translate(hx,hy-out*360);X.scale(1+out*.9,1+out*.9);X.fillStyle='rgba(225,200,140,.85)';rr(-100,-34,200,68,26);X.fill();X.fillStyle='rgba(255,255,255,.5)';rr(-70,-20,60,10,5);X.fill();X.restore();
 if(out>.2){X.save();X.globalAlpha=out;X.setLineDash([12,10]);X.strokeStyle=P.acc;X.lineWidth=5;X.beginPath();X.moveTo(hx,hy);X.lineTo(hx,hy-out*330);X.stroke();X.setLineDash([]);X.restore();}
 const a=popA(t,MARK.sticla??d*.3);if(a>.02){label('STICLĂ',780,720,36,cl(a),'#1e2a38',P.white);cross(900,650,30,cl(a));}
 const b=popA(t,MARK.plastic??d*.6);if(b>.02){label('PLASTIC',hx+60,hy-520,44,cl(b),P.acc,P.ink);check(hx+220,hy-590,32,cl(b));}};
S.f2=(t,d)=>{ // factory: robot arm coats the headlights
 bgGrad('#2a3340','#161c24');X.fillStyle='#3a4552';X.fillRect(SL,ST,SWD,620-ST);X.fillStyle='#ffd34d';for(let i=0;i<4;i++){rr(120+i*240,600,160,16,8);X.fill();}X.fillStyle='#525d6a';X.fillRect(SL,1600,SWD,SB-1600);
 X.fillStyle='#2b313a';X.fillRect(SL,1560,SWD,40);for(let i=0;i<12;i++){X.fillStyle='#3d4650';circ(SL+i*110+((t*80)%110),1580,16);X.fill();}
 const c=eo(prog(t,.2,d*.75));frontCar(540,1560,.95,{L:{uv:c},R:{uv:c},t});
 const hx=540-320*.95+lerp(0,640*.95,(Math.sin(t*1.5)+1)/2),hy=1560-210*.95;X.fillStyle='#3a4552';X.fillRect(hx-30,640,60,40);X.strokeStyle='#e5a03a';X.lineWidth=34;X.lineCap='round';X.beginPath();X.moveTo(hx,680);X.lineTo(hx,hy-150);X.lineTo(hx+70,hy-110);X.stroke();X.fillStyle='#2b313a';rr(hx+50,hy-125,60,60,14);X.fill();sprayCone(hx+80,hy-70,2.1,t,120,'rgba(120,210,255,',24);
 popLabel('DIN FABRICĂ',W/2,700,.2,42,'#1e2a38',P.white,t);popLabel('STRAT CARE LE APĂRĂ DE SOARE',W/2,1700,MARK.soare??d*.5,34,'#3fb8e6',P.ink,t);};
S.f3=(t,d)=>{ // years on the road
 roadScene(t,{salt:1,spray:1,dawn:1});sunBig(880,420,60,t);const f=eo(prog(t,.1,d*.9));
 frontCar(540,1560,.9,{L:{yel:f*.95,haze:f*.85},R:{yel:f*.95,haze:f*.85},t});
 const R=rnd(5);for(let i=0;i<10;i++){const ph=(t*1.3+R())%1;stone(lerp(200+R()*700,540+(i%2?1:-1)*290,ph),lerp(900,1370,ph),9+R()*8,t*5+i);}
 const yrs=1+Math.floor(f*4.99);label(`${yrs} ${yrs==1?'AN':'ANI'}`,900,860,40,1,'#1e2a38',P.white,P.acc);
 popLabel('SOARE',190,1050,.2,32,P.yel,P.ink,t);popLabel('SARE',190,1150,MARK.sarea??d*.2,32,'#dfe6ec',P.ink,t);popLabel('PIETRE',190,1250,MARK.pietrele??d*.3,32,'#7d7368',P.white,t);
 popLabel('GALBEN ȘI MAT',W/2,1700,MARK.galben??d*.6,44,'#c9a227',P.ink,t);};
S.f4=(t,d)=>{const G=1100;nightRoad(t,G);
 X.save();X.translate(-120,1520);X.scale(.85,.85);carD(0,0,200,{col:'#5b6b7c',t,spin:1});X.restore();
 const hx=-120+4.55*170,hy=1520-.72*170;glow(hx,hy,60,'rgba(255,230,150,A)',.7);headBeam(hx,hy,360,70,.35+.05*Math.sin(t*3));
 const m=popA(t,d*.25);if(m>.02){X.save();X.translate(840,760);X.scale(m,m);magnifier(0,0,170,()=>{X.fillStyle='#2a333d';X.fillRect(-170,-170,340,340);X.save();X.scale(1.3,1.3);X.fillStyle='#202733';rr(-95,-34,190,68,26);X.fill();X.fillStyle='#fff3c4';rr(-86,-26,172,52,22);X.fill();hlOverlay(0,0,1,{yel:.95,haze:.9});X.restore();});X.restore();X.save();X.globalAlpha=cl(m);X.strokeStyle=P.acc;X.lineWidth=5;X.setLineDash([12,10]);X.beginPath();X.moveTo(hx,hy);X.lineTo(740,880);X.stroke();X.setLineDash([]);X.restore();}
 popLabel('LUMINEAZĂ MAI SLAB',W/2,560,.15,44,P.red,P.white,t);popLabel('VEZI MAI PROST NOAPTEA',W/2,1700,MARK.noaptea??d*.6,40,'#1e2a38',P.white,t);};
S.f5=(t,d)=>{const G=1000;garage(t);const p1=MARK.neprotejat??d*.45,p2=MARK.luni??d*.75;
 const clean=eo(prog(t,.1,p1)),back=eo(prog(t,p2-.4,d*.95));const yel=t<p2-.4?.95*(1-clean):.95*back;
 zoomOn(540-320,1600-210,1.9,()=>{frontCar(540,1600,1,{L:{yel,haze:yel*.85},R:{yel:.95,haze:.85},t});});
 if(t<p1){const hx=lerp(330,760,(Math.sin(t*5)+1)/2);hand(hx,1080,1.1,-.3);X.fillStyle='#f2f2ee';X.beginPath();X.ellipse(hx-20,1010,60,26,0,0,7);X.fill();}
 popLabel('PASTĂ FRECATĂ RAPID',W/2,560,MARK.pastele??.1,40,'#c08a1a',P.white,t);popLabel('PLASTIC FĂRĂ PROTECȚIE',W/2,1450,p1,38,P.red,P.white,t);
 const c=popA(t,p2-.4);if(c>.02){X.save();X.translate(880,700);X.scale(c*.35,c*.35);calendar(0,0,1,[3,10,17,24].filter((v,i)=>i<1+Math.floor(back*4)),t);X.restore();}
 popLabel('GALBEN DIN NOU ÎN CÂTEVA LUNI',W/2,1670,p2,36,'#c9a227',P.ink,t);};
S.f6=(t,d)=>{garage(t);const m1=MARK.slefuiesti??d*.1,m2=MARK.lustruiesti??d*.38,m3=MARK.strat??d*.65;
 const yel=.95*(1-eo(prog(t,m1,m2))),haze=t<m2?.9:.9*(1-eo(prog(t,m2,m3))),uv=eo(prog(t,m3,m3+1.5));
 zoomOn(540-320,1600-210,2.1,()=>{frontCar(540,1600,1,{L:{yel,haze,uv,sparkle:uv>.9},R:{yel:.95,haze:.85},t});});
 if(t<m2){sandBlock(lerp(390,690,(Math.sin(t*6)+1)/2),1000,1.2,0);drops(540,930,6,t,220,100,4);}
 else if(t<m3){polisherTool(lerp(400,680,(Math.sin(t*2.5)+1)/2),1140,1.1,t);}
 else{sprayBottle(880,640,.8,'#3fb8e6','UV',-.7);sprayCone(820,700,2.2,t,360,'rgba(120,210,255,',40);}
 [[m1,'1. ȘLEFUIEȘTI UȘOR'],[m2,'2. LUSTRUIEȘTI'],[m3,'3. STRAT NOU DE PROTECȚIE UV']].forEach(([at,s],i)=>{const a=popA(t,at);if(a<=.02)return;label(s,W/2,1420+i*105,36,cl(a),i==2?'#3fb8e6':'#1e2a38',i==2?P.ink:P.white,P.acc);});};
S.f7=(t,d)=>{const G=1120;parkingLot(t,G);sunBig(540,480,70,t);const f=eo(prog(t,.2,d*.9));
 frontCar(290,1540,.5,{L:{uv:1},R:{uv:1},t});frontCar(800,1540,.5,{L:{yel:.95*f,haze:.85*f},R:{yel:.95*f,haze:.85*f},t});
 label('CU STRAT UV',290,1620,30,1,'#3fb8e6',P.ink);label('FĂRĂ STRAT UV',800,1620,30,1,'#1e2a38',P.white);
 popCheck(420,1380,40,d*.5,t);popCross(930,1380,40,d*.5,t);
 popLabel('FĂRĂ ULTIMUL PAS, ȚINE PUȚIN',W/2,700,d*.3,38,P.red,P.white,t);};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-210,20);stink(0,40,t,'rgba(140,170,60,',3,.5);X.restore();txt('MIROSUL URÂT DIN MAȘINĂ',90,5,38,'#fff','center',900);};
