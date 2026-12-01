// CLIP 20 — spuma activă (prespălare)
function driveway(t,G){daySky(G);apartmentBlock(-200,G,440,620,81,t,true);X.fillStyle='#e9e2d6';X.fillRect(520,G-420,560,420);X.fillStyle='#b5523b';X.beginPath();X.moveTo(480,G-420);X.lineTo(800,G-640);X.lineTo(1120,G-420);X.fill();X.fillStyle='#7a5a3a';rr(580,G-300,180,300,8);X.fill();X.fillStyle='#bfe6f5';rr(820,G-330,200,150,8);X.fill();
 pineTree(1050,G+30,300,t);X.fillStyle='#9aa3ad';X.fillRect(SL,G,SWD,SB-G);X.strokeStyle='rgba(255,255,255,.25)';X.lineWidth=3;for(let i=0;i<12;i++){X.beginPath();X.moveTo(SL+i*120,G);X.lineTo(SL+i*120-200,SB);X.stroke();}}
function foamCannon(x,y,ang,t,on,sc=1){X.save();X.translate(x,y);X.rotate(ang);X.scale(sc,sc);X.fillStyle='#2a3038';rr(-40,-12,200,24,8);X.fill();X.fillStyle='rgba(255,255,255,.7)';rr(40,-70,90,70,14);X.fill();X.fillStyle='#ff6fa0';rr(44,-40,82,36,10);X.fill();X.fillStyle='#c8323c';rr(150,-16,40,32,8);X.fill();X.restore();
 if(on)for(let i=0;i<30;i++){const ph=(t*2.2+i/30)%1,sp=((i*7)%11-5)*.06;X.fillStyle=`rgba(255,255,255,${.9-ph*.4})`;circ(x+Math.cos(ang+sp)*(190+ph*380)*sc,y+Math.sin(ang+sp)*(190+ph*380)*sc,(10+ph*18)*sc);X.fill();}}
function foamCar(x,y,s,lvl,amt,seed=2){ // foam blanket on carD from bottom to lvl (0..1 of height)
 if(amt<=0)return;X.save();X.translate(x,y);X.scale(s,s);X.beginPath();X.rect(-.1,-0.05-1.5*lvl,5,1.6);X.clip();carBodyPath();X.restore();
 X.save();X.translate(x,y);X.scale(s,s);X.beginPath();X.rect(-.1,-0.05-1.55*lvl,5,1.7);X.clip();const R=rnd(seed);for(let pass=0;pass<2;pass++){X.fillStyle=pass?`rgba(255,255,255,${.97*amt})`:`rgba(205,215,228,${.9*amt})`;const R2=rnd(seed);for(let i=0;i<420;i++){const px=.05+R2()*4.6,py=-.32-R2()*1.1;if(py<-1.4&&(px<1.25||px>2.85))continue;if(py<-1.02&&(px<.75||px>3.25))continue;circ(px+(pass?-.008:.01),py+(pass?-.01:.008),(.035+R2()*.06)*amt);X.fill();}}X.restore();}
S.s0=(t,d)=>{const z=lerp(1,1.06,t/d);X.save();X.translate(540,1500);X.scale(z,z);X.translate(-540,-1500);
 const G=1350;driveway(t,G);const s=220,x=-60,y=1780;carD(x,y,s,{col:'#c8323c'});foamCar(x,y,s,1,1);
 personD(1000,1830,1.0,{t,face:-1,arm:-1.1});foamCannon(900,1400,2.6,t,true,.9);X.restore();
 const a=popA(t,d*.5);if(a>0){X.save();X.translate(240,600);X.scale(a,a);circ(0,0,74);X.fillStyle=P.acc;X.fill();txt('?',0,6,100,P.ink,'center',900);X.restore();}
};
S.s1=(t,d)=>{ // phone with foam photo + likes -> not decor
 bgGrad('#121a24','#0c1118');X.save();X.translate(W/2,1020);rr(-300,-560,600,1120,60);X.fillStyle='#0b0f14';X.fill();X.lineWidth=12;X.strokeStyle='#d6dde5';X.stroke();
 X.save();rr(-280,-540,560,1080,46);X.clip();X.fillStyle='#bfe6f5';X.fillRect(-280,-540,560,1080);X.save();X.translate(-260,200);carD(0,0,110,{col:'#c8323c'});foamCar(0,0,110,1,1);X.restore();
 for(let i=0;i<8;i++){const ph=(t*.8+i/8)%1;X.save();X.globalAlpha=1-ph;txt('❤',-200+i*55,300-ph*500,48,'#ff4d6d','center',900);X.restore();}X.restore();X.restore();
 const c=popA(t,d*.5);if(c>0){X.save();X.translate(W/2,1020);X.scale(c,c);slash(0,0,330);X.restore();}
 popLabel('NU E DECOR',W/2,1720,d*.5,50,P.red,P.white,t);
};
S.s2=(t,d)=>{ // macro: bubbles grab grit and lift it off
 bgGrad('#0f1720','#18222e');const tops=paintSection(SL,1250,SWD,{});const f=eo(prog(t,d*.15,d*.9));
 const R=rnd(4);for(let i=0;i<14;i++){const x=40+R()*1000,lift=f*(200+R()*300);gritStones(x-10,x+10,tops[0]-lift,1,i+3,0,1,1.2);X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=3;X.fillStyle='rgba(255,255,255,.18)';circ(x,tops[0]-18-lift,34+R()*16);X.fill();X.stroke();}
 for(let i=0;i<50;i++){const x=SL+R()*SWD,y=tops[0]-40-R()*700;X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=2;circ(x,y,10+R()*28);X.stroke();}
 popLabel('ÎNMOAIE PRAFUL ȘI NISIPUL',W/2,560,MARK.inmoaie??d*.35,40,P.acc,P.ink,t);popLabel('ÎNAINTE SĂ ATINGI VOPSEAUA',W/2,690,MARK.atingi??d*.75,40,'#1e2a38',P.white,t);
};
S.s3=(t,d)=>{ // comparison: mitt with lots of grit vs little grit
 bgGrad('#101820','#19232f');
 [[290,'FĂRĂ SPUMĂ',1],[790,'CU SPUMĂ',.25]].forEach(([x,n,g],k)=>{const a=popA(t,.1+k*.3);if(a<=0)return;X.save();X.translate(x,1050);X.scale(a,a);magnifier(0,0,220,()=>{const tp=paintSection(-220,40,440,{labels:false});gritStones(-200,200,tp[0],Math.round(16*g)+1,5+k,0,1,1.3);mitt(0,-80,1.1,0,'#2fe3cf');if(g>.5){X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=3;for(let i=0;i<8;i++){X.beginPath();X.moveTo(-200,tp[0]+6+i*5);X.lineTo(200,tp[0]+8+i*5);X.stroke();}}});X.restore();
  label(n,x,740,40,1,k?P.grn:P.red,k?P.ink:P.white);(k?popCheck:popCross)(x,1360,48,.6+k*.3,t);});
 popLabel('MAI PUȚINĂ MURDĂRIE FRECATĂ',W/2,1560,MARK.murdarie??d*.5,40,P.acc,P.ink,t);
};
S.s4=(t,d)=>{ // apply bottom -> top (closer crop)
 X.save();X.translate(400,1700);X.scale(1.45,1.45);X.translate(-400,-1700);const G=1350;driveway(t,G);const s=220,x=-60,y=1780;carD(x,y,s,{col:'#c8323c'});const l=eo(prog(t,d*.1,d*.95));foamCar(x,y,s,l,1);
 const ty=lerp(1720,1420,l);personD(1000,1830,1.0,{t,face:-1,arm:lerp(-.5,-1.4,l)});foamCannon(900,lerp(1500,1360,l),lerp(2.9,2.4,l),t,true,.9);
 X.restore();arrow(120,1700,120,1180,P.acc,16);popLabel('DE JOS ÎN SUS',W/2,620,MARK.jos??d*.3,48,P.acc,P.ink,t);
};
S.s5=(t,d)=>{ // dwell in shade ok; in sun it dries
 const half=t<d*.55;const G=1350;
 if(half){driveway(t,G);X.fillStyle='rgba(20,30,45,.35)';X.fillRect(SL,ST,SWD,SHT);const s=220;carD(-60,1780,s,{col:'#c8323c'});foamCar(-60,1780,s,1,1);
  for(let i=0;i<12;i++){const ph=(t*.6+i/12)%1;X.fillStyle='rgba(120,100,80,.6)';circ(80+i*80,1500+ph*200,5);X.fill();}
  const c=popA(t,.1);if(c>0){X.save();X.translate(W/2,640);X.scale(c,c);X.fillStyle='rgba(20,30,45,.85)';circ(0,0,110);X.fill();clockRing2(0,0,86,eo(prog(t,.1,d*.5)),P.acc);txt('CÂTEVA MIN',0,4,24,'#fff','center',900);X.restore();}
  popLabel('LASĂ-O SĂ LUCREZE',W/2,1000,MARK.lucreze??d*.15,44,P.acc,P.ink,t);}
 else{driveway(t,G);sunBig(860,480,90,t);const s=220,dry=eo(prog(t,d*.55,d));carD(-60,1780,s,{col:'#c8323c'});foamCar(-60,1780,s,1,1-dry*.7);
  const R=rnd(3);for(let i=0;i<60;i++){X.fillStyle=`rgba(255,255,255,${.8*dry})`;circ(-60+(.3+R()*4.2)*s,1780-(.35+R()*1)*s,3+R()*5);X.fill();}
  popLabel('NU LĂSA SĂ SE USUCE',W/2,1000,d*.58,44,P.red,P.white,t);popCross(W/2,1140,46,d*.65,t);}
};
S.s6=(t,d)=>{ // rear view: rinse top -> bottom
 const G=1300;driveway(t,G);const r=eo(prog(t,d*.05,d*.95));
 carRearD(540,1820,1.15,{col:'#c8323c',plate:'MCN 20'});
 X.save();X.translate(540,1820);X.scale(1.15,1.15);X.beginPath();X.rect(-460,-650+620*r,920,700);X.clip();const R=rnd(5);for(let p2=0;p2<2;p2++){X.fillStyle=p2?'rgba(255,255,255,.97)':'rgba(205,215,228,.9)';const R2=rnd(5);for(let i=0;i<500;i++){const px=-430+R2()*860,py=-600+R2()*580;if(py<-320&&Math.abs(px)>260+(py+600)*.3)continue;circ(px+(p2?-3:3),py+(p2?-3:3),14+R2()*20);X.fill();}}X.restore();
 const ly=lerp(560,1500,r);lance(980,ly-160,2.4,t,true);hand(1040,ly-200,1.1,-.6);
 for(let i=0;i<24;i++){const ph=(t*2+i/24)%1;X.fillStyle='rgba(190,225,250,.7)';circ(80+i*40,ly+ph*80,4);X.fill();}
 arrow(80,700,80,1500,P.acc,16);popLabel('CLĂTEȘTE DE SUS ÎN JOS',W/2,560,d*.1,46,P.acc,P.ink,t);
};
S.s7=(t,d)=>{ // close door detail: film remains
 driveway(t,1350);bigCarDetail(540,1150,560,2.2,-.7,{col:'#c8323c',dirt:.45});
 const R=rnd(4);X.fillStyle='rgba(120,100,80,.35)';for(let i=0;i<300;i++){circ(SL+R()*SWD,950+R()*500,1.5+R()*2.5);X.fill();}
 const m=popA(t,d*.2);if(m>0){X.save();X.translate(700,760);X.scale(m,m);magnifier(0,0,220,()=>{const tp=paintSection(-220,20,440,{labels:false,col:'#c8323c'});X.fillStyle='rgba(120,100,80,.55)';X.fillRect(-220,tp[0]-14,440,16);gritStones(-200,200,tp[0]-12,8,3,0,1,.7);});X.restore();txt('PELICULĂ DE MIZERIE',700,1040,34,'#fff','center',900);}
 popLabel('NU ÎNLOCUIEȘTE SPĂLAREA',W/2,1600,MARK.inlocuieste??d*.4,44,P.red,P.white,t);
};
S.s8=(t,d)=>{ // top-down: mitt wash panel by panel + bucket
 X.fillStyle='#9aa3ad';X.fillRect(SL,ST,SWD,SHT);X.strokeStyle='rgba(255,255,255,.25)';X.lineWidth=3;for(let i=0;i<14;i++){X.beginPath();X.moveTo(SL+i*120,ST);X.lineTo(SL+i*120,SB);X.stroke();}
 const s=330;carTop(540,1050,s,{rot:-Math.PI/2});
 X.save();X.translate(540,1050);X.rotate(-Math.PI/2);X.scale(s,s);X.fillStyle='rgba(200,50,60,.9)';X.globalCompositeOperation='multiply';rr(-2.35,-.9,4.7,1.8,.55);X.fill();X.restore();
 const f=(t*.35)%1;const my=lerp(1050-1.8*s,1050+1.8*s,f),mx=540+.8*s+Math.sin(t*5)*20;mitt(mx,my,.8,1.57,'#2fe3cf');for(let i=0;i<6;i++){X.fillStyle='rgba(255,255,255,.85)';circ(mx+(i-3)*16,my-60,9);X.fill();}
 personTop(mx+180,my,2.4,Math.PI,t);
 X.save();X.translate(150,1700);X.scale(.6,.6);X.fillStyle='#2f6fb5';circ(0,0,130);X.fill();X.fillStyle='#bfe6f5';circ(0,0,110);X.fill();for(let i=0;i<14;i++){X.fillStyle='#fff';circ(-80+(i%7)*26,-20+Math.floor(i/7)*40,16);X.fill();}X.restore();
 popLabel('APOI SPELI CU MĂNUȘA',W/2,560,MARK.manusa??d*.4,46,P.acc,P.ink,t);
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-200,10);lance(-90,0,0,t,true);X.restore();txt('PISTOLUL CU JET: CÂT DE APROAPE?',110,5,36,'#fff','center',900);};
