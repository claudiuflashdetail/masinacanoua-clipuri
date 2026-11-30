// CLIP 5 — protecție înainte de sare
function layers(x,y,w,o={}){ // paint cross-section, top = coat
 const L=[['METAL','#8f9aa6',90],['GRUND','#b9c2cc',40],['CULOARE',P.paint,50],['LAC','rgba(200,230,255,.55)',36]];
 let yy=y;X.save();
 for(const [n,c,h] of L){X.fillStyle=c;X.fillRect(x,yy-h,w,h);txt(n,x+w-20,yy-h/2,26,n==='LAC'?P.ink:'#fff','right',900);yy-=h;}
 if(o.coat>0){X.fillStyle=`rgba(47,227,207,${.75*o.coat})`;X.fillRect(x,yy-26*o.coat,w,26*o.coat);}
 if(o.chip){const cx=x+w*.4;X.fillStyle=P.bg;X.beginPath();X.moveTo(cx-60,yy-1);X.lineTo(cx-20,y-90);X.lineTo(cx+30,y-90);X.lineTo(cx+70,yy-1);X.closePath();X.fill();}
 X.restore();return yy;}
function saltDrop(x,y,r){circ(x,y,r);X.fillStyle='rgba(150,210,240,.9)';X.fill();X.fillStyle='#fff';X.fillRect(x-r*.3,y-r*.3,r*.3,r*.3);X.fillRect(x+r*.1,y,r*.25,r*.25);}
S.pr0=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,3,.4);X.fillStyle=P.road;X.fillRect(SL,1400,SWD,SB-1400);
 // salt truck far left approaching
 const p=eo(prog(t,0,d));X.save();X.translate(lerp(-300,60,p),1400);X.fillStyle='#ff9f1a';rr(0,-260,300,200,20);X.fill();rr(300,-200,120,140,20);X.fill();X.fillStyle='#14171b';circ(80,-40,45);X.fill();circ(340,-40,45);X.fill();X.restore();
 car(470,1400,120,{});
 const sa=popA(t,d*.4);if(sa>0){X.save();X.translate(740,1050);X.scale(sa,sa);X.fillStyle=P.grn;X.beginPath();X.moveTo(0,-110);X.lineTo(90,-75);X.quadraticCurveTo(90,40,0,110);X.quadraticCurveTo(-90,40,-90,-75);X.closePath();X.fill();txt('?',0,0,90,'#fff','center',900);X.restore();}
};
S.pr1=(t,d)=>{bgNight();
 // equation: metal + umezeala = rugina
 const a1=popA(t,MARK.metal??d*.5),a2=popA(t,MARK.umezeala??d*.75),a3=popA(t,MARK.rugina??d*.35);
 if(a1>0){X.save();X.translate(290,1000);X.scale(a1,a1);rr(-140,-100,280,200,24);X.fillStyle='#8f9aa6';X.fill();txt('METAL',0,0,40,'#fff','center',900);X.restore();}
 if(a2>0){X.save();X.translate(790,1000);X.scale(a2,a2);X.fillStyle='#5aa9ff';X.beginPath();X.moveTo(0,-130);X.quadraticCurveTo(110,20,0,110);X.quadraticCurveTo(-110,20,0,-130);X.fill();txt('APĂ',0,20,40,'#fff','center',900);X.restore();txt('+',540,1000,110,'#fff','center',900);}
 if(a3>0){X.save();X.translate(540,1450);X.scale(a3,a3);rr(-240,-90,480,180,30);X.fillStyle=P.rust;X.fill();txt('RUGINĂ',0,4,60,'#fff','center',900);X.restore();}
 if(a2>0)txt('=',540,1250,100,'#fff','center',900);
 popLabel('+ SARE = MAI REPEDE',W/2,700,d*.85,40,'#24384c',P.white,t);
};
S.pr2=(t,d)=>{bgNight();
 const c=eo(prog(t,MARK.ascunzi??d*.4,d));
 X.save();X.translate(W/2,1100);rr(-300,-200,600,400,40);X.fillStyle='#8f9aa6';X.fill();X.restore();
 X.save();X.translate(W/2,1100-(1-c)*700);X.globalAlpha=c;rr(-320,-220,640,440,50);X.fillStyle=P.paint;X.fill();X.lineWidth=14;X.strokeStyle=P.acc;X.stroke();X.restore();
 for(let i=0;i<6;i++){const ph=(t*1.2+i/6)%1;saltDrop(240+i*120,lerp(600,840+(c>.9?0:200),ph),16);}
 popLabel('ASCUNDE METALUL',W/2,1500,MARK.ascunzi??d*.4,50,P.acc,P.ink,t);
};
S.pr3=(t,d)=>{bgNight();
 const p=prog(t,MARK.decontamineaza??d*.4,d);
 const yTop=layers(140,1300,800,{});
 // contaminants on top, removed by clay
 const R=rnd(9);for(let i=0;i<24;i++){const x=160+R()*760;if(x<140+800*eo(p))continue;X.fillStyle=i%3?'#6b4a2e':'#c8b896';circ(x,yTop-8,8+R()*6);X.fill();}
 if(p>0&&p<1){X.save();X.translate(140+800*eo(p),yTop-40);rr(-80,-50,160,70,30);X.fillStyle='#4fb0ff';X.fill();X.restore();}
 popLabel('SPALĂ',300,700,MARK.spala??.2,48,'#24384c',P.white,t);popLabel('DECONTAMINEAZĂ',720,700,MARK.decontamineaza??d*.4,44,P.acc,P.ink,t);
 popLabel('DIRECT PE LAC',W/2,1500,MARK.lac??d*.8,44,P.acc,P.ink,t);
};
S.pr4=(t,d)=>{bgNight();
 const opts=[['CEARĂ','#e8c66a',MARK.ceara??d*.4],['SEALANT','#7ad3ff',MARK.sealant??d*.6],['CERAMICĂ',P.acc,MARK.ceramica??d*.8]];
 opts.forEach(([n,c,at],i)=>{const a=popA(t,at);if(a<=0)return;X.save();X.translate(W/2,820+i*280);X.scale(a,a);rr(-330,-100,660,200,40);X.fillStyle='#1c2531';X.fill();X.lineWidth=8;X.strokeStyle=c;X.stroke();circ(-230,0,50);X.fillStyle=c;X.fill();txt(n,50,4,58,'#fff','center',900);X.restore();});
};
S.pr5=(t,d)=>{bgNight();
 // two panels: unprotected (drops sit) vs protected (drops slide)
 [[100,false,'FĂRĂ'],[570,true,'CU PROTECȚIE']].forEach(([x,prot,n])=>{X.save();X.translate(x+205,1100);X.rotate(-.25);rr(-205,-260,410,520,30);X.fillStyle=P.paint;X.fill();if(prot){X.lineWidth=10;X.strokeStyle=P.acc;X.stroke();}
  const R=rnd(prot?3:4);for(let i=0;i<9;i++){const bx=-160+R()*320,by0=-220+R()*300;const by=prot?((by0+260+t*260*(.8+R()*.4))%520)-260:by0;
   X.fillStyle='rgba(180,225,250,.9)';if(prot){circ(bx,by,22);X.fill();}else{X.beginPath();X.ellipse(bx,by,34,18,0,0,7);X.fill();X.fillStyle='#fff';X.fillRect(bx-6,by-4,8,8);}}
  X.restore();label(n,x+205,700,40,1,prot?P.acc:P.red,prot?P.ink:P.white);});
 popLabel('ALUNECĂ',785,1520,MARK.aluneca??d*.4,48,P.acc,P.ink,t);popLabel('STĂ PE LAC',315,1520,MARK.stea??d*.8,44,P.red,P.white,t);
};
S.pr6=(t,d)=>{bgGrad('#1b2a3d','#101823');X.fillStyle=P.road;X.fillRect(SL,1350,SWD,SB-1350);
 car(80,1350,198,{});
 // magnifier hits hood, then sills
 const spots=[[870,1170,MARK.capota??d*.5,'CAPOTĂ'],[520,1290,MARK.praguri??d*.8,'PRAGURI']];
 spots.forEach(([x,y,at,n])=>{const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);X.lineWidth=10;X.strokeStyle=P.yel;circ(0,0,60);X.stroke();X.fillStyle=P.rust;circ(0,0,10);X.fill();X.restore();label(n,x,n==='PRAGURI'?y+120:y-120,40,1,P.yel,P.ink);});
 popLabel('CAUTĂ CIUPITURILE',W/2,700,MARK.ciupiturile??.3,46,P.acc,P.ink,t);
};
S.pr7=(t,d)=>{bgNight();
 const y=1250;layers(140,y,800,{chip:true});
 // salt water enters the chip, rust grows
 const p=prog(t,MARK.poarta??d*.4,d);
 for(let i=0;i<5;i++){const ph=(t*.9+i/5)%1;saltDrop(lerp(430,460,ph),lerp(780,y-90,ph),14);}
 X.fillStyle=P.rust;X.beginPath();X.ellipse(460,y-60,50+180*eo(p),26+20*eo(p),0,0,7);X.fill();
 popLabel('PÂNĂ LA METAL',W/2,700,MARK.metal7??d*.3,44,P.red,P.white,t);popLabel('POARTĂ PENTRU RUGINĂ',W/2,1480,MARK.poarta??d*.4,44,P.rust,P.white,t);
};
S.pr8=(t,d)=>{bgNight();
 const y=1250;const f=eo(prog(t,MARK.creion??d*.25,d*.85));
 layers(140,y,800,{chip:f<.95});
 if(f>0){X.save();X.beginPath();X.rect(370,y-260,180,260);X.clip();X.fillStyle=P.paint;X.fillRect(370,y-262+ (1-f)*80,180,180*f);X.restore();}
 // pen
 X.save();X.translate(560-f*80,y-300);X.rotate(.6);X.fillStyle='#e9eef3';rr(-20,-260,40,260,12);X.fill();X.fillStyle=P.paint;rr(-20,-20,40,40,8);X.fill();X.restore();
 popLabel('CREION DE RETUȘ',W/2,700,MARK.creion??d*.25,46,P.acc,P.ink,t);popCheck(860,1480,55,d*.88,t);
};
S.pr9=(t,d)=>{bgGrad('#1b2a3d','#101823');
 // car tilts showing underside
 const r=eo(prog(t,0,d*.6));X.save();X.translate(W/2,1250);X.rotate(-r*.35);car(-460,0,198,{});
 if(r>.3){X.fillStyle='#4a525c';rr(-420,0,840,40,10);X.fill();X.fillStyle='#2a3038';for(let i=0;i<6;i++){rr(-380+i*130,10,90,20,6);X.fill();}}
 X.restore();popLabel('DEDESUBT',W/2,700,MARK.dedesubtul??d*.3,56,P.acc,P.ink,t);
};
S.pr10=(t,d)=>{bgNight();
 // underside view: chassis rails, sills
 X.fillStyle='#2a3038';rr(140,700,800,900,60);X.fill();X.fillStyle='#14171b';[[200,760],[200,1400],[760,760],[760,1400]].forEach(([x,y])=>{rr(x,y,120,180,30);X.fill();});
 X.fillStyle='#4a525c';rr(360,760,60,800,14);X.fill();rr(660,760,60,800,14);X.fill();rr(160,1080,760,60,14);X.fill();
 const f=eo(prog(t,MARK.tratament??d*.2,d*.85));
 X.save();X.beginPath();X.rect(140,700,800*f,900);X.clip();X.fillStyle='rgba(30,30,30,.75)';rr(140,700,800,900,60);X.fill();X.strokeStyle=P.acc;X.lineWidth=10;rr(140,700,800,900,60);X.stroke();X.restore();
 if(f>0&&f<1)sprayMist(140+800*f,1150,Math.PI*.5,t,200,'rgba(60,60,60,');
 popLabel('ANTICOROZIV',W/2,620,MARK.tratament??d*.2,48,P.acc,P.ink,t);
 popLabel('ȘASIU + PRAGURI',W/2,1700,MARK.sasiu??d*.45,44,'#24384c',P.white,t);
};
nextCard('CÂT DE DES\nSPELI IARNA?',(t)=>{X.save();X.scale(.5,.5);calendar(0,0,.5,[3,10,17],t);X.restore();});
