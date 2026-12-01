// CLIP 18 — noroi în aripi
function archCut(t,o={}){ // big cutaway of front wheel arch (side), mud on liner + lip
 const cx=540,cy=1300;
 X.fillStyle=o.bg||'#1c232d';X.fillRect(SL,ST,SWD,SHT);
 const col='#3f6fa8';const g=X.createLinearGradient(0,500,0,1300);g.addColorStop(0,lighten(col,.2));g.addColorStop(1,lighten(col,-.3));X.fillStyle=g;X.fillRect(SL,500,SWD,1200);
 // arch opening
 X.fillStyle='#0b0e12';X.beginPath();X.arc(cx,cy+100,520,Math.PI,0);X.lineTo(cx+520,SB);X.lineTo(cx-520,SB);X.fill();
 // liner/lip band
 X.strokeStyle='#22272e';X.lineWidth=60;X.beginPath();X.arc(cx,cy+100,490,Math.PI*1.02,Math.PI*1.98);X.stroke();
 // rust behind
 if(o.rust>0){X.save();X.globalAlpha=o.rust;X.strokeStyle='#a0522d';X.lineWidth=30;X.beginPath();X.arc(cx,cy+100,530,Math.PI*1.1,Math.PI*1.5);X.stroke();const R=rnd(3);for(let i=0;i<40;i++){const a=Math.PI*(1.1+R()*.4),r=520+R()*40;X.fillStyle='#7a3a1d';circ(cx+Math.cos(a)*r,cy+100+Math.sin(a)*r,4+R()*8);X.fill();}X.restore();}
 // mud cake on liner
 const m=o.mud??1;if(m>0){X.save();const R=rnd(7);for(let i=0;i<90;i++){const a=Math.PI*(1.05+R()*.9),r=455+R()*55;const wet=o.wet||0;X.fillStyle=`rgba(${lerp(122,80,wet)|0},${lerp(98,62,wet)|0},${lerp(70,45,wet)|0},${m})`;X.beginPath();X.ellipse(cx+Math.cos(a)*r,cy+100+Math.sin(a)*r,18+R()*30,12+R()*16,a,0,7);X.fill();}
  if(!o.wet){X.strokeStyle=`rgba(60,45,30,${m})`;X.lineWidth=3;for(let i=0;i<20;i++){const a=Math.PI*(1.05+R()*.9),r=470+R()*30;X.beginPath();X.moveTo(cx+Math.cos(a)*r,cy+100+Math.sin(a)*r);X.lineTo(cx+Math.cos(a+.03)*(r+20),cy+100+Math.sin(a+.03)*(r+20));X.stroke();}}
  X.fillStyle=`rgba(240,240,232,${.8*m})`;for(let i=0;i<40;i++){const a=Math.PI*(1.05+R()*.9),r=460+R()*45;circ(cx+Math.cos(a)*r,cy+100+Math.sin(a)*r,2+R()*3);X.fill();}X.restore();}
 // tire
 X.fillStyle='#16191e';circ(cx,cy+260,400);X.fill();wheelClose(cx,cy+260,300,{dust:.5,rot:o.rot||0});}
S.n0=(t,d)=>{const z=lerp(1,1.06,t/d);X.save();X.translate(540,1500);X.scale(z,z);X.translate(-540,-1500);
 const G=1420;parkNight(t,G,{lampX:120});const s=240,x=-200,y=1800;carD(x,y,s,{col:'#3f6fa8',dirt:.8});
 const wx=x+3.78*s,wy=y-.345*s;X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#6e5a42';X.beginPath();X.arc(3.78,-.345,.5,Math.PI*1.05,Math.PI*1.95);X.arc(3.78,-.345,.43,Math.PI*1.95,Math.PI*1.05,true);X.fill();X.restore();
 personD(1020,1840,1.0,{t,face:-1,breath:true,arm:-.9,hold:(hx,hy)=>{X.fillStyle='#2a3038';rr(hx-14,hy-10,28,70,8);X.fill();}});
 X.save();X.globalAlpha=.25;X.fillStyle='#fff4d6';X.beginPath();X.moveTo(960,1440);X.lineTo(wx-160,wy-120);X.lineTo(wx+60,wy+60);X.fill();X.restore();
 X.restore();
 const m=popA(t,d*.2);if(m>0){X.save();X.translate(700,700);X.scale(m,m);magnifier(0,0,230,()=>{X.save();X.translate(-540,-870);archCut(t,{mud:1});X.restore();});X.restore();}
 const a=popA(t,d*.55);if(a>0){X.save();X.translate(240,600);X.scale(a,a);circ(0,0,74);X.fillStyle=P.acc;X.fill();txt('?',0,6,100,P.ink,'center',900);X.restore();}
 bigFlakes(t,25,4);
};
S.n1=(t,d)=>{ // driving: slush flung into arch (x-ray)
 roadScene(t,{speed:1100,slush:true,dawn:.25});const s=280,x=-40,y=1680;drivingCar(x,y,s,t,{col:'#3f6fa8',dirt:.6,sprayCol:'rgba(150,130,110,'});
 const wx=x+3.78*s,wy=y-.345*s;
 X.save();X.globalAlpha=.85;X.strokeStyle='#5aa9ff';X.setLineDash([12,10]);X.lineWidth=5;X.beginPath();X.arc(wx,wy,.5*s,Math.PI,0);X.stroke();X.setLineDash([]);X.restore();
 for(let i=0;i<24;i++){const ph=(t*2.4+i/24)%1;const a=Math.PI*(1-ph*.8);X.fillStyle='rgba(120,98,70,.9)';circ(wx+Math.cos(a)*.42*s,wy-Math.sin(a)*.42*s,6+(i%3)*3);X.fill();}
 const acc=eo(prog(t,0,d));X.save();X.translate(wx,wy);X.fillStyle='rgba(122,98,70,.95)';X.beginPath();X.arc(0,0,.5*s,Math.PI*1.15,Math.PI*1.15+Math.PI*.7*acc);X.arc(0,0,.44*s,Math.PI*1.15+Math.PI*.7*acc,Math.PI*1.15,true);X.fill();X.restore();
 popLabel('NOROI + SARE',W/2,620,MARK.noroi1??d*.3,48,'#5a4a36',P.white,t);
};
S.n2=(t,d)=>{const f=eo(prog(t,d*.1,d*.95));archCut(t,{mud:1,wet:.7,rust:f});
 // moisture drops held
 for(let i=0;i<10;i++){const ph=(t*.8+i/10)%1;X.fillStyle='rgba(120,190,230,.8)';circ(200+i*70,880+Math.sin(i)*40+ph*30,6);X.fill();}
 const c=popA(t,d*.15);if(c>0){X.save();X.translate(W/2,560);X.scale(c*.7,c*.7);calendar(0,0,1,[1,2,3,4,5,6,7].slice(0,1+Math.floor(f*7)),t);X.restore();}
 popLabel('ZILE ÎNTREGI UD',W/2,820,MARK.zile??d*.3,44,'#24384c',P.ice,t);popLabel('RUGINĂ',300,1640,MARK.roada??d*.7,48,'#a0522d',P.white,t);
};
S.n3=(t,d)=>{ // wide in bay: jet on dry mud, only chips fly
 washBay2(t,{});const s=250,x=-260,y=1740;carD(x,y,s,{col:'#3f6fa8',dirt:.6});const wx=x+3.78*s,wy=y-.345*s;
 X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#6e5a42';X.beginPath();X.arc(3.78,-.345,.5,Math.PI*1.05,Math.PI*1.95);X.arc(3.78,-.345,.43,Math.PI*1.95,Math.PI*1.05,true);X.fill();X.restore();
 personD(1020,1790,1.0,{t,face:-1,arm:-1.1});lance(930,1380,2.6,t,true);
 for(let i=0;i<8;i++){const ph=(t*1.5+i/8)%1;X.fillStyle='rgba(110,90,66,.95)';circ(wx-120+i*20,wy-.45*s+ph*300,5+(i%3)*3);X.fill();}
 const m=popA(t,d*.3);if(m>0){X.save();X.translate(300,640);X.scale(m,m);magnifier(0,0,190,()=>{X.fillStyle='#6e5a42';X.fillRect(-190,-190,380,380);X.fillStyle='#4a5560';X.beginPath();X.moveTo(-190,190);X.lineTo(-120,120);X.lineTo(-150,60);X.lineTo(-190,40);X.fill();X.strokeStyle='#3e3020';X.lineWidth=4;for(let i=0;i<8;i++){X.beginPath();X.moveTo(-180+i*45,-150);X.lineTo(-150+i*45,150);X.stroke();}});X.restore();}
 popLabel('DOAR CIUPEȘTI MARGINILE',W/2,960,MARK.ciupesti??d*.4,40,P.red,P.white,t);popCross(W/2,1100,46,(MARK.ciupesti??d*.4)+.3,t);
};
S.n4=(t,d)=>{ // closer crop: soak with prewash, clock
 const w=eo(prog(t,0,d*.6));X.save();X.translate(300,700);X.scale(1.35,1.35);X.translate(-300,-700);archCut(t,{mud:1,wet:w,bg:'#2b3646'});X.restore();
 sprayBottle(940,700,1.3,'#2fe3cf','ÎNMOAIE',.6);sprayCone(860,660,2.5,t,460,'rgba(200,250,240,',40);
 for(let i=0;i<20;i++){const ph=(t*1.2+i/20)%1;X.fillStyle='rgba(150,200,230,.6)';circ(60+(i%10)*60,700+ph*300,5);X.fill();}
 const c=popA(t,MARK.minute4??d*.6);if(c>0){X.save();X.translate(820,1500);X.scale(c,c);X.fillStyle='rgba(20,30,45,.85)';circ(0,0,110);X.fill();clockRing2(0,0,86,eo(prog(t,MARK.minute4??d*.6,d)),P.acc);txt('MIN',0,4,32,'#fff','center',900);X.restore();}
 popLabel('ÎNMOAIE NOROIUL',W/2,1690,MARK.inmoaie??d*.5,46,P.acc,P.ink,t);
};
S.n5=(t,d)=>{ // rinse 30cm, multiple angles, water turns clean
 const f=eo(prog(t,d*.1,d*.95));washBay2(t,{});
 const s=250,x=-260,y=1740;carD(x,y,s,{col:'#3f6fa8'});const wx=x+3.78*s,wy=y-.345*s;
 X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=`rgba(90,70,50,${1-f})`;X.beginPath();X.arc(3.78,-.345,.5,Math.PI*1.1,Math.PI*1.9);X.arc(3.78,-.345,.43,Math.PI*1.9,Math.PI*1.1,true);X.fill();X.restore();
 const ang=Math.sin(t*1.6)*.35;const lx=wx+Math.cos(-2.2+ang)*-330,ly=wy-260;lance(lx,ly,0.6+ang,t,true);
 personD(lx+170,1790,1.0,{t,face:-1,arm:-1.2});
 X.save();X.strokeStyle=P.acc;X.lineWidth=6;X.setLineDash([12,8]);X.beginPath();X.moveTo(lx+60,ly-40);X.lineTo(wx+60,wy-160);X.stroke();X.setLineDash([]);X.restore();
 label('≥ 30 CM',(lx+wx)/2+60,ly-90,40,1,P.acc,P.ink);
 // runoff color
 X.fillStyle=lerpCol('#6e5a42','#8fc4e6',f);X.globalAlpha=.8;X.beginPath();X.ellipse(wx,1760,180,22,0,0,7);X.fill();X.globalAlpha=1;
 for(let i=0;i<16;i++){const ph=(t*2+i/16)%1;X.fillStyle=lerpCol('#6e5a42','#8fc4e6',f);circ(wx-80+(i%8)*22,wy+.3*s+ph*160,5);X.fill();}
 popLabel('DIN MAI MULTE UNGHIURI',W/2,600,MARK.unghiuri??d*.5,42,'#1e2a38',P.white,t);popLabel('PÂNĂ IESE APĂ CURATĂ',W/2,730,MARK.curata??d*.8,42,P.grn,P.ink,t);
};
S.n6=(t,d)=>{ // bay, clean car rolling out + calendar of winter washes
 washBay2(t,{icicles:.8});const p=eo(prog(t,d*.3,d));const s=220;carD(lerp(-80,260,p),1720,s,{col:'#3f6fa8',spin:-p*20,lights:true});
 X.save();X.translate(W/2,640);X.scale(.75,.75);calendar(0,0,1,[2,5,9,12,16,19,23,26].filter((v,i)=>i<1+Math.floor(eo(prog(t,0,d))*8)),t);X.restore();
 bigFlakes(t,25,2);popLabel('LA FIECARE SPĂLARE, IARNA',W/2,1000,MARK.iarna6??d*.5,40,P.acc,P.ink,t);
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-210,40);X.scale(.22,.22);leatherSeat(0,300,1,{});X.restore();txt('PIELE LA FRIG',90,5,44,'#fff','center',900);};
