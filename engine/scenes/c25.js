// CLIP 25 — zgârieturile circulare (swirl)
function scratchedLac(y,depth=1,fill=0,level=0){const tops=paintSection(SL,y,SWD,{col:'#14171c'});
 X.fillStyle='#0d1520';const R=rnd(3);for(let i=0;i<22;i++){const x=SL+60+i*62+R()*20,w=10+R()*14,h=(14+R()*18)*depth*(1-level);X.beginPath();X.moveTo(x-w,tops[0]);X.lineTo(x,tops[0]+h);X.lineTo(x+w,tops[0]);X.fill();if(fill>0){X.fillStyle=`rgba(255,210,90,${fill})`;X.beginPath();X.moveTo(x-w,tops[0]);X.lineTo(x,tops[0]+h);X.lineTo(x+w,tops[0]);X.fill();X.fillStyle='#0d1520';}}
 if(level>0){X.fillStyle='#0d1520';X.fillRect(SL,tops[0]-4,SWD,4+6*level);}return tops;}
function polisher(x,y,sc,t){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#22262e';rr(-60,-260,120,200,30);X.fill();X.fillStyle='#ffcc33';rr(-50,-300,240,70,30);X.fill();X.fillStyle='#3a414b';rr(-20,-70,40,40,8);X.fill();X.save();X.rotate(t*20);X.fillStyle='#e5484d';X.beginPath();X.ellipse(0,-20,130,26,0,0,7);X.fill();X.restore();X.restore();}
S.w0=(t,d)=>{const G=1300;daySky(G);sunBig(840,420,70,t);apartmentBlock(-200,G,440,640,101,t,true);X.fillStyle='#9aa3ad';X.fillRect(SL,G,SWD,SB-G);
 const s=240,x=-220,y=1760;carD(x,y,s,{col:'#14171c'});
 const hx=x+3.0*s,hy=y-1.0*s;X.save();X.translate(hx,hy);X.scale(1,.5);glow(0,0,120,'rgba(255,240,200,A)',.9);swirlHalo(0,0,190,eo(prog(t,0,d*.7)),3,90);X.restore();
 personD(1010,1810,1.0,{t,face:-1,arm:.2});
 const m=popA(t,d*.3);if(m>0){X.save();X.translate(560,700);X.scale(m,m);magnifier(0,0,200,()=>{X.fillStyle='#14171c';X.fillRect(-200,-200,400,400);glow(0,0,90,'rgba(255,240,200,A)',1);swirlHalo(0,0,190,1,5,140);});X.restore();}
 const a=popA(t,d*.6);if(a>0){X.save();X.translate(220,600);X.scale(a,a);circ(0,0,70);X.fillStyle=P.acc;X.fill();txt('?',0,6,96,P.ink,'center',900);X.restore();}
};
S.w1=(t,d)=>{bgGrad('#0f1720','#18222e');X.save();X.translate(540,1000);magnifier(0,0,440,()=>{X.fillStyle='#14171c';X.fillRect(-440,-440,880,880);const R=rnd(9);const n=Math.floor(eo(prog(t,0,d*.8))*260);
 for(let i=0;i<n;i++){const x=-420+R()*840,y=-420+R()*840,a=R()*6.28,l=40+R()*140;X.strokeStyle=`rgba(255,255,255,${.25+R()*.4})`;X.lineWidth=1.5;X.beginPath();X.arc(x,y,l,a,a+.4);X.stroke();}});X.restore();
 popLabel('MII DE ZGÂRIETURI FINE',W/2,1620,MARK.mii??d*.3,44,P.red,P.white,t);
};
S.w2=(t,d)=>{ // cloudy vs sun + light rays bouncing off scratch edges
 const half=t<(MARK.soare2??d*.35);
 if(half){bgGrad('#8a96a3','#5d6a7a');X.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<6;i++){X.beginPath();X.ellipse(100+i*180,360+(i%2)*60,140,50,0,0,7);X.fill();}hoodPlane(900,'#14171c');popLabel('LUMINĂ DIFUZĂ: NU SE VĂD',W/2,1300,.1,42,'#1e2a38',P.white,t);}
 else{daySky(900);sunBig(700,420,70,t);hoodPlane(900,'#14171c');const a=eo(prog(t,MARK.soare2??d*.35,d*.8));X.save();X.translate(620,1300);X.scale(1,.5);glow(0,0,160,'rgba(255,240,200,A)',1);swirlHalo(0,0,420,a,6,160);X.restore();
  X.strokeStyle='rgba(255,230,150,.6)';X.lineWidth=5;X.beginPath();X.moveTo(700,420);X.lineTo(620,1300);X.stroke();
  popLabel('CERCURI ÎN JURUL REFLEXIEI',W/2,1680,MARK.cercuri??d*.75,40,P.acc,P.ink,t);}
};
S.w3=(t,d)=>{ // causes: sandy towel, brush, rough towel, circular motion
 bgGrad('#101820','#19232f');const tops=paintSection(SL,1450,SWD,{col:'#14171c',labels:false});
 const items=[[220,'LAVETĂ CU NISIP',MARK.lavet3??d*.25,()=>{microfiber(0,0,1,0,'#9aa3ad');gritStones(-80,80,60,8,3,0,1,1);}],[540,'PERIE',MARK.perie??d*.45,()=>{X.fillStyle='#2f6fb5';rr(-15,-160,30,160,12);X.fill();X.fillStyle='#1d2430';rr(-110,-10,220,40,10);X.fill();X.fillStyle='#3b4452';for(let i=0;i<26;i++)X.fillRect(-106+i*8.2,30,3.6,50);}],[860,'PROSOP ASPRU',MARK.aspru??d*.6,()=>{X.fillStyle='#d9a066';rr(-110,-70,220,140,14);X.fill();X.strokeStyle='#b47a40';X.lineWidth=5;for(let i=0;i<10;i++){X.beginPath();X.moveTo(-100+i*22,-60);X.lineTo(-90+i*22,60);X.stroke();}}]];
 items.forEach(([x,n,at,draw])=>{const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,900);X.scale(a,a);draw();X.restore();label(n,x,1120,30,cl(a),P.red,P.white);});
 const c=popA(t,MARK.circulare??d*.8);if(c>0){X.save();X.translate(540,1300);X.scale(c,c);X.strokeStyle=P.acc;X.lineWidth=10;X.beginPath();X.arc(0,0,90,0,5.2);X.stroke();X.fillStyle=P.acc;X.beginPath();X.moveTo(90*Math.cos(5.2)+20,90*Math.sin(5.2)-10);X.lineTo(90*Math.cos(5.2)-30,90*Math.sin(5.2)-20);X.lineTo(90*Math.cos(5.2),90*Math.sin(5.2)+30);X.fill();X.restore();}
 swirlHalo(540,tops[0]+20,400,eo(prog(t,d*.5,d)),8,80);
 popLabel('CEVA MURDAR',W/2,560,MARK.murdar??d*.1,48,P.red,P.white,t);
};
S.w4=(t,d)=>{ // correct routine: foam -> 2 buckets -> microfiber straight
 bgGrad('#141b25','#0c1118');const steps=[[MARK.prespalare??d*.1,'ÎNMOAIE CU SPUMĂ'],[MARK.galeti??d*.35,'CLĂTEȘTI MĂNUȘA DES'],[MARK.microfibra??d*.6,'LAVETĂ MOALE, CURATĂ'],[MARK.drepte??d*.85,'ÎN LINII DREPTE']];
 steps.forEach(([at,n],i)=>{const a=popA(t,at);if(a<=0)return;const y=600+i*300;X.save();X.translate(300,y);X.scale(a,a);
  if(i==0)foam(-110,-80,220,160,1,3);if(i==1){bucket(-60,90,.35,{suds:true});bucket(60,90,.35,{col:'#c8323c'});}if(i==2)microfiber(0,0,.8,0,'#2fe3cf');if(i==3){for(let k=0;k<3;k++)arrow(-110,-40+k*40,110,-40+k*40,P.acc,8);}
  X.restore();label(n,660,y,34,cl(a),'#1e2a38',P.white,P.acc);check(1000,y,26,cl(a));});
};
S.w5=(t,d)=>{ // wax fills scratches temporarily
 bgGrad('#0f1720','#18222e');const ph=d*.5;const fill=t<ph?eo(prog(t,0,ph*.6)):1-eo(prog(t,ph,d*.95));
 X.save();rr(90,720,900,420,30);X.clip();const hg=X.createLinearGradient(0,720,0,1140);hg.addColorStop(0,'#3a4250');hg.addColorStop(1,'#0d1015');X.fillStyle=hg;X.fillRect(90,720,900,420);glow(540,930,120,'rgba(255,240,200,A)',1);X.save();X.translate(540,930);X.scale(1,.55);swirlHalo(0,0,380,1-fill*.9,6,150);X.restore();X.restore();X.strokeStyle='rgba(255,255,255,.3)';X.lineWidth=4;rr(90,720,900,420,30);X.stroke();
 scratchedLac(1250,1,fill*.95);if(t<ph){const mx=lerp(980,100,(t/ph));X.fillStyle='#e9eef3';X.beginPath();X.ellipse(mx,1180,90,50,0,0,7);X.fill();X.fillStyle='#ffd25a';X.beginPath();X.ellipse(mx,1170,60,24,0,0,7);X.fill();}
 else{for(let i=0;i<14;i++){const p=(t*1.5+i/14)%1;X.fillStyle='rgba(190,225,250,.8)';circ(SL+i*100,lerp(700,1200,p),8);X.fill();}const c=popA(t,ph);if(c>0){X.save();X.translate(880,700);X.scale(c*.35,c*.35);calendar(0,0,1,[3,10,17,24].filter((v,i)=>i<1+Math.floor(eo(prog(t,ph,d))*4)),t);X.restore();}}
 popLabel('CEARA DOAR LE ASCUNDE',W/2,560,MARK.ascunde??d*.4,44,'#c08a1a',P.white,t);popLabel('UN TIMP',W/2,1650,MARK.timp??d*.8,44,P.red,P.white,t);
};
S.w6=(t,d)=>{ // polish levels the clear coat
 const ph=d*.4;
 if(t<ph){daySky(900);sunBig(800,420,60,t);hoodPlane(900,'#14171c');const f=eo(prog(t,0,ph));X.save();X.translate(560,1300);X.scale(1,.5);glow(0,0,150,'rgba(255,240,200,A)',1);swirlHalo(0,0,420,1-f,6,160);X.restore();polisher(lerp(300,760,(Math.sin(t*2)+1)/2),1280,1.4,t);popLabel('POLISH = PASTĂ FINĂ',W/2,620,.1,50,P.acc,P.ink,t);}
 else{bgGrad('#0f1720','#18222e');const l=eo(prog(t,ph,d*.95));scratchedLac(1250,1,0,l);polisher(lerp(900,200,l),1150,1.2,t);popLabel('ȘLEFUIEȘTE FIN LACUL',W/2,620,MARK.niveleaza??ph+.2,46,P.grn,P.ink,t);popCheck(W/2,780,46,d*.9,t);}
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-200,10);X.fillStyle='#f4f6f8';rr(-90,-60,180,120,24);X.fill();X.fillStyle='#c0582c';for(let i=0;i<14;i++){circ(-70+(i*37)%140,-40+(i*23)%80,5);X.fill();}X.restore();txt('PUNCTE PORTOCALII',90,5,40,'#fff','center',900);};
