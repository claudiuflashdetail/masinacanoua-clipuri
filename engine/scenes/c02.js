// CLIP 02 — zăpada jos fără zgârieturi (stil fx2, ilustrat la maxim)
// ---------- helpers ----------
function parkNight(t,G,o={}){nightSky(G);
 apartmentBlock(-240,G,440,780,3,t,true);apartmentBlock(720,G,480,840,7,t,true);apartmentBlock(170,G,360,620,11,t,false);
 [-110,70,1000,1150].forEach((x,i)=>pineTree(x,G+30,300+i*24,t));
 if(o.lamp!==false)streetLamp(o.lampX??930,G+40,640,t);
 bgParkedCar(-600,G+40,140,'#6e7f95');if(o.right!==false)bgParkedCar(1040,G+40,140,'#8a6f6f');
 snowGround(G);}
// thick snow blanket on carD (car-local units); keep = [a,b] car-x range that still has full snow
function snowBlanket(x,y,s,o={}){const amt=o.amt??1;X.save();X.translate(x,y);X.scale(s,s);
 const keep=o.keep||[-1,6];X.save();X.beginPath();X.rect(keep[0],-3,keep[1]-keep[0],4);X.clip();
 const sg=X.createLinearGradient(0,-1.9,0,-0.8);sg.addColorStop(0,'#ffffff');sg.addColorStop(1,'#dbe6f2');X.fillStyle=sg;
 // roof mound
 X.beginPath();X.moveTo(1.05,-1.2);X.quadraticCurveTo(1.25,-1.5-.3*amt,1.9,-1.55-.32*amt);X.quadraticCurveTo(2.5,-1.56-.3*amt,2.95,-1.3);X.quadraticCurveTo(2.0,-1.36,1.05,-1.2);X.fill();
 // hood mound
 X.beginPath();X.moveTo(3.15,-1.0);X.quadraticCurveTo(3.6,-1.1-.16*amt,4.2,-1.0-.12*amt);X.quadraticCurveTo(4.55,-0.95,4.62,-0.8);X.lineTo(4.4,-0.86);X.quadraticCurveTo(3.8,-0.95,3.15,-0.97);X.fill();
 // trunk
 X.beginPath();X.moveTo(0.05,-0.92);X.quadraticCurveTo(0.3,-1.08-.1*amt,0.78,-1.06);X.lineTo(0.8,-1.0);X.quadraticCurveTo(0.4,-0.98,0.05,-0.9);X.fill();
 // windows covered
 if(o.win!==false){X.fillStyle=`rgba(236,243,249,${.93*amt})`;X.beginPath();X.moveTo(0.78,-1.03);X.quadraticCurveTo(1.12,-1.34,1.5,-1.37);X.lineTo(2.45,-1.36);X.quadraticCurveTo(2.75,-1.32,3.2,-1.0);X.closePath();X.fill();}
 // shadow lines in snow
 X.strokeStyle='rgba(150,175,205,.45)';X.lineWidth=.012;X.beginPath();X.moveTo(1.3,-1.42-.2*amt);X.quadraticCurveTo(1.9,-1.5-.24*amt,2.6,-1.4-.16*amt);X.moveTo(3.4,-1.0-.08*amt);X.quadraticCurveTo(3.9,-1.06-.1*amt,4.3,-0.98);X.stroke();
 // sparkles
 const R=rnd(9);X.fillStyle='rgba(255,255,255,.95)';for(let i=0;i<26;i++){const px=1.1+R()*3.4,py=-1.0-R()*.5;const tw=.5+.5*Math.sin((o.t||0)*3+i);circ(px,py,.006+.008*tw);X.fill();}
 X.restore();X.restore();}
function brushHousehold(x,y,ang,sc){X.save();X.translate(x,y);X.rotate(ang);X.scale(sc,sc);
 X.fillStyle='#8a5a32';rr(-9,-10,18,330,8);X.fill();X.fillStyle='#c8323c';rr(-40,300,80,30,8);X.fill();
 X.fillStyle='#d8b86a';X.beginPath();X.moveTo(-44,328);X.lineTo(44,328);X.lineTo(70,440);X.lineTo(-70,440);X.closePath();X.fill();
 X.strokeStyle='#b8964a';X.lineWidth=3;for(let i=-6;i<=6;i++){X.beginPath();X.moveTo(i*6,330);X.lineTo(i*11,438);X.stroke();}X.restore();}
function nylonBrush(x,y,ang,sc){X.save();X.translate(x,y);X.rotate(ang);X.scale(sc,sc);
 X.fillStyle='#2f6fb5';rr(-16,-360,32,360,14);X.fill();X.fillStyle='#ffcc33';rr(-20,-380,40,40,10);X.fill();
 X.fillStyle='#1d2430';rr(-150,-10,300,46,12);X.fill();X.fillStyle='#3b4452';for(let i=0;i<40;i++){X.fillRect(-146+i*7.4,34,3.4,70);}X.restore();}
function foamBroom(x,y,ang,sc){X.save();X.translate(x,y);X.rotate(ang);X.scale(sc,sc);
 X.fillStyle='#2b2f36';rr(-150,-8,150,16,6);X.fill();X.fillStyle='#3a414b';rr(-160,-11,40,22,6);X.fill();
 const g=X.createLinearGradient(0,-60,0,60);g.addColorStop(0,'#ffb347');g.addColorStop(1,'#e07a1f');X.fillStyle=g;rr(0,-70,70,140,22);X.fill();
 X.fillStyle='rgba(255,255,255,.25)';rr(8,-60,14,120,7);X.fill();X.fillStyle='#1f2329';rr(-6,-60,12,120,4);X.fill();X.restore();}
function paintSection(x0,y0,w,o={}){ // cross-section of paint, returns layer tops
 const L=[{n:'LAC',c:'rgba(205,232,255,.55)',h:60},{n:'CULOARE',c:o.col||'#3f6fa8',h:80},{n:'GRUND',c:'#8c949c',h:50},{n:'METAL',c:'#5c6670',h:400}];
 let y=y0;const tops=[];L.forEach((l,i)=>{tops.push(y);const g=X.createLinearGradient(0,y,0,y+l.h);g.addColorStop(0,l.c);g.addColorStop(1,i==1?lighten(o.col||'#3f6fa8',-.2):l.c);X.fillStyle=g;X.fillRect(x0,y,w,l.h);y+=l.h;});
 X.fillStyle='rgba(255,255,255,.35)';X.fillRect(x0,tops[0],w,4);
 if(o.labels!==false)L.forEach((l,i)=>{if(i<3)txt(l.n,x0+w-24,tops[i]+l.h/2+2,o.ls||26,'rgba(255,255,255,.8)','right',800);});
 return tops;}
function gritStones(x0,x1,y,n,seed,dx=0,a=1,sc=1){const R=rnd(seed);const cols=['#8a7a62','#a08f73','#6e6455','#f2f2ee','#c9b99a','#b5a37f'];for(let i=0;i<n;i++){const x=x0+R()*(x1-x0)+dx;const r=(7+R()*16)*sc;X.save();X.globalAlpha=a;X.translate(x,y-r*.6);X.rotate(R()*3);X.fillStyle=cols[i%6];X.beginPath();for(let k=0;k<7;k++){const an=k/7*6.28,r2=r*(.65+R()*.45);X.lineTo(Math.cos(an)*r2,Math.sin(an)*r2);}X.closePath();X.fill();X.fillStyle='rgba(255,255,255,.3)';circ(-r*.25,-r*.25,r*.25);X.fill();X.restore();}}
function crystal(x,y,r,rot,a=1){X.save();X.translate(x,y);X.rotate(rot);X.globalAlpha=a;X.strokeStyle='rgba(235,247,255,.95)';X.lineWidth=Math.max(2,r*.07);X.lineCap='round';
 for(let k=0;k<6;k++){X.save();X.rotate(k*Math.PI/3);X.beginPath();X.moveTo(0,0);X.lineTo(0,-r);[[.33,.3],[.6,.27],[.82,.18]].forEach(([p,l])=>{X.moveTo(0,-r*p);X.lineTo(r*l*.8,-r*p-r*l*.7);X.moveTo(0,-r*p);X.lineTo(-r*l*.8,-r*p-r*l*.7);});X.stroke();X.restore();}
 X.fillStyle='rgba(235,247,255,.9)';circ(0,0,r*.12);X.fill();X.restore();}
function scratchSwirls(cx,cy,n,a,seed=4,rad=200){if(a<=0)return;const R=rnd(seed);X.save();X.globalAlpha=a;X.strokeStyle='rgba(255,255,255,.85)';X.lineWidth=2;for(let i=0;i<n;i++){const r=40+R()*rad,a0=R()*6.28;X.beginPath();X.arc(cx,cy,r,a0,a0+.25+R()*.5);X.stroke();}X.restore();}
// detailed front-view car with per-part snow
function carFrontD(cx,cy,sc,o={}){X.save();X.translate(cx,cy);X.scale(sc,sc);const col=o.col||'#3f6fa8';
 X.fillStyle='rgba(10,20,40,.45)';X.beginPath();X.ellipse(0,10,470,34,0,0,7);X.fill();
 X.fillStyle='#14171b';rr(-420,-40,120,80,22);X.fill();rr(300,-40,120,80,22);X.fill();
 const bg=X.createLinearGradient(-440,0,440,0);bg.addColorStop(0,lighten(col,-.3));bg.addColorStop(.5,lighten(col,.15));bg.addColorStop(1,lighten(col,-.3));X.fillStyle=bg;
 X.beginPath();X.moveTo(-440,-40);X.lineTo(-440,-210);X.quadraticCurveTo(-430,-280,-330,-290);X.lineTo(330,-290);X.quadraticCurveTo(430,-280,440,-210);X.lineTo(440,-40);X.quadraticCurveTo(0,-10,-440,-40);X.fill();
 // cabin
 const cg=X.createLinearGradient(0,-600,0,-290);cg.addColorStop(0,lighten(col,.1));cg.addColorStop(1,col);X.fillStyle=cg;X.beginPath();X.moveTo(-350,-290);X.lineTo(-262,-580);X.quadraticCurveTo(0,-612,262,-580);X.lineTo(350,-290);X.closePath();X.fill();
 // mirrors
 [-1,1].forEach(sd=>{X.fillStyle=lighten(col,-.15);X.beginPath();X.ellipse(sd*390,-330,55,32,0,0,7);X.fill();X.fillStyle='#1c2330';X.beginPath();X.ellipse(sd*392,-330,40,20,0,0,7);X.fill();if(o.mirrorSnow>0){X.fillStyle='#f4f8fc';X.beginPath();X.ellipse(sd*390,-358,56,16*o.mirrorSnow,0,Math.PI,0);X.fill();}});
 // windshield
 const ws=()=>{X.beginPath();X.moveTo(-318,-305);X.lineTo(-244,-560);X.quadraticCurveTo(0,-588,244,-560);X.lineTo(318,-305);X.quadraticCurveTo(0,-292,-318,-305);X.closePath();};
 ws();const g=X.createLinearGradient(0,-588,0,-300);g.addColorStop(0,'#1d2b3d');g.addColorStop(1,'#4d6a88');X.fillStyle=g;X.fill();
 X.save();ws();X.clip();X.fillStyle='rgba(15,20,28,.6)';rr(-60,-540,120,40,12);X.fill();X.fillRect(-6,-588,12,50);X.fillStyle='rgba(12,16,22,.7)';X.fillRect(-340,-360,680,60);
 X.fillStyle='rgba(255,255,255,.1)';X.beginPath();X.moveTo(-150,-590);X.lineTo(-60,-590);X.lineTo(-220,-300);X.lineTo(-310,-300);X.fill();
 if(o.ice>0){X.fillStyle=`rgba(216,236,248,${.96*o.ice})`;X.fillRect(-340,-600,680,310);const R=rnd(5);X.strokeStyle=`rgba(255,255,255,${.6*o.ice})`;X.lineWidth=3;for(let i=0;i<26;i++){const x0=-300+R()*600,y0=-570+R()*260;X.beginPath();X.moveTo(x0,y0);for(let k=0;k<5;k++)X.lineTo(x0+(R()-.5)*80,y0+(R()-.5)*60);X.stroke();}
  if(o.soft>0){X.fillStyle=`rgba(120,175,215,${.45*o.soft*o.ice})`;for(let i=0;i<40;i++){X.beginPath();X.ellipse(-300+R()*600,-560+R()*250,10+R()*24,6+R()*12,0,0,7);X.fill();}}}
 if(o.snowWs>0){X.fillStyle='#f4f8fc';X.beginPath();X.moveTo(-340,-290);X.lineTo(-340,-300-260*o.snowWs);X.quadraticCurveTo(0,-330-280*o.snowWs,340,-300-260*o.snowWs);X.lineTo(340,-290);X.fill();}
 if(o.wsAfter)o.wsAfter();
 X.restore();
 // A-pillar trims
 X.strokeStyle='#151a22';X.lineWidth=14;X.beginPath();X.moveTo(-322,-300);X.lineTo(-248,-566);X.moveTo(322,-300);X.lineTo(248,-566);X.stroke();
 // hood line + wipers
 X.fillStyle=lighten(col,.25);X.fillRect(-330,-292,660,8);
 X.strokeStyle='#101317';X.lineWidth=11;X.lineCap='round';[[-270,-300],[10,-300]].forEach(([wx,wy])=>{X.beginPath();X.moveTo(wx,wy);X.lineTo(wx+250,wy-8);X.stroke();});
 // grille
 X.fillStyle='#1a1f27';rr(-200,-200,400,96,30);X.fill();X.strokeStyle='#323a46';X.lineWidth=5;for(let i=0;i<4;i++){X.beginPath();X.moveTo(-180,-182+i*22);X.lineTo(180,-182+i*22);X.stroke();}
 X.fillStyle='#c9d1da';circ(0,-152,18);X.fill();
 // headlights
 [-1,1].forEach(sd=>{X.save();X.translate(sd*320,-210);X.fillStyle='#202733';rr(-95,-34,190,68,26);X.fill();const lg=X.createRadialGradient(0,0,4,0,0,90);lg.addColorStop(0,o.lights?'#ffffff':'#e8f0ff');lg.addColorStop(1,o.lights?'#ffe9b0':'#7d8ea6');X.fillStyle=lg;rr(-86,-26,172,52,22);X.fill();X.fillStyle='rgba(255,255,255,.6)';rr(-70,-20,60,10,5);X.fill();
  if(o.lightSnow>0){X.fillStyle=`rgba(244,248,252,${o.lightSnow})`;rr(-96,-36,192,72,26);X.fill();}X.restore();
  if(o.lights)glow(sd*320,-210,260,'rgba(255,240,200,A)',.45);});
 // plate
 X.fillStyle='#f4f6f8';rr(-120,-80,240,58,8);X.fill();X.fillStyle='#1f4fb0';rr(-120,-80,34,58,6);X.fill();txt('MCN 02',14,-50,36,'#111','center',900);
 if(o.plateSnow>0){X.fillStyle=`rgba(244,248,252,${o.plateSnow})`;rr(-126,-86,252,70,10);X.fill();}
 // bumper snow drift + hood snow
 if(o.hoodSnow>0){X.fillStyle='#f4f8fc';X.beginPath();X.moveTo(-340,-286);X.quadraticCurveTo(0,-330-80*o.hoodSnow,340,-286);X.quadraticCurveTo(0,-300,-340,-286);X.fill();}
 if(o.roofSnow>0){const sg=X.createLinearGradient(0,-720,0,-580);sg.addColorStop(0,'#ffffff');sg.addColorStop(1,'#dbe6f2');X.fillStyle=sg;X.beginPath();X.moveTo(-268,-576);X.quadraticCurveTo(-250,-640-90*o.roofSnow,0,-650-110*o.roofSnow);X.quadraticCurveTo(250,-640-90*o.roofSnow,268,-576);X.quadraticCurveTo(0,-606,-268,-576);X.fill();}
 if(o.exhaust)steam(-300,0,o.t||0,4,1.2,.45);
 X.restore();}
function hit(x,y,at,t,ok){if(ok)popCheck(x,y,44,at,t);else popCross(x,y,44,at,t);}

// ---------- scenes ----------
S.hook=(t,d)=>{const z=lerp(1.0,1.07,t/d);X.save();X.translate(540,1500);X.scale(z,z);X.translate(-540,-1500);
 const G=1420;parkNight(t,G,{lampX:1020});
 footprints(1150,1880,900,1800,6);
 const s=232,x0=-170,y0=1800;
 carD(x0,y0,s,{col:'#3f6fa8'});
 // sweep progress across hood: cleared zone grows from front
 const sw=Math.sin(t*5.2);const cleared=lerp(4.7,3.35,eo(prog(t,.1,d)));
 snowBlanket(x0,y0,s,{t,keep:[-1,cleared]});
 snowBlanket(x0,y0,s,{t,amt:.25,win:false,keep:[cleared,6]});
 // scratches revealed on hood behind broom
 X.save();X.translate(x0,y0);X.scale(s,s);X.beginPath();X.rect(cleared,-1.2,2,.5);X.clip();X.lineWidth=.006;X.strokeStyle='rgba(255,255,255,.9)';const R=rnd(6);for(let i=0;i<22;i++){const sx=3.3+R()*1.2,sy=-0.98+R()*.1;X.beginPath();X.moveTo(sx,sy);X.quadraticCurveTo(sx+.12,sy-.02,sx+.25+R()*.2,sy+.01);X.stroke();}X.restore();
 // person at front, sweeping hood with household broom
 const ang=-0.84+sw*.15;
 personD(1060,1830,1.1,{t,face:-1,breath:true,snowBoots:true,arm:ang,hold:(hx,hy)=>{X.save();X.translate(hx,hy);brushHousehold(0,-30,0,0.6);X.restore();}});
 // flying snow + grit from broom
 const bx=1060-6.6-Math.sin(-ang)*(176+240)*1.1,by=1830-452*1.1+Math.cos(ang)*(176+240)*1.1;
 for(let i=0;i<14;i++){const ph=(t*2.2+i/14)%1;X.fillStyle=i%4?'rgba(250,252,255,.9)':'rgba(140,120,95,.9)';circ(bx-ph*160+Math.sin(i)*40,by-ph*120+ph*ph*220,4+(i%3)*3);X.fill();}
 bigFlakes(t,45,7);X.restore();
 const a=popA(t,d*.55);if(a>0){X.save();X.translate(300,640);X.scale(a,a);circ(0,0,74);X.fillStyle=P.acc;X.fill();txt('?',0,6,100,P.ink,'center',900);X.restore();}
};
S.flake=(t,d)=>{ // macro: crystals settle softly on glossy paint
 const hz=980;const g=X.createLinearGradient(0,ST,0,hz);g.addColorStop(0,'#08101f');g.addColorStop(1,'#1d2c4a');X.fillStyle=g;X.fillRect(SL,ST,SWD,hz-ST);
 [[160,560,'rgba(255,200,120,A)'],[820,420,'rgba(255,220,160,A)'],[520,760,'rgba(150,190,255,A)'],[980,800,'rgba(255,190,110,A)']].forEach(([x,y,c],i)=>glow(x,y,120+30*Math.sin(t+i),c,.55));
 // glossy paint plane
 const pg=X.createLinearGradient(0,hz,0,SB);pg.addColorStop(0,'#5d8fcf');pg.addColorStop(.25,'#3f6fa8');pg.addColorStop(1,'#14284a');X.fillStyle=pg;X.fillRect(SL,hz,SWD,SB-hz);
 // reflections of lamps in paint
 [[160,'rgba(255,200,120,A)'],[820,'rgba(255,220,160,A)']].forEach(([x,c])=>{X.save();X.translate(x,hz+260);X.scale(1,.35);glow(0,0,240,c,.5);X.restore();});
 X.fillStyle='rgba(255,255,255,.25)';X.fillRect(SL,hz,SWD,6);
 // falling crystals landing
 const R=rnd(3);for(let i=0;i<22;i++){const x=SL+R()*SWD,yl=hz+60+R()*(SB-hz-120),r=14+R()*26,st=R()*d*.8;const f=cl((t-st)/1.1);const y=lerp(ST+R()*300,yl,eo(f));crystal(x,y,r*(1-f*.3),R()*3+t*(1-f)*.8,.35+.65*(f<1?1:.85));}
 // hero crystal lands center
 const f=eo(prog(t,0,d*.55));crystal(540,lerp(300,1220,f),150,t*.4*(1-f),1);
 if(f>=1){X.fillStyle='rgba(255,255,255,.15)';X.beginPath();X.ellipse(540,1340,170,18,0,0,7);X.fill();}
 // magnifier on contact: crystal over intact lacquer
 const m=popA(t,d*.55);if(m>0){X.save();X.translate(820,1560);X.scale(m,m);magnifier(0,0,170,()=>{const tops=paintSection(-170,-10,340,{labels:false});crystal(-30,-60,60,.3,1);crystal(70,-40,44,1.1,1);X.fillStyle='rgba(255,255,255,.6)';X.fillRect(-170,tops[0],340,4);});X.restore();txt('LAC INTACT',820,1790,34,'#fff','center',900);}
 popLabel('ZĂPADA E MOALE',W/2,640,d*.35,52,P.acc,P.ink,t);popCheck(300,1600,64,d*.75,t);
};
S.grit=(t,d)=>{ // door close-up with dirt + big magnifier cross-section
 nightSky(1100);snowGround(1500);
 bigCarDetail(540,1080,620,2.0,-0.66,{col:'#3f6fa8',dirt:.85});
 // grime speckles on door
 const R0=rnd(12);X.fillStyle='rgba(150,130,100,.6)';for(let i=0;i<220;i++){circ(SL+R0()*SWD,1150+R0()*600,1+R0()*3);X.fill();}
 bigFlakes(t,20,4);
 X.fillStyle='rgba(6,10,18,.35)';X.fillRect(SL,ST,SWD,SHT);
 const mr=eo(prog(t,0,.5));
 X.save();X.translate(540,1010);X.scale(mr,mr);magnifier(0,0,400,()=>{
  X.fillStyle='#0d1520';X.fillRect(-400,-400,800,800);
  const tops=paintSection(-400,60,800,{ls:30});
  // grit appears on lacquer
  [['praf',1],['nisip',2],['sare',3]].forEach(([k,sd],i)=>{const a=cl((t-(MARK[k]??d*.3+i*.15))/.3);gritStones(-380,380,tops[0]+2,10,sd*7,0,a,i==1?1.2:i==2?.9:.6);});
  // snow layer above with crystals
  const sg=X.createLinearGradient(0,-400,0,tops[0]);sg.addColorStop(0,'#ffffff');sg.addColorStop(1,'#d5e3ef');X.fillStyle=sg;X.save();X.globalAlpha=lerp(1,.5,eo(prog(t,d*.25,d*.5)));X.beginPath();X.moveTo(-400,tops[0]-28);for(let x=-400;x<=400;x+=40)X.lineTo(x,-250+Math.sin(x*.02+1)*22);X.lineTo(400,tops[0]-28);X.closePath();X.fill();
  const R=rnd(2);for(let i=0;i<14;i++)crystal(-360+R()*720,-200+R()*200,14+R()*16,R()*3,.8);X.restore();
  txt('ZĂPADĂ',0,-170,54,'rgba(60,85,110,.85)','center',900);});X.restore();
 [['PRAF','praf',260],['NISIP','nisip',540],['SARE','sare',820]].forEach(([n,k,x])=>{const at=MARK[k]??d*.4;const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,1530);X.scale(a,a);label(n,0,0,44,1,'#5a4a36',P.white);X.restore();X.save();X.globalAlpha=cl(a);X.strokeStyle='rgba(255,255,255,.7)';X.lineWidth=5;X.beginPath();X.moveTo(x,1490);X.lineTo(lerp(x,540,.35),1110);X.stroke();X.restore();});
 popLabel('LIPITE DE MAȘINĂ',W/2,1680,d*.82,42,P.acc,P.ink,t);
};
S.sand=(t,d)=>{ // top-down hood: nylon brush drags snow, grit carves swirls in its lanes
 X.fillStyle='#3d4550';X.fillRect(SL,ST,SWD,SHT); // wet asphalt parking around
 const R0=rnd(21);X.fillStyle='rgba(150,140,125,.45)';for(let i=0;i<30;i++){X.beginPath();X.ellipse(SL+R0()*SWD,ST+R0()*SHT,30+R0()*60,10+R0()*14,R0(),0,7);X.fill();}
 X.fillStyle='rgba(240,240,235,.7)';X.fillRect(30,ST,14,SHT);X.fillRect(1036,ST,14,SHT);
 X.fillStyle='rgba(0,0,0,.45)';X.beginPath();X.ellipse(540,1200,520,760,0,0,7);X.fill();
 // mirrors + body sides
 X.fillStyle='#2c5280';X.beginPath();X.ellipse(70,560,60,34,-.3,0,7);X.fill();X.beginPath();X.ellipse(1010,560,60,34,.3,0,7);X.fill();X.fillStyle='#f4f8fc';X.beginPath();X.ellipse(70,548,56,20,-.3,0,7);X.fill();X.beginPath();X.ellipse(1010,548,56,20,.3,0,7);X.fill();
 // hood from above (windshield at top)
 const hood=()=>{X.beginPath();X.moveTo(150,520);X.lineTo(930,520);X.quadraticCurveTo(1010,1100,960,1760);X.quadraticCurveTo(540,1840,120,1760);X.quadraticCurveTo(70,1100,150,520);X.closePath();};
 X.fillStyle='#1d2b3d';X.beginPath();X.moveTo(110,ST);X.lineTo(970,ST);X.lineTo(930,520);X.lineTo(150,520);X.fill(); // windshield
 X.fillStyle='rgba(216,236,248,.9)';X.fill();X.strokeStyle='#101317';X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(190,505);X.lineTo(520,490);X.moveTo(560,505);X.lineTo(890,490);X.stroke();
 hood();const hg=X.createLinearGradient(100,0,980,0);hg.addColorStop(0,'#24477a');hg.addColorStop(.5,'#5d8fcf');hg.addColorStop(1,'#24477a');X.fillStyle=hg;X.fill();
 X.save();hood();X.clip();
 X.save();X.translate(700,900);X.scale(.5,1);glow(0,0,320,'rgba(255,215,160,A)',.5);X.restore();
 // lanes: 3 strokes top->bottom, current one animating
 const lanes=[300,540,780],N=lanes.length;const f=prog(t,d*.05,d*.95)*N;const cur=Math.min(N-1,Math.floor(f)),pf=eio(f-cur);
 // full snow first
 const sg=X.createLinearGradient(0,520,0,1800);sg.addColorStop(0,'#ffffff');sg.addColorStop(1,'#d7e3ef');X.fillStyle=sg;X.fillRect(0,500,W,1400);
 const Rc=rnd(2);for(let i=0;i<18;i++)crystal(120+Rc()*840,560+Rc()*1180,12+Rc()*10,Rc()*3,.5);
 lanes.forEach((lx,i)=>{const done=i<cur?1:i==cur?pf:0;if(done<=0)return;const ly=520+done*1260;
  X.save();X.beginPath();X.rect(lx-120,500,240,ly-500);X.clip();hood();X.fillStyle=hg;X.fill();
  // swirl scratches along lane
  const R=rnd(5+i);X.strokeStyle='rgba(255,255,255,.75)';X.lineWidth=1.8;for(let k=0;k<46;k++){const x=lx-110+R()*220,y0=520+R()*1200,l=60+R()*220;X.beginPath();X.moveTo(x,y0);X.quadraticCurveTo(x+(R()-.5)*30,y0+l/2,x+(R()-.5)*16,y0+l);X.stroke();}
  X.restore();
  // snow berms along lane edges
  X.fillStyle='#f6f9fc';X.beginPath();X.ellipse(lx-122,520+(ly-520)/2,16,(ly-520)/2,0,0,7);X.fill();X.beginPath();X.ellipse(lx+122,520+(ly-520)/2,16,(ly-520)/2,0,0,7);X.fill();
  // grit pushed in front of brush
  if(i==cur&&done<1)gritStones(lx-110,lx+110,ly+40,12,9+i,0,1,1.1);});
 X.restore();
 X.save();hood();X.strokeStyle='rgba(10,20,35,.8)';X.lineWidth=10;X.stroke();X.restore();
 X.fillStyle='#202733';rr(130,1700,220,70,30);X.fill();rr(730,1700,220,70,30);X.fill();X.fillStyle='#e8f0ff';rr(145,1712,190,44,22);X.fill();rr(745,1712,190,44,22);X.fill();
 // brush (from above: bristle block) + arm coming from top
 const lx=lanes[cur],by=520+pf*1260;
 X.save();X.strokeStyle='#24395f';X.lineWidth=70;X.lineCap='round';X.beginPath();X.moveTo(lx+160,ST-40);X.lineTo(lx+30,by-260);X.stroke();X.fillStyle='#f2c6a2';circ(lx+30,by-250,40);X.fill();X.restore();
 X.fillStyle='#2f6fb5';rr(lx-14,by-240,28,230,12);X.fill();
 X.fillStyle='#1d2430';rr(lx-130,by-24,260,48,14);X.fill();X.fillStyle='#3b4452';for(let i=0;i<34;i++)X.fillRect(lx-126+i*7.5,by+18,3.6,26);
 // magnifier: grain carving lacquer
 const m=popA(t,d*.25);if(m>0){X.save();X.translate(820,1480);X.scale(m,m);magnifier(0,0,180,()=>{const tops=paintSection(-180,-20,360,{labels:false});const gx=lerp(140,-120,eio(prog(t,d*.25,d*.95)));
  X.fillStyle='#0d1520';X.fillRect(-180,-180,360,tops[0]+180);X.beginPath();X.moveTo(140,tops[0]);X.lineTo(gx,tops[0]);X.lineTo(gx,tops[0]+24);X.lineTo(140,tops[0]+18);X.fill();
  X.fillStyle='#a08f73';X.beginPath();for(let k=0;k<7;k++){const an=k/7*6.28;X.lineTo(gx+Math.cos(an)*34,tops[0]-8+Math.sin(an)*28);}X.fill();
  X.strokeStyle='#3b4452';X.lineWidth=10;for(let i=0;i<4;i++){X.beginPath();X.moveTo(gx+28+i*18,-180);X.lineTo(gx+8+i*18,tops[0]-28);X.stroke();}});X.restore();txt('ZGÂRIETURĂ',820,1700,32,P.red,'center',900);}
 const a=popA(t,MARK.smirghel??d*.8);if(a>0){X.save();X.translate(300,1560);X.scale(a,a);X.fillStyle='#b48a4a';rr(-130,-60,80,120,10);X.fill();const R2=rnd(7);X.fillStyle='#7d5d2e';for(let i=0;i<50;i++){circ(-130+R2()*80,-60+R2()*120,2);X.fill();}label('= ȘMIRGHEL',60,0,42,1,P.red,P.white);X.restore();}
};
S.scraper=(t,d)=>{ // scraper slides from glass onto hood
 nightSky(700);
 const hz=1180;
 // windshield (top) in perspective
 X.fillStyle='#16202e';X.fillRect(SL,ST,SWD,hz-ST);
 const wg=X.createLinearGradient(0,300,0,hz);wg.addColorStop(0,'#24364d');wg.addColorStop(1,'#56789a');X.fillStyle=wg;X.beginPath();X.moveTo(40,300);X.lineTo(1040,300);X.lineTo(SR,hz);X.lineTo(SL,hz);X.closePath();X.fill();
 X.save();X.beginPath();X.moveTo(40,300);X.lineTo(1040,300);X.lineTo(SR,hz);X.lineTo(SL,hz);X.closePath();X.clip();
 X.fillStyle='rgba(15,20,28,.55)';rr(420,360,240,70,20);X.fill();
 const f1=eio(prog(t,d*.05,d*.45));const clearY=lerp(320,hz,f1);
 X.fillStyle='rgba(216,236,248,.95)';X.fillRect(SL,300,SWD,hz-300);X.save();X.globalCompositeOperation='destination-out';X.restore();
 const R=rnd(5);X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=3;for(let i=0;i<40;i++){const x0=SL+R()*SWD,y0=300+R()*(hz-300);X.beginPath();X.moveTo(x0,y0);for(let k=0;k<4;k++)X.lineTo(x0+(R()-.5)*80,y0+(R()-.5)*60);X.stroke();}
 // cleared strip on glass
 X.fillStyle=wg;X.fillRect(380,300,320,clearY-300);X.fillStyle='rgba(255,255,255,.12)';X.fillRect(380,300,40,clearY-300);X.fillStyle='rgba(15,20,28,.55)';rr(420,360,240,70,20);X.fill();
 X.restore();
 // cowl + wipers
 X.fillStyle='#0f1217';X.fillRect(SL,hz,SWD,40);X.strokeStyle='#0a0c10';X.lineWidth=16;X.beginPath();X.moveTo(120,hz+10);X.lineTo(520,hz-6);X.moveTo(560,hz+10);X.lineTo(960,hz-6);X.stroke();
 // hood
 const hg=X.createLinearGradient(0,hz+40,0,SB);hg.addColorStop(0,'#6b9ad6');hg.addColorStop(.35,'#3f6fa8');hg.addColorStop(1,'#16294a');X.fillStyle=hg;X.fillRect(SL,hz+40,SWD,SB-hz-40);
 X.save();X.translate(540,hz+200);X.scale(1,.3);glow(0,0,300,'rgba(255,210,150,A)',.4);X.restore();
 // scraper path: glass down, then onto hood
 const f2=eio(prog(t,d*.5,d*.9));const sy=t<d*.47?clearY:lerp(hz+60,1720,f2);
 if(t>d*.5){X.save();X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=3;const R2=rnd(9);for(let i=0;i<10;i++){const x=410+i*26+R2()*8;X.beginPath();X.moveTo(x,hz+60);X.lineTo(x+R2()*6-3,sy-20);X.stroke();}X.strokeStyle='rgba(30,40,60,.6)';X.lineWidth=2;for(let i=0;i<10;i++){const x=412+i*26;X.beginPath();X.moveTo(x,hz+60);X.lineTo(x,sy-20);X.stroke();}X.restore();}
 scraper(540,sy,1.6,Math.PI);hand(540,sy-330,1.1,Math.PI);
 // ice shavings
 for(let i=0;i<10;i++){const ph=(t*2+i/10)%1;X.fillStyle=t<d*.47?'rgba(230,244,252,.9)':'rgba(200,220,240,.7)';circ(540+(i-5)*30+ph*20,sy+40+ph*140,4+i%3*2);X.fill();}
 popLabel('STICLĂ',260,460,MARK.sticla??d*.3,44,'#24384c',P.ice,t);popCheck(260,600,46,MARK.sticla??d*.35,t);
 popLabel('VOPSEA',820,1460,MARK.vopsea4??d*.7,44,P.red,P.white,t);popCross(820,1600,50,MARK.vopsea4??d*.75,t);
};
S.defrost=(t,d)=>{ // engine running, frost melting from inside + climate panel in magnifier
 const G=1440;parkNight(t,G,{right:false,lampX:120});
 const clr=eio(prog(t,MARK.porneste??d*.2,d*.98));
 carFrontD(560,1800,1.05,{col:'#3f6fa8',lights:t>(MARK.porneste??d*.2),exhaust:t>(MARK.porneste??d*.2),t,ice:1,roofSnow:1,hoodSnow:.8,lightSnow:0,plateSnow:0,mirrorSnow:1,
  wsAfter:()=>{ // cleared area grows from bottom (defrost vents)
   X.save();X.beginPath();const yb=-300-clr*300;X.moveTo(-340,-290);X.lineTo(340,-290);X.lineTo(340,yb);X.quadraticCurveTo(0,yb-80,-340,yb);X.closePath();X.clip();const g=X.createLinearGradient(0,-588,0,-300);g.addColorStop(0,'#1d2b3d');g.addColorStop(1,'#4d6a88');X.fillStyle=g;X.fillRect(-340,-600,680,320);
   X.fillStyle='rgba(15,20,28,.6)';rr(-60,-540,120,40,12);X.fill();X.fillStyle='rgba(12,16,22,.7)';X.fillRect(-340,-360,680,60);
   // driver silhouette
   X.fillStyle='rgba(10,14,20,.85)';circ(-150,-430,48);X.fill();rr(-220,-385,140,90,30);X.fill();X.restore();
   // warm air waves
   X.strokeStyle='rgba(255,140,80,.7)';X.lineWidth=6;for(let i=0;i<6;i++){const ph=(t*1.1+i*.17)%1;X.save();X.globalAlpha=(1-ph)*cl(clr*3);X.beginPath();for(let k=0;k<10;k++)X.lineTo(-250+i*100+Math.sin(k*.8+t*6)*12,-310-ph*200-k*12);X.stroke();X.restore();}}});
 bigFlakes(t,30,3);
 const m=popA(t,MARK.interior??d*.55);if(m>0){X.save();X.translate(820,560);X.scale(m,m);magnifier(0,0,190,()=>{X.fillStyle='#14181d';X.fillRect(-200,-200,400,400);climatePanel(0,0,.55,{ac:false,defrost:true,recirc:false,temp:.9});});X.restore();}
 popLabel('MOTOR PORNIT',300,520,MARK.porneste??d*.25,40,P.grn,P.ink,t);
 popLabel('DEZGHEAȚĂ DIN INTERIOR',W/2,1660,MARK.interior??d*.7,42,P.acc,P.ink,t);
};
S.push=(t,d)=>{ // person pushes roof snow with a foam broom
 const G=1420;parkNight(t,G,{lampX:980});
 const s=190,x0=170,y0=1800;
 carD(x0,y0,s,{col:'#3f6fa8',lights:true,t});
 const f=eio(prog(t,d*.08,d*.85));
 const hx=lerp(x0+1.15*s,x0+3.05*s,f); // foam head x along roof
 const cut=(hx-x0)/s;
 snowBlanket(x0,y0,s,{t,keep:[cut+.15,6],win:false});
 snowBlanket(x0,y0,s,{t,amt:.18,win:false,keep:[-1,cut+.15]});
 // snow pile pushed ahead of the foam head
 const hy=y0-1.47*s-40;X.fillStyle='#f6f9fc';X.beginPath();X.ellipse(hx+70,hy+10,70+60*f,48+20*f,0,0,7);X.fill();
 // slabs falling off the front
 for(let i=0;i<4;i++){const st=d*(.35+i*.13),ff=prog(t,st,st+.9);if(ff<=0||ff>=1)continue;X.save();X.globalAlpha=1-ff*.2;X.translate(lerp(x0+3.2*s,x0+3.6*s+60*i,ff),lerp(y0-1.3*s,y0-30,ff*ff));X.rotate(ff*1.2);X.fillStyle='#f4f8fc';rr(-55,-24,110,48,20);X.fill();X.restore();}
 // person at rear holding pole
 const px=x0-40,py=1840,sc=.95;const shx=px+6*sc,shy=py-452*sc;const dx=hx-shx,dy=hy-shy;const ang=-Math.atan2(dx,dy);
 personD(px,py,sc,{t,face:1,breath:true,snowBoots:true,arm:ang});
 const hl=176*sc;const hdx=shx+Math.sin(-ang)*hl,hdy=shy+Math.cos(ang)*hl;
 X.save();X.strokeStyle='#2b2f36';X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(hdx,hdy);X.lineTo(hx,hy);X.stroke();X.restore();
 foamBroom(hx,hy,0,1.1);
 arrow(hx+40,hy-130,hx+200,hy-130,P.acc,12);
 bigFlakes(t,35,6);
 popLabel('PERIE DIN SPUMĂ',W/2,560,MARK.spuma??d*.3,46,'#1e2a38',P.white,t);
 popLabel('ÎMPINGI UȘOR',W/2,700,MARK.impingand??d*.5,46,P.acc,P.ink,t);
 const c=popA(t,MARK.frecand??d*.8);if(c>0){X.save();X.translate(W/2,860);X.scale(c,c);label('NU FRECI',0,0,46,1,P.red,P.white);X.restore();}
};
S.thin=(t,d)=>{ // close-up hood: hand stops, film melts into beads
 const hz=860;nightSky(hz);apartmentBlock(-60,hz,400,500,4,t,true);apartmentBlock(660,hz,440,540,9,t,true);
 const hg=X.createLinearGradient(0,hz,0,SB);hg.addColorStop(0,'#6b9ad6');hg.addColorStop(.3,'#3f6fa8');hg.addColorStop(1,'#16294a');X.fillStyle=hg;X.beginPath();X.moveTo(SL,hz+40);X.quadraticCurveTo(540,hz-30,SR,hz+40);X.lineTo(SR,SB);X.lineTo(SL,SB);X.fill();
 X.save();X.translate(300,hz+200);X.scale(1,.3);glow(0,0,260,'rgba(255,210,150,A)',.45);X.restore();
 const melt=eo(prog(t,MARK.pelicula??d*.45,d*.95));
 // thin translucent film
 X.save();X.globalAlpha=.8*(1-melt);const R=rnd(4);X.fillStyle='rgba(240,246,252,.75)';X.fillRect(SL,hz+60,SWD,SB-hz-60);for(let i=0;i<140;i++){X.fillStyle='rgba(255,255,255,.7)';circ(SL+R()*SWD,hz+80+R()*(SB-hz-100),2+R()*4);X.fill();}X.restore();
 // beads appear as it melts
 if(melt>0){const R2=rnd(11);for(let i=0;i<80;i++){const x=SL+R2()*SWD,y=hz+100+R2()*(SB-hz-140),r=(6+R2()*14)*melt;X.fillStyle='rgba(170,215,245,.55)';circ(x,y,r);X.fill();X.fillStyle='rgba(255,255,255,.85)';circ(x-r*.3,y-r*.3,r*.3);X.fill();}}
 // foam broom hovering, stopped
 const hov=eo(prog(t,0,d*.3));foamBroom(lerp(1250,700,hov),1150,0,2.2);
 const c=popA(t,d*.12);if(c>0){X.save();X.translate(780,1150);X.scale(c,c);slash(0,0,190);X.restore();}
 popLabel('NU FRECA VOPSEAUA',W/2,1000,d*.12,46,P.red,P.white,t);
 // clock ring
 const ca=popA(t,MARK.repede??d*.7);if(ca>0){X.save();X.translate(300,1460);X.scale(ca,ca);X.fillStyle='rgba(20,30,45,.85)';circ(0,0,120);X.fill();clockRing2(0,0,95,eo(prog(t,MARK.repede??d*.7,d)),P.acc);txt('SE TOPEȘTE',0,0,26,'#fff','center',900);X.restore();}
 popLabel('PELICULĂ SUBȚIRE = OK',W/2,1720,MARK.pelicula??d*.45,44,P.grn,P.ink,t);
};
S.clear=(t,d)=>{ // front view: roof, windows, lights, plate cleared one by one
 const G=1440;parkNight(t,G,{right:false,lampX:110});
 const k=(key,def)=>eo(prog(t,(MARK[key]??def)-.1,(MARK[key]??def)+.5));
 const r=k('plafon',d*.05),w=k('geamuri8',d*.2),l=k('faruri',d*.35),p=k('numere',d*.5);
 carFrontD(540,1830,1.22,{col:'#3f6fa8',t,roofSnow:1-r,snowWs:.35*(1-w),ice:0,mirrorSnow:1-w,lightSnow:1-l,plateSnow:1-p,hoodSnow:.25,lights:t>(MARK.complet??d*.75)});
 // flying snow puffs at active part
 const puff=(x,y,f)=>{if(f<=0||f>=1)return;for(let i=0;i<12;i++){const a=i/12*6.28;X.fillStyle=`rgba(250,252,255,${1-f})`;circ(x+Math.cos(a)*f*160,y+Math.sin(a)*f*90-f*40,6+i%3*3);X.fill();}};
 puff(540,1830-680*1.22,r);puff(540,1830-440*1.22,w);puff(150,1830-210*1.22,l);puff(930,1830-210*1.22,l);puff(557,1830-50*1.22,p);
 const items=[['PLAFON',270,560,'plafon',d*.05],['GEAMURI',800,560,'geamuri8',d*.2],['FARURI',270,690,'faruri',d*.35],['NUMERE',800,690,'numere',d*.5]];
 items.forEach(([n,x,y,key,def])=>{const a=popA(t,(MARK[key]??def)+.3);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);label(n,20,0,44,1,'#1e2a38',P.white,P.acc);check(-140,0,30);X.restore();});
 popLabel('COMPLET, ÎNAINTE SĂ PLECI',W/2,1700,MARK.complet??d*.75,40,P.acc,P.ink,t);
 bigFlakes(t,25,9);
};
S.glass=(t,d)=>{ // closer front view: ice softens, then scraper clears it
 const G=1500;parkNight(t,G,{right:false,lampX:1000});
 const soft=eo(prog(t,0,(MARK.inmuiat??d*.6)));const f=eio(prog(t,(MARK.inmuiat??d*.6)-.3,d*.96));
 X.save();X.translate(540,2050);X.scale(1.5,1.5);X.translate(-540,-2050);
 carFrontD(540,2050,1.1,{col:'#3f6fa8',lights:true,t,ice:1,soft,exhaust:true,
  wsAfter:()=>{X.save();X.beginPath();X.rect(-340,-600,lerp(0,680,f),320);X.clip();const g=X.createLinearGradient(0,-588,0,-300);g.addColorStop(0,'#1d2b3d');g.addColorStop(1,'#4d6a88');X.fillStyle=g;X.fillRect(-340,-600,680,320);X.fillStyle='rgba(15,20,28,.6)';rr(-60,-540,120,40,12);X.fill();X.fillStyle='rgba(12,16,22,.7)';X.fillRect(-340,-360,680,60);X.restore();}});
 X.restore();
 if(f>0&&f<1){const sx=lerp(540-340*1.65,540+340*1.65,f);scraper(sx,lerp(1180,1180,f),1.5,Math.PI/2);hand(sx-200,1180,1.1,-1.4);for(let i=0;i<10;i++){const ph=(t*2+i/10)%1;X.fillStyle='rgba(225,242,252,.9)';circ(sx+20+ph*60,1140+i*14+ph*120,5);X.fill();}}
 // thermometer of the glass: warm -> soft
 const m=popA(t,d*.1);if(m>0){X.save();X.translate(170,640);X.scale(m,m);X.fillStyle='rgba(20,30,45,.85)';rr(-110,-150,220,300,30);X.fill();thermo(0,10,lerp(.15,.6,soft),lerp(0,1,soft)>.5?'#ff8a4a':'#5aa9ff');X.restore();}
 popLabel('GHEAȚĂ ÎNMUIATĂ',W/2,1580,MARK.inmuiat??d*.6,46,P.acc,P.ink,t);popCheck(W/2,1690,50,d*.9,t);
 bigFlakes(t,20,2);
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(0,10);rr(-330,-120,660,260,24);const g=X.createLinearGradient(0,-120,0,140);g.addColorStop(0,'#2d3d55');g.addColorStop(1,'#6b7f98');X.fillStyle=g;X.fill();
 X.save();rr(-330,-120,660,260,24);X.clip();const w=((t*.5)%1)*660;X.fillStyle='rgba(225,232,238,.9)';X.fillRect(-330+w,-120,660,260);X.restore();
 txt('GEAMURI ABURITE',0,5,48,P.ink,'center',900);X.restore();};
