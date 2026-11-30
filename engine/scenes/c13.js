// CLIP 13 — interior uscat iarna
function cabin(t,o={}){ // side cross-section of cabin
 X.fillStyle='#232b35';X.beginPath();X.moveTo(60,1650);X.lineTo(60,980);X.quadraticCurveTo(200,700,520,660);X.lineTo(1020,660);X.lineTo(1020,1650);X.closePath();X.fill();
 X.save();X.strokeStyle=o.fog?`rgba(225,232,238,${.5+.45*o.fog})`:'rgba(120,160,200,.7)';X.lineWidth=30;X.beginPath();X.moveTo(80,990);X.quadraticCurveTo(210,720,520,680);X.stroke();X.restore();
 X.fillStyle='#39434e';rr(700,960,140,560,40);X.fill();rr(420,1400,420,130,40);X.fill();
 X.fillStyle='#14181d';rr(130,1580,820,50,12);X.fill();}
S.dy0=(t,d)=>{bgNight();cabin(t,{fog:eo(prog(t,0,d))});
 X.fillStyle='rgba(120,190,230,.75)';X.beginPath();X.ellipse(380,1585,200,16,0,0,7);X.fill();
 const a=popA(t,d*.6);if(a>0){X.save();X.translate(860,560);X.scale(a,a);circ(0,0,70);X.fillStyle=P.acc;X.fill();txt('?',0,6,96,P.ink,'center',900);X.restore();}
};
S.dy1=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,4,.5);
 // open door with foot stepping in carrying snow
 X.fillStyle='#232b35';rr(160,700,760,900,50);X.fill();X.fillStyle='#14181d';rr(200,1380,680,180,20);X.fill();
 const f=eo(prog(t,.1,d*.6));shoe(lerp(-100,520,f),lerp(1100,1380,f),1.3,1);
 if(f>.9){X.fillStyle='rgba(120,190,230,.7)';X.beginPath();X.ellipse(520,1420,170*prog(t,d*.6,d),18,0,0,7);X.fill();}
 popLabel('ADUCI APĂ ÎNĂUNTRU',W/2,1700,MARK.apa??d*.7,44,'#5aa9ff',P.ink,t);
};
S.dy2=(t,d)=>{bgNight();cabin(t,{fog:eo(prog(t,MARK.geamuri??d*.7,d))});
 X.fillStyle='rgba(120,190,230,.75)';X.beginPath();X.ellipse(500,1585,300,18,0,0,7);X.fill();
 if(t>(MARK.evapora??d*.45)){for(let k=0;k<8;k++){const ph=((t-(MARK.evapora??d*.45))*.5+k/8)%1;const x=lerp(300+k*50,180+k*30,ph),y=lerp(1560,760+k*20,ph);X.save();X.globalAlpha=1-ph*.5;circ(x,y,22);X.fillStyle='#7ad3ff';X.fill();txt('H₂O',x,y+1,14,P.ink,'center',900);X.restore();}}
 popLabel('COVORAȘE + MOCHETĂ',W/2,1720,MARK.covorase??.3,40,'#24384c',P.white,t);popLabel('PE GEAMURI',300,600,MARK.geamuri??d*.7,40,P.acc,P.ink,t);
};
S.dy3=(t,d)=>{bgNight();
 pov(t,eo(prog(t,0,d*.5)),{seed:6,wheel:false});
 const a=popA(t,MARK.mirosul??d*.6);if(a>0){for(let i=0;i<3;i++){X.strokeStyle='#9bbf5a';X.lineWidth=9;X.beginPath();for(let k=0;k<=8;k++)X.lineTo(400+i*140+Math.sin(k+t*4)*14,1650-k*30);X.stroke();}label('MIROS DE UMEZEALĂ',W/2,1700,40,1,'#5d7a3a',P.white);}
};
S.dy4=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,5,.5);stepBadge(1,t);
 const k=Math.abs(Math.sin(t*6));shoe(W/2,1150-k*60,1.6,1-eo(prog(t,.2,d*.9)));
 if(k>.9){const R=rnd(Math.floor(t*6));for(let i=0;i<12;i++){X.fillStyle='#f4f8fc';circ(W/2+(R()-.5)*360,1180+R()*120,6+R()*6);X.fill();}}
 popLabel('BATE ZĂPADA',W/2,1500,MARK.bate??.3,50,P.acc,P.ink,t);popLabel('ÎNAINTE SĂ URCI',W/2,1620,MARK.urci??d*.7,40,'#24384c',P.white,t);
};
S.dy5=(t,d)=>{bgNight();stepBadge(2,t);
 const tilt=eo(prog(t,MARK.golesti??d*.65,(MARK.golesti??d*.65)+.6));
 X.save();X.translate(W/2,1150);X.rotate(-tilt*.5);matTop(-320,-220,640,440,{rubber:true,wet:1-tilt});X.restore();
 if(tilt>0&&tilt<1)drops(W/2+300,1150,8,t,80,300,4);
 popLabel('CAUCIUC CU MARGINI ÎNALTE',W/2,1550,MARK.cauciuc??.2,40,P.acc,P.ink,t);
};
S.dy6=(t,d)=>{bgGrad('#121a22','#0c1116');stepBadge(3,t);
 const r=t>(MARK.recircularea??d*.2),ac=t>(MARK.conditionat??d*.55);
 climatePanel(W/2,1050,1.3,{ac,defrost:false,recirc:false,temp:.5});
 if(r)slash(W/2+117,1050,95,cl(popA(t,MARK.recircularea??d*.2)));
 popLabel('FĂRĂ RECIRCULARE',W/2,1350,MARK.recircularea??d*.2,40,P.red,P.white,t);
 popLabel('AC SCOATE UMEZEALA',W/2,1470,MARK.conditionat??d*.55,40,P.acc,P.ink,t);
};
S.dy7=(t,d)=>{bgNight();stepBadge(4,t);
 X.fillStyle='#39434e';rr(260,1000,560,160,40);X.fill();rr(700,640,140,480,40);X.fill();
 const a=popA(t,MARK.absorbant??.3);if(a>0){X.save();X.translate(500,1260);X.scale(a,a);rr(-130,-70,260,140,24);X.fillStyle='#e9eef3';X.fill();X.fillStyle='#bfe6f5';const R=rnd(2);for(let i=0;i<30;i++){circ(-110+R()*220,-50+R()*100,6);X.fill();}X.restore();}
 for(let k=0;k<5;k++){const ph=(t*.7+k/5)%1;X.save();X.globalAlpha=1-ph;circ(lerp(200+k*120,500,ph),lerp(900,1240,ph),14);X.fillStyle='#7ad3ff';X.fill();X.restore();}
 popLabel('ABSORBANT DE UMIDITATE',W/2,1500,MARK.absorbant??.3,42,P.acc,P.ink,t);popLabel('SUB SCAUN',W/2,1620,MARK.scaun??d*.7,40,'#24384c',P.white,t);
};
S.dy8=(t,d)=>{bgNight();
 // carpet layers: mat lifted, wet underlay drying
 const lift=eo(prog(t,.1,d*.4)),dry=eo(prog(t,MARK.usuc??d*.5,d));
 X.fillStyle='#2b3138';rr(140,1150,800,160,20);X.fill();X.fillStyle=`rgba(90,140,190,${.8*(1-dry)})`;rr(140,1150,800,160,20);X.fill();
 X.save();X.translate(140,1150-lift*360);X.rotate(-lift*.15);X.fillStyle='#15181c';rr(0,-60,800,60,14);X.fill();X.restore();
 if(dry>0){sun(860,700,50,t);}
 const m=popA(t,MARK.mucegaiul??d*.85);if(m>0){X.save();X.globalAlpha=cl(m)*(1-dry);X.fillStyle='#5d7a3a';for(let i=0;i<6;i++){circ(240+i*120,1240,22);X.fill();}X.restore();popCross(860,1450,50,MARK.mucegaiul??d*.85,t);}
 popLabel('MOCHETA UDĂ',W/2,1450,MARK.mocheta??.2,44,'#5aa9ff',P.ink,t);popLabel('USUC-O',W/2,1580,MARK.usuc??d*.5,48,P.acc,P.ink,t);
};
nextCard('ZĂPADĂ\nPE PLAFON?',(t)=>{X.save();X.scale(.38,.38);car(-230,120,100,{});snowOnCar(-230,120,100,1.4);X.restore();});
