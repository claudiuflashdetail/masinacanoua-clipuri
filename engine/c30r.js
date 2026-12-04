// Clip 30 „Cu ce usuci mașina fără s-o zgârii?” — uscatul la spălătorie (în boxă / la umbră lângă ea) + secțiuni
const DEC30=(t)=>{shadeSpot(t,1400);sunCar(-40,1770,180,t,{col:'#2b8a3e',wet:.5});chamois(560,1600,.4,.1);};
function shadeSpot(t,G){selfWashExterior(t,G);X.fillStyle='rgba(10,14,24,.35)';X.beginPath();X.moveTo(SL,G);X.lineTo(SR,G);X.lineTo(SR,SB);X.lineTo(SL,SB);X.closePath();X.fill();
 X.fillStyle='#262e40';X.fillRect(SL,G-760,SWD,60);X.fillStyle='rgba(0,0,0,.25)';X.fillRect(SL,G,SWD,140);}
// u0 — hook: masina uda la iesirea din boxa, omul ezita intre piele de caprioara si prosop
S.u0=(t,d)=>{const G=1300,k=eio(prog(t,0,d));cam(lerp(520,580,k),lerp(1360,1400,k),lerp(1.3,1.5,k),()=>{bayInterior(t,G);bayCar(-140,1630,210,t,{col:'#2b8a3e',wet:1});
  personD(980,1740,.8,{t,face:-1,arm:-1.4,hold:(hx,hy)=>{chamois(hx-60,hy+20,.55,.2);plushTowel(hx+40,hy+40,.35,-.2,'#2fa8e3');}});});
 grade(false);popLabel('CU CE USUCI?',W/2,560,.3,46,P.white,P.ink,t);};
// u1 — multi folosesc piele de caprioara: la umbra langa spalatorie
S.u1=(t,d)=>{const G=1240;cam(470,1440,1.6,()=>{shadeSpot(t,G);sunCar(-120,1620,210,t,{col:'#2b8a3e',wet:.8});
  const sw=Math.sin(t*3)*50;personD(1000,1760,.8,{t,face:-1,arm:-1.35+Math.sin(t*3)*.12,hold:(hx,hy)=>chamois(hx-30,hy+10,.42,.2)});X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=3;for(let i=0;i<4;i++){X.beginPath();X.moveTo(700+sw-i*30,1380+i*14);X.lineTo(760+sw-i*30,1380+i*14);X.stroke();}});
 popLabel('PIELE DE CĂPRIOARĂ',W/2,560,MARK.piele??1,42,'#e2c58f',P.ink,t);};
// u2 — sectiune: pielea e plata, prinde firul de nisip si il taraste
S.u2=(t,d)=>{const zm=eio(prog(t,.1,1.1));
 if(zm<1){cam(lerp(470,760,zm),lerp(1440,1440,zm),lerp(1.6,4.5,zm),()=>{const G=1240;shadeSpot(t,G);sunCar(-120,1620,210,t,{col:'#2b8a3e'});personD(1000,1760,.8,{t,face:-1,arm:-1.35,hold:(hx,hy)=>chamois(hx-30,hy+10,.42,.2)});});return;}
 const y0=1060;lensBegin(t,DEC30,y0);paintStack(y0,{paint:'#1f6a33'});
 const drag=prog(t,MARK.tarasta??6,d);const cx=lerp(320,700,eo(prog(t,MARK.apasa??4.8,d)));
 X.fillStyle='#e2c58f';rr(cx-360,y0-150,720,110,16);X.fill();X.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<20;i++)X.fillRect(cx-350+i*36,y0-144,3,100);arrow(cx,y0-330,cx,y0-170,'#ffffff',10);
 grain(cx-60,y0-22,30,t*2);if(drag>0){X.strokeStyle='rgba(255,255,255,.85)';X.lineWidth=7;X.beginPath();X.moveTo(320-60,y0+6);X.lineTo(cx-60,y0+6);X.stroke();}
 X.fillStyle='rgba(255,255,255,.7)';arrow(cx+200,y0-140,cx+330,y0-140,'#ffffff',8);
 lensEnd([520,1640]);popLabel('PLATĂ',cx,y0-200,MARK.plata??1.4,38,'#e2c58f',P.ink,t);popLabel('UN FIR DE NISIP',W/2,560,MARK.nisip??3.8,38,P.white,P.ink,t);
 popLabel('ÎL APASĂ ȘI ÎL TÂRĂȘTE',W/2,1640,MARK.apasa??4.8,36,P.red,P.white,t);popLabel('CA O HÂRTIE ABRAZIVĂ',W/2,720,MARK.hartie??7,34,'#ffcf6b',P.ink,t);};
// u3 — zgarieturile fine: masina afara in soare, cercuri in jurul reflexiei
S.u3=(t,d)=>{const G=1180;cam(540,1360,1.45,()=>{let g=X.createLinearGradient(0,ST,0,G);g.addColorStop(0,'#4f8fd6');g.addColorStop(1,'#cfe6fb');X.fillStyle=g;X.fillRect(SL,ST,SWD,G-ST);sunBig(SR-150,ST+300,70,t);
  X.fillStyle='#8a929c';X.fillRect(SL,G,SWD,SB-G);sunCar(-80,1600,210,t,{col:'#14181f'});bodyClip(-80,1600,210);swirlHalo(600,1400,260,eo(prog(t,.5,d)),3,180);X.restore();addGlow(600,1400,60,'rgba(255,255,240,A)',.9);});
 popLabel('LE VEZI LA SOARE',W/2,560,.6,42,'#ffcf6b',P.ink,t);};
// u4 — prosopul din microfibra: fire moi care trag nisipul in ele si absorb apa
S.u4=(t,d)=>{const y0=1060;lensBegin(t,DEC30,y0);paintStack(y0,{paint:'#1f6a33'});
 fiberSection(SL,y0,SWD,eo(prog(t,MARK.trag??3.6,(MARK.trag??3.6)+1.5)),t);
 const ab=eo(prog(t,MARK.absorb??6.9,d));const R=rnd(8);for(let i=0;i<30;i++){const x=SL+R()*SWD,y=lerp(y0-20,y0-200-R()*200,ab);X.fillStyle=`rgba(120,190,255,${.85*(1-ab*.5)})`;X.beginPath();X.ellipse(x,y,8,11,0,0,7);X.fill();}
 lensEnd([520,1640]);popLabel('MII DE FIRE MOI',W/2,560,MARK.fire??2.6,40,'#2fa8e3',P.ink,t);popLabel('TRAG NISIPUL ÎN ELE',W/2,700,MARK.trag??3.6,36,P.white,P.ink,t);popLabel('ABSORB APA',W/2,1640,MARK.absorb??6.9,40,'#3fb8e6',P.ink,t);};
// u5 — corect: prosopul pus pe capota si tras usor spre tine, fara frecat (vedere 3/4, la umbra langa spalatorie)
S.u5=(t,d)=>{const G=1240;cam(560,1400,1.55,()=>{shadeSpot(t,G);sunCar(-80,1620,210,t,{col:'#2b8a3e',wet:.6});
  const k=eo(prog(t,MARK.trage??2.7,d));const tx=lerp(640,790,k);X.save();X.translate(tx,1400);X.rotate(.05);X.fillStyle='#2fa8e3';rr(-120,-16,240,30,10);X.fill();X.fillStyle='rgba(255,255,255,.25)';rr(-120,-16,240,8,6);X.fill();X.restore();
  bodyClip(-80,1620,210);X.fillStyle='rgba(47,168,227,.0)';X.restore();X.save();X.globalAlpha=.6;beads(tx+120,1370,260,40,14,t,5,.6,1);X.restore();
  personD(1080,1760,.8,{t,face:-1,arm:-1.25});arrow(700,1330,880,1330,P.acc,10);});
 popLabel('PUI PROSOPUL PE PANOU',W/2,560,MARK.pune??1.4,36,P.white,P.ink,t);popLabel('TRAGI UȘOR SPRE TINE',W/2,700,MARK.trage??2.7,36,P.acc,P.ink,t);
 popLabel('FĂRĂ SĂ FRECI',W/2,1660,MARK.freci??5,40,P.red,P.white,t);popCross(W/2+230,1660,28,(MARK.freci??5)+.3,t);};
// u6 — prosopul cade pe jos in boxa: se umple de nisip -> nu-l mai folosi pana nu-l speli
S.u6=(t,d)=>{const G=1300,f=eo(prog(t,.2,1.0));cam(600,1500,1.9,()=>{bayInterior(t,G);bayCar(-200,1630,210,t,{col:'#2b8a3e'});
  const y=lerp(1380,1690,f);X.save();X.translate(720,y);X.rotate(lerp(-.4,0,f));X.fillStyle='#2fa8e3';rr(-120,-26,240,52,14);X.fill();X.restore();
  if(f>=1){const R=rnd(4);for(let i=0;i<30;i++)grain(610+R()*220,1680+R()*20,4+R()*4,R()*3);}});
 popLabel('A CĂZUT PE JOS?',W/2,560,.9,40,P.white,P.ink,t);stamp('NU-L MAI FOLOSI',W/2,1600,MARK.folosi??2.1,t,P.red,40);};
