// CLIP 13 — interior uscat iarna
function cabin(t,o={}){ // side cross-section of cabin
 X.fillStyle='#232b35';X.beginPath();X.moveTo(60,1650);X.lineTo(60,980);X.quadraticCurveTo(200,700,520,660);X.lineTo(1020,660);X.lineTo(1020,1650);X.closePath();X.fill();
 X.save();X.strokeStyle=o.fog?`rgba(225,232,238,${.5+.45*o.fog})`:'rgba(120,160,200,.7)';X.lineWidth=30;X.beginPath();X.moveTo(80,990);X.quadraticCurveTo(210,720,520,680);X.stroke();X.restore();
 X.fillStyle='#39434e';rr(700,960,140,560,40);X.fill();rr(420,1400,420,130,40);X.fill();
 X.fillStyle='#14181d';rr(130,1580,820,50,12);X.fill();}
S.dy0=(t,d)=>{cabinSide(t,{fog:eo(prog(t,0,d)),breath:true,puddle:.6});
 const a=popA(t,d*.6);if(a>0){X.save();X.translate(860,560);X.scale(a,a);circ(0,0,70);X.fillStyle=P.acc;X.fill();txt('?',0,6,96,P.ink,'center',900);X.restore();}
};
S.dy1=(t,d)=>{winterSky(t,.4);blocks(t,1300);parkingGround(1300);snowfall(t,60,4,.6);
 const s=200,x0=60,y0=1640;car(x0,y0,s,{});
 X.save();X.translate(x0+2.0*s,y0-.98*s);X.fillStyle='#c5ccd4';X.beginPath();X.moveTo(0,0);X.lineTo(-190,-25);X.lineTo(-205,130);X.lineTo(0,130);X.closePath();X.fill();X.restore();
 const f=eo(prog(t,.1,d*.7));person(lerp(820,560,f),1720,.92,{t,walk:f<1,flip:true,breath:true});shoe(lerp(820,560,f)-30,1720,.45,1);
 const R=rnd(Math.floor(t*6));for(let i=0;i<8;i++){X.fillStyle='#f4f8fc';circ(lerp(820,560,f)-40+(R()-.5)*80,1700+R()*30,5);X.fill();}
 popLabel('ADUCI APĂ ÎNĂUNTRU',W/2,640,MARK.apa??d*.7,44,'#5aa9ff',P.ink,t);
};
S.dy2=(t,d)=>{cabinSide(t,{fog:eo(prog(t,MARK.geamuri??d*.7,d)),puddle:1});
 if(t>(MARK.evapora??d*.45)){for(let k=0;k<8;k++){const ph=((t-(MARK.evapora??d*.45))*.5+k/8)%1;const x=lerp(200+k*50,40+k*30,ph),y=lerp(1560,1000+k*20,ph);X.save();X.globalAlpha=1-ph*.5;circ(x,y,22);X.fillStyle='#7ad3ff';X.fill();txt('H₂O',x,y+1,14,P.ink,'center',900);X.restore();}}
 popLabel('COVORAȘE + MOCHETĂ',W/2,1720,MARK.covorase??.3,40,'#24384c',P.white,t);popLabel('PE GEAMURI',300,720,MARK.geamuri??d*.7,40,P.acc,P.ink,t);
};
S.dy3=(t,d)=>{bgNight();
 pov(t,eo(prog(t,0,d*.5)),{seed:6,wheel:false});
 const a=popA(t,MARK.mirosul??d*.6);if(a>0){for(let i=0;i<3;i++){X.strokeStyle='#9bbf5a';X.lineWidth=9;X.beginPath();for(let k=0;k<=8;k++)X.lineTo(400+i*140+Math.sin(k+t*4)*14,1650-k*30);X.stroke();}label('MIROS DE UMEZEALĂ',W/2,1700,40,1,'#5d7a3a',P.white);}
};
S.dy4=(t,d)=>{winterSky(t,.4);blocks(t,1300);parkingGround(1300);snowfall(t,50,5,.6);stepBadge(1,t);
 const s=200,x0=60,y0=1640;car(x0,y0,s,{});X.save();X.translate(x0+2.0*s,y0-.98*s);X.fillStyle='#c5ccd4';X.beginPath();X.moveTo(0,0);X.lineTo(-190,-25);X.lineTo(-205,130);X.lineTo(0,130);X.closePath();X.fill();X.restore();
 const k=Math.abs(Math.sin(t*6));person(700,1720-k*30,.92,{t,flip:true,breath:true});
 if(k>.85){const R=rnd(Math.floor(t*6));for(let i=0;i<14;i++){X.fillStyle='#f4f8fc';circ(700+(R()-.5)*200,1690+R()*60,5+R()*5);X.fill();}}
 popLabel('BATE ZĂPADA',W/2,800,MARK.bate??.3,50,P.acc,P.ink,t);popLabel('ÎNAINTE SĂ URCI',W/2,920,MARK.urci??d*.7,40,'#24384c',P.white,t);
};
S.dy5=(t,d)=>{winterSky(t,.4);blocks(t,1300);parkingGround(1300);stepBadge(2,t);
 const tilt=eo(prog(t,MARK.golesti??d*.65,(MARK.golesti??d*.65)+.6));
 person(300,1720,.92,{t,arm:-1.2,breath:true});
 X.save();X.translate(620,1240);X.rotate(-tilt*.6);matTop(-200,-140,400,280,{rubber:true,wet:1-tilt});X.restore();
 if(tilt>0&&tilt<1)drops(800,1320,8,t,60,300,4);
 popLabel('CAUCIUC CU MARGINI ÎNALTE',W/2,800,MARK.cauciuc??.2,40,P.acc,P.ink,t);
};
S.dy6=(t,d)=>{const r=t>(MARK.recircularea??d*.2),ac=t>(MARK.conditionat??d*.55);const clear=eo(prog(t,MARK.conditionat??d*.55,d));
 pov(t,.8*(1-clear),{seed:6,wheel:false});stepBadge(3,t);
 climatePanel(W/2,1470,.8,{ac,defrost:true,recirc:false,temp:.6});if(r)slash(W/2+72,1470,62,cl(popA(t,MARK.recircularea??d*.2)));
 if(r){for(let i=0;i<4;i++){const ph=(t*.8+i/4)%1;X.save();X.globalAlpha=1-ph;arrow(lerp(1100,800,ph),900+i*50,lerp(1020,720,ph),900+i*50,'#bfe6f5',8);X.restore();}}
 popLabel('FĂRĂ RECIRCULARE',W/2,1630,MARK.recircularea??d*.2,40,P.red,P.white,t);
 popLabel('AC SCOATE UMEZEALA',W/2,1740,MARK.conditionat??d*.55,40,P.acc,P.ink,t);
};
S.dy7=(t,d)=>{cabinSide(t,{puddle:0});stepBadge(4,t);
 const a=popA(t,MARK.absorbant??.3);if(a>0){X.save();X.translate(560,1540);X.scale(a,a);rr(-110,-40,220,80,20);X.fillStyle='#e9eef3';X.fill();X.fillStyle='#bfe6f5';const R=rnd(2);for(let i=0;i<24;i++){circ(-95+R()*190,-28+R()*56,5);X.fill();}X.restore();}
 for(let k=0;k<6;k++){const ph=(t*.7+k/6)%1;X.save();X.globalAlpha=1-ph;circ(lerp(100+k*140,560,ph),lerp(900,1520,ph),14);X.fillStyle='#7ad3ff';X.fill();X.restore();}
 popLabel('ABSORBANT DE UMIDITATE',W/2,720,MARK.absorbant??.3,42,P.acc,P.ink,t);popLabel('SUB SCAUN',W/2,840,MARK.scaun??d*.7,40,'#24384c',P.white,t);
};
S.dy8=(t,d)=>{garage(t);
 // carpet layers: mat lifted, wet underlay drying
 const lift=eo(prog(t,.1,d*.4)),dry=eo(prog(t,MARK.usuc??d*.5,d));
 X.fillStyle='#2b3138';rr(140,1150,800,160,20);X.fill();X.fillStyle=`rgba(90,140,190,${.8*(1-dry)})`;rr(140,1150,800,160,20);X.fill();
 X.save();X.translate(140,1150-lift*360);X.rotate(-lift*.15);X.fillStyle='#15181c';rr(0,-60,800,60,14);X.fill();X.restore();
 if(dry>0){sun(860,700,50,t);}
 const m=popA(t,MARK.mucegaiul??d*.85);if(m>0){X.save();X.globalAlpha=cl(m)*(1-dry);X.fillStyle='#5d7a3a';for(let i=0;i<6;i++){circ(240+i*120,1240,22);X.fill();}X.restore();popCross(860,1450,50,MARK.mucegaiul??d*.85,t);}
 popLabel('MOCHETA UDĂ',W/2,1450,MARK.mocheta??.2,44,'#5aa9ff',P.ink,t);popLabel('USUC-O',W/2,1580,MARK.usuc??d*.5,48,P.acc,P.ink,t);
};
nextCard('ZĂPADĂ\nPE PLAFON?',(t)=>{X.save();X.scale(.38,.38);car(-230,120,100,{});snowOnCar(-230,120,100,1.4);X.restore();});
