// CLIP 24 — cârpa uscată pe praf
function dustOn(x,y,s,a,seed=3){if(a<=0)return;X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.clip();X.fillStyle=`rgba(200,185,160,${.45*a})`;X.fillRect(0,-1.6,5,1.4);const R=rnd(seed);for(let i=0;i<500;i++){X.fillStyle=`rgba(${R()<.5?'180,165,140':'150,135,110'},${.6*a})`;circ(R()*4.8,-1.5+R()*1.2,.004+R()*.006);X.fill();}X.restore();}
function rag(x,y,sc,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle='#e9e2d6';X.beginPath();X.moveTo(-110,-70);X.quadraticCurveTo(0,-95,110,-70);X.lineTo(120,70);X.quadraticCurveTo(0,90,-120,70);X.closePath();X.fill();X.strokeStyle='#cfc4b2';X.lineWidth=4;for(let i=0;i<5;i++){X.beginPath();X.moveTo(-100,-40+i*25);X.lineTo(100,-44+i*25);X.stroke();}X.restore();}
S.c0=(t,d)=>{const G=1350;daySky(G);apartmentBlock(-200,G,440,640,95,t,true);apartmentBlock(720,G,480,700,97,t,true);X.fillStyle='#9aa3ad';X.fillRect(SL,G,SWD,SB-G);
 const s=230,x=-200,y=1760;carD(x,y,s,{col:'#1b1f26'});dustOn(x,y,s,1);
 const rx=x+lerp(3.3,4.2,(Math.sin(t*4)+1)/2)*s,ry=y-.95*s;X.save();X.translate(x,y);X.scale(s,s);X.beginPath();X.rect(3.3,-1.1,(rx-x)/s-3.3,.4);X.clip();X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=.004;const R=rnd(2);for(let i=0;i<30;i++){const yy=-1.0+R()*.12;X.beginPath();X.moveTo(3.3,yy);X.lineTo(4.4,yy+R()*.01);X.stroke();}X.restore();
 rag(rx,ry,.7,0);personD(1000,1810,1.0,{t,face:-1,arm:-1.1});
 for(let i=0;i<14;i++){const ph=(t*1.3+i/14)%1;X.fillStyle=`rgba(200,185,160,${1-ph})`;circ(rx+(i-7)*12,ry-20-ph*120,3);X.fill();}
 const a=popA(t,d*.5);if(a>0){X.save();X.translate(240,600);X.scale(a,a);circ(0,0,74);X.fillStyle=P.acc;X.fill();txt('?',0,6,100,P.ink,'center',900);X.restore();}
};
S.c1=(t,d)=>{bgGrad('#0f1720','#18222e');
 X.save();X.translate(540,980);magnifier(0,0,420,()=>{X.fillStyle='#1b1f26';X.fillRect(-420,-420,840,840);const R=rnd(5);
  for(let i=0;i<120;i++){X.fillStyle=`rgba(200,185,160,${.4+R()*.4})`;circ(-400+R()*800,-400+R()*800,2+R()*4);X.fill();}
  const q=cl((t-(MARK.nisip??d*.35))/.5);for(let i=0;i<14;i++){const x=-340+R()*680,y=-340+R()*680,r=18+R()*22;X.save();X.globalAlpha=q;X.translate(x,y);X.rotate(R()*3);X.fillStyle='#e8dcc0';X.beginPath();X.moveTo(-r,0);X.lineTo(-r*.2,-r);X.lineTo(r,-r*.3);X.lineTo(r*.5,r*.8);X.lineTo(-r*.6,r*.6);X.closePath();X.fill();X.strokeStyle='#b9a77f';X.lineWidth=3;X.stroke();X.restore();}});X.restore();
 const a=popA(t,MARK.dure??d*.7);if(a>0){X.save();X.translate(540,1560);X.scale(a,a);X.fillStyle='rgba(20,30,45,.9)';rr(-380,-80,760,160,30);X.fill();txt('NISIP',-200,-20,44,'#e8dcc0','center',900);txt('>',0,-20,60,P.acc,'center',900);txt('LAC',200,-20,44,'#bfe6f5','center',900);txt('mai dur',-200,40,28,'#9aa3ad','center',800);X.restore();}
};
S.c2=(t,d)=>{bgGrad('#0f1720','#18222e');const tops=paintSection(SL,1250,SWD,{col:'#1b1f26'});const f=eio(prog(t,d*.1,d*.95));
 const mx=lerp(980,120,f);X.save();X.beginPath();X.rect(mx,0,SR-mx,SB);X.clip();X.fillStyle='#0d1520';for(let i=0;i<6;i++){const x0=mx+i*30;X.beginPath();X.moveTo(mx,tops[0]);X.lineTo(SR,tops[0]);X.lineTo(SR,tops[0]+12+i*3);X.lineTo(mx,tops[0]+8);X.fill();}X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=2.5;for(let i=0;i<8;i++){X.beginPath();X.moveTo(mx,tops[0]+4+i*5);X.lineTo(SR,tops[0]+4+i*5);X.stroke();}X.restore();
 gritStones(mx-90,mx+90,tops[0],8,5,0,1,1.3);rag(mx,tops[0]-120,1.6,0);hand(mx+20,tops[0]-320,1.3,0);
 const a=popA(t,MARK.smirghel??d*.6);if(a>0){X.save();X.translate(W/2,600);X.scale(a,a);X.fillStyle='#b48a4a';rr(-260,-60,80,120,10);X.fill();const R2=rnd(7);X.fillStyle='#7d5d2e';for(let i=0;i<40;i++){circ(-260+R2()*80,-60+R2()*120,2);X.fill();}label('= ȘMIRGHEL FIN',70,0,44,1,P.red,P.white);X.restore();}
};
S.c3=(t,d)=>{ // sun reveals fine scratches
 daySky(900);sunBig(820,420,80,t);hoodPlane(940,'#1b1f26');
 X.save();X.translate(700,1250);X.scale(1,.55);const a=eo(prog(t,d*.2,d*.8));glow(0,0,220,'rgba(255,240,200,A)',.9);X.restore();
 X.save();X.translate(700,1250);X.scale(1,.55);swirlHalo(0,0,420,a,4,120);X.restore();
 X.strokeStyle=`rgba(255,255,255,${.5*a})`;X.lineWidth=2;const R=rnd(3);for(let i=0;i<40;i++){const y=1000+R()*700;X.beginPath();X.moveTo(SL,y);X.lineTo(SR,y+R()*10);X.stroke();}
 popLabel('LE VEZI ABIA LA SOARE',W/2,1660,MARK.soare??d*.5,46,P.acc,P.ink,t);
};
S.c4=(t,d)=>{ // quick detailer spray: lubricated layer lifts grains
 const ph=d*.45;
 if(t<ph){const G=1350;daySky(G);X.fillStyle='#9aa3ad';X.fillRect(SL,G,SWD,SB-G);const s=230,x=-200,y=1760;carD(x,y,s,{col:'#1b1f26'});dustOn(x,y,s,.5);
  sprayBottle(860,1300,1.1,'#2fe3cf','SPRAY RAPID',.4);sprayCone(790,1250,3.0,t,300,'rgba(200,250,240,',30);personD(1020,1820,1,{t,face:-1,arm:-1.2});popLabel('SPRAY DE CURĂȚARE RAPIDĂ',W/2,620,MARK.spray??d*.3,40,P.acc,P.ink,t);}
 else{bgGrad('#0f1720','#18222e');const tops=paintSection(SL,1250,SWD,{col:'#1b1f26'});const f=eo(prog(t,ph,d));X.fillStyle='rgba(47,227,207,.35)';X.fillRect(SL,tops[0]-30,SWD,30);
  const R=rnd(5);for(let i=0;i<12;i++){const x=SL+R()*SWD;gritStones(x-5,x+5,tops[0]-30-f*30,1,i+2,0,1,1);}
  const mx=lerp(960,140,f);microfiber(mx,tops[0]-110,1.3,0,'#2fe3cf');hand(mx+40,tops[0]-240,1.2,0);X.strokeStyle='rgba(47,227,207,.8)';X.lineWidth=6;for(let i=0;i<3;i++){X.beginPath();X.moveTo(mx+170+i*30,tops[0]-90+i*20);X.lineTo(mx+320+i*30,tops[0]-90+i*20);X.stroke();}
  popLabel('SUPRAFAȚĂ ALUNECOASĂ',W/2,620,ph+.1,44,P.acc,P.ink,t);}
};
S.c5=(t,d)=>{ // one direction, flip towel often
 const G=1350;daySky(G);X.fillStyle='#9aa3ad';X.fillRect(SL,G,SWD,SB-G);
 X.save();X.translate(540,1900);X.scale(1.6,1.6);X.translate(-540,-1900);const s=230,x=-160,y=1900;carD(x,y,s,{col:'#1b1f26'});X.restore();
 const f=(t*.6)%1;const mx=lerp(120,960,f);microfiber(mx,1400,1.0,0,'#2fe3cf');hand(mx+40,1480,1.1,-.2);
 for(let i=0;i<3;i++)arrow(160,1240+i*30,900,1240+i*30,'rgba(47,227,207,.6)',6);
 const side=Math.min(3,1+Math.floor((t/d)*3));for(let k=0;k<3;k++){X.save();X.translate(300+k*240,780);X.fillStyle=k<side?'#2fe3cf':'#3a434e';rr(-80,-60,160,120,20);X.fill();txt(['FAȚA 1','FAȚA 2','FAȚA 3'][k],0,0,28,k<side?P.ink:'#9aa3ad','center',900);X.restore();}
 popLabel('O SINGURĂ DIRECȚIE',W/2,560,MARK.directie??d*.15,44,P.acc,P.ink,t);popLabel('ÎNTOARCE-O DES',W/2,950,MARK.des??d*.7,42,'#1e2a38',P.white,t);
};
S.c6=(t,d)=>{ // dirty car: don't wipe, wash
 const G=1350;daySky(G);X.fillStyle='#9aa3ad';X.fillRect(SL,G,SWD,SB-G);const s=230,x=-200,y=1760;carD(x,y,s,{col:'#1b1f26',dirt:1});dustOn(x,y,s,1,7);
 const R=rnd(9);X.fillStyle='rgba(110,85,60,.7)';for(let i=0;i<60;i++){circ(x+(.3+R()*4.2)*s,y-(.35+R()*.6)*s,3+R()*6);X.fill();}
 const a=popA(t,MARK.deloc??d*.3);if(a>0){X.save();X.translate(300,800);X.scale(a,a);rag(0,0,1.1,0);slash(0,0,150);X.restore();}
 const b=popA(t,MARK.speli??d*.6);if(b>0){X.save();X.translate(780,860);X.scale(b,b);bucket(0,90,.6,{suds:true});check(110,-120,40);X.restore();}
 popLabel('N-O ȘTERGI. O SPELI.',W/2,560,MARK.speli??d*.6,46,P.acc,P.ink,t);
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-200,10);sunBig(0,0,26,t);X.save();swirlHalo(0,0,110,1,3,60);X.restore();X.restore();txt('CERCURI LA SOARE',90,5,42,'#fff','center',900);};
