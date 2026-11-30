// CLIP 6 — cât de des speli iarna
function clockRing(x,y,r,f,col){X.save();X.lineWidth=r*.18;X.strokeStyle='rgba(255,255,255,.12)';circ(x,y,r);X.stroke();X.strokeStyle=col;X.beginPath();X.arc(x,y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*cl(f));X.stroke();X.restore();}
function underCar(t,o={}){ // side view, car raised on lift showing underside parts
 car(80,1250,198,{dirt:o.dirt||0});
 X.fillStyle='#3a414a';rr(150,1255,780,26,10);X.fill();
}
S.wa0=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,40,3,.5);X.fillStyle=P.road;X.fillRect(SL,1350,SWD,SB-1350);
 car(80,1350,198,{dirt:1});
 const a=popA(t,d*.5);if(a>0){X.save();X.translate(540,720);X.scale(a,a);calendar(0,0,.55,[],t);X.restore();}
 const q=popA(t,d*.7);if(q>0){X.save();X.translate(860,640);X.scale(q,q);circ(0,0,70);X.fillStyle=P.acc;X.fill();txt('?',0,6,96,P.ink,'center',900);X.restore();}
};
S.wa1=(t,d)=>{bgNight();
 calendar(W/2,1050,1.35,[2,11,16,25],t);
 popLabel('LA 1–2 SĂPTĂMÂNI',W/2,1550,MARK.saptamani??d*.6,52,P.acc,P.ink,t);
 popLabel('DRUMURI SĂRATE',W/2,640,MARK.sarate??d*.3,44,'#24384c',P.white,t);
};
S.wa2=(t,d)=>{bgNight();
 X.fillStyle=P.road;X.fillRect(SL,1300,SWD,SB-1300);car(80,1300,198,{dirt:.6});
 bigText('1 ZI',W/2,780,120,'#fff',.1,t);popCheck(W/2+220,770,50,d*.6,t);
 popLabel('ÎNCĂ NU E RUGINĂ',W/2,1500,d*.6,44,P.grn,P.ink,t);
};
S.wa3=(t,d)=>{bgNight();
 // metal panel with wet salt, rust spreading over weeks
 const f=eo(prog(t,.3,d*.9));
 X.save();X.translate(W/2,1100);rr(-380,-300,760,600,40);X.fillStyle='#8f9aa6';X.fill();X.save();rr(-380,-300,760,600,40);X.clip();
 const R=rnd(23);for(let i=0;i<14;i++){const x=(R()-.5)*700,y=(R()-.5)*520,r=30+R()*70;X.fillStyle=`rgba(181,84,28,${.85*f})`;X.beginPath();X.ellipse(x,y,r*f+4,r*.7*f+4,R()*3,0,7);X.fill();X.fillStyle='rgba(150,210,240,.7)';circ(x+20,y-10,12);X.fill();}
 X.restore();X.restore();
 const wk=Math.max(1,Math.round(f*6));label(wk+(wk===1?' SĂPTĂMÂNĂ':' SĂPTĂMÂNI'),W/2,700,50,1,'#24384c',P.white);
 popLabel('SARE + UMEZEALĂ',W/2,1520,MARK.umeda??d*.7,44,P.rust,P.white,t);
};
S.wa4=(t,d)=>{bgNight();
 const rs=MARK.resetezi??d*.5;const f=t<rs?prog(t,0,rs)*.85:lerp(.85,0,eo(prog(t,rs,rs+.6)));
 clockRing(W/2,1050,260,f,f>.6?P.rust:P.acc);
 txt(t<rs?'SAREA LUCREAZĂ':'RESETAT',W/2,1050,54,'#fff','center',900);
 if(t>rs){for(let i=0;i<8;i++){const ph=(t*1.3+i/8)%1;X.fillStyle='rgba(150,210,240,.8)';circ(W/2+Math.cos(i)*320,lerp(620,780,ph),10);X.fill();}}
 popLabel('FIECARE SPĂLARE',W/2,1500,MARK.speli??.2,46,P.acc,P.ink,t);
};
S.wa5=(t,d)=>{bgGrad('#1b2a3d','#101823');
 const lift=eo(prog(t,0,d*.3));X.save();X.translate(0,-lift*120);underCar(t,{});X.restore();
 const yb=1250-lift*120;
 const pts=[[255,yb-30,MARK.pasajele??d*.45,'PASAJELE ROȚILOR',260,yb+150],[500,yb+10,MARK.pragurile??d*.65,'PRAGURI',540,yb+250],[780,yb+10,MARK.sasiul??d*.85,'ȘASIU',800,yb+150]];
 pts.forEach(([x,y,at,n,lx,ly])=>{const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);X.lineWidth=9;X.strokeStyle=P.yel;circ(0,0,70);X.stroke();X.restore();label(n,lx,ly,36,1,P.yel,P.ink);});
 const v=popA(t,.2);if(v>0){X.save();X.globalAlpha=cl(v)*.9;label('NU VOPSEAUA',W/2,640,46,1,'#24384c',P.white);X.restore();popCross(840,640,40,.4,t);}
};
S.wa6=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,7,.4);X.fillStyle='#6e6457';X.fillRect(SL,1250,SWD,SB-1250);
 car(80,1250,198,{dirt:1,spin:t*8});spray(80+.85*198,1250,198,t,-1,1.2,5,'rgba(160,150,135,');spray(80+3.55*198,1250,198,t,-1,1.2,7,'rgba(160,150,135,');
 // slush building under
 const f=eo(prog(t,0,d));X.fillStyle=`rgba(190,180,165,${.9*f})`;[[255,1215],[783,1215]].forEach(([x,y])=>{X.beginPath();X.ellipse(x,y,90,30*f,0,Math.PI,0);X.fill();});
 popLabel('ZLOATĂ CU SARE',W/2,700,MARK.zloata??d*.3,50,P.rust,P.white,t);
};
S.wa7=(t,d)=>{bgGrad('#16202c','#0e151d');
 const lift=1;X.save();X.translate(0,-120);underCar(t,{dirt:1-eo(prog(t,.4,d))});X.restore();
 // jets from below at different angles
 const angs=[-Math.PI/2-.5,-Math.PI/2,-Math.PI/2+.5];
 angs.forEach((a,i)=>{const x0=260+i*270,y0=1600;X.save();X.strokeStyle='rgba(150,210,240,.7)';X.lineWidth=10;X.beginPath();X.moveTo(x0,y0);X.lineTo(x0+Math.cos(a+Math.sin(t*3+i)*.15)*480,y0+Math.sin(a+Math.sin(t*3+i)*.15)*480);X.stroke();X.restore();X.fillStyle='#2f3d52';rr(x0-30,y0,60,60,10);X.fill();});
 popLabel('SPĂLARE PE DEDESUBT',W/2,640,MARK.dedesubt??.3,46,P.acc,P.ink,t);
 popLabel('MAI MULTE UNGHIURI',W/2,1750,MARK.unghiuri??d*.7,40,'#24384c',P.white,t);
};
S.wa8=(t,d)=>{bgGrad('#2a4563','#16263a');X.fillStyle='#c7d2dc';X.fillRect(SL,1350,SWD,SB-1350);
 sun(830,700,70,t);car(80,1350,198,{});
 // drying: water drops evaporating
 const R=rnd(3);for(let i=0;i<18;i++){const ph=(t*.7+R())%1;X.save();X.globalAlpha=1-ph;X.fillStyle='#bfe6f5';circ(150+R()*780,1150-ph*200,6);X.fill();X.restore();}
 thermo(230,800,.6,P.red);popLabel('PESTE 0°C',230,1000,MARK.zero??d*.4,40,P.red,P.white,t);
 popLabel('SE USCĂ',W/2,1550,MARK.usca??d*.75,50,P.acc,P.ink,t);
};
nextCard('SPĂLAT SUB\nZERO GRADE?',(t)=>{X.save();X.scale(.6,.6);thermo(0,0,.15,'#6bb8ff');X.restore();});
