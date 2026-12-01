// CLIP 22 v3 — de ce mănușă și nu burete, de ce două găleți (explicat de la zero)
function garageBg(t){garage(t);X.fillStyle='#6b7480';X.fillRect(SL,1660,SWD,SB-1660);X.strokeStyle='rgba(255,255,255,.08)';X.lineWidth=3;for(let i=0;i<14;i++){X.beginPath();X.moveTo(SL+i*120,1660);X.lineTo(SL+i*120-120,SB);X.stroke();}
 X.fillStyle='#4a5563';rr(860,900,300,500,10);X.fill();for(let i=0;i<4;i++){X.fillStyle='#39434e';rr(880,930+i*110,260,90,6);X.fill();}}
function sponge(x,y,sc,rot=0,dirt=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle='#f5c542';rr(-110,-60,220,120,22);X.fill();X.fillStyle='#d9a92a';rr(-110,20,220,40,14);X.fill();const R=rnd(5);X.fillStyle='rgba(180,140,40,.6)';for(let i=0;i<40;i++){circ(-100+R()*200,-50+R()*90,2+R()*3);X.fill();}if(dirt>0){X.fillStyle=`rgba(110,85,60,${dirt})`;for(let i=0;i<20;i++){circ(-100+R()*200,40+R()*16,3+R()*3);X.fill();}}X.restore();}
function fibers(x0,x1,base,len,t,grit){
 for(let x=x0;x<=x1;x+=14){X.strokeStyle='#2fe3cf';X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(x,base);X.quadraticCurveTo(x+Math.sin(x*.1+t*3)*10,base+len*.5,x+Math.sin(x*.07+t*2)*8,base+len);X.stroke();}
 if(grit){const R=rnd(4);for(let i=0;i<10;i++){const gx=x0+R()*(x1-x0),gy=lerp(base+len+10,base+len*.35,grit);gritStones(gx-4,gx+4,gy,1,i+3,0,1,1.1);}}}
S.g0=(t,d)=>{X.save();X.translate(540,1750);X.scale(1.3,1.3);X.translate(-540,-1750);garageBg(t);const s=230,x=-200,y=1740;carD(x,y,s,{col:'#1b1f26'});
 bucket(860,1820,.75,{suds:true,water:'rgba(122,98,70,.9)'});const sx=x+lerp(2.4,3.6,(Math.sin(t*2.6)+1)/2)*s,sy=y-.85*s;
 X.save();X.translate(x,y);X.scale(s,s);X.beginPath();X.rect(2.3,-1.0,1.4,.3);X.clip();X.strokeStyle='rgba(255,255,255,.7)';X.lineWidth=.004;const R=rnd(3);for(let i=0;i<30;i++){const cx=2.4+R()*1.2,cy=-.9+R()*.15;X.beginPath();X.arc(cx,cy,.05+R()*.1,R()*6,R()*6+.6);X.stroke();}X.restore();
 sponge(sx,sy,.55,0,.6);personD(sx+90,1820,1.0,{t,face:-1,arm:-.9});X.restore();
 const a=popA(t,d*.5);if(a>0){X.save();X.translate(240,600);X.scale(a,a);circ(0,0,74);X.fillStyle=P.acc;X.fill();txt('?',0,6,100,P.ink,'center',900);X.restore();}
 popLabel('GĂLEATĂ + BURETE',W/2,860,d*.25,46,'#1e2a38',P.white,t);
};
S.g1=(t,d)=>{bgGrad('#101820','#19232f');const tops=paintSection(SL,1300,SWD,{col:'#1b1f26'});const f=eo(prog(t,0,d*.8));
 X.fillStyle='rgba(150,135,110,.6)';X.fillRect(SL,tops[0]-14,SWD,14*(1-f*.5));
 const R=rnd(6);for(let i=0;i<18;i++){const x=SL+R()*SWD,lift=f*(60+R()*220);gritStones(x-5,x+5,tops[0]-lift,1,i+4,0,1,1.1);}
 const hx=lerp(200,880,(Math.sin(t*3)+1)/2);sponge(hx,tops[0]-80,1.3,0,.4);hand(hx+20,tops[0]-280,1.2,0);
 popLabel('PRAF ȘI NISIP',W/2,620,MARK.nisip1??d*.4,48,'#5a4a36',P.white,t);
};
S.g2=(t,d)=>{bgGrad('#101820','#19232f');const tops=paintSection(SL,1300,SWD,{col:'#1b1f26'});const f=eio(prog(t,d*.1,d*.95));const sx=lerp(980,120,f);
 X.save();X.beginPath();X.rect(sx,0,SR-sx,SB);X.clip();X.strokeStyle='rgba(255,255,255,.85)';X.lineWidth=3;for(let i=0;i<10;i++){X.beginPath();X.moveTo(sx,tops[0]+5+i*5);X.lineTo(SR,tops[0]+5+i*5);X.stroke();}X.restore();
 sponge(sx,tops[0]-80,1.6,0,.8);gritStones(sx-150,sx+150,tops[0],9,7,0,1,1.2);hand(sx+30,tops[0]-300,1.2,0);
 const m=popA(t,d*.3);if(m>0){X.save();X.translate(300,620);X.scale(m,m);magnifier(0,0,180,()=>{X.fillStyle='#1b1f26';X.fillRect(-180,-180,360,360);X.fillStyle='#f5c542';X.fillRect(-180,-180,360,170);gritStones(-160,160,0,6,3,0,1,1.8);X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=4;for(let i=0;i<4;i++){X.beginPath();X.moveTo(-180,20+i*12);X.lineTo(180,20+i*12);X.stroke();}});X.restore();txt('NISIP PRINS SUB BURETE',300,840,30,P.red,'center',900);}
 popLabel('FAȚĂ PLATĂ = ZGÂRIE',W/2,1700,MARK.plata??d*.4,46,P.red,P.white,t);
};
S.g3=(t,d)=>{bgGrad('#101820','#19232f');const tops=paintSection(SL,1300,SWD,{col:'#1b1f26'});const f=eo(prog(t,d*.15,d*.8));
 X.fillStyle='#24bfb0';rr(SL,700,SWD,260,40);X.fill();X.fillStyle='rgba(255,255,255,.15)';rr(SL,700,SWD,40,20);X.fill();
 fibers(40,1040,940,tops[0]-950,t,f);
 popLabel('MĂNUȘA: FIRE LUNGI ȘI MOI',W/2,560,MARK.manusa3??d*.1,42,P.acc,P.ink,t);popLabel('NISIPUL INTRĂ ÎNTRE FIRE',W/2,1660,MARK.departe??d*.6,40,P.grn,P.ink,t);popCheck(W/2,1530,40,d*.8,t);
};
S.g4=(t,d)=>{bgGrad('#101820','#19232f');const f=eo(prog(t,d*.2,d*.95));bucketCut(540,1680,1.5,{suds:true,dirty:f*.8,grit:Math.round(14*f)+1});
 const dip=(Math.sin(t*3)+1)/2;mitt(540,lerp(620,1020,dip),1.2,0,'#2fe3cf',.6*(1-f));hand(560,lerp(490,890,dip),1.2,0);
 for(let i=0;i<10;i++){const ph=(t*.9+i/10)%1;gritStones(440+i*20,446+i*20,lerp(1080,1500,ph),1,i+2,0,1,.9);}
 popLabel('NISIPUL CADE ÎN APĂ',W/2,1700,MARK.cade??d*.6,44,'#5a4a36',P.white,t);
};
S.g5=(t,d)=>{const half=t<d*.5;
 if(half){bgGrad('#101820','#19232f');bucketCut(540,1680,1.5,{suds:true,dirty:.8,grit:14});const up=eo(prog(t,0,d*.45));mitt(540,lerp(1050,600,up),1.2,0,'#2fe3cf',.8*up);gritStones(450,630,lerp(1110,660,up),8,9,0,1,1);hand(560,lerp(920,470,up),1.2,0);popLabel('IEI NISIPUL ÎNAPOI',W/2,560,MARK.inapoi??d*.2,46,P.red,P.white,t);}
 else{bgGrad('#101820','#19232f');const tops=paintSection(SL,1300,SWD,{col:'#1b1f26'});const sx=lerp(980,140,eio(prog(t,d*.5,d)));X.save();X.beginPath();X.rect(sx,0,SR-sx,SB);X.clip();X.strokeStyle='rgba(255,255,255,.85)';X.lineWidth=3;for(let i=0;i<8;i++){X.beginPath();X.moveTo(sx,tops[0]+6+i*5);X.lineTo(SR,tops[0]+6+i*5);X.stroke();}X.restore();
  mitt(sx,tops[0]-110,1.5,0,'#2fe3cf',.8);gritStones(sx-120,sx+120,tops[0],8,5,0,1,1.2);popLabel('ȘI ÎL FRECI DIN NOU PE MAȘINĂ',W/2,560,d*.52,40,P.red,P.white,t);popCross(W/2,700,44,d*.6,t);}
};
S.g6=(t,d)=>{garageBg(t);X.fillStyle='rgba(10,14,20,.45)';X.fillRect(SL,ST,SWD,SHT);
 const a=popA(t,MARK.sampon6??d*.35);if(a>0){X.save();X.translate(290,1620);X.scale(a,a);bucketCut(0,0,1,{suds:true});X.restore();label('APĂ + ȘAMPON',290,1000,38,cl(a),'#2f6fb5',P.white);}
 const b=popA(t,MARK.curata6??d*.7);if(b>0){X.save();X.translate(790,1620);X.scale(b,b);bucketCut(0,0,1,{col:'#c8323c'});X.restore();label('DOAR APĂ CURATĂ',790,1000,38,cl(b),'#c8323c',P.white);}
 popLabel('DOUĂ GĂLEȚI',W/2,600,MARK.doua??d*.1,50,P.acc,P.ink,t);
};
S.g7=(t,d)=>{X.save();X.translate(540,1800);X.scale(1.25,1.25);X.translate(-540,-1800);garageBg(t);const s=210,x=-240,y=1700;carD(x,y,s,{col:'#1b1f26'});
 bucket(640,1860,.6,{suds:true,label:'ȘAMPON'});bucket(930,1860,.6,{col:'#c8323c',label:'CURATĂ'});
 const st=Math.min(2,Math.floor((t/d)*3));const pos=[[x+2.6*s,y-.85*s],[930,1640],[640,1640]][st];
 mitt(pos[0],pos[1],.75,0,'#2fe3cf',st==0?.5:0);if(st==1){for(let i=0;i<8;i++){const ph=(t*3+i/8)%1;X.fillStyle='rgba(122,98,70,.9)';circ(910+i*6,1700+ph*100,5);X.fill();}}
 X.restore();
 const L=[['SPELI O BUCATĂ DIN MAȘINĂ',d*.02],['CLĂTEȘTI MĂNUȘA ÎN APĂ CURATĂ',MARK.clatesti7??d*.33],['ABIA APOI ÎN ȘAMPON',MARK.abia7??d*.7]];
 L.forEach(([n,at],i)=>{const a=popA(t,at);if(a<=0)return;X.save();X.translate(540,560+i*110);X.scale(a,a);circ(-400,0,34);X.fillStyle=i==st?P.acc:'#3a434e';X.fill();txt(''+(i+1),-400,2,36,i==st?P.ink:'#fff','center',900);label(n,30,0,34,1,'#1e2a38',P.white);X.restore();});
};
S.g8=(t,d)=>{bgGrad('#101820','#19232f');bucketCut(540,1650,1.6,{col:'#c8323c',guard:true,grit:16,settle:true,t});
 const dip=(Math.sin(t*2.6)+1)/2;mitt(540,lerp(700,1150,dip),1.1,0,'#2fe3cf',.2*(1-dip));
 popLabel('GRĂTAR DE PLASTIC PE FUND',W/2,560,MARK.gratar??d*.2,42,P.acc,P.ink,t);popLabel('NISIPUL RĂMÂNE SUB EL',W/2,690,MARK.sub??d*.6,40,'#1e2a38',P.white,t);
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-210,10);sprayBottle(0,40,.6,'#ffcc33','VASE',0);X.restore();txt('DETERGENT DE VASE?',90,5,40,'#fff','center',900);};
