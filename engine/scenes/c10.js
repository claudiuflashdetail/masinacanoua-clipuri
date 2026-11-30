// CLIP 10 — yala înghețată
function keyBig(x,y,sc,rot,o={}){X.save();X.translate(x,y);X.rotate(rot||0);X.scale(sc,sc);
 const hot=o.hot||0;X.fillStyle=hot?`rgb(${Math.round(201+54*hot)},${Math.round(206-80*hot)},${Math.round(212-140*hot)})`:'#c9ced4';
 X.beginPath();X.moveTo(0,-22);X.lineTo(420,-22);for(let i=0;i<5;i++){X.lineTo(420-i*60,-22+((i%2)?30:10));X.lineTo(390-i*60,-22);}X.lineTo(420,22);X.lineTo(0,22);X.closePath();rr(0,-22,440,44,8);X.fill();
 if(o.broken){X.fillStyle=P.bg;X.fillRect(200,-30,30,60);}
 X.fillStyle='#2a3038';rr(-200,-90,210,180,50);X.fill();X.fillStyle='#3d4650';circ(-120,0,30);X.fill();
 if(hot>0){for(let i=0;i<3;i++){const ph=((o.t||0)*.9+i/3)%1;X.save();X.globalAlpha=(1-ph)*hot;X.strokeStyle='#ff9f5a';X.lineWidth=6;X.beginPath();for(let k=0;k<=6;k++)X.lineTo(40+k*60,-50-ph*120+Math.sin(k+ (o.t||0)*6)*8);X.stroke();X.restore();}}
 X.restore();}
S.yl0=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,40,3,.5);
 lockKey(W/2,1250,1.8,{ice:1});
 const k=Math.sin(t*20)*8*cl(prog(t,d*.3,d*.5)*2);keyBig(W/2+300+k,760,1,Math.PI/2-.3,{});
 const a=popA(t,d*.6);if(a>0){X.save();X.translate(230,700);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
S.yl1=(t,d)=>{bgNight();const k=eo(prog(t,MARK.cheia??d*.6,(MARK.cheia??d*.6)+.7));
 pins(W/2,1050,1.15,false,k);
 popLabel('PIESE MICI',W/2,760,MARK.piese??d*.3,46,P.acc,P.ink,t);
 popLabel('SE MIȘCĂ',W/2,1400,MARK.misca??d*.55,46,'#24384c',P.white,t);
};
S.yl2=(t,d)=>{bgNight();const ice=t>(MARK.inghetat??d*.4);
 pins(W/2,1050,1.15,ice,0);
 if(!ice){drops(W/2-150,780,6,t,300,180,4);}
 popLabel('APĂ ÎNGHEȚATĂ',W/2,760,MARK.inghetat??d*.4,46,'#2f5d8a',P.white,t);
 popLabel('SE BLOCHEAZĂ',W/2,1400,MARK.blocheaza??d*.75,46,P.red,P.white,t);
};
S.yl3=(t,d)=>{bgNight();lockKey(W/2,1250,1.8,{ice:1});
 const tw=Math.sin(t*12)*.12;keyBig(W/2,1250-430,1,Math.PI/2+tw*.3,{});
 popCross(840,900,60,MARK.forta??.3,t);popLabel('NU FORȚA',W/2,1620,MARK.forta??.3,56,P.red,P.white,t);
};
S.yl4=(t,d)=>{bgNight();const br=prog(t,MARK.rupe??d*.3,(MARK.rupe??d*.3)+.4);
 lockKey(W/2,1250,1.8,{ice:1});
 keyBig(W/2,1250-430-br*260,1,Math.PI/2+br*.3,{broken:br>0});
 if(br>0){X.fillStyle='#c9ced4';rr(W/2-22,1160,44,110,6);X.fill();}
 popLabel('CHEIA SE RUPE ÎN YALĂ',W/2,1620,MARK.rupe??d*.3,44,P.red,P.white,t);
};
S.yl5=(t,d)=>{bgGrad('#1b2a3d','#101823');
 lockKey(330,1100,1.3,{ice:1-eo(prog(t,d*.4,d))});
 sprayCan(800,1000,1.1,'#2f6fb5','YALE',-.6);if(t>d*.3)sprayMist(700,880,Math.PI*.85,t,260);
 popLabel('SPRAY DEZGHEȚANT',W/2,640,MARK.spray??.3,46,P.acc,P.ink,t);
};
S.yl6=(t,d)=>{bgNight();const m=eo(prog(t,MARK.topeste??d*.45,d));
 pins(W/2,1050,1.15,m<.9,0);
 if(m>0&&m<1){X.save();X.globalAlpha=1-m;for(let i=0;i<5;i++){X.fillStyle='rgba(150,210,240,.9)';circ(W/2-300+i*150,1060+m*60,14);X.fill();}X.restore();}
 popLabel('ALCOOL',W/2,760,MARK.alcool??.3,52,'#ff6fae',P.ink,t);popLabel('TOPEȘTE GHEAȚA',W/2,1400,MARK.topeste??d*.45,46,P.acc,P.ink,t);
};
S.yl7=(t,d)=>{bgNight();
 const heat=eo(prog(t,MARK.incalzeste??d*.1,(MARK.incalzeste??d*.1)+1.2)),ins=eo(prog(t,MARK.bag??d*.6,(MARK.bag??d*.6)+.8));
 lockKey(W/2,1250,1.4,{ice:1-ins*.6});
 keyBig(W/2,lerp(640,810,ins),1,Math.PI/2,{hot:heat*(1-ins*.5),t});
 popLabel('DOAR PARTEA DE METAL',W/2,560,MARK.metal??d*.3,42,P.red,P.white,t);
 popLabel('UȘOR, AȘTEAPTĂ',W/2,1640,MARK.bag??d*.6,44,P.acc,P.ink,t);
};
S.yl8=(t,d)=>{bgNight();
 X.save();X.translate(W/2,1050);X.rotate(t*2);X.strokeStyle=P.acc;X.lineWidth=18;X.lineCap='round';X.beginPath();X.arc(0,0,200,.3,Math.PI*1.7);X.stroke();X.restore();
 const an=t*2+Math.PI*1.7;arrow(W/2+Math.cos(an-.2)*200,1050+Math.sin(an-.2)*200,W/2+Math.cos(an)*200,1050+Math.sin(an)*200,P.acc,16);
 txt('×3',W/2,1060,110,'#fff','center',900);
};
S.yl9=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,20,6,.4);
 const p=prog(t,.2,d*.5),fr=eo(prog(t,MARK.ingheata??d*.7,(MARK.ingheata??d*.7)+.8));
 lockKey(W/2,1200,1.6,{ice:fr});
 kettle(760,780,1,eo(p),t);
 if(p>0&&fr<.5){X.fillStyle='rgba(255,170,120,.85)';for(let i=0;i<10;i++){const ph=(t*1.5+i/10)%1;circ(lerp(880,560,ph),lerp(720,1150,ph),8);X.fill();}}
 popCross(250,780,60,MARK.turna??.3,t);
 popLabel('ÎNGHEAȚĂ LA LOC',W/2,1620,MARK.ingheata??d*.7,46,'#2f5d8a',P.white,t);
};
S.yl10=(t,d)=>{bgNight();
 // house with spray inside, car crossed
 X.save();X.translate(330,1080);X.fillStyle='#24384c';X.beginPath();X.moveTo(-220,-60);X.lineTo(0,-260);X.lineTo(220,-60);X.closePath();X.fill();rr(-180,-60,360,320,10);X.fill();X.restore();
 sprayCan(330,1130,.6,'#2f6fb5','');popCheck(330,780,50,MARK.casa??.3,t);
 X.save();X.translate(560,1220);car(0,0,100,{});X.restore();sprayCan(830,1090,.4,'#2f6fb5','');popCross(800,900,50,MARK.masina??d*.7,t);
 popLabel('ÎN CASĂ / GEANTĂ',330,1480,MARK.casa??.3,40,P.grn,P.ink,t);popLabel('NU ÎN MAȘINĂ',790,1480,MARK.masina??d*.7,40,P.red,P.white,t);
};
nextCard('PETE DE SARE\nPE COVORAȘE?',(t)=>{X.save();X.scale(.45,.45);matTop(-200,-150,400,300,{salt:1});X.restore();});
