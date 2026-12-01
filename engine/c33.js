// CLIP 33 — ce face de fapt polishul
function polishBottle(x,y,sc,lab='POLISH',col='#e5484d'){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle=col;rr(-60,-160,120,220,30);X.fill();X.fillStyle='#f4f6f8';rr(-46,-90,92,80,10);X.fill();txt(lab,0,-50,lab.length>6?16:22,'#111','center',900);X.fillStyle='#2a3038';rr(-24,-200,48,44,10);X.fill();X.restore();}
S.q0=(t,d)=>{garage(t);const s=230,x=-300,y=1600;carD(x,y,s,{col:'#2a2f3a',t});
 const px=lerp(160,620,(Math.sin(t*1.6)+1)/2);polisherTool(px,y-1.1*s+10,.9,t);personD(Math.min(1000,px+330),1700,.75,{t,face:-1,arm:-1.2});
 X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();X.save();X.translate(px,y-1.0*s);X.scale(1,.5);swirlHalo(0,0,160,1,4,60);X.restore();X.restore();
 const q=popA(t,d*.5);if(q>.02){X.save();X.translate(540,700);X.scale(q,q);circ(0,0,64);X.fillStyle=P.acc;X.fill();txt('?',0,6,84,P.ink,'center',900);X.restore();}};
S.q1=(t,d)=>{studio(t);X.fillStyle='#8a94a0';X.fillRect(180,900,14,60);X.fillRect(886,900,14,60);X.save();X.translate(-260,1640);carD(0,0,230,{col:'#2a2f3a',t});X.restore();X.fillStyle='#3d4650';rr(140,900,800,24,8);X.fill();
 const it=[[260,'CEARĂ','#ffcc66',MARK.ceara??.3],[540,'ȘAMPON','#2fe3cf',MARK.sampon??d*.55],[820,'POLISH','#e5484d',d*.75]];
 it.forEach(([bx,n,c,at],i)=>{polishBottle(bx,900,.9,n,c);if(i<2)popCross(bx+60,680,30,at,t);else popCheck(bx+60,680,30,at,t);});
 popLabel('POLISHUL NU E CEARĂ ȘI NICI ȘAMPON',W/2,1060,.2,34,'#1e2a38',P.white,t);};
S.q2=(t,d)=>{bgGrad('#dfe4ea','#b9c2cc');glow(540,420,420,'rgba(255,255,255,A)',.6);hoodPlane(820,'#2a2f3a');
 polisherTool(380,1320,1.2,t);const sq=eo(prog(t,.1,d*.4));polishBottle(380,lerp(1000,1080,sq),.8);X.fillStyle='#f2e6e6';X.beginPath();X.ellipse(380,1290,40*sq,12*sq,0,0,7);X.fill();
 const m=popA(t,MARK.particule??d*.3);if(m>.02){X.save();X.translate(780,900);X.scale(m,m);magnifier(0,0,200,()=>{X.fillStyle='#f2e6e6';X.fillRect(-200,-200,400,400);abrasiveParticles(0,0,180,t,60,5);});X.restore();X.save();X.globalAlpha=cl(m);X.strokeStyle=P.acc;X.lineWidth=4;X.setLineDash([12,10]);X.beginPath();X.moveTo(430,1290);X.lineTo(640,1040);X.stroke();X.setLineDash([]);X.restore();}
 const h=popA(t,MARK.smirghel??d*.65);if(h>.02){X.save();X.translate(820,1420);X.scale(h,h);sandBlock(0,0,1,0);X.restore();label('CA UN ȘMIRGHEL LICHID',W/2,1700,36,cl(h),'#c9a46a',P.ink);}
 popLabel('PARTICULE FOARTE FINE',W/2,560,MARK.particule??d*.3,40,'#e5484d',P.white,t);};
S.q3=(t,d)=>{bgGrad('#101820','#19232f');X.save();X.translate(60,860);X.scale(.55,.55);carD(0,0,240,{col:'#2a2f3a',t});X.restore();
 X.strokeStyle=P.acc;X.lineWidth=4;X.setLineDash([12,10]);X.beginPath();X.moveTo(500,740);X.lineTo(200,1090);X.moveTo(500,740);X.lineTo(900,1090);X.stroke();X.setLineDash([]);circ(500,740,26);X.strokeStyle=P.acc;X.stroke();
 lacGrooves(SL,1150,SWD,60*eo(prog(t,MARK.santulete??d*.6,d*.9)),0,5);
 popLabel('LACUL = STRATUL TRANSPARENT',W/2,1500,MARK.lacul??.2,36,'#3fb8e6',P.ink,t);popLabel('ZGÂRIETURI = ȘĂNȚULEȚE',W/2,1680,MARK.santulete??d*.6,40,P.red,P.white,t);};
S.q4=(t,d)=>{bgGrad('#101820','#19232f');const lv=eo(prog(t,.3,d*.75));const top=lacGrooves(SL,1250,SWD,60,lv,5);
 X.save();X.translate(lerp(250,830,(Math.sin(t*1.8)+1)/2),top-30);X.fillStyle='#e5484d';X.beginPath();X.ellipse(0,0,170,30,0,0,7);X.fill();abrasiveParticles(0,20,150,t,30,2);X.fillStyle='#22262e';rr(-60,-260,120,230,30);X.fill();X.fillStyle='#ffcc33';rr(-50,-300,240,70,30);X.fill();X.restore();
 popLabel('ȘLEFUIEȘTE LACUL DIN JUR',W/2,580,.2,40,'#e5484d',P.white,t);popLabel('PÂNĂ LA FUNDUL ZGÂRIETURII',W/2,760,MARK.fundului??d*.45,36,'#1e2a38',P.white,t);
 popLabel('NETEDĂ ȘI LUCIOASĂ',W/2,1690,MARK.neteda??d*.8,42,P.grn,P.ink,t);};
S.q5=(t,d)=>{studio(t);const s=230,x=-300,y=1600;carD(x,y,s,{col:'#2a2f3a',t});const f=eo(prog(t,.2,d*.6));
 X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();glow(560,1380,150,'rgba(255,240,200,A)',.85);X.save();X.translate(560,1380);X.scale(1,.6);swirlHalo(0,0,340,1-f,9,150);X.restore();X.restore();
 const px=lerp(250,700,(Math.sin(t*1.6)+1)/2);polisherTool(px,y-1.1*s+10,.9,t);personD(Math.min(1000,px+330),1700,.75,{t,face:-1,arm:-1.2});
 popLabel('CHIAR DISPAR',W/2,600,MARK.dispar??.3,48,P.grn,P.ink,t);popLabel('NU DOAR SE ASCUND',W/2,1700,MARK.ascund??d*.6,42,'#1e2a38',P.white,t);};
S.q6=(t,d)=>{if(carIntro(t,'#2a2f3a',(tt)=>parkingLot(tt,1100)))return;bgGrad('#101820','#19232f');const n=Math.min(4,Math.floor(prog(t,.1,d*.5)*5));
 const tops=paintSection(SL,1260,SWD,{col:'#2a2f3a'});X.fillStyle='#11161d';X.fillRect(SL,tops[0]-2,SWD,2+n*10);
 for(let i=0;i<n;i++){X.fillStyle='rgba(255,255,255,.7)';txt(`POLISH ${i+1}`,170+i*230,tops[0]-40,24,'#e5484d','center',900);}
 const p=popA(t,MARK.foi??d*.65);if(p>.02){X.save();X.translate(0,0);X.globalAlpha=cl(p);paperSheet(160,760,760,90);txt('O FOAIE DE HÂRTIE',540,805,30,'#333','center',900);X.fillStyle='rgba(205,232,255,.9)';X.fillRect(160,900,380,45);txt('LACUL ≈ JUMĂTATE',740,922,28,'#cde8ff','left',900);X.restore();}
 popLabel('FIECARE POLISH IA DIN LAC',W/2,580,.2,40,P.red,P.white,t);};
S.q7=(t,d)=>{const G=1180;dayStreet(t,G);X.save();X.translate(40,1640);carD(0,0,210,{col:'#2a2f3a',t});X.restore();
 X.fillStyle='#59636e';X.fillRect(170,1000,24,180);X.fillRect(886,1000,24,180);X.save();X.translate(540,850);X.fillStyle='#1e2a38';rr(-420,-150,840,300,30);X.fill();const yrs=['AN 1','AN 2','AN 3','AN 4'];yrs.forEach((s,i)=>{txt(s,-315+i*210,-90,28,'#dfe6ec','center',900);const on=i==0||i==3;if(on&&t>(MARK.rar??.3)+i*.3)polishBottle(-315+i*210,60,.5);else{X.fillStyle='#2c3845';circ(-315+i*210,30,40);X.fill();}});X.restore();
 popLabel('RAR',W/2,580,MARK.rar??.3,54,'#e5484d',P.white,t);popLabel('DOAR CÂND AI ZGÂRIETURI',W/2,1120,MARK.zgarieturi??d*.5,36,P.acc,P.ink,t);};
S.q8=(t,d)=>{garage(t);const s=230,x=-300,y=1600;carD(x,y,s,{col:'#2a2f3a',t});
 const pass=eo(prog(t,MARK.ceara8??.3,d*.7));const px=lerp(150,800,pass);applicatorPad(px,y-1.0*s,.8);
 X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();X.fillStyle='rgba(255,255,255,.12)';X.fillRect(SL,y-1.5*s,px-SL,1.2*s);X.restore();
 personD(Math.min(1010,px+260),1700,.72,{t,face:-1,arm:-1.0});
 
 popLabel('DUPĂ POLISH: CEARĂ',W/2,600,MARK.ceara8??.3,42,'#ffcc66',P.ink,t);popLabel('POLISHUL NU PROTEJEAZĂ',W/2,1700,MARK.protejeaza??d*.7,40,P.red,P.white,t);};
window.NEXT_LABEL='URMĂREȘTE-NE';
window.NEXT_ICON=(t)=>{txt('MAI MULTE CLIPURI',0,5,44,'#fff','center',900);};
