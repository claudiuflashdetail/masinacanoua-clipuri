// CLIP 30 — cu ce usuci mașina (piele de căprioară vs microfibră)
function washer(x,y,sc,t){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='#e9eef3';rr(-150,-180,300,360,24);X.fill();X.fillStyle='#c9d1da';X.fillRect(-150,-180,300,60);X.fillStyle='#2b313a';circ(0,40,110);X.fill();X.save();circ(0,40,96);X.clip();X.fillStyle='#4a90c8';X.fillRect(-100,40+Math.sin(t*4)*10,200,120);X.rotate(t*5);X.fillStyle='#2fa8e3';rr(-50,-40,100,60,14);X.fill();X.restore();X.strokeStyle='#9aa5b1';X.lineWidth=10;circ(0,40,110);X.stroke();X.restore();}
S.u0=(t,d)=>{const G=1160;dayStreet(t,G);X.save();X.translate(40,1620);carD(0,0,210,{col:'#1d2430',t});X.restore();
 const a=popA(t,d*.2),b=popA(t,d*.45);if(a>0){X.save();X.translate(300,760);X.scale(a,a);chamois(0,0,.9,-.1);X.restore();}if(b>0){X.save();X.translate(780,760);X.scale(b,b);plushTowel(0,0,.8,.1);X.restore();}
 const q=popA(t,d*.65);if(q>0){X.save();X.translate(540,760);X.scale(q,q);circ(0,0,60);X.fillStyle=P.acc;X.fill();txt('?',0,6,80,P.ink,'center',900);X.restore();}
 drops(500,1300,8,t,700,120,5);};
S.u1=(t,d)=>{const G=1060;X.fillStyle='#4a5563';X.fillRect(SL,ST,SWD,G-ST);X.fillStyle='#3a4552';X.fillRect(SL,ST,SWD,500-ST);X.fillStyle='#ffd34d';for(let i=0;i<3;i++){rr(140+i*320,470,200,16,8);X.fill();}X.fillStyle='#626d7a';X.fillRect(SL,G,SWD,SB-G);
 const s=240,x=-420,y=1640;carD(x,y,s,{col:'#1d2430',t});drops(400,1350,10,t,800,140,7);
 const cx=lerp(240,720,(Math.sin(t*3)+1)/2);chamois(cx,1260,.75,-.2);
 personD(Math.min(1010,cx+300),1720,.78,{t,face:-1,arm:-1.1});
 popLabel('PIELE DE CĂPRIOARĂ',W/2,640,MARK.piele??.2,44,'#c49a5a',P.ink,t);};
S.u2=(t,d)=>{if(carIntro(t,'#1d2430'))return;bgGrad('#101820','#19232f');const tops=paintSection(SL,1200,SWD,{col:'#1d2430'});
 const drag=eo(prog(t,MARK.tarasta??d*.45,d*.95));const gx=lerp(220,900,drag);
 X.fillStyle='#e2c58f';X.fillRect(SL,tops[0]-110,SWD,70);X.fillStyle='rgba(150,110,60,.25)';for(let i=0;i<30;i++)X.fillRect(SL+i*45,tops[0]-66,20,38);
 X.save();X.translate(gx,tops[0]-22);X.fillStyle='#a08f73';X.beginPath();for(let k=0;k<7;k++){const a=k/7*6.28,r=30*(.8+(k%3)*.12);X.lineTo(Math.cos(a)*r,Math.sin(a)*r);}X.fill();X.restore();
 if(drag>0){X.strokeStyle='#0d1520';X.lineWidth=14;X.beginPath();X.moveTo(220,tops[0]+5);X.lineTo(gx,tops[0]+5);X.stroke();}
 const p=popA(t,MARK.apasa??d*.35);if(p>0){X.save();X.globalAlpha=cl(p);arrow(gx,tops[0]-300,gx,tops[0]-90,P.red,12);X.restore();}
 popLabel('PIELEA E PLATĂ',W/2,580,MARK.plata??.2,44,'#c49a5a',P.ink,t);popLabel('UN FIR DE NISIP',W/2,760,MARK.nisip??d*.25,38,'#1e2a38',P.white,t);
 const h=popA(t,MARK.hartie??d*.75);if(h>0){X.save();X.translate(840,1620);X.scale(h,h);sandBlock(0,0,1.1,0);X.restore();label('CA O HÂRTIE ABRAZIVĂ',420,1640,32,cl(h),P.red,P.white);}};
S.u3=(t,d)=>{const G=1160;daySky(G);sunBig(820,470,70,t);apartmentBlock(-200,G,440,600,51,t,true);X.fillStyle='#9aa3ad';X.fillRect(SL,G,SWD,SB-G);
 const s=230,x=-80,y=1640;carD(x,y,s,{col:'#1d2430',t});const a=eo(prog(t,0,d*.7));
 X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();glow(560,1360,150,'rgba(255,240,200,A)',.85);X.save();X.translate(560,1360);X.scale(1,.6);swirlHalo(0,0,330,a,9,150);X.restore();X.restore();
 personD(1010,1720,.75,{t,face:-1,arm:.1});
 const m=popA(t,d*.3);if(m>.02){X.save();X.translate(560,800);X.scale(m,m);magnifier(0,0,190,()=>{X.fillStyle='#1d2430';X.fillRect(-190,-190,380,380);glow(0,0,90,'rgba(255,240,200,A)',1);const R=rnd(12);for(let k=0;k<50;k++){const xx=-170+R()*340,yy=-170+R()*340,l=40+R()*120,an=-.3+R()*.6;X.strokeStyle=`rgba(255,255,255,${.3+R()*.5})`;X.lineWidth=2;X.beginPath();X.moveTo(xx,yy);X.lineTo(xx+Math.cos(an)*l,yy+Math.sin(an)*l);X.stroke();}});X.restore();}
 popLabel('ZGÂRIETURI FINE LA SOARE',W/2,1700,.3,40,P.red,P.white,t);};
S.u4=(t,d)=>{if(carIntro(t,'#1d2430'))return;bgGrad('#101820','#19232f');const tops=paintSection(SL,1180,SWD,{col:'#1d2430'});
 fiberSection(SL,tops[0],SWD,eo(prog(t,MARK.trag??d*.3,d*.6)),t);
 popLabel('MII DE FIRE MOI',W/2,560,MARK.fire??.2,44,'#2fa8e3',P.ink,t);popLabel('TRAG NISIPUL ÎN ELE',W/2,720,MARK.trag??d*.3,38,P.acc,P.ink,t);
 const b=popA(t,MARK.absorb??d*.75);if(b>.02){const bars=[['PIELE',.35,'#c49a5a'],['MICROFIBRĂ',1,'#2fa8e3']];bars.forEach(([n,v,c],i)=>{const y=1560+i*90;label(n,210,y,28,cl(b),'#1e2a38',P.white);X.fillStyle='#2c3845';rr(360,y-26,600,52,20);X.fill();X.fillStyle=c;rr(360,y-26,600*v*eo(prog(t,MARK.absorb??d*.75,d)),52,20);X.fill();});}};
S.u5=(t,d)=>{ // top view of the car: towel laid on the hood, pulled toward you
 X.fillStyle='#8a929c';X.fillRect(SL,ST,SWD,SHT);X.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<8;i++)X.fillRect(120,ST+i*260,14,140);X.fillRect(940,ST,14,SHT);
 carTop(540,880,230,{rot:Math.PI/2});
 const pull=eo(prog(t,MARK.trage??d*.35,d*.75));const ty=lerp(1080,1360,pull);
 const R=rnd(4);X.fillStyle='rgba(150,205,240,.9)';for(let i=0;i<26;i++){const yy=1040+R()*380,xx=360+R()*360;if(yy<ty+90&&yy>1040&&pull>0&&yy<ty+90)continue;circ(xx,yy,6+R()*5);X.fill();}
 plushTowel(540,ty,.75,0);personD(540,1820,.62,{t,arm:-2.6});
 if(pull>0){X.save();X.globalAlpha=cl(pull*2);arrow(880,1080,880,1400,P.acc,12);X.restore();}
 popLabel('PUI PROSOPUL PE CAPOTĂ',W/2,560,MARK.pune??.1,40,P.acc,P.ink,t);popLabel('TRAGI UȘOR SPRE TINE',W/2,1660,MARK.trage??d*.35,40,P.grn,P.ink,t);
 const c=popA(t,MARK.freci??d*.7);if(c>.02){X.save();X.translate(250,1250);X.scale(c,c);X.strokeStyle=P.red;X.lineWidth=8;X.beginPath();X.arc(0,0,50,0,5.3);X.stroke();X.restore();cross(310,1190,28,cl(c));label('FĂRĂ SĂ FRECI',250,1360,26,cl(c),P.red,P.white);}};
S.u6=(t,d)=>{const G=1160;dayStreet(t,G);X.save();X.translate(-200,1600);carD(0,0,220,{col:'#1d2430',t});X.restore();const fall=eo(prog(t,.1,d*.35));
 personD(780,1720,.78,{t,face:-1,arm:lerp(-1.1,.2,fall)});
 X.save();X.translate(lerp(690,600,fall),lerp(1340,1690,fall));X.rotate(fall*.5);plushTowel(0,0,.55,0);if(fall>.95){gritStones(-110,110,30,12,4,0,1,.8);}X.restore();
 const w=popA(t,MARK.speli??d*.65);if(w>.02){X.save();X.translate(880,820);X.scale(w,w);washer(0,0,.8,t);X.restore();}
 popLabel('CADE PE JOS?',W/2,560,.1,46,P.red,P.white,t);popLabel('NU-L FOLOSI PÂNĂ NU-L SPELI',W/2,1080,MARK.folosi??d*.4,36,'#1e2a38',P.white,t);};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-210,10);beads(-80,-50,160,100,9,t,3,1.1);X.restore();txt('CEARA DE LA SPĂLĂTORIE',90,5,38,'#fff','center',900);};
