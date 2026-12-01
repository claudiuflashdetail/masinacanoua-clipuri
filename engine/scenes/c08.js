// CLIP 8 — ștergătoare pe parbriz înghețat
function glassBg(ice){const g=X.createLinearGradient(0,ST,0,SB);g.addColorStop(0,'#3e5f80');g.addColorStop(1,'#25405b');X.fillStyle=g;X.fillRect(SL,ST,SWD,SHT);
 if(ice>0){X.fillStyle=`rgba(214,236,247,${.85*ice})`;X.fillRect(SL,ST,SWD,SHT);const R=rnd(14);X.strokeStyle=`rgba(255,255,255,${.6*ice})`;X.lineWidth=3;for(let i=0;i<60;i++){const x0=SL+R()*SWD,y0=ST+R()*SHT;X.beginPath();X.moveTo(x0,y0);for(let k=0;k<4;k++)X.lineTo(x0+(R()-.5)*90,y0+(R()-.5)*60);X.stroke();}}}
// big wiper close-up: pivot (px,py), angle, rubber state
function bigWiper(px,py,ang,o={}){X.save();X.translate(px,py);X.rotate(-ang);
 X.fillStyle='#15181c';circ(0,0,46);X.fill();rr(0,-16,820,32,14);X.fill();
 // blade frame
 X.fillStyle='#22272d';rr(60,-6,740,40,12);X.fill();
 // rubber
 const torn=o.torn||0;X.fillStyle='#0b0d10';
 if(torn>0){rr(60,30,330,22,6);X.fill();X.save();X.translate(390,40);X.rotate(torn*.9);rr(0,-10,410,22,6);X.fill();X.restore();}
 else rr(60,30,740,22,6),X.fill();
 if(o.worn){X.fillStyle='#3a3f46';for(let i=0;i<9;i++){rr(90+i*78,40,30,14,4);X.fill();}}
 if(o.iceRubber>0){X.fillStyle=`rgba(214,236,247,${o.iceRubber})`;rr(50,36,760,34,10);X.fill();}
 X.restore();}

function povWipers(ang,o={}){[[240,1265],[580,1265]].forEach(([px,py],k)=>{X.save();X.translate(px,py);X.rotate(-ang-.1);X.strokeStyle='#0d1013';X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(0,0);X.lineTo(380,-10);X.stroke();
 if(o.torn&&k==0){X.save();X.translate(200,-6);X.rotate(o.torn*.9);X.strokeStyle='#0d1013';X.lineWidth=9;X.beginPath();X.moveTo(0,0);X.lineTo(190,8);X.stroke();X.restore();}X.restore();});}
function stalkPOV(pos,t){X.save();X.translate(720,1560);X.rotate(lerp(-.35,.15,pos));X.fillStyle='#55606d';rr(0,-26,330,52,26);X.fill();X.fillStyle='#7a8592';rr(260,-34,90,68,24);X.fill();X.restore();X.fillStyle='#3a434e';circ(720,1560,46);X.fill();}

function bladeMacro(t,o={}){ // big cross-section of wiper blade on glass
 bgGrad('#101823','#0a0f15');X.save();X.globalAlpha=.15;X.drawImage(FROST,SL,ST,SWD,SHT);X.restore();
 // glass slab
 const g=X.createLinearGradient(0,1260,0,1520);g.addColorStop(0,'#6fa3cf');g.addColorStop(1,'#3d6a93');X.fillStyle=g;X.fillRect(SL,1260,SWD,260);X.fillStyle='rgba(255,255,255,.3)';X.fillRect(SL,1260,SWD,8);txt('PARBRIZ',180,1400,34,'#fff','center',900);
 {const hg=X.createLinearGradient(0,1520,0,SB);hg.addColorStop(0,'#4a76a8');hg.addColorStop(1,'#1b3556');X.fillStyle=hg;X.fillRect(SL,1520,SWD,SB-1520);}
 if(o.frost>0){X.save();X.globalAlpha=o.frost;X.fillStyle='rgba(225,242,252,.95)';X.fillRect(SL,1230,SWD,32);X.restore();}
 X.save();X.translate(o.dx||0,o.dy||0);X.rotate(o.rot||0);
 // metal frame + spring
 X.fillStyle='#2a3038';rr(260,640,560,120,24);X.fill();X.fillStyle='#4a525c';rr(300,670,480,40,12);X.fill();X.fillStyle='#1b1f24';rr(510,520,60,140,10);X.fill();
 // rubber profile
 X.fillStyle='#14171b';X.beginPath();X.moveTo(380,760);X.lineTo(700,760);X.lineTo(700,860);X.lineTo(600,900);X.lineTo(560,1100);X.lineTo(545,1255);X.lineTo(535,1255);X.lineTo(520,1100);X.lineTo(480,900);X.lineTo(380,860);X.closePath();X.fill();
 if(o.torn>0){X.fillStyle='#101823';X.beginPath();X.moveTo(520,1100);X.lineTo(560,1100);X.lineTo(570,1150);X.lineTo(510,1150);X.fill();}
 X.restore();
 if(o.ice>0){X.fillStyle=`rgba(214,236,247,${.95*o.ice})`;X.beginPath();X.moveTo(470,1262);X.quadraticCurveTo(540,1140-60*o.ice,610,1262);X.fill();const R=rnd(3);X.strokeStyle=`rgba(255,255,255,${o.ice})`;X.lineWidth=3;for(let i=0;i<10;i++){const x=480+R()*120,y=1180+R()*70;X.beginPath();X.moveTo(x,y);X.lineTo(x+14,y+10);X.stroke();}}
}
function cowl(t,pull,burn){bgGrad('#1b2a3d','#101823');
 // cowl cutaway: motor + linkage arms under the windshield
 X.fillStyle='#2c5280';X.fillRect(SL,1400,SWD,SB-1400);X.fillStyle='#14181d';rr(60,980,960,420,30);X.fill();
 const g=X.createLinearGradient(0,560,0,980);g.addColorStop(0,'#33495f');g.addColorStop(1,'#6e8aa6');X.fillStyle=g;X.beginPath();X.moveTo(160,560);X.lineTo(920,560);X.lineTo(1020,980);X.lineTo(60,980);X.fill();X.save();X.beginPath();X.moveTo(160,560);X.lineTo(920,560);X.lineTo(1020,980);X.lineTo(60,980);X.clip();frostLayer(1,null);X.restore();
 // motor
 X.save();X.translate(820,1200);circ(0,0,110);X.fillStyle='#3a434e';X.fill();X.save();X.rotate(t*8*pull);X.fillStyle='#8f9aa6';for(let i=0;i<8;i++){X.rotate(Math.PI/4);rr(-14,-125,28,34,6);X.fill();}X.restore();txt('M',0,4,60,'#fff','center',900);X.restore();
 // linkage arms straining
 const j=Math.sin(t*30)*4*pull;X.strokeStyle='#8f9aa6';X.lineWidth=18;X.lineCap='round';X.beginPath();X.moveTo(820,1200);X.lineTo(520+j,1180);X.lineTo(260,1210);X.stroke();X.fillStyle='#c9d1da';[[520+j,1180],[260,1210]].forEach(([x,y])=>{circ(x,y,20);X.fill();});
 X.strokeStyle='#0d1013';X.lineWidth=16;[[260,1000],[560,1000]].forEach(([x,y])=>{X.beginPath();X.moveTo(x,y);X.lineTo(x+330,y-20+j);X.stroke();});
 if(pull>.3){X.strokeStyle=P.red;X.lineWidth=6;for(let i=0;i<3;i++){X.beginPath();X.arc(520,1180,40+i*22+((t*40)%22),-.6,.6);X.stroke();}}

 if(burn>0){glow(820,1200,260,'rgba(255,80,40,A)',.6*burn);for(let i=0;i<7;i++){const ph=(t*.6+i/7)%1;X.save();X.globalAlpha=(1-ph)*.75*cl(burn*2);X.fillStyle='#4a525c';X.beginPath();X.ellipse(780+i*12+Math.sin(ph*6)*30,1100-ph*420,40+ph*70,30+ph*44,0,0,7);X.fill();X.restore();}}}
S.wip0=(t,d)=>{const go=d*.45;const jud=t>go?Math.abs(Math.sin(t*28))*.08:0;
 pov(t,0,{snow:true,wheel:true,after:()=>{frostLayer(1,null);povWipers(jud);}});
 stalkPOV(eo(prog(t,go-.4,go)),t);if(t<go+.3)hand(1010,1520,1.1,-.6);
 if(t>go){X.save();X.globalAlpha=.9;label('!',900,640,70,1,P.red,P.white);X.restore();}
 const a=popA(t,d*.7);if(a>0){X.save();X.translate(200,640);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
S.wip1=(t,d)=>{bladeMacro(t,{});
 const a=popA(t,MARK.cauciuc??d*.4);if(a>0){X.strokeStyle=P.acc;X.lineWidth=8;X.globalAlpha=cl(a);X.beginPath();X.moveTo(380,760);X.lineTo(700,760);X.lineTo(700,860);X.lineTo(600,900);X.lineTo(560,1100);X.lineTo(545,1255);X.lineTo(535,1255);X.lineTo(520,1100);X.lineTo(480,900);X.lineTo(380,860);X.closePath();X.stroke();X.globalAlpha=1;}
 // squish demo
 const sq=Math.sin(t*3)*6;X.fillStyle='rgba(47,227,207,.25)';X.beginPath();X.ellipse(540+sq,1240,40,10,0,0,7);X.fill();
 popLabel('LAMELĂ DIN CAUCIUC MOALE',W/2,1640,MARK.moale??d*.6,44,P.acc,P.ink,t);};
S.wip2=(t,d)=>{const ice=eo(prog(t,0,d*.8));bladeMacro(t,{ice,frost:ice});snowfall(t,30,3,.4);
 const a=popA(t,.2);if(a>0){X.save();X.translate(880,620);X.scale(a,a);X.fillStyle='#ffe9a8';circ(0,0,60);X.fill();X.fillStyle='#101823';circ(26,-18,54);X.fill();X.restore();}
 popLabel('ÎNGHEAȚĂ LIPITĂ DE GEAM',W/2,1640,MARK.lipita??d*.6,44,'#2f5d8a',P.white,t);};
S.wip3=(t,d)=>{const pull=prog(t,MARK.trage??d*.3,d);cowl(t,pull,0);
 popLabel('MOTORUL TRAGE',W/2,1580,MARK.trage??d*.3,46,P.red,P.white,t);popLabel('LAMELA E PRINSĂ ÎN GHEAȚĂ',W/2,1700,MARK.prinsa??d*.7,40,'#2f5d8a',P.white,t);};
S.wip4=(t,d)=>{const tr=back(prog(t,MARK.rupe??.3,(MARK.rupe??.3)+.5));X.save();if(t>(MARK.rupe??.3)&&t<(MARK.rupe??.3)+.4)shake(t,10);
 bladeMacro(t,{ice:1,frost:1,dx:tr*260,dy:-tr*60,rot:tr*.15,torn:tr});
 if(tr>0){X.fillStyle='#14171b';X.save();X.translate(540,1180);X.rotate(-.3);rr(-20,-60,40,120,8);X.fill();X.restore();}
 X.restore();popCross(880,700,70,(MARK.rupe??.3)+.2,t);popLabel('CAUCIUCUL SE RUPE',W/2,1640,MARK.rupe??.3,52,P.red,P.white,t);};
S.wip5=(t,d)=>{const burn=prog(t,MARK.motorasul??d*.35,d);cowl(t,1,burn);
 popLabel('POATE CEDA MOTORAȘUL',W/2,1620,MARK.motorasul??d*.35,46,P.red,P.white,t);};
S.wip6=(t,d)=>{const sw=(Math.sin(t*2.5)+1)/2;const ang=lerp(.05,1.25,sw);const s=eo(prog(t,MARK.dungi??d*.6,d));
 pov(t,0,{snow:false,wheel:true,sky:'#33414f',after:()=>{
  const R=rnd(Math.floor(t*8));X.fillStyle='rgba(200,225,245,.6)';for(let i=0;i<60;i++){circ(R()*1080,540+R()*760,3+R()*4);X.fill();}
  X.save();X.globalAlpha=s;X.strokeStyle='rgba(220,235,245,.6)';X.lineWidth=7;for(let i=0;i<7;i++){X.beginPath();X.arc(260,1300,150+i*45,-1.3,-.05);X.stroke();X.beginPath();X.arc(600,1300,150+i*45,-1.3,-.05);X.stroke();}X.restore();
  povWipers(ang);}});
 popLabel('SE TOCEȘTE',W/2,640,MARK.toceste??d*.3,46,P.red,P.white,t);
 popLabel('DUNGI PE PARBRIZ',W/2,1680,MARK.dungi??d*.6,46,P.red,P.white,t);
};
S.wip7=(t,d)=>{nightSky(1400);apartmentBlock(-200,1400,480,720,5,t,true);apartmentBlock(700,1400,480,760,9,t,true);streetLamp(120,1440,600,t);snowGround(1400);bigFlakes(t,30,4);
 const f=eo(prog(t,0,d));carD(40,1720,232,{snow:1,lights:false});
 const bl=(t%1)<.15&&t>d*.5;if(bl){glow(40+4.6*232,1720-.72*232,160,'rgba(255,200,80,A)',.8);glow(40+.1*232,1720-.85*232,160,'rgba(255,200,80,A)',.8);}
 personD(lerp(1000,1150,f),1790,1.0,{t,walk:true,face:1,breath:true});
 magnifier(540,820,230,()=>{X.fillStyle='#1d232b';X.fillRect(300,580,480,480);const p=eo(prog(t,MARK.maneta??d*.3,(MARK.maneta??d*.3)+.8));X.save();X.translate(420,860);X.rotate(lerp(-.35,.12,p));X.fillStyle='#55606d';rr(0,-30,330,60,30);X.fill();X.fillStyle='#7a8592';rr(260,-38,90,76,24);X.fill();X.restore();X.fillStyle='#3a434e';circ(420,860,50);X.fill();txt(p>.5?'0 · OPRIT':'AUTO',620,700,36,p>.5?P.acc:'#ffcc33','center',900);});
 const a=popA(t,MARK.seara??.2);if(a>0){X.save();X.translate(880,560);X.scale(a,a);X.fillStyle='#ffe9a8';circ(0,0,50);X.fill();X.fillStyle='#0c1530';circ(22,-16,46);X.fill();X.restore();}
 popLabel('SEARA: MANETA PE OPRIT',W/2,1140,MARK.oprit??d*.6,44,P.acc,P.ink,t);};
S.wip8=(t,d)=>{const melt=eo(prog(t,0,d*.55)),go=t>(MARK.apoi??d*.6);
 nightSky(1400);apartmentBlock(-200,1400,480,720,4,t,true);apartmentBlock(700,1400,480,760,8,t,true);snowGround(1400);
 X.save();X.translate(540,1500);X.scale(1.5,1.5);X.translate(-540,-1500);
 carD(-80,1700,232,{snow:1,fog:1-melt,lights:true});
 for(let i=0;i<4;i++){const ph=(t*.7+i/4)%1;X.save();X.globalAlpha=(1-ph)*.6;X.fillStyle='#e9eef3';X.beginPath();X.ellipse(-120-ph*140,1640-ph*60,30+ph*40,18+ph*20,0,0,7);X.fill();X.restore();}
 X.restore();
 X.save();X.translate(W/2,620);circ(0,0,100);X.fillStyle='rgba(10,14,19,.85)';X.fill();X.restore();clockRing(W/2,620,86,melt,melt<1?'#6bb8ff':P.grn);txt(Math.round(melt*5)+' min',W/2,626,38,'#fff','center',900);
 label(melt<1?'1 · DEZGHEAȚĂ COMPLET':'1 · DEZGHEAȚĂ ✓',W/2,800,42,1,melt<1?'#24384c':P.grn,melt<1?P.white:P.ink);
 popLabel('2 · ABIA APOI PORNEȘTE ȘTERGĂTOARELE',W/2,910,MARK.apoi??d*.6,38,P.acc,P.ink,t);};
S.wip9=(t,d)=>{winterSky(t,0);blocks(t,1300);parkingGround(1300);
 const s=200,x0=60,y0=1640;car(x0,y0,s,{});
 const f=eo(prog(t,MARK.folie??d*.3,(MARK.folie??d*.3)+1.4));
 if(f>0){X.save();X.translate(x0,y0);X.scale(s,s);X.translate(0,-(1-f)*.8);X.strokeStyle='#8a96a3';X.lineWidth=.16;X.lineCap='round';X.beginPath();X.moveTo(3.32,-0.93);X.quadraticCurveTo(2.9,-1.2,2.38,-1.46);X.stroke();X.restore();}
 person(1000,y0+60,.9,{t,flip:true,arm:-1.6,breath:true});
 snowfall(t,80,5,.7);
 popLabel('GER',260,700,MARK.ger??.2,60,'#2f5d8a',P.white,t);
 popLabel('FOLIE PE PARBRIZ',W/2,1700,MARK.folie??d*.3,48,P.acc,P.ink,t);
};
nextCard('LICHID DE PARBRIZ\nLA −20°C?',(t)=>{X.save();X.scale(.42,.42);bottle(0,0,1,{col:'#ff6fae',level:.8,tag:'−20',tagSize:60});X.restore();});
