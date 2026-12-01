// CLIP 14 — zăpadă pe plafon
function snowParts(x,y,s,o={}){X.save();X.translate(x,y);X.scale(s,s);const sg=X.createLinearGradient(0,-1.9,0,-0.8);sg.addColorStop(0,'#ffffff');sg.addColorStop(1,'#dbe6f2');X.fillStyle=sg;
 const r=o.roof??1,h=o.hood??1,k=o.trunk??1,w=o.win??1,dx=o.slide||0;
 if(r>0){X.save();X.translate(dx,dx*.22);X.beginPath();X.moveTo(1.05,-1.2);X.quadraticCurveTo(1.25,-1.5-.3*r,1.9,-1.55-.32*r);X.quadraticCurveTo(2.5,-1.56-.3*r,2.95,-1.3);X.quadraticCurveTo(2.0,-1.36,1.05,-1.2);X.fill();X.restore();}
 if(h>0){X.beginPath();X.moveTo(3.15,-1.0);X.quadraticCurveTo(3.6,-1.1-.16*h,4.2,-1.0-.12*h);X.quadraticCurveTo(4.55,-0.95,4.62,-0.8);X.lineTo(4.4,-0.86);X.quadraticCurveTo(3.8,-0.95,3.15,-0.97);X.fill();}
 if(k>0){X.beginPath();X.moveTo(0.05,-0.92);X.quadraticCurveTo(0.3,-1.08-.1*k,0.78,-1.06);X.lineTo(0.8,-1.0);X.quadraticCurveTo(0.4,-0.98,0.05,-0.9);X.fill();}
 if(w>0){X.fillStyle=`rgba(236,243,249,${.93*w})`;X.beginPath();X.moveTo(0.78,-1.03);X.quadraticCurveTo(1.12,-1.34,1.5,-1.37);X.lineTo(2.45,-1.36);X.quadraticCurveTo(2.75,-1.32,3.2,-1.0);X.closePath();X.fill();}
 X.restore();}
S.p0=(t,d)=>{roadScene(t,{speed:1100,slush:true,dawn:.15});
 const s=250,x=40,y=1660;drivingCar(x,y,s,t,{col:'#3f6fa8'});snowParts(x,y,s,{win:0});
 // snow streaming off the roof
 for(let i=0;i<40;i++){const ph=(t*1.6+i/40)%1;X.fillStyle=`rgba(250,252,255,${1-ph})`;circ(x+1.6*s-ph*700+Math.sin(i)*30,y-1.6*s+ph*ph*260+Math.cos(i*3)*20,4+(i%4)*3);X.fill();}
 bigFlakes(t,30,4);
 const a=popA(t,d*.5);if(a>0){X.save();X.translate(820,640);X.scale(a,a);circ(0,0,74);X.fillStyle=P.acc;X.fill();txt('?',0,6,100,P.ink,'center',900);X.restore();}
};
S.p1=(t,d)=>{const half=(MARK.franezi??d*.25)+1.6;
 if(t<half){const G=1330;cityStreet(t,G);trafficLight(930,G+40,620,t,0);
  const s=240,x=-110,y=1800;const sl=eio(prog(t,(MARK.franezi??d*.2),half));
  carD(x,y,s,{col:'#3f6fa8',brake:true,lights:true});snowParts(x,y,s,{slide:sl*1.0,hood:1,win:0});
  // slab spilling over windshield
  if(sl>.4){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#f4f8fc';X.beginPath();X.moveTo(2.4,-1.36);X.quadraticCurveTo(2.9,-1.3,3.2,-1.0);X.lineTo(3.25,-0.98+.1*(sl-.4));X.quadraticCurveTo(2.7,-1.1,2.3,-1.3);X.fill();X.restore();}
  arrow(x+1.6*s,y-1.85*s,x+2.9*s,y-1.6*s,P.acc,12);
  popLabel('FRÂNEZI',300,560,MARK.franezi??d*.2,48,P.red,P.white,t);
 }else{const f=eio(prog(t,half,half+1.2));
  pov(t,0,{after:()=>{X.fillStyle='#f4f8fc';X.beginPath();const yb=lerp(520,1300,f);X.moveTo(0,520);X.lineTo(W,520);X.lineTo(W,yb);for(let x=W;x>=0;x-=60)X.lineTo(x,yb+Math.sin(x*.02)*30);X.closePath();X.fill();const R=rnd(3);X.fillStyle='rgba(200,215,230,.6)';for(let i=0;i<40;i++){circ(R()*W,520+R()*(yb-520),6+R()*12);X.fill();}}});
    popLabel('FĂRĂ VIZIBILITATE',W/2,1480,MARK.vizibilitate??half+.6,50,P.red,P.white,t);}
};
S.p2=(t,d)=>{roadScene(t,{speed:1300,slush:true,dawn:.15});
 const s=170,fx=560,rx=-140,y=1660;
 drivingCar(fx,y,s,t,{col:'#3f6fa8'});snowParts(fx,y,s,{win:0,roof:.7});
 drivingCar(rx,y+40,s*1.05,t,{col:'#8a8f98'});
 // chunk flying back to rear car windshield
 const st=d*.15,f=prog(t,st,st+1.3);const tx=rx+3.0*s*1.05,ty=y+40-1.2*s*1.05;
 if(f>0&&f<1){const cx=lerp(fx+1.8*s,tx,f),cy=lerp(y-1.6*s,ty,f)-Math.sin(f*Math.PI)*120;X.save();X.translate(cx,cy);X.rotate(f*8);X.fillStyle='#eef5fb';X.beginPath();X.moveTo(-40,-20);X.lineTo(30,-34);X.lineTo(46,10);X.lineTo(-10,30);X.closePath();X.fill();X.strokeStyle='rgba(150,200,235,.8)';X.lineWidth=3;X.stroke();X.restore();}
 const hit=cl((t-st-1.3)/.4);crackStar(tx,ty,hit,4,90);
 for(let i=0;i<20;i++){const ph=(t*1.8+i/20)%1;X.fillStyle=`rgba(250,252,255,${1-ph})`;circ(fx+1.8*s-ph*500,y-1.6*s+ph*120+Math.sin(i)*20,3+(i%3)*2);X.fill();}
 const m=popA(t,st+1.5);if(m>0){X.save();X.translate(300,560);X.scale(m,m);magnifier(0,0,170,()=>{X.fillStyle='#33495f';X.fillRect(-170,-170,340,340);crackStar(0,0,1,4,170);X.fillStyle='#eef5fb';X.beginPath();X.ellipse(-10,10,40,26,.4,0,7);X.fill();});X.restore();}
 popLabel('GHEAȚĂ ÎN PARBRIZUL DIN SPATE',W/2,1760,MARK.viteza??d*.3,38,P.red,P.white,t);
};
S.p3=(t,d)=>{const G=1330;cityStreet(t,G);
 const s=200;carD(330,1820,s,{col:'#3f6fa8',brake:true});snowParts(330,1820,s,{win:.4});
 policeCar(-600,1840,s,t);
 const w=eo(prog(t,0,d*.6));
 personD(lerp(-80,240,w),1860,1.0,{t,face:1,walk:w<1,coat:'#1f2a44',hat:'#1f2a44',scarf:'#1f2a44',arm:-.9,hold:(hx,hy)=>{X.save();X.translate(hx,hy);X.rotate(.9);X.fillStyle='#f4f6f8';rr(-10,-80,90,120,8);X.fill();X.fillStyle='#c8323c';X.fillRect(0,-66,70,10);X.fillStyle='#9aa3ad';for(let i=0;i<5;i++)X.fillRect(0,-46+i*14,64,4);X.restore();}});
 const a=popA(t,MARK.amenda??d*.4);if(a>0){X.save();X.translate(W/2,620);X.scale(a,a);X.rotate(-.06);X.fillStyle='#f4f6f8';rr(-230,-110,460,220,20);X.fill();X.fillStyle='#c8323c';rr(-230,-110,460,60,20);X.fill();txt('AMENDĂ',0,-78,46,'#fff','center',900);txt('zăpadă pe vehicul',0,10,36,'#24384c','center',800);X.fillStyle='#9aa3ad';X.fillRect(-180,50,360,8);X.restore();}
 bigFlakes(t,25,6);
};
S.p4=(t,d)=>{const G=1420;parkNight(t,G,{lampX:120});
 const s=215,x=-40,y=1810;const k=(m,def)=>eo(prog(t,(MARK[m]??def),(MARK[m]??def)+.7));
 const r=1-k('plafon4',d*.15),w=1-k('geamuri4',d*.4),h=1-k('capota',d*.6),b=1-k('portbagaj',d*.75);
 personD(560,1600,1.0,{t,face:-1,breath:true,arm:-2.4+Math.sin(t*4)*.15,hold:(hx,hy)=>{X.save();X.translate(hx,hy);X.rotate(1.57);foamBroom(0,0,0,.9);X.restore();}});
 carD(x,y,s,{col:'#3f6fa8'});snowParts(x,y,s,{roof:r,win:w,hood:h,trunk:b});
 const puff=(px,py,f)=>{if(f<=0||f>=1)return;for(let i=0;i<12;i++){const a=i/12*6.28;X.fillStyle=`rgba(250,252,255,${1-f})`;circ(px+Math.cos(a)*f*140,py+Math.sin(a)*f*70,5+i%3*3);X.fill();}};
 puff(x+2*s,y-1.6*s,1-r);puff(x+2*s,y-1.2*s,1-w);puff(x+3.9*s,y-1.05*s,1-h);puff(x+.4*s,y-1.05*s,1-b);
 [['1','PLAFON','plafon4',d*.15,x+2*s,y-1.95*s],['2','GEAMURI','geamuri4',d*.4,x+2.2*s,y-1.15*s+0],['3','CAPOTĂ','capota',d*.6,x+3.9*s,y-1.35*s],['4','PORTBAGAJ','portbagaj',d*.75,x+.5*s,y-1.4*s]].forEach(([n,l,m,def,lx,ly])=>{const a=popA(t,MARK[m]??def);if(a<=0)return;X.save();X.translate(lx,ly);X.scale(a,a);circ(0,0,40);X.fillStyle=P.acc;X.fill();txt(n,0,3,46,P.ink,'center',900);X.restore();});
 popLabel('ÎNTÂI PLAFONUL',W/2,640,MARK.plafon4??d*.15,48,P.acc,P.ink,t);bigFlakes(t,30,2);
};
S.p5=(t,d)=>{ // top-down: foam broom pushes snow off the roof sideways
 X.fillStyle='#dfe8f1';X.fillRect(SL,ST,SWD,SHT);const R0=rnd(4);X.fillStyle='rgba(150,175,205,.35)';for(let i=0;i<16;i++){X.beginPath();X.ellipse(SL+R0()*SWD,ST+R0()*SHT,50,18,R0(),0,7);X.fill();}
 footprints(900,1800,880,500,9);
 const s=330;carTop(540,1050,s,{rot:-Math.PI/2,snow:false});
 const f=eio(prog(t,d*.05,d*.95));
 // snow on roof shrinking from left as broom pushes right
 X.save();X.translate(540,1050);X.rotate(-Math.PI/2);X.scale(s,s);X.beginPath();X.rect(-1.1,-.68+1.36*f,1.2,1.36*(1-f));X.clip();X.fillStyle='#f6f9fc';rr(-1.1,-.68,1.2,1.36,.2);X.fill();X.fillStyle='rgba(150,175,205,.4)';for(let i=0;i<6;i++){X.beginPath();X.ellipse(-.5+i*.1,-.2+i*.1,.2,.06,.3,0,7);X.fill();}X.restore();
 const ry=1050+.5*s,bx=lerp(540-.68*s,540+.68*s,f);X.fillStyle='#f6f9fc';X.beginPath();X.ellipse(bx+50,ry,50+30*f,.6*s,0,0,7);X.fill();
 X.save();X.translate(bx,ry);X.fillStyle='#e07a1f';rr(-30,-.6*s,60,1.2*s,20);X.fill();X.fillStyle='rgba(255,255,255,.3)';rr(-20,-.55*s,12,1.1*s,6);X.fill();X.restore();
 X.strokeStyle='#2b2f36';X.lineWidth=16;X.beginPath();X.moveTo(bx-20,ry);X.lineTo(110,ry+30);X.stroke();personTop(80,ry+30,2.4,0,t);
 for(let i=0;i<10;i++){const ph=(t*1.5+i/10)%1;X.fillStyle=`rgba(246,249,252,${1-ph})`;circ(540+.72*s+ph*140,ry-.5*s+i*.1*s,10+(i%3)*5);X.fill();}
 arrow(bx+70,ry-.75*s,bx+230,ry-.75*s,P.acc,12);
 popLabel('PERIE DIN SPUMĂ',W/2,560,MARK.spuma??d*.4,46,'#1e2a38',P.white,t);popLabel('ÎMPINGI UȘOR',W/2,690,d*.6,44,P.acc,P.ink,t);
};
S.p6=(t,d)=>{const G=1440;parkNight(t,G,{lampX:1000});
 const k=(m,def)=>eo(prog(t,(MARK[m]??def)-.1,(MARK[m]??def)+.5));
 const fl=k('faruri6',d*.15),st=k('stopuri',d*.35),nu=k('numere6',d*.55);
 carRearD(540,1830,1.2,{col:'#3f6fa8',t,lightSnow:1-st,plateSnow:1-nu,brake:st>.9,exhaust:true});
 const m=popA(t,MARK.faruri6??d*.15);if(m>0){X.save();X.translate(270,640);X.scale(m,m);magnifier(0,0,190,()=>{X.fillStyle='#1c2c52';X.fillRect(-190,-190,380,380);carFrontD(0,120,.55,{col:'#3f6fa8',lightSnow:1-fl,lights:fl>.9});});X.restore();}
 [['FARURI',780,520,'faruri6',d*.15],['STOPURI',780,650,'stopuri',d*.35],['NUMERE',780,780,'numere6',d*.55]].forEach(([n,x,y,mm,def])=>{const a=popA(t,(MARK[mm]??def)+.3);if(a<=0)return;X.save();X.translate(x,y);X.scale(a,a);label(n,20,0,42,1,'#1e2a38',P.white,P.acc);check(-130,0,28);X.restore();});
 bigFlakes(t,20,3);
};
window.NEXT_LABEL='URMEAZĂ';
window.NEXT_ICON=(t)=>{X.save();X.translate(-200,10);X.fillStyle='#202733';rr(-110,-60,220,120,40);X.fill();X.fillStyle='#e8f0ff';rr(-96,-46,192,92,34);X.fill();X.fillStyle='rgba(225,240,250,.85)';rr(-96,-46,192*(.6+.4*Math.sin(t)),92,34);X.fill();X.restore();txt('FARURI CU GHEAȚĂ',90,5,42,'#fff','center',900);};
