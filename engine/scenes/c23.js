// CLIP 23 — detergent de vase vs șampon auto
function kitchen(t){bgGrad('#f2e8d8','#d9c9b0');X.fillStyle='#c9b79a';X.fillRect(SL,1300,SWD,SB-1300);X.fillStyle='#e9e2d6';X.fillRect(SL,1240,SWD,80);
 for(let i=0;i<6;i++)for(let j=0;j<5;j++){X.strokeStyle='rgba(160,140,110,.3)';X.lineWidth=3;X.strokeRect(SL+i*240,300+j*180,240,180);}
 X.fillStyle='#bfe6f5';rr(300,360,480,460,20);X.fill();X.strokeStyle='#fff';X.lineWidth=16;X.strokeRect(300,360,480,460);X.beginPath();X.moveTo(540,360);X.lineTo(540,820);X.stroke();
 X.fillStyle='#9aa3ad';rr(200,1240,680,60,20);X.fill();X.fillStyle='#6e7680';rr(240,1260,600,200,30);X.fill();X.fillStyle='#c9d1da';rr(500,1000,40,250,10);X.fill();rr(500,1000,180,40,14);X.fill();}
function shampooBottle(x,y,sc,col,lab,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle=col;X.beginPath();X.moveTo(-70,-180);X.quadraticCurveTo(-80,-230,-30,-240);X.lineTo(30,-240);X.quadraticCurveTo(80,-230,70,-180);X.lineTo(80,160);X.quadraticCurveTo(80,190,50,190);X.lineTo(-50,190);X.quadraticCurveTo(-80,190,-80,160);X.closePath();X.fill();X.fillStyle='#2a3038';rr(-24,-300,48,64,10);X.fill();X.fillStyle='rgba(255,255,255,.9)';rr(-60,-60,120,120,12);X.fill();txt(lab,0,0,lab.length>5?22:30,'#111','center',900);X.fillStyle='rgba(255,255,255,.25)';rr(-60,-170,18,300,9);X.fill();X.restore();}
function waxSection(y,waxA,o={}){const tops=paintSection(SL,y,SWD,{col:o.col||'#1f2a44'});if(waxA>0){X.fillStyle=`rgba(255,210,90,${.85*waxA})`;X.fillRect(SL,tops[0]-36*waxA,SWD,36*waxA);if(waxA>.3)txt('CEARĂ (PROTECȚIE)',W-30,tops[0]-18,26,'#5a4210','right',900);}return tops;}
S.d0=(t,d)=>{const G=1350;daySky(G);apartmentBlock(-200,G,440,620,91,t,true);X.fillStyle='#9aa3ad';X.fillRect(SL,G,SWD,SB-G);
 const s=230,x=-220,y=1760;carD(x,y,s,{col:'#1f2a44'});bucket(760,1840,.75,{suds:true});
 const p=(Math.sin(t*2)+1)/2;shampooBottle(860,lerp(1380,1340,p),.9,'#ffcc33','VASE',2.4);
 for(let i=0;i<10;i++){const ph=(t*2+i/10)%1;X.fillStyle='rgba(255,220,80,.9)';circ(790-ph*20,1430+ph*200,6);X.fill();}
 personD(1010,1840,1.0,{t,face:-1,arm:-1.2});
 const a=popA(t,d*.5);if(a>0){X.save();X.translate(240,600);X.scale(a,a);circ(0,0,74);X.fillStyle=P.acc;X.fill();txt('?',0,6,100,P.ink,'center',900);X.restore();}
};
S.d1=(t,d)=>{kitchen(t);const f=eo(prog(t,d*.2,d*.9));
 X.save();X.translate(540,1150);X.fillStyle='#f4f6f8';X.beginPath();X.ellipse(0,0,280,90,0,0,7);X.fill();X.fillStyle='#e0e5ea';X.beginPath();X.ellipse(0,0,190,60,0,0,7);X.fill();
 const R=rnd(4);for(let i=0;i<10;i++){X.fillStyle=`rgba(200,150,60,${.8*(1-f)})`;X.beginPath();X.ellipse(-150+R()*300,-40+R()*80,20+R()*30,8+R()*10,0,0,7);X.fill();}
 for(let i=0;i<20;i++){X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=3;circ(-220+R()*440,-80-R()*160*f,8+R()*18);X.stroke();}X.restore();
 shampooBottle(820,820,.9,'#ffcc33','VASE',.3);
 popLabel('SCOATE GRĂSIMEA',W/2,560,MARK.grasimea??d*.5,48,'#ffcc33',P.ink,t);
};
S.d2=(t,d)=>{bgGrad('#0f1720','#18222e');const f=eo(prog(t,d*.15,d*.9));const tops=waxSection(1250,1-f);
 const R=rnd(6);for(let i=0;i<22;i++){const x=SL+R()*SWD,y=tops[0]-60-R()*500;X.fillStyle='#ffcc33';circ(x,y+Math.sin(t*4+i)*10,12);X.fill();X.strokeStyle='#ffcc33';X.lineWidth=5;X.beginPath();X.moveTo(x,y+12);X.lineTo(x+Math.sin(i)*10,y+50);X.stroke();}
 for(let i=0;i<16;i++){const ph=(t*.7+i/16)%1;X.fillStyle=`rgba(255,210,90,${.8*(1-ph)})`;circ(SL+R()*SWD,tops[0]-30-ph*400,8);X.fill();}
 popLabel('SCOATE CEARA DE PE VOPSEA',W/2,560,MARK.ceara??d*.4,42,P.red,P.white,t);
};
S.d3=(t,d)=>{ // beading disappears wash after wash
 const G=1100;daySky(G);X.fillStyle='#9aa3ad';X.fillRect(SL,G,SWD,SB-G);
 const n=Math.min(3,1+Math.floor((t/d)*3.2));hoodPlane(1150,'#1f2a44');
 const prot=1-(n-1)/2;const R=rnd(5);for(let i=0;i<90;i++){const x=SL+R()*SWD,y=1220+R()*700;if(prot>.1){const r=(8+R()*16)*prot;X.fillStyle='rgba(190,225,250,.7)';circ(x,y,r);X.fill();X.fillStyle='rgba(255,255,255,.85)';circ(x-r*.3,y-r*.3,r*.3);X.fill();}}
 if(prot<.6){X.fillStyle=`rgba(170,210,240,${.35*(1-prot)})`;X.fillRect(SL,1220,SWD,700);}
 waterStream(980,900,700,1400,t,14);X.fillStyle='#2f9e44';rr(940,820,140,60,20);X.fill();hand(1040,860,1.1,-1.2);

 for(let k=0;k<3;k++){X.save();X.translate(300+k*240,620);circ(0,0,70);X.fillStyle=k<n?'#ffcc33':'#3a434e';X.fill();txt(''+(k+1),0,4,56,P.ink,'center',900);X.restore();}
 txt('SPĂLĂRI CU DETERGENT',540,760,36,'#fff','center',900);
 popLabel('RĂMÂNE FĂRĂ PROTECȚIE',W/2,900,MARK.protectie??d*.6,44,P.red,P.white,t);
};
S.d4=(t,d)=>{ // two bottles: dish soap vs car shampoo
 bgGrad('#121a24','#0c1118');
 const a1=popA(t,.1);if(a1>0){X.save();X.translate(290,1150);X.scale(a1,a1);shampooBottle(0,0,1.1,'#ffcc33','VASE',0);X.restore();label('PENTRU FARFURII',290,1500,34,cl(a1),'#5a4210',P.white);popCross(290,1640,40,.5,t);}
 const a2=popA(t,MARK.special??d*.35);if(a2>0){X.save();X.translate(790,1150);X.scale(a2,a2);shampooBottle(0,0,1.1,'#2fe3cf','MAȘINI',0);X.restore();label('PENTRU MAȘINI',790,1500,34,cl(a2),'#1e6b63',P.white);popCheck(790,1640,40,(MARK.special??d*.35)+.4,t);}
 popLabel('BLÂND CU VOPSEAUA',W/2,600,MARK.bland??d*.7,46,P.grn,P.ink,t);
};
S.d5=(t,d)=>{ // wax stays, dirt lifted, mitt glides
 bgGrad('#0f1720','#18222e');const tops=waxSection(1250,1);const f=eo(prog(t,0,d*.6));
 gritStones(SL,SR,tops[0]-36-f*260,14,5,0,1,1);
 const mx=lerp(980,100,(t/d));mitt(mx,tops[0]-150,1.5,0,'#2fe3cf');X.strokeStyle='rgba(47,227,207,.8)';X.lineWidth=6;for(let i=0;i<3;i++){X.beginPath();X.moveTo(mx+140+i*30,tops[0]-120+i*20);X.lineTo(mx+300+i*30,tops[0]-120+i*20);X.stroke();}
 X.fillStyle='rgba(255,255,255,.35)';X.fillRect(SL,tops[0]-46,SWD,10);
 popLabel('PROTECȚIA RĂMÂNE',W/2,560,MARK.protectie5??d*.3,46,P.grn,P.ink,t);popLabel('MĂNUȘA ALUNECĂ',W/2,690,MARK.alunece??d*.7,46,P.acc,P.ink,t);
};
S.d6=(t,d)=>{ // dosing cap into bucket
 bgGrad('#141b25','#0c1118');bucketCut(540,1700,1.2,{suds:true});
 const p=eo(prog(t,0,d*.5));X.save();X.translate(560,lerp(700,820,p));X.rotate(lerp(0,2.2,p));X.fillStyle='rgba(255,255,255,.75)';X.beginPath();X.moveTo(-60,-70);X.lineTo(60,-70);X.lineTo(50,70);X.lineTo(-50,70);X.closePath();X.fill();X.fillStyle='#2fe3cf';X.fillRect(-48,10,96,58);X.strokeStyle='#22262e';X.lineWidth=4;for(let i=0;i<4;i++){X.beginPath();X.moveTo(30,-50+i*30);X.lineTo(52,-50+i*30);X.stroke();}X.restore();
 if(p>.6)for(let i=0;i<10;i++){const ph=(t*2+i/10)%1;X.fillStyle='rgba(47,227,207,.9)';circ(500,lerp(880,1200,ph),7);X.fill();}
 shampooBottle(860,1160,.8,'#2fe3cf','ȘAMPON',0);
 popLabel('DOZA DE PE ETICHETĂ',W/2,560,MARK.doza??d*.2,46,P.acc,P.ink,t);popLabel('NU MAI MULT',W/2,690,MARK.mult??d*.6,44,P.red,P.white,t);
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-210,10);X.fillStyle='#e9e2d6';rr(-80,-50,160,100,16);X.fill();X.fillStyle='rgba(140,120,90,.6)';for(let i=0;i<12;i++){circ(-60+i*10,-30+(i%3)*20,4);X.fill();}X.restore();txt('CÂRPĂ USCATĂ PE PRAF',90,5,36,'#fff','center',900);};
