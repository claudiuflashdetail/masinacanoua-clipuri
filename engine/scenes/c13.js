// CLIP 13 — interior uscat iarna
function cabin(t,o={}){ // side cross-section of cabin
 X.fillStyle='#232b35';X.beginPath();X.moveTo(60,1650);X.lineTo(60,980);X.quadraticCurveTo(200,700,520,660);X.lineTo(1020,660);X.lineTo(1020,1650);X.closePath();X.fill();
 X.save();X.strokeStyle=o.fog?`rgba(225,232,238,${.5+.45*o.fog})`:'rgba(120,160,200,.7)';X.lineWidth=30;X.beginPath();X.moveTo(80,990);X.quadraticCurveTo(210,720,520,680);X.stroke();X.restore();
 X.fillStyle='#39434e';rr(700,960,140,560,40);X.fill();rr(420,1400,420,130,40);X.fill();
 X.fillStyle='#14181d';rr(130,1580,820,50,12);X.fill();}
S.dy0=(t,d)=>{const z=lerp(1.0,1.06,t/d);X.translate(540,1500);X.scale(z,z);X.translate(-540,-1500);
 const G=1400;nightSky(G);
 apartmentBlock(-220,G,420,760,3,t,true);apartmentBlock(760,G,460,820,7,t,true);
 apartmentBlock(150,G,380,600,11,t,false);
 [-120,60,980,1140].forEach((x,i)=>pineTree(x,G+30,320+i*20,t));
 streetLamp(900,G+40,620,t);
 bgParkedCar(-560,G+30,140,'#6e7f95');bgParkedCar(1010,G+30,140,'#8a6f6f');
 snowGround(G);
 footprints(1150,1860,800,1790,6);
 const fog=eo(prog(t,0,d));
 carD(10,1760,232,{snow:1,fog,col:'#c9d1da'});
 openFrontDoor(10,1760,232,{puddle:.4+.6*fog,vapor:true,t,fog,fogIn:fog});
 const st=eo(prog(t,.2,d*.6));
 personD(880,1810,1.0,{t,face:-1,step:st,snowBoots:true,breath:true,arm:-.5});
 snowClumps(720,1680,t,4);
 bigFlakes(t,45,7);
 const a=popA(t,d*.6);if(a>0){X.save();X.translate(300,700);X.scale(a,a);circ(0,0,70);X.fillStyle=P.acc;X.fill();txt('?',0,6,96,P.ink,'center',900);X.restore();}
};
S.dy1=(t,d)=>{ // top-down view of the driver footwell
 X.save();X.translate(500,1100);X.scale(1.35,1.35);X.translate(-500,-1100);
 // outside snow on the right, car body edge
 snowGround(ST);X.fillStyle='rgba(150,175,210,.35)';for(let i=0;i<6;i++){X.beginPath();X.ellipse(980,700+i*180,40,16,0,0,7);X.fill();}
 const sg=X.createLinearGradient(760,0,860,0);sg.addColorStop(0,'#8f9aa6');sg.addColorStop(.5,'#eef2f6');sg.addColorStop(1,'#8f9aa6');X.fillStyle=sg;X.fillRect(760,ST,100,SHT);
 X.fillStyle='#141920';X.fillRect(SL,ST,760-SL,SHT);
 // pedals (top), seat (bottom), center tunnel (left)
 X.fillStyle='#2a3038';X.fillRect(SL,ST,180-SL,SHT);X.fillStyle='#3a434e';rr(300,560,70,120,14);X.fill();rr(450,560,110,90,14);X.fill();rr(620,580,60,110,14);X.fill();
 X.fillStyle='#2b313a';rr(230,1480,500,420,60);X.fill();X.fillStyle='#363e48';rr(260,1510,440,360,50);X.fill();
 // mat
 X.fillStyle='#1e232a';rr(220,720,520,700,40);X.fill();X.strokeStyle='#2c323b';X.lineWidth=14;rr(220,720,520,700,40);X.stroke();X.strokeStyle='#262b33';X.lineWidth=5;for(let i=0;i<12;i++){X.beginPath();X.moveTo(250,760+i*55);X.lineTo(710,760+i*55);X.stroke();}
 const p=eo(prog(t,.1,d*.5)),melt=eo(prog(t,d*.45,d));
 // snow chunks melting into puddle
 X.fillStyle=`rgba(130,190,230,${.85*melt})`;X.beginPath();X.ellipse(480,1060,230*melt+5,170*melt+5,0,0,7);X.fill();
 const R=rnd(5);for(let i=0;i<9;i++){const x=380+R()*200,y=950+R()*220,r=(18+R()*18)*(1-melt*.8);if(p>.6&&r>2){X.fillStyle='#f6f9fc';circ(x,y,r);X.fill();}}
 // boot from above stepping in from the right
 X.save();X.translate(lerp(1050,470,p),lerp(1000,1060,p));X.rotate(-1.4);X.fillStyle='#5a3a24';X.beginPath();X.ellipse(0,0,70,140,0,0,7);X.fill();X.fillStyle='#d8c3a6';X.beginPath();X.ellipse(0,90,60,40,0,0,7);X.fill();X.fillStyle='#f6f9fc';X.beginPath();X.ellipse(0,-60,60,60,0,0,7);X.fill();X.restore();
 X.restore();popLabel('ADUCI APĂ ÎNĂUNTRU',W/2,1660,MARK.apa??d*.7,46,'#5aa9ff',P.ink,t);
};
S.dy2=(t,d)=>{nightSky(1400);snowGround(1380);bigFlakes(t,25,4);
 const fog=eo(prog(t,MARK.geamuri??d*.6,d));const s=230,x0=10,y0=1600;
 carD(x0,y0,s,{fog,interior:()=>{X.fillStyle='#151a21';X.fillRect(0,-1.5,4,.6);X.fillStyle='#2b313a';rr(1.95,-1.3,.25,.4,.06);X.fill();rr(1.1,-1.25,.25,.35,.06);X.fill();}});
 // cutaway floor strip
 X.save();X.translate(x0,y0);X.scale(s,s);X.fillStyle='#0c0f13';rr(1.3,-0.62,2.0,0.26,.04);X.fill();X.fillStyle='#1e232a';rr(1.45,-0.6,1.7,0.1,.03);X.fill();X.fillStyle='rgba(130,190,230,.85)';X.beginPath();X.ellipse(2.3,-0.55,.7,.04,0,0,7);X.fill();X.restore();
 if(t>(MARK.evapora??d*.4)){for(let k=0;k<10;k++){const ph=((t-(MARK.evapora??d*.4))*.45+k/10)%1;const sx=x0+s*(1.6+k*.15),sy=y0-s*.58;const ex=x0+s*(1.0+k*.2),ey=y0-s*1.2;const x=lerp(sx,ex,ph),y=lerp(sy,ey,ph);X.save();X.globalAlpha=1-ph*.4;circ(x,y,18);X.fillStyle='#7ad3ff';X.fill();txt('H₂O',x,y+1,12,P.ink,'center',900);X.restore();}}
 popLabel('COVORAȘE + MOCHETĂ',W/2,1760,MARK.covorase??.3,40,'#24384c',P.white,t);popLabel('SE PUNE PE GEAMURI',W/2,700,MARK.geamuri??d*.6,44,P.acc,P.ink,t);
};
S.dy3=(t,d)=>{const fog=eo(prog(t,0,d*.4));
 pov(t,fog,{seed:6,wheel:true,after:()=>{if(t>d*.45){const w=eo(prog(t,d*.45,d*.8));X.save();X.globalCompositeOperation='destination-out';X.restore();X.fillStyle='rgba(70,95,125,.9)';X.beginPath();X.ellipse(380,900,w*200+1,60,-.15,0,7);X.fill();}}});
 if(t>d*.45){hand(380+Math.sin(t*6)*140,960,1.2,-.4);}
 const a=popA(t,MARK.mirosul??d*.6);if(a>0){for(let i=0;i<3;i++){X.strokeStyle='#9bbf5a';X.lineWidth=9;X.beginPath();for(let k=0;k<=8;k++)X.lineTo(620+i*120+Math.sin(k+t*4)*14,1640-k*30);X.stroke();}label('MIROS DE UMEZEALĂ',W/2,1720,40,1,'#5d7a3a',P.white);}
};
S.dy4=(t,d)=>{X.save();X.translate(540,1500);X.scale(1.35,1.35);X.translate(-540,-1500);
 nightSky(1400);apartmentBlock(-200,1400,460,700,3,t,true);apartmentBlock(700,1400,500,760,7,t,true);pineTree(1000,1430,320,t);streetLamp(860,1440,600,t);snowGround(1400);
 carD(-160,1700,232,{snow:1});openFrontDoor(-160,1700,232,{t});
 const k=Math.abs(Math.sin(t*5));personD(760,1760,1.0,{t,face:-1,step:k*.5,snowBoots:k<.5,breath:true,arm:-.3});
 if(k>.6){const R=rnd(Math.floor(t*5));for(let i=0;i<16;i++){X.fillStyle='#f6f9fc';circ(640+(R()-.5)*160,1700-R()*80,5+R()*6);X.fill();}}
 bigFlakes(t,30,8);X.restore();stepBadge(1,t);
 popLabel('BATE ZĂPADA DE PE PANTOFI',W/2,800,MARK.bate??.3,44,P.acc,P.ink,t);popLabel('ÎNAINTE SĂ URCI',W/2,920,MARK.urci??d*.7,40,'#24384c',P.white,t);
};
S.dy5=(t,d)=>{nightSky(1400);apartmentBlock(560,1400,520,700,9,t,true);pineTree(-60,1430,320,t);snowGround(1400);
 carD(-700,1700,232,{snow:1});
 const tilt=eo(prog(t,MARK.golesti??d*.6,(MARK.golesti??d*.6)+.7));stepBadge(2,t);
 personD(330,1780,1.0,{t,breath:true,arm:-1.3});
 // rubber mat with high edges in perspective
 X.save();X.translate(620,1240);X.rotate(-tilt*.7);
 X.fillStyle='#2c323b';X.beginPath();X.moveTo(-250,170);X.lineTo(250,150);X.lineTo(250,186);X.lineTo(-250,206);X.closePath();X.fill();X.fillStyle='#0f1216';X.beginPath();X.moveTo(-230,-150);X.lineTo(230,-170);X.lineTo(250,150);X.lineTo(-250,170);X.closePath();X.fill();
 X.strokeStyle='#2c323b';X.lineWidth=22;X.stroke();X.strokeStyle='#22272e';X.lineWidth=8;for(let i=-3;i<=3;i++){X.beginPath();X.moveTo(i*55,-130);X.lineTo(i*58,130);X.stroke();}
 X.fillStyle=`rgba(130,190,230,${.8*(1-tilt)})`;X.beginPath();X.ellipse(0,20,170,90,0,0,7);X.fill();X.restore();
 if(tilt>0&&tilt<1){X.strokeStyle='rgba(150,210,240,.9)';X.lineWidth=16;X.beginPath();X.moveTo(840,1130);X.quadraticCurveTo(900,1300,880,1520);X.stroke();drops(880,1500,6,t,60,120,3);}
 popLabel('CAUCIUC CU MARGINI ÎNALTE',W/2,820,MARK.cauciuc??.2,42,P.acc,P.ink,t);
};
S.dy6=(t,d)=>{const r=t>(MARK.recircularea??d*.2),ac=t>(MARK.conditionat??d*.55);const clear=eo(prog(t,MARK.conditionat??d*.55,d));
 pov(t,.85*(1-clear),{seed:6,wheel:true});stepBadge(3,t);
 climatePanel(W/2,1480,1.0,{ac,defrost:true,recirc:false,temp:.6});if(r)slash(W/2+90,1480,78,cl(popA(t,MARK.recircularea??d*.2)));
 if(r){for(let i=0;i<5;i++){const ph=(t*.8+i/5)%1;X.save();X.globalAlpha=1-ph;arrow(lerp(1100,760,ph),760+i*60,lerp(1020,680,ph),760+i*60,'#bfe6f5',9);X.restore();}}
 if(ac){for(let i=0;i<6;i++){const ph=(t*1.2+i/6)%1;X.fillStyle=`rgba(122,211,255,${1-ph})`;circ(lerp(300+i*80,W/2-160,ph),lerp(1100,1440,ph),10);X.fill();}}
 popLabel('FĂRĂ RECIRCULARE',W/2,1650,MARK.recircularea??d*.2,42,P.red,P.white,t);popLabel('AC SCOATE UMEZEALA',W/2,1760,MARK.conditionat??d*.55,42,P.acc,P.ink,t);
};
S.dy7=(t,d)=>{const g=X.createLinearGradient(0,ST,0,SB);g.addColorStop(0,'#141a22');g.addColorStop(1,'#0b0e12');X.fillStyle=g;X.fillRect(SL,ST,SWD,SHT);stepBadge(4,t);
 // big seat side view
 X.fillStyle='#2b313a';X.beginPath();X.moveTo(640,620);X.quadraticCurveTo(760,600,780,700);X.lineTo(800,1180);X.lineTo(660,1200);X.lineTo(600,700);X.closePath();X.fill();
 X.fillStyle='#363e48';rr(220,1120,600,150,50);X.fill();X.fillStyle='#2b313a';rr(240,1150,560,90,40);X.fill();
 X.fillStyle='#3d4650';rr(300,1270,40,180,10);X.fill();rr(700,1270,40,180,10);X.fill();X.fillStyle='#4a525c';X.fillRect(260,1440,520,20);
 X.fillStyle='#0c0f13';X.fillRect(SL,1460,SWD,SB-1460);X.fillStyle='#1e232a';X.fillRect(SL,1460,SWD,40);
 const a=popA(t,MARK.absorbant??.3);if(a>0){X.save();X.translate(520,1385);X.scale(a,a);rr(-150,-60,300,120,24);X.fillStyle='#e9eef3';X.fill();X.fillStyle='#bfe6f5';const R=rnd(2);for(let i=0;i<40;i++){circ(-130+R()*260,-45+R()*90,6);X.fill();}X.fillStyle='rgba(47,227,207,.35)';const lv=prog(t,.3,d);X.fillRect(-150,60-lv*60,300,lv*60);X.restore();}
 for(let k=0;k<9;k++){const ph=(t*.6+k/9)%1;X.save();X.globalAlpha=1-ph;circ(lerp(80+k*110,520,ph),lerp(760,1360,ph),14);X.fillStyle='#7ad3ff';X.fill();txt('H₂O',lerp(80+k*110,520,ph),lerp(760,1360,ph)+1,10,P.ink,'center',900);X.restore();}
 popLabel('ABSORBANT DE UMIDITATE',W/2,1600,MARK.absorbant??.3,44,P.acc,P.ink,t);popLabel('SUB SCAUN',W/2,1710,MARK.scaun??d*.7,40,'#24384c',P.white,t);
};
S.dy8=(t,d)=>{garage(t);const dry=eo(prog(t,MARK.usuc??d*.45,d));
 X.save();X.translate(540,1500);X.scale(1.3,1.3);X.translate(-540,-1500);carD(-560,1700,232,{});openFrontDoor(-560,1700,232,{});X.restore();
 // mat removed, lying on floor; carpet underlay with wet patch inside opening
 X.save();X.translate(560,1600);X.rotate(.08);X.fillStyle='#1e232a';rr(-180,-30,360,60,12);X.fill();X.restore();
 const ox=540+(-560+2.6*232-540)*1.3,oy=1500+(1700-0.42*232-1500)*1.3;X.fillStyle=`rgba(70,110,150,${.8*(1-dry)})`;X.beginPath();X.ellipse(ox,oy,120,16,0,0,7);X.fill();
 const m=popA(t,MARK.mucegaiul??d*.8);if(m>0&&dry<.9){X.fillStyle=`rgba(93,122,58,${1-dry})`;for(let i=0;i<5;i++){circ(ox-80+i*40,oy-4,10);X.fill();}}
 // fan heater blowing warm air
 X.save();X.translate(820,1560);rr(-90,-110,180,220,30);X.fillStyle='#d64545';X.fill();X.fillStyle='#2a3038';circ(0,-10,70);X.fill();X.save();X.rotate(t*12);X.fillStyle='#8f9aa6';for(let i=0;i<4;i++){X.rotate(Math.PI/2);X.beginPath();X.ellipse(0,-34,14,30,0,0,7);X.fill();}X.restore();X.restore();
 if(dry>0){for(let i=0;i<5;i++){const ph=(t*1.1+i/5)%1;X.strokeStyle=`rgba(255,160,110,${1-ph})`;X.lineWidth=7;X.beginPath();for(let k=0;k<=8;k++)X.lineTo(lerp(720,560,ph)-k*20,1500-i*30+Math.sin(k+t*6)*8);X.stroke();}}
 popLabel('MOCHETA UDĂ DEDESUBT',W/2,700,MARK.mocheta??.2,44,'#5aa9ff',P.ink,t);popLabel('USUC-O',W/2,820,MARK.usuc??d*.45,48,P.acc,P.ink,t);popCross(880,1380,45,MARK.mucegaiul??d*.8,t);
};
nextCard('ZĂPADĂ\nPE PLAFON?',(t)=>{X.save();X.scale(.38,.38);car(-230,120,100,{});snowOnCar(-230,120,100,1.4);X.restore();});
