// CLIP 31 — ceara de la spălătorie
S.w0=(t,d)=>{washLot(t,1150);const s=220,x=-260,y=1600;carD(x,y,s,{col:'#8a1f2b',t});beads(SL+60,y-1.35*s,880,.9*s,40,t,4,.9,eo(prog(t,0,d*.6)));
 selfServiceBoard(880,960,.55,3,t);
 const q=popA(t,d*.5);if(q>0){X.save();X.translate(540,700);X.scale(q,q);circ(0,0,64);X.fillStyle=P.acc;X.fill();txt('?',0,6,84,P.ink,'center',900);X.restore();}};
S.w1=(t,d)=>{if(carIntro(t,'#8a1f2b',(tt)=>parkingLot(tt,1100)))return;bgGrad('#101820','#19232f');const tops=paintSection(SL,1250,SWD,{col:'#8a1f2b'});waxLayer(SL,tops[0],SWD,40,eo(prog(t,0,d*.25)));txt('CEARĂ',SR-90,tops[0]-20,26,'#3a2a00','right',900);
 const ap=MARK.apa??d*.35,mu=MARK.murdarie??d*.55,so=MARK.soare??d*.75;
 if(t>ap){for(let i=0;i<6;i++){const ph=(t*1.2+i/6)%1;const x=170+i*60;const y=ph<.5?lerp(600,tops[0]-46,ph*2):lerp(tops[0]-46,800,(ph-.5)*2);X.fillStyle='rgba(150,210,250,.95)';X.beginPath();X.ellipse(x+(ph>.5?(ph-.5)*120:0),y,12,16,0,0,7);X.fill();}}
 if(t>mu){for(let i=0;i<5;i++){const ph=(t*1.0+i/5)%1;const x=500+i*50;const y=ph<.5?lerp(620,tops[0]-50,ph*2):lerp(tops[0]-50,820,(ph-.5)*2);stone(x+(ph>.5?(ph-.5)*100:0),y,12,t+i,'#6e5a40');}}
 if(t>so){sunBig(900,700,46,t);X.strokeStyle='rgba(255,220,90,.9)';X.lineWidth=7;X.beginPath();X.moveTo(880,740);X.lineTo(860,tops[0]-46);X.lineTo(820,760);X.stroke();}
 popLabel('APĂ',260,1080,ap,34,'#3fb8e6',P.ink,t);popLabel('MURDĂRIE',600,1080,mu,34,'#6e5a40',P.white,t);popLabel('SOARE',900,1080,so,34,P.yel,P.ink,t);
 popLabel('STRAT SUBȚIRE PESTE LAC',W/2,1690,.2,38,'#c08a1a',P.white,t);};
S.w2=(t,d)=>{washBay2(t);const s=220,x=-200,y=1600;carD(x,y,s,{col:'#8a1f2b',t});
 lance(980,1000,2.6,t,true);const R=rnd(5);for(let i=0;i<50;i++){const ph=(t*1.8+R())%1;X.fillStyle=`rgba(255,215,120,${.7*(1-ph)})`;circ(lerp(940,200+R()*700,ph),lerp(1040,1250+R()*200,ph),4+R()*5);X.fill();}
 const c=popA(t,MARK.secunde??d*.7);if(c>0){X.save();X.translate(170,760);X.scale(c,c);clockRing2(0,0,80,prog(t,MARK.secunde??d*.7,d),P.acc);txt('SEC',0,4,30,'#fff','center',900);X.restore();}
 popLabel('CEARĂ PULVERIZATĂ',W/2,600,MARK.pulverizata??.2,44,'#ffcc66',P.ink,t);popLabel('FOARTE SUBȚIRE',W/2,1690,MARK.subtire??d*.5,42,'#1e2a38',P.white,t);};
S.w3=(t,d)=>{const G=1160;dayStreet(t,G);const s=240,x=-200,y=1640;carD(x,y,s,{col:'#8a1f2b',t});
 X.save();X.strokeStyle='rgba(200,225,245,.5)';X.lineWidth=3;const R0=rnd(2);for(let i=0;i<60;i++){const ph=(t*1.6+R0())%1;const rx=SL+R0()*SWD,ry=ST+ph*SHT;X.beginPath();X.moveTo(rx,ry);X.lineTo(rx-8,ry+40);X.stroke();}X.restore();
 X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();beads(SL,y-1.45*s,SWD,1.1*s,70,t,6,1.3);const R=rnd(5);for(let i=0;i<14;i++){const ph=(t*.7+R())%1;beads(SL+R()*SWD,lerp(y-1.3*s,y-.3*s,ph),14,14,1,t,i,1.5);}X.restore();
 const m=popA(t,MARK.picaturi??.3);if(m>.02){X.save();X.translate(560,820);X.scale(m,m);magnifier(0,0,180,()=>{X.fillStyle='#8a1f2b';X.fillRect(-180,-180,360,360);beads(-170,-170,340,340,14,t,3,2.6);});X.restore();}
 popLabel('APA FACE PICĂTURI',W/2,560,MARK.picaturi??.2,44,'#3fb8e6',P.ink,t);popLabel('SE MURDĂREȘTE MAI GREU',W/2,1700,MARK.greu??d*.6,40,P.grn,P.ink,t);};
S.w4=(t,d)=>{if(carIntro(t,'#8a1f2b',(tt)=>{dayStreet(tt,1100);rainLines(tt);}))return;bgGrad('#101820','#19232f');const tops=paintSection(SL,1320,SWD,{col:'#8a1f2b'});const f=eo(prog(t,.3,d*.85));
 X.save();X.beginPath();X.rect(SL,0,SWD,H);X.clip();const R=rnd(9);for(let x=SL;x<SR;x+=24){if(R()<f*.9)continue;X.fillStyle='rgba(255,205,90,.85)';X.fillRect(x,tops[0]-16,24,16);}X.restore();
 X.save();X.translate(540,880);X.scale(1.7,1.7);weekStrip(-180,-60,4,Math.min(4,1+Math.floor(f*4)),'SĂPTĂMÂNI');X.restore();
 popLabel('CÂTEVA SĂPTĂMÂNI',W/2,600,MARK.saptamani??.3,44,'#ffcc66',P.ink,t);
 const c=popA(t,MARK.luni??d*.75);if(c>0){label('NU LUNI',W/2,1150,44,cl(c),P.red,P.white);}};
S.w5=(t,d)=>{garage(t);const s=210,x=-240,y=1560;carD(x,y,s,{col:'#8a1f2b',t});
 const pass=prog(t,.1,d*.55);const px=lerp(100,800,(Math.sin(t*2)+1)/2);if(pass<1){applicatorPad(px,y-1.0*s,.8);}
 X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();X.fillStyle=`rgba(255,240,200,${.25*eo(pass)})`;X.fillRect(SL,y-1.5*s,SWD*eo(pass),1.2*s);X.restore();
 personD(Math.min(1010,px+250),1680,.72,{t,face:-1,arm:-1.0});waxTin(160,1640,.6);
 const sb=popA(t,MARK.sigilant??d*.45);if(sb>0){X.save();X.translate(900,820);X.scale(sb,sb);sprayBottle(0,0,.8,'#3fb8e6','SIGILANT',0);X.restore();label('CEARĂ SINTETICĂ',780,1010,30,cl(sb),'#1e2a38',P.white,P.acc);}
 popLabel('CEARĂ PUSĂ DE MÂNĂ',W/2,580,MARK.mana??.2,42,'#ffcc66',P.ink,t);popLabel('ȚINE CÂTEVA LUNI',W/2,1700,MARK.luni2??d*.85,42,P.grn,P.ink,t);};
S.w6=(t,d)=>{garage(t);X.save();X.translate(-200,1640);carD(0,0,220,{col:'#8a1f2b',t});X.restore();
 X.save();X.translate(540,1000);X.fillStyle='rgba(14,20,28,.92)';rr(-460,-300,920,560,30);X.fill();txt('3 LUNI',0,-250,32,'#dfe6ec','center',900);
 const n=Math.floor(eo(prog(t,.1,d*.7))*12.99);for(let k=0;k<12;k++){const cx=-330+(k%4)*220,cy=-150+Math.floor(k/4)*150;const on=k<n;X.fillStyle=on?'#223041':'#1a222d';rr(cx-90,cy-60,180,120,16);X.fill();txt('S'+(k+1),cx-60,cy-38,20,'#8fa0b2','center',800);
  if(on&&(k==0||k==11)){waxTin(cx,cy+30,.35);txt('MÂNĂ',cx,cy+44,18,'#ffcc66','center',900);}
  else if(on&&k%2==0){X.fillStyle='#ffd34d';rr(cx-40,cy-20,80,10,4);X.fill();for(let r=0;r<6;r++){X.fillStyle='rgba(255,215,120,.95)';circ(cx-30+r*12,cy+10+(r%2)*12,5);X.fill();}txt('SPĂLĂTORIE',cx,cy+44,16,P.acc,'center',900);}}
 X.restore();
 popLabel('ÎNTREȚINERE ÎNTRE PROTECȚII',W/2,580,MARK.intretinere??.2,38,P.acc,P.ink,t);popLabel('NU ÎN LOCUL LOR',W/2,1380,MARK.locul??d*.75,44,P.red,P.white,t);};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-210,10);shield(0,0,.4);X.restore();txt('CERAMICA TE APĂRĂ?',90,5,40,'#fff','center',900);};
