// CLIP 16 — căldură la maxim pe parbrizul rece
function knob(x,y,r,val,lab){X.save();X.translate(x,y);X.fillStyle='#14181d';circ(0,0,r*1.2);X.fill();const g=X.createLinearGradient(0,-r,0,r);g.addColorStop(0,'#3a414b');g.addColorStop(1,'#1b1f26');X.fillStyle=g;circ(0,0,r);X.fill();
 X.lineWidth=r*.16;X.strokeStyle='#2563eb';X.beginPath();X.arc(0,0,r*1.08,Math.PI*.75,Math.PI*1.5);X.stroke();X.strokeStyle='#e5484d';X.beginPath();X.arc(0,0,r*1.08,Math.PI*1.5,Math.PI*2.25);X.stroke();
 const a=Math.PI*.75+val*Math.PI*1.5;X.strokeStyle='#fff';X.lineWidth=r*.12;X.lineCap='round';X.beginPath();X.moveTo(Math.cos(a)*r*.3,Math.sin(a)*r*.3);X.lineTo(Math.cos(a)*r*.85,Math.sin(a)*r*.85);X.stroke();
 if(lab)txt(lab,0,r*1.55,r*.35,'#fff','center',900);X.restore();}
function heatGlass(x,y,w,h,hot,cx,cy){ // windshield heat map
 const g=X.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#2a5fa8');g.addColorStop(1,'#3d7bd0');X.fillStyle=g;X.fillRect(x,y,w,h);
 if(hot>0){const rg=X.createRadialGradient(cx,cy,10,cx,cy,Math.max(w,h)*.55*hot);rg.addColorStop(0,'rgba(255,60,40,.95)');rg.addColorStop(.35,'rgba(255,170,60,.8)');rg.addColorStop(1,'rgba(255,170,60,0)');X.fillStyle=rg;X.fillRect(x,y,w,h);}}
S.h0=(t,d)=>{const G=1300;parkNight(t,G,{right:false,lampX:1020});
 carFrontD(540,1840,1.2,{col:'#5d6a7a',ice:1,t,exhaust:true,lights:true,hoodSnow:.3,wsAfter:()=>{X.fillStyle='rgba(10,14,20,.5)';circ(-150,-430,48);X.fill();}});
 const m=popA(t,d*.15);if(m>0){X.save();X.translate(300,640);X.scale(m,m);magnifier(0,0,190,()=>{X.fillStyle='#1b1f26';X.fillRect(-190,-190,380,380);knob(0,-10,90,eo(prog(t,d*.2,d*.7)),'');hand(lerp(60,30,eo(prog(t,d*.2,d*.7))),110,1.1,.3);});X.restore();txt('MAXIM',300,880,42,'#ff6a4a','center',900);}
 const a=popA(t,d*.6);if(a>0){X.save();X.translate(820,640);X.scale(a,a);circ(0,0,74);X.fillStyle=P.acc;X.fill();txt('?',0,6,100,P.ink,'center',900);X.restore();}
 bigFlakes(t,30,2);
};
S.h1=(t,d)=>{ // glass lattice expanding with heat
 bgGrad('#0f1720','#18222e');const e=eo(prog(t,0,d*.8));
 X.fillStyle='rgba(160,200,230,.2)';rr(80,620,920,900,40);X.fill();X.strokeStyle='rgba(200,230,250,.7)';X.lineWidth=4;rr(80,620,920,900,40);X.stroke();
 for(let i=0;i<9;i++)for(let j=0;j<9;j++){const ox=540+(i-4)*90*(1+.25*e),oy=1070+(j-4)*90*(1+.25*e);const jit=Math.sin(t*20+i*3+j)*6*e;X.fillStyle=lerpCol('#7ad3ff','#ff8a4a',e);circ(ox+jit,oy-jit,16+6*e);X.fill();}
 [[60,1070,-1],[1020,1070,1]].forEach(([x,y,sd])=>{if(e>.2)arrow(x-sd*30,y,x+sd*60,y,P.acc,10);});
 X.save();X.translate(540,1680);X.scale(.6,.6);thermo(0,0,.2+.7*e,e>.5?'#ff6a4a':'#5aa9ff');X.restore();
 popLabel('SE DILATĂ',W/2,520,MARK.dilata??d*.4,52,P.acc,P.ink,t);
};
S.h2=(t,d)=>{ // POV: hot jet hits frozen windshield -> heat map
 const hot=eo(prog(t,d*.1,d*.7));
 pov(t,0,{wheel:false,after:()=>{heatGlass(0,520,W,780,hot,540,1290);X.fillStyle=`rgba(214,236,248,${.5*(1-hot*.5)})`;X.fillRect(0,520,W,780);}});
 for(let i=0;i<8;i++){const ph=(t*1.4+i/8)%1;X.save();X.globalAlpha=1-ph;X.strokeStyle='#ff6a3a';X.lineWidth=8;X.beginPath();for(let k=0;k<10;k++)X.lineTo(320+i*60+Math.sin(k*.8+t*8)*12,1280-ph*300-k*12);X.stroke();X.restore();}
 popLabel('FIERBINTE',540,1160,d*.35,46,'#a63b2e',P.white,t);popLabel('RECE',540,660,d*.45,46,'#2f5d8a',P.white,t);
 popLabel('DIFERENȚĂ MARE = TENSIUNE',W/2,1500,MARK.rece??d*.75,40,P.acc,P.ink,t);
};
S.h3=(t,d)=>{const G=1300;parkNight(t,G,{right:false});
 carFrontD(540,1840,1.2,{col:'#5d6a7a',t,lights:true});
 const a=popA(t,d*.2);if(a>0){X.save();X.translate(540,1110);X.scale(a,a);X.fillStyle=P.grn;X.beginPath();X.moveTo(0,-130);X.lineTo(110,-90);X.quadraticCurveTo(110,50,0,130);X.quadraticCurveTo(-110,50,-110,-90);X.closePath();X.fill();X.strokeStyle='#fff';X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(-45,0);X.lineTo(-10,40);X.lineTo(55,-40);X.stroke();X.restore();}
 popLabel('PARBRIZ INTACT',W/2,600,MARK.intact??d*.3,50,P.grn,P.ink,t);
};
S.h4=(t,d)=>{ // exterior windshield close-up: pebble chip, heat glow, crack runs
 const f=prog(t,0,d*.25);const hot=eo(prog(t,d*.3,d*.7));const cr=eo(prog(t,MARK.fisura??d*.7,d));
 windshieldClose(t,{frost:0,wipers:true,under:()=>{if(hot>0){const rg=X.createRadialGradient(540,1480,10,540,1480,700*hot);rg.addColorStop(0,'rgba(255,90,50,.75)');rg.addColorStop(.5,'rgba(255,170,60,.35)');rg.addColorStop(1,'rgba(255,170,60,0)');X.fillStyle=rg;X.fillRect(0,500,1080,1000);}
  if(f>=1){crackStar(700,900,1,7,40);crackLines(700,900,560,cr,11,5);}}});
 if(f<1){X.fillStyle='#8a7a62';circ(lerp(1000,700,f),lerp(300,900,f),lerp(10,22,f));X.fill();}
 const m=popA(t,d*.28);if(m>0){X.save();X.translate(260,700);X.scale(m,m);magnifier(0,0,160,()=>{X.fillStyle='#3d6a99';X.fillRect(-160,-160,320,320);crackStar(0,0,1,7,120);});X.restore();txt('CIUPITURĂ',260,900,36,P.red,'center',900);}
 popLabel('DEVINE FISURĂ',W/2,1640,MARK.fisura??d*.7,50,P.red,P.white,t);
};
S.h5=(t,d)=>{ // gradual: knob climbs as engine warms
 bgGrad('#171c23','#0d1116');
 const f=eio(prog(t,d*.1,d*.95));
 X.fillStyle='#22272f';rr(60,360,960,1360,70);X.fill();
 knob(330,1050,150,.2+.7*f,'CĂLDURĂ');
 // engine temp gauge
 X.save();X.translate(770,1050);X.fillStyle='#0c0f13';circ(0,0,170);X.fill();X.strokeStyle='#3a414b';X.lineWidth=10;X.beginPath();X.arc(0,0,140,Math.PI*.8,Math.PI*2.2);X.stroke();const a=Math.PI*.8+f*Math.PI*1.4*.6;X.strokeStyle='#ff6a4a';X.lineWidth=8;X.lineCap='round';X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(a)*120,Math.sin(a)*120);X.stroke();X.fillStyle='#fff';circ(0,0,14);X.fill();txt('MOTOR',0,90,32,'#fff','center',900);X.restore();
 // windshield strip clearing gradually above
 X.save();X.beginPath();X.rect(60,400,960,300);X.clip();X.fillStyle='#4d6a88';X.fillRect(60,400,960,300);X.fillStyle='rgba(214,236,248,.95)';X.fillRect(60,400,960,300*(1-f));X.restore();txt('PARBRIZ',540,740,30,'rgba(255,255,255,.6)','center',800);
 [['LA MIC',1500,d*.05],['CREȘTI TREPTAT',1630,MARK.treptat??d*.5]].forEach(([n,y,at])=>popLabel(n,W/2,y,at,46,P.acc,P.ink,t));
};
S.h6=(t,d)=>{ // exterior: fresh air sucked through the cowl + panel
 const G=1000;parkNight(t,G,{right:false,lampX:1000});
 X.save();X.translate(540,1250);X.scale(.75,.75);X.translate(-540,-1250);carFrontD(540,1500,1.1,{col:'#5d6a7a',t,lights:true,exhaust:true});X.restore();
 for(let i=0;i<6;i++){const ph=(t*.9+i/6)%1;X.save();X.globalAlpha=1-ph;X.strokeStyle=P.acc;X.lineWidth=12;X.lineCap='round';const x=lerp(i<3?60:1020,i<3?380:700,ph),y=lerp(700,1000,ph)+i%3*30;X.beginPath();X.moveTo(x,y);X.lineTo(x+(i<3?60:-60),y+40);X.stroke();X.restore();}
 X.fillStyle='rgba(12,16,22,.92)';rr(110,1330,860,330,40);X.fill();
 X.save();X.translate(540,1495);X.scale(1.15,1.15);X.translate(-540,-1495);climatePanel(W/2,1495,1,{ac:false,defrost:true,recirc:false,temp:.6});X.restore();
 slash(W/2+104,1495,85,cl(popA(t,d*.3)));
 popLabel('AER DIN AFARĂ',W/2,560,MARK.afara??d*.2,50,P.acc,P.ink,t);popLabel('FĂRĂ RECIRCULARE',W/2,1760,d*.4,44,'#1e2a38',P.white,t);
};
S.h7=(t,d)=>{ // technician repairs chip with resin bridge
 const f=eo(prog(t,d*.15,d*.85));
 windshieldClose(t,{frost:0,wipers:false,under:()=>{crackStar(560,1000,1-f*.85,7,160);}});
 X.save();X.translate(560,1000);X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(0,20,230,40,0,0,7);X.fill();X.fillStyle='#2a3038';rr(-210,-30,420,60,20);X.fill();X.fillStyle='#ffcc33';circ(-210,0,50);X.fill();circ(210,0,50);X.fill();X.fillStyle='#3a414b';rr(-34,-300,68,280,16);X.fill();X.fillStyle='#5aa9ff';rr(-22,-280,44,lerp(220,40,f),10);X.fill();X.restore();
 hand(600,640,1.3,.2);
 popLabel('REPARĂ CÂT E MICĂ',W/2,1640,MARK.repara??d*.2,48,P.grn,P.ink,t);popCheck(W/2,1440,50,d*.85,t);
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-210,10);wheelClose(0,0,95,{salt:.8,dust:.6,rot:t});X.restore();txt('SARE PE JANTE',90,5,44,'#fff','center',900);};
