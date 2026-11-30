// CLIP 12 — pete de sare pe covorașe
function fibers(x,y,w,h,o={}){ // close-up carpet fibers with salt crystals
 X.save();X.translate(x,y);X.fillStyle='#22272e';X.fillRect(0,h-40,w,40);
 const R=rnd(3);for(let i=0;i<46;i++){const fx=10+i*(w-20)/45,fh=h-80-R()*60;X.strokeStyle='#3a414b';X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(fx,h-40);X.quadraticCurveTo(fx+(R()-.5)*20,h-40-fh/2,fx+(R()-.5)*14,h-40-fh);X.stroke();}
 if(o.water>0){X.fillStyle=`rgba(120,190,230,${.55*o.water})`;X.fillRect(0,h*(1-o.water*.8),w,h*o.water*.8);}
 if(o.salt>0){const R2=rnd(8);for(let i=0;i<60;i++){const s=(6+R2()*12)*o.salt;const px=R2()*w,py=60+R2()*(h-120);X.save();X.translate(px,py);X.rotate(R2()*3);X.fillStyle='rgba(245,242,235,.95)';X.fillRect(-s/2,-s/2,s,s);X.restore();}}
 X.restore();}
S.mt0=(t,d)=>{bgNight();
 matTop(200,700,680,900,{salt:eo(prog(t,0,d*.6)),seed:4});
 const a=popA(t,d*.7);if(a>0){X.save();X.translate(880,640);X.scale(a,a);circ(0,0,70);X.fillStyle=P.acc;X.fill();txt('?',0,6,96,P.ink,'center',900);X.restore();}
};
S.mt1=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,4,.4);X.fillStyle='#9aa5b1';X.fillRect(SL,1300,SWD,SB-1300);
 const R=rnd(2);X.fillStyle='rgba(245,242,235,.9)';for(let i=0;i<120;i++){circ(SL+R()*SWD,1310+R()*200,3+R()*3);X.fill();}
 const f=eo(prog(t,.2,d*.8));shoe(lerp(300,700,f),lerp(1290,1000,f),1.4,1);
 popLabel('SAREA DE PE DRUM',W/2,700,MARK.sarea??.3,48,P.rust,P.white,t);popLabel('PE PANTOFI',W/2,1640,MARK.pantofi??d*.7,46,'#24384c',P.white,t);
};
S.mt2=(t,d)=>{bgNight();
 const m1=MARK.topeste??d*.15,m2=MARK.usuca??d*.6;const water=t<m2?eo(prog(t,m1,m1+.8)):1-eo(prog(t,m2,m2+1));const salt=eo(prog(t,m2,m2+1.2));
 fibers(140,800,800,700,{water,salt});
 if(t<m1+.6){X.fillStyle='#f4f8fc';X.beginPath();X.ellipse(540,800,300*(1-prog(t,0,m1+.6)),60,0,0,7);X.fill();}
 popLabel(salt>.5?'CRISTALE DE SARE':'APA INTRĂ ÎN FIBRE',W/2,700,m1,44,salt>.5?P.salt:'#5aa9ff',P.ink,t);
};
S.mt3=(t,d)=>{bgNight();
 fibers(140,800,800,700,{salt:1});
 // vacuum nozzle sweeping, dust removed but crystals stay
 const x=lerp(160,900,(Math.sin(t*2)+1)/2);X.fillStyle='#4a525c';rr(x-110,640,220,90,20);X.fill();X.fillStyle='#2a3038';rr(x-30,420,60,230,14);X.fill();
 const R=rnd(9);for(let i=0;i<10;i++){const ph=(t*1.4+R())%1;X.fillStyle='rgba(140,120,100,.8)';circ(x+(R()-.5)*120,lerp(800,700,ph),5);X.fill();}
 popLabel('PRAFUL: DA',300,1640,MARK.praful??.3,40,P.grn,P.ink,t);popLabel('SAREA: NU',780,1640,MARK.ramane??d*.6,40,P.red,P.white,t);
};
S.mt4=(t,d)=>{bgNight();
 // beaker with salt dissolving + vinegar bottle
 const f=eo(prog(t,MARK.dizolva??.3,(MARK.dizolva??.3)+1.6));
 X.save();X.translate(360,1100);rr(-170,-260,340,520,30);X.fillStyle='rgba(235,242,248,.15)';X.fill();X.fillStyle='rgba(120,190,230,.6)';X.fillRect(-170,-120,340,380);
 const R=rnd(5);for(let i=0;i<20;i++){const s=12*(1-f);if(s>.5){X.fillStyle='#f4f2ec';X.fillRect(-140+R()*280,140+R()*100,s,s);}}X.restore();
 txt('APĂ',360,1430,40,'#fff','center',900);
 const a=popA(t,MARK.otetul??d*.55);if(a>0){X.save();X.translate(780,1100);X.scale(a,a);bottle(0,0,.9,{col:'#f1e7c4',level:.85,tag:'OȚET',tagSize:48});X.restore();}
 popLabel('PETE VECHI',780,1480,MARK.vechi??d*.8,40,P.acc,P.ink,t);
};
S.mt5=(t,d)=>{bgNight();
 const m1=MARK.amesteca??.2,m2=MARK.pulverizeaza??d*.45,m3=MARK.minut??d*.8;
 if(t<m2){ // mixing in spray bottle
  sprayCan(W/2,1080,1.5,'#5aa9ff','APĂ + OȚET');popLabel('APĂ CALDĂ',300,700,m1,40,P.red,P.white,t);popLabel('PUȚIN OȚET ALB',780,700,m1+.6,40,'#f1e7c4',P.ink,t);
 }else{matTop(220,800,640,800,{salt:1,seed:4});sprayCan(860,720,.9,'#5aa9ff','',-.6);if(t<m3)sprayMist(780,640,Math.PI*.75,t,320);
  if(t>m3){bigText('1:00',W/2,1200,110,'#fff',m3,t);}}
};
S.mt6=(t,d)=>{bgNight();
 const m2=MARK.absoarbe??d*.55;const clean=eo(prog(t,0,d));
 matTop(220,800,640,800,{salt:1-clean*.6,seed:4});
 if(t<m2){const x=lerp(320,760,(Math.sin(t*6)+1)/2);X.save();X.translate(x,1150);X.fillStyle='#8a5a2e';rr(-120,-60,240,80,20);X.fill();X.fillStyle='#e9eef3';for(let i=0;i<10;i++)X.fillRect(-110+i*22,20,8,40);X.restore();label('PERIE',W/2,700,44,1,P.acc,P.ink);}
 else{towel(lerp(380,700,(Math.sin(t*3)+1)/2),1200,1.2,0);label('MICROFIBRĂ CURATĂ',W/2,700,44,1,P.acc,P.ink);}
};
S.mt7=(t,d)=>{bgNight();const f=eo(prog(t,0,d*.9));
 matTop(220,800,640,800,{salt:(1-f)*.6,seed:4});
 const n=Math.min(3,1+Math.floor(prog(t,0,d)*3));bigText('×'+n,W/2,640,90,'#fff',.05,t);popCheck(860,700,50,d*.85,t);
};
S.mt8=(t,d)=>{bgNight();
 matTop(220,800,640,800,{wet:1-eo(prog(t,0,d*.6))});sun(860,660,50,t);
 popLabel('USCAT COMPLET',W/2,1700,MARK.complet??.3,46,P.acc,P.ink,t);
 const a=popA(t,MARK.mirosul??d*.6);if(a>0){X.save();X.globalAlpha=cl(a)*.9;for(let i=0;i<3;i++){X.strokeStyle='#9bbf5a';X.lineWidth=8;X.beginPath();for(let k=0;k<=8;k++)X.lineTo(330+i*140+Math.sin(k+t*4)*14,760-k*22);X.stroke();}X.restore();popCross(330,620,45,MARK.mirosul??d*.6,t);}
};
S.mt9=(t,d)=>{bgNight();
 matTop(200,820,680,760,{});const f=eo(prog(t,MARK.cauciuc??.3,(MARK.cauciuc??.3)+.8));
 X.save();X.translate(0,(1-f)*-600);matTop(230,850,620,700,{rubber:true});X.restore();
 popLabel('CAUCIUC PESTE TEXTIL',W/2,1700,MARK.cauciuc??.3,44,P.acc,P.ink,t);
};
nextCard('INTERIOR\nUSCAT IARNA',(t)=>{X.save();X.scale(.5,.5);X.fillStyle='#5aa9ff';X.beginPath();X.moveTo(0,-130);X.quadraticCurveTo(110,20,0,110);X.quadraticCurveTo(-110,20,0,-130);X.fill();slash(0,0,140,1);X.restore();});
