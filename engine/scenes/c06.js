// CLIP 6 — cât de des speli iarna
function clockRing(x,y,r,f,col){X.save();X.lineWidth=r*.18;X.strokeStyle='rgba(255,255,255,.12)';circ(x,y,r);X.stroke();X.strokeStyle=col;X.beginPath();X.arc(x,y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*cl(f));X.stroke();X.restore();}
function underCar(t,o={}){ // side view, car raised on lift showing underside parts
 car(80,1250,198,{dirt:o.dirt||0});
 X.fillStyle='#3a414a';rr(150,1255,780,26,10);X.fill();
}
S.wa0=(t,d)=>{roadScene(t,{speed:1000,dawn:.25,slush:true,road:'#4a4740'});
 drivingCar(30,1660,215,t,{dirt:eo(prog(t,0,d)),sprayCol:'rgba(150,140,125,'});
 snowfall(t,50,3,.6);
 const a=popA(t,d*.5);if(a>0){X.save();X.translate(400,820);X.scale(a,a);calendar(0,0,.55,[],t);X.restore();}
 const q=popA(t,d*.7);if(q>0){X.save();X.translate(720,760);X.scale(q,q);circ(0,0,70);X.fillStyle=P.acc;X.fill();txt('?',0,6,96,P.ink,'center',900);X.restore();}
};
S.wa1=(t,d)=>{washBay2(t);
 car(40,1660,215,{});const on=(t*1.2)%2<1.4;lance(980,1100,Math.PI*.85,t,true);foam(60,1330,950,200,.6,3);
 X.save();X.translate(W/2,880);X.scale(.85,.85);calendar(0,0,1,[2,11,16,25],t);X.restore();
 popLabel('LA 1–2 SĂPTĂMÂNI',W/2,1180,MARK.saptamani??d*.6,50,P.acc,P.ink,t);
 popLabel('DRUMURI SĂRATE',W/2,560,MARK.sarate??d*.3,42,'#24384c',P.white,t);
};
S.wa2=(t,d)=>{const f=prog(t,0,d);const sky=lerpCol('#141c2b','#5d87b5',Math.sin(f*Math.PI));
 X.fillStyle=sky;X.fillRect(SL,ST,SWD,1300-ST);blocks(t,1300);parkingGround(1300);
 // sun/moon arc
 const an=Math.PI*(1-f);const sx=540+Math.cos(an)*520,sy=1100-Math.sin(an)*500;if(f>.15&&f<.85)sun(sx,sy,46,t);else{X.fillStyle='#ffe9a8';circ(sx,sy,40);X.fill();}
 car(40,1660,215,{dirt:.7});
 popLabel('O ZI',W/2,1420,.1,64,'#24384c',P.white,t);popCheck(W/2+170,1420,45,d*.6,t);
 popLabel('ÎNCĂ NU E RUGINĂ',W/2,1700,d*.6,44,P.grn,P.ink,t);
};
S.wa3=(t,d)=>{nightSky(1400);snowGround(1500);
 // big close-up of the lower car body (sill + wheel arch)
 X.save();X.translate(-520,1960);X.scale(2.2,2.2);car(0,0,215,{dirt:.9});X.restore();
 const f=eo(prog(t,.3,d*.9));const R=rnd(23);
 for(let i=0;i<16;i++){const x=80+R()*920,y=1600+R()*170,r=(18+R()*40)*f;X.fillStyle=P.rust;X.beginPath();X.ellipse(x,y,r+3,r*.6+3,R()*3,0,7);X.fill();X.fillStyle=P.rust3;circ(x,y,r*.35);X.fill();}
 drops(540,1300,7,t,800,180,4);
 const wk=Math.max(1,Math.round(f*6));label(wk+(wk===1?' SĂPTĂMÂNĂ':' SĂPTĂMÂNI'),W/2,700,52,1,'#24384c',P.white);
 popLabel('SARE + UMEZEALĂ',W/2,860,MARK.umeda??d*.7,44,P.rust,P.white,t);
};
S.wa4=(t,d)=>{washBay2(t);const rs=MARK.resetezi??d*.5;const clean=eo(prog(t,0,rs));
 car(40,1690,215,{dirt:1-clean});foam(60,1380,950,200,.5*(1-clean),3);
 personD(1000,1760,.95,{t,face:-1,arm:-1.4,breath:true});lance(870,1340,Math.PI*1.02,t,true);
 drops(540,1660,10,t,800,60,5);
 const f=t<rs?prog(t,0,rs)*.85:lerp(.85,0,eo(prog(t,rs,rs+.6)));
 X.save();X.translate(W/2,820);circ(0,0,150);X.fillStyle='rgba(10,14,19,.85)';X.fill();X.restore();clockRing(W/2,820,130,f,f>.6?P.rust:P.acc);txt(t<rs?'SAREA':'RESET',W/2,820,40,'#fff','center',900);
 popLabel('FIECARE SPĂLARE',W/2,1020,MARK.speli??.2,46,P.acc,P.ink,t);
};
S.wa5=(t,d)=>{garage(t);const up=eo(prog(t,0,d*.3));const y=1660-up*420;liftPosts(y+10);car(40,y,215,{dirt:1});
 X.fillStyle='#6e6457';rr(150,y-40,800,40,12);X.fill();
 const pts=[[223,y-80,MARK.pasajele??d*.45,'ÎN SPATELE ROȚILOR',230,y+120],[540,y-30,MARK.pragurile??d*.65,'PRAGURI',540,y+230],[820,y-20,MARK.sasiul??d*.85,'ȘASIU',830,y+120]];
 pts.forEach(([x,yy,at,n,lx,ly])=>{const a=popA(t,at);if(a<=0)return;X.save();X.translate(x,yy);X.scale(a,a);X.lineWidth=9;X.strokeStyle=P.yel;circ(0,0,75);X.stroke();X.restore();label(n,lx,Math.min(ly,1660),36,1,P.yel,P.ink);});
 const v=popA(t,.2);if(v>0){label('NU VOPSEAUA',W/2,620,46,1,'#24384c',P.white);popCross(820,620,40,.4,t);}
};
S.wa6=(t,d)=>{roadScene(t,{speed:1100,dawn:.25,slush:true,road:'#4a4740'});
 X.save();X.translate(540,1400);X.scale(2.2,2.2);X.translate(-540,-1400);
 const s=215,x=-380;drivingCar(x,1560,s,t,{dirt:1,spray:2,sprayCol:'rgba(150,140,125,'});
 const f=eo(prog(t,0,d));X.fillStyle=`rgba(170,160,145,${.95*f})`;const wx=x+3.78*s,wy=1560;X.beginPath();X.arc(wx,wy-.34*s,.5*s,Math.PI*1.05,Math.PI*1.95);X.lineTo(wx+.45*s,wy-.34*s);X.arc(wx,wy-.34*s,.44*s,Math.PI*1.95,Math.PI*1.05,true);X.fill();
 X.restore();
 popLabel('ZLOATĂ CU SARE ÎN SPATELE ROȚII',W/2,760,MARK.zloata??d*.3,46,P.rust,P.white,t);
};
S.wa7=(t,d)=>{washBay2(t);const y=1560;car(40,y,215,{dirt:1-eo(prog(t,.4,d))});
 const angs=[-Math.PI/2-.45,-Math.PI/2,-Math.PI/2+.45];
 angs.forEach((a,i)=>{const x0=230+i*310,y0=1720;for(let k=0;k<20;k++){const ph=(t*3+k/20)%1;const aa=a+Math.sin(t*3+i)*.18;X.fillStyle=`rgba(190,225,250,${1-ph})`;circ(x0+Math.cos(aa)*ph*330,y0+Math.sin(aa)*ph*330,5+ph*7);X.fill();}X.fillStyle='#2f3d52';rr(x0-30,y0,60,50,10);X.fill();});
 // muddy drips falling off underside
 drops(540,y,10,t,800,120,7);
 popLabel('SPĂLARE PE DEDESUBT',W/2,760,MARK.dedesubt??.3,46,P.acc,P.ink,t);
 popLabel('DIN MAI MULTE UNGHIURI',W/2,900,MARK.unghiuri??d*.7,40,'#24384c',P.white,t);
};
S.wa8=(t,d)=>{roadScene(t,{speed:700,dawn:.9,salt:false,road:'#5b6470'});
 sun(830,700,70,t);drivingCar(30,1660,215,t,{spray:.3});
 const R=rnd(3);for(let i=0;i<18;i++){const ph=(t*.7+R())%1;X.save();X.globalAlpha=1-ph;X.fillStyle='#bfe6f5';circ(120+R()*800,1500-ph*240,6);X.fill();X.restore();}
 thermo(230,820,.6,P.red);popLabel('PESTE 0°C',230,1020,MARK.zero??d*.4,40,P.red,P.white,t);
 popLabel('SE USUCĂ',W/2,1160,MARK.usca??d*.75,50,P.acc,P.ink,t);
};
nextCard('SPĂLAT SUB\nZERO GRADE?',(t)=>{X.save();X.scale(.6,.6);thermo(0,0,.15,'#6bb8ff');X.restore();});
