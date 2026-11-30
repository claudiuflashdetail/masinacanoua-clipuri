// VIDEO 3 — zăpada fără zgârieturi
function snowyBg(t){bgGrad('#25344a','#5d7290');X.fillStyle='#dfe7ef';X.fillRect(SL,1300,SWD,SB-1300);snowfall(t,55,3,.7);}
// layered paint cross-section (reused)
function section(y0,o={}){ // returns tops
 const L=[{n:'LAC',c:'rgba(200,230,255,.45)',h:70},{n:'CULOARE',c:P.paint,h:90},{n:'GRUND',c:'#8c949c',h:60},{n:'METAL',c:'#5c6670',h:480}];
 let y=y0;const tops=[];L.forEach((l,i)=>{tops.push(y);X.fillStyle=l.c;X.fillRect(SL,y,SWD,i==3?SB-y:l.h);y+=l.h;});
 if(o.labels!==false){L.forEach((l,i)=>txt(l.n,W-30,tops[i]+l.h/2+2,30,'rgba(255,255,255,.75)','right',800));}
 return tops;
}
function grit(y,n,seed,dx=0,a=1){const R=rnd(seed);const cols=['#8a7a62','#a08f73','#6e6455','#f2f2ee','#c9b99a'];for(let i=0;i<n;i++){const x=(SL+R()*SWD*1.2+dx);const r=6+R()*16;const c=cols[i%5];X.save();X.globalAlpha=a;X.translate(x,y-r*.7);X.rotate(R()*3);X.fillStyle=c;X.beginPath();for(let k=0;k<6;k++){const an=k/6*7,rr2=r*(.7+R()*.4);X.lineTo(Math.cos(an)*rr2,Math.sin(an)*rr2);}X.fill();X.restore();}}
S.snowHook=(t,d)=>{
 snowyBg(t);
 const s=225,cx=28,cy=1560;
 X.fillStyle='rgba(0,0,0,.15)';X.fillRect(SL,cy,SWD,20);
 car(cx,cy,s,{});snowOnCar(cx,cy,s,1.6,4);
 // snow on lower body too
 X.fillStyle='rgba(244,248,252,.85)';X.fillRect(cx+.1*s,cy-.78*s,4.4*s,.2*s);
 // brush dragging across door -> scratches appear behind it
 const f=(t/d);const bx=lerp(700,250,eio(f)),by=cy-.62*s;
 X.save();X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=3;for(let i=0;i<7;i++){X.beginPath();X.moveTo(700,by-30+i*10);X.lineTo(bx+40,by-30+i*10+Math.sin(i)*3);X.stroke();}X.restore();
 X.save();X.translate(bx,by);X.rotate(-.3);X.fillStyle='#2a6fd1';rr(-20,-170,40,180,12);X.fill();X.fillStyle='#111';rr(-60,0,120,40,10);X.fill();X.fillStyle='#e8eef4';for(let i=0;i<12;i++)X.fillRect(-56+i*10,38,5,30);X.restore();
 hand(bx+30,by-180,1,-.3);
 const a=popA(t,d*.5);if(a>0){X.save();X.translate(860,900);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
S.flake=(t,d)=>{
 bgGrad('#14233a','#20334e');snowfall(t,40,8,.5);
 const a=eo(prog(t,0,.5));X.save();X.translate(W/2,1050);X.rotate(t*.3);X.scale(a,a);X.strokeStyle='#e9f5ff';X.lineWidth=18;X.lineCap='round';
 for(let k=0;k<6;k++){X.save();X.rotate(k*Math.PI/3);X.beginPath();X.moveTo(0,0);X.lineTo(0,-330);[[110,70],[200,90],[280,60]].forEach(([yy,l])=>{X.moveTo(0,-yy);X.lineTo(l*.8,-yy-l*.7);X.moveTo(0,-yy);X.lineTo(-l*.8,-yy-l*.7);});X.stroke();X.restore();}
 X.fillStyle='#e9f5ff';circ(0,0,40);X.fill();X.restore();
 const c=popA(t,d*.55);if(c>0){check(W/2,1560,80*c);X.save();X.globalAlpha=cl(c);label('MOALE · NU ZGÂRIE',W/2,1700,46,1,P.acc,P.ink);X.restore();}
};
S.grit=(t,d)=>{
 bgGrad('#0f1720','#18222e');
 const tops=section(1300);
 // grit on lacquer
 const items=[['PRAF',MARK.praf??d*.35],['NISIP',MARK.nisip??d*.5],['SARE',MARK.sare??d*.65]];
 grit(tops[0],22,5,0,cl(prog(t,d*.25,d*.45)));
 // snow layer on top
 const g=X.createLinearGradient(0,700,0,tops[0]);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#dce8f2');X.fillStyle=g;X.save();X.globalAlpha=lerp(1,.55,eo(prog(t,d*.2,d*.45)));X.beginPath();X.moveTo(SL,tops[0]-30);for(let x=SL;x<=SR+40;x+=40)X.lineTo(x,760+Math.sin(x*.02)*25);X.lineTo(SR,tops[0]-30);X.closePath();X.fill();X.restore();
 txt('ZĂPADĂ',W/2,900,54,'rgba(60,80,100,.8)','center',900);
 items.forEach(([n,tt],i)=>{const a=popA(t,tt);if(a<=0)return;X.save();X.translate(200+i*340,1080);X.scale(a,a);label(n,0,0,46,1,'#5a4a36',P.white);X.restore();X.save();X.globalAlpha=cl(a);X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=4;X.beginPath();X.moveTo(200+i*340,1115);X.lineTo(200+i*340,tops[0]-30);X.stroke();X.restore();});
};
S.sand=(t,d)=>{
 bgGrad('#0f1720','#18222e');
 const tops=section(1300);
 const f=eio(prog(t,d*.1,d*.85));const dx=lerp(0,-520,f);
 // scratches grow in lacquer behind grit
 X.save();X.strokeStyle='rgba(255,255,255,.75)';X.lineWidth=3;const R=rnd(2);for(let i=0;i<10;i++){const y=tops[0]+6+R()*55;X.beginPath();X.moveTo(SR,y);X.lineTo(SR+dx*1.4-50+R()*200,y+R()*4);X.stroke();}X.restore();
 // grit dragged along
 grit(tops[0],22,5,dx);
 // brush bristles above, moving left
 const bx=760+dx*0.9;X.fillStyle='#2a6fd1';rr(bx-40,500,80,560,20);X.fill();X.fillStyle='#111';rr(bx-220,1040,440,70,16);X.fill();X.fillStyle='#e6ecf2';for(let i=0;i<34;i++)X.fillRect(bx-212+i*13,1108,7,tops[0]-1108-20);
 const a=popA(t,MARK.smirghel??d*.6);if(a>0){X.save();X.translate(W/2,1700);X.scale(a,a);label('= ȘMIRGHEL',0,0,52,1,P.red,P.white);X.restore();}
 X.save();X.globalAlpha=.9;txt('ZGÂRIETURI',W-40,tops[0]-30,34,P.red,'right',900);X.restore();
};
S.scraper=(t,d)=>{
 bgGrad('#101820','#19232f');
 // left: glass
 const yA=740,h=900;
 rr(40,yA,480,h,30);const gg=X.createLinearGradient(0,yA,0,yA+h);gg.addColorStop(0,'#8fb7d6');gg.addColorStop(1,'#5f88aa');X.fillStyle=gg;X.fill();
 X.fillStyle='rgba(255,255,255,.25)';X.beginPath();X.moveTo(80,yA+40);X.lineTo(200,yA+40);X.lineTo(80,yA+300);X.fill();
 // right: paint
 rr(560,yA,480,h,30);const gp=X.createLinearGradient(0,yA,0,yA+h);gp.addColorStop(0,'#4b8fd6');gp.addColorStop(1,'#2a5f9c');X.fillStyle=gp;X.fill();
 
 const f=(t*0.6)%1;
 [[280,true],[800,false]].forEach(([cx,ok])=>{const y=lerp(yA+330,yA+h-60,eio(f));
  if(!ok){X.save();X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=3;for(let i=0;i<6;i++){X.beginPath();X.moveTo(cx-90+i*36,yA+300);X.lineTo(cx-90+i*36+4,y);X.stroke();}X.restore();}
  else{X.fillStyle='rgba(255,255,255,.35)';X.fillRect(cx-110,yA+280,220,y-yA-280);}
  X.save();X.translate(cx,y);X.fillStyle='#f0a13a';X.beginPath();X.moveTo(-120,0);X.lineTo(120,0);X.lineTo(90,-60);X.lineTo(-90,-60);X.fill();X.fillStyle='#d9892a';rr(-35,-230,70,180,22);X.fill();X.restore();
  label(ok?'STICLĂ':'VOPSEA',cx,yA+70,48,1,'#24384c',P.ice);const a=popA(t,d*(ok?.35:.6));if(a>0){ok?check(cx,yA+h+90,60*a):cross(cx,yA+h+90,60*a);}});
};
S.defrost=(t,d)=>{
 const clr=eio(prog(t,d*.25,d*.95));
 pov(t,1,{seed:9,after:()=>{ // clear from bottom up
  X.save();const yb=1300-clr*800;X.beginPath();X.moveTo(0,1300);X.lineTo(W,1300);X.lineTo(W,yb);X.quadraticCurveTo(W/2,yb-80,0,yb);X.closePath();X.clip();
  const g=X.createLinearGradient(0,520,0,1300);g.addColorStop(0,'#2d3d55');g.addColorStop(1,'#6b7f98');X.fillStyle=g;X.fillRect(0,520,W,780);X.fillStyle='#dfe7ef';X.fillRect(0,1040,W,260);X.fillStyle='#4a525c';X.beginPath();X.moveTo(470,1040);X.lineTo(610,1040);X.lineTo(980,1300);X.lineTo(100,1300);X.fill();X.restore();
  // ice texture over frost
  X.fillStyle='rgba(255,255,255,.18)';const R=rnd(3);for(let i=0;i<40;i++){const x=R()*W,y=520+R()*(1300-clr*800-520);X.fillRect(x,y,60+R()*80,3);}
 }});
 // warm air waves rising from vents
 X.save();X.strokeStyle='rgba(255,140,80,.75)';X.lineWidth=7;X.lineCap='round';for(let i=0;i<6;i++){const x=200+i*140;const ph=(t*1.2+i*.17)%1;X.globalAlpha=1-ph;X.beginPath();for(let k=0;k<12;k++)X.lineTo(x+Math.sin(k*.8+t*6)*14,1270-ph*260-k*14);X.stroke();}X.restore();
 climatePanel(W/2,1480,.9,{ac:false,defrost:true,recirc:false,temp:.9});
 const k=popA(t,.1);if(k>0){X.save();X.translate(840,1700);X.scale(k,k);label('MOTOR PORNIT',0,0,36,1,P.grn,P.ink);X.restore();}
};
S.push=(t,d)=>{
 snowyBg(t);
 const s=225,cx=28,cy=1560;
 car(cx,cy,s,{});
 const f=eio(prog(t,d*.1,d*.75));
 // remaining roof snow: clip region right of broom
 const bx=lerp(cx+1.2*s,cx+2.9*s,f);
 X.save();X.beginPath();X.rect(bx,0,W,H);X.clip();snowOnCar(cx,cy,s,1.6,4);X.restore();
 X.save();X.beginPath();X.rect(0,0,cx+1.2*s,H);X.clip();snowOnCar(cx,cy,s,.35,4);X.restore();
 X.save();X.beginPath();X.rect(cx+1.2*s,0,Math.max(0,bx-cx-1.2*s),H);X.clip();snowOnCar(cx,cy,s,.35,4);X.restore();
 // falling slabs
 for(let i=0;i<4;i++){const st=d*(.2+i*.14),ff=prog(t,st,st+.8);if(ff<=0||ff>=1)continue;X.save();X.globalAlpha=1-ff*.3;X.translate(lerp(cx+3.1*s,cx+3.5*s+80*i,ff),lerp(cy-1.25*s,cy-20,ff*ff));X.rotate(ff*1.5);X.fillStyle='#f4f8fc';rr(-60,-25,120,50,20);X.fill();X.restore();}
 // foam broom: pole + foam head pushing right along roof
 const hy=cy-1.47*s-30;X.save();X.translate(bx,hy);X.fillStyle='#e8892b';rr(-30,-10,60,90,10);X.fill();X.fillStyle='#2b2f36';X.save();X.rotate(-0.6);X.fillRect(-12,-420,24,420);X.restore();X.restore();
 hand(bx-260,hy-300,1,-.6);
 // arrow
 X.save();X.strokeStyle=P.acc;X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(bx+60,hy-140);X.lineTo(bx+220,hy-140);X.lineTo(bx+190,hy-170);X.moveTo(bx+220,hy-140);X.lineTo(bx+190,hy-110);X.stroke();X.restore();
 const a=popA(t,MARK.impingand??d*.55);if(a>0){X.save();X.translate(W/2,1700);X.scale(a,a);label('ÎMPINGI, NU FRECI',0,0,52,1,P.acc,P.ink);X.restore();}
 label('PERIE MOALE / SPUMĂ',300,760,36,cl(popA(t,.2)),'#1e2a38',P.white,P.acc);
};
S.thin=(t,d)=>{
 bgGrad('#2c3a4f','#7b8da3');
 X.fillStyle=P.snow;X.fillRect(SL,1300,SWD,90);X.fillStyle=P.road;X.fillRect(SL,1390,SWD,380);X.fillStyle=P.snow;X.fillRect(SL,1770,SWD,SB-1770);
 X.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<7;i++){const x=((i*260-t*900)%1820+1820)%1820+SL-200;X.fillRect(x,1600,140,16);}
 const s=222,cx=28,cy=1580;const melt=eio(prog(t,d*.35,d));
 car(cx,cy,s,{spin:-t*14});
 // thin film on body
 X.save();X.globalAlpha=.75*(1-melt);snowOnCar(cx,cy,s,.3,7);X.restore();
 // drops sliding
 if(melt>0.05){for(let i=0;i<12;i++){const ph=(t*1.2+i/12)%1;X.fillStyle='rgba(170,215,240,.85)';circ(cx+(.4+i*.33)*s,cy-0.95*s+ph*.5*s,6);X.fill();}}
 // timer
 const mins=Math.round(lerp(0,5,prog(t,d*.3,d*.9)));const a=popA(t,MARK.minute??d*.45);if(a>0){X.save();X.translate(W/2,820);X.scale(a,a);rr(-200,-80,400,160,40);X.fillStyle='#1e2a38';X.fill();X.lineWidth=6;X.strokeStyle=P.acc;X.stroke();txt(`⏱ ${mins} min`,0,4,66,'#fff','center',900);X.restore();}
 const b=popA(t,d*.15);if(b>0){X.save();X.translate(W/2,1050);X.scale(b,b);label('STRAT SUBȚIRE = OK',0,0,44,1,P.grn,P.ink);X.restore();}
};
S.glass=(t,d)=>{
 const soft=eio(prog(t,0,d*.4)),f=eio(prog(t,d*.35,d*.95));
 pov(t,0,{snow:false,wheel:false,after:()=>{
  // ice sheet with cleared strips
  X.fillStyle=`rgba(215,232,245,${.95-.25*soft})`;X.fillRect(0,520,W,780);
  if(soft>0){const R=rnd(4);X.fillStyle=`rgba(140,200,235,${.5*soft})`;for(let i=0;i<30;i++){circ(R()*W,520+R()*780,8+R()*20);X.fill();}}
  const cw=lerp(0,W,f);X.save();X.beginPath();X.rect(0,520,cw,780);X.clip();const g=X.createLinearGradient(0,520,0,1300);g.addColorStop(0,'#2d3d55');g.addColorStop(1,'#6b7f98');X.fillStyle=g;X.fillRect(0,520,W,780);X.fillStyle='#dfe7ef';X.fillRect(0,1040,W,260);X.restore();
 }});
 // scraper from outside (overlaid)
 if(f>0&&f<1){const x=lerp(0,W,f);X.save();X.translate(x,900);X.rotate(Math.PI/2);X.fillStyle='#f0a13a';X.beginPath();X.moveTo(-150,0);X.lineTo(150,0);X.lineTo(110,-60);X.lineTo(-110,-60);X.fill();X.restore();}
 const a=popA(t,d*.15);if(a>0){X.save();X.translate(W/2,1480);X.scale(a,a);label('GHEAȚĂ ÎNMUIATĂ',0,0,48,1,P.acc,P.ink);X.restore();}
 const c=popA(t,d*.9);if(c>0)check(W/2,1660,70*c);
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{ // fogged window being wiped
 X.save();X.translate(0,10);rr(-330,-120,660,260,24);const g=X.createLinearGradient(0,-120,0,140);g.addColorStop(0,'#2d3d55');g.addColorStop(1,'#6b7f98');X.fillStyle=g;X.fill();
 X.save();rr(-330,-120,660,260,24);X.clip();const w=((t*.5)%1)*660;X.fillStyle='rgba(225,232,238,.9)';X.fillRect(-330+w,-120,660,260);X.restore();
 txt('GEAMURI ABURITE',0,5,48,P.ink,'center',900);X.restore();
};
