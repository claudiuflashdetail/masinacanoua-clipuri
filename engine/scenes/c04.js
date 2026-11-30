// CLIP 4 v2 — apă fierbinte pe parbriz (rich)
function slab(x,y,w,h,topHot,bend,t){X.save();X.translate(x,y);const b=bend||0,seg=40;const py=(i,off)=>off-Math.sin(i/seg*Math.PI)*b;
 X.beginPath();for(let i=0;i<=seg;i++)X.lineTo(-w/2+w*i/seg,py(i,-h/2));for(let i=seg;i>=0;i--)X.lineTo(-w/2+w*i/seg,py(i,h/2));X.closePath();
 const g=X.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,'#6fa3cf');g.addColorStop(1,'#3d6a93');X.fillStyle=g;X.fill();X.lineWidth=5;X.strokeStyle='rgba(220,240,255,.85)';X.stroke();
 if(topHot<1){X.fillStyle=`rgba(230,244,252,${.9*(1-topHot)})`;X.beginPath();for(let i=0;i<=seg;i++)X.lineTo(-w/2+w*i/seg,py(i,-h/2)-14);for(let i=seg;i>=0;i--)X.lineTo(-w/2+w*i/seg,py(i,-h/2)+2);X.fill();}
 if(topHot>0){const th=h*.2;X.beginPath();for(let i=0;i<=seg;i++)X.lineTo(-w/2+w*i/seg,py(i,-h/2)-topHot*8);for(let i=seg;i>=0;i--)X.lineTo(-w/2+w*i/seg,py(i,-h/2+th));X.closePath();X.fillStyle=`rgba(255,${110-50*topHot},${70-50*topHot},${.95*topHot})`;X.fill();}
 const R=rnd(4);for(let i=0;i<70;i++){const mx=-w/2+20+R()*(w-40),my=-h/2+12+R()*(h-24);const hot=(my<-h/2+h*.2)&&topHot>0;const a=hot?6+12*topHot:2;
  X.fillStyle=hot?'rgba(255,220,180,.9)':'rgba(200,230,255,.6)';circ(mx+Math.sin(t*(hot?40:8)+i)*a,my+Math.cos(t*(hot?37:7)+i)*a*.5-Math.sin((mx+w/2)/w*Math.PI)*b,hot?6:5);X.fill();}
 X.restore();}
S.hot0=(t,d)=>{
 const z=lerp(1,1.08,t/d);X.translate(W/2,1300);X.scale(z,z);X.translate(-W/2,-1300);
 winterSky(t,.6);blocks(t,1300);parkingGround(1300);
 X.fillStyle='#ffd98a';X.fillRect(-40,1150,90,150);
 frostCarSide(330,1560,175,1,t);
 const wx=lerp(-120,250,eo(prog(t,0,d*.8)));
 person(wx,1620,1,{t,walk:t<d*.8,breath:true,arm:-.5,hold:(hx,hy)=>{kettle(hx+50,hy-30,.55,0,t);}});
 snowfall(t,70,9,.7);
 const a=popA(t,d*.55);if(a>0){X.save();X.translate(880,820);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
S.hot1=(t,d)=>{
 const f=eo(prog(t,0,d*.7));
 windshieldClose(t,{frost:.35+.65*f});
 X.fillStyle='#3d4650';X.fillRect(880,620,18,700);
 const v=lerp(2,-10,eo(prog(t,0,MARK.zece??d*.6)));
 X.save();X.translate(889,760);rr(-90,-110,180,220,26);X.fillStyle='#10161d';X.fill();X.lineWidth=6;X.strokeStyle='#6bb8ff';X.stroke();txt((v>0?'+':'')+Math.round(v)+'°',0,4,74,v<0?'#9fd8ff':'#fff','center',900);X.restore();
 snowfall(t,40,4,.6);
 popLabel('−10°C AFARĂ',W/2,1580,MARK.zece??d*.6,60,'#2f5d8a',P.white,t);
};
S.hot2=(t,d)=>{
 windshieldClose(t,{frost:1,clear:(c)=>{const r=eo(prog(t,0,1.2))*260;c.beginPath();c.ellipse(560,900,r,r*.8,0,0,7);c.fill();},
  after:()=>{const r=eo(prog(t,0,1.2))*260;X.fillStyle='rgba(170,215,245,.35)';X.beginPath();X.ellipse(560,900,r,r*.8,0,0,7);X.fill();}});
 waterStream(940,700,600,880,t,18,'rgba(190,225,250,.95)');kettle(860,700,.9,1,t);steam(600,860,t,5,1.6,.7);
 const ma=popA(t,MARK.dilata??d*.35);if(ma>0){X.save();X.translate(310,1180);X.scale(ma,ma);
  magnifier(0,0,230,()=>{X.fillStyle='#0f1720';X.fillRect(-240,-240,480,480);const heat=eo(prog(t,MARK.fierbinte??.3,(MARK.fierbinte??.3)+1.2));slab(0,0,420,190,heat,0,t);
   if(heat>.4){arrow(-60,-130,-200,-130,P.red,8);arrow(60,-130,200,-130,P.red,8);}});
  X.restore();}
 popLabel('SE DILATĂ',310,880,MARK.dilata??d*.45,44,P.red,P.white,t);
 popLabel('RESTUL: RECE',310,1490,MARK.rece??d*.8,44,'#2f5d8a',P.white,t);
};
S.hot3=(t,d)=>{bgGrad('#0f1720','#0a0f15');
 X.save();shake(t,eo(prog(t,0,d))*5);
 const b=eo(prog(t,0,d*.6))*70;slab(W/2,1050,900,300,1,b,t);
 const R=rnd(Math.floor(t*12));X.strokeStyle='#ffe066';X.lineWidth=5;for(let i=0;i<4;i++){const x=200+R()*680,y=980+R()*150;X.beginPath();X.moveTo(x,y);for(let k=0;k<5;k++)X.lineTo(x+(k+1)*18,y+(k%2?-22:22));X.stroke();}
 X.restore();
 arrow(W/2-120,820,W/2-400,820,P.red,12);arrow(W/2+120,820,W/2+400,820,P.red,12);arrow(W/2-400,1290,W/2-120,1290,'#6bb8ff',12);arrow(W/2+400,1290,W/2+120,1290,'#6bb8ff',12);
 X.save();X.translate(W/2,1560);X.lineWidth=30;X.lineCap='round';X.strokeStyle='#24384c';X.beginPath();X.arc(0,0,150,Math.PI,0);X.stroke();const gv=eo(prog(t,.2,d*.8));X.strokeStyle=gv>.7?P.red:P.yel;X.beginPath();X.arc(0,0,150,Math.PI,Math.PI+Math.PI*gv);X.stroke();X.restore();
 popLabel('TENSIUNE',W/2,1650,MARK.tensiune??d*.4,56,P.red,P.white,t);
};
S.hot4=(t,d)=>{const m1=MARK.ciupitura??d*.25,m2=MARK.fisura??d*.6;const cr=eo(prog(t,m2,m2+1.0));
 X.save();if(t>m2&&t<m2+.4)shake(t,10);
 windshieldClose(t,{frost:.25,after:()=>{
  const pp=prog(t,m1-.6,m1);if(pp>0&&pp<1){X.fillStyle='#6b5a48';circ(lerp(1050,640,pp),lerp(1500,820,pp),14);X.fill();}
  if(t>m1){X.fillStyle='#fff';circ(640,820,10);X.fill();X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=3;for(let i=0;i<5;i++){X.beginPath();X.moveTo(640,820);X.lineTo(640+Math.cos(i*1.3)*22,820+Math.sin(i*1.3)*22);X.stroke();}}
  spiderCrack(640,820,cr,5,520);}});
 X.restore();
 if(t>m2&&t<m2+.15){X.fillStyle='rgba(255,255,255,.6)';X.fillRect(SL,ST,SWD,SHT);}
 if(t>m2-1)steam(640,800,t,4,1.4,.5);
 const ca=popA(t,m1);if(ca>0){X.save();X.translate(640,820);X.scale(ca,ca);X.strokeStyle=P.yel;X.lineWidth=7;circ(0,0,60);X.stroke();X.restore();label('CIUPITURĂ',640,700,40,1,P.yel,P.ink);}
 popLabel('FISURĂ',W/2,1580,m2,64,P.red,P.white,t);
};
S.hot5=(t,d)=>{const m=MARK.ingheata??d*.55;const run=eo(prog(t,0,m)),re=eo(prog(t,m,m+1.6));
 windshieldClose(t,{frost:re,under:()=>{
  const R=rnd(6);for(let i=0;i<16;i++){const x=200+R()*680,len=200+R()*500;X.fillStyle=`rgba(175,220,248,${.55*(1-re*.3)})`;rr(x,700,22+R()*20,Math.max(1,len*run),12);X.fill();}
 },after:()=>{if(re>0){X.fillStyle=`rgba(240,250,255,${.4*re})`;X.fillRect(0,500,1080,1000);
   const R=rnd(9);X.fillStyle='rgba(225,242,252,.95)';for(let i=0;i<18;i++){const x=80+i*52,l=(30+R()*80)*re;X.beginPath();X.moveTo(x-12,1400);X.lineTo(x+12,1400);X.lineTo(x,1400+l);X.fill();}}}});
 X.save();X.translate(880,720);circ(0,0,95);X.fillStyle='#10161d';X.fill();X.lineWidth=10;X.strokeStyle='#fff';X.stroke();const s=prog(t,0,m+.5);X.strokeStyle=P.acc;X.lineWidth=14;X.beginPath();X.arc(0,0,72,-Math.PI/2,-Math.PI/2+Math.PI*2*s);X.stroke();txt(Math.min(10,Math.round(s*10))+'s',0,4,44,'#fff','center',900);X.restore();
 snowfall(t,40,8,.6);
 popLabel('ÎNGHEAȚĂ LA LOC',W/2,1580,m,54,'#2f5d8a',P.white,t);popCross(200,720,60,MARK.rau??d*.85,t);
};
S.hot6=(t,d)=>{const on=MARK.aerul??d*.3;const melt=eo(prog(t,on,d));
 pov(t,0,{snow:true,wheel:false,after:()=>{frostLayer(1,(c)=>{const top=1300-melt*780;c.beginPath();c.moveTo(0,1310);for(let x=0;x<=1080;x+=40)c.lineTo(x,top+Math.sin(x*.02+t*2)*30);c.lineTo(1080,1310);c.closePath();c.fill();});}});
 if(t>on){[270,540,810].forEach((vx,j)=>{for(let i=0;i<3;i++){const ph=(t*.8+i/3+j*.2)%1;X.strokeStyle=`rgba(255,160,110,${(1-ph)*.85})`;X.lineWidth=8;X.lineCap='round';X.beginPath();for(let k=0;k<=8;k++)X.lineTo(vx+Math.sin(k*.9+t*5+j)*14,1290-ph*260-k*18);X.stroke();}});}
 climatePanel(W/2,1470,.8,{ac:false,defrost:t>on,recirc:false,temp:t>on?.85:.3});
 popLabel('TREPTAT, DIN INTERIOR',W/2,1680,MARK.treptat??d*.7,42,P.acc,P.ink,t);
};
S.hot7=(t,d)=>{const m1=MARK.spray??.3,m2=MARK.racleta??d*.5;const sp=prog(t,m1,m2),sc=prog(t,m2,d*.95);
 windshieldClose(t,{frost:1,clear:(c)=>{
   if(sp>0){c.globalAlpha=.75;c.lineWidth=200;c.lineCap='round';c.beginPath();c.moveTo(200,820);c.lineTo(lerp(200,880,Math.min(1,sp)),820);c.stroke();c.globalAlpha=1;}
   const n=5;for(let k=0;k<n;k++){const p=cl(sc*n-k);if(p<=0)continue;c.fillRect(150+k*160,580,150,lerp(0,880,eo(p)));}},
  after:()=>{if(sp>0&&sc<=0){X.fillStyle='rgba(170,215,245,.18)';rr(110,730,lerp(180,860,Math.min(1,sp)),180,90);X.fill();}if(sc>0){const R=rnd(Math.floor(t*10));for(let i=0;i<18;i++){X.fillStyle='rgba(235,246,252,.95)';rr(200+R()*700,1300+R()*160,10+R()*12,6,2);X.fill();}}}});
 if(t<m2){const cx=lerp(200,880,Math.min(1,sp));sprayMist(cx+40,700,Math.PI*.65,t,170);sprayCan(cx+110,640,.6,'#2f6fb5','',.7);}
 else{const k=Math.min(4,Math.floor(sc*5)),p=cl(sc*5-k);const sy=lerp(620,1420,eo(p));scraper(225+k*160,sy,1.1,Math.PI);}
 popLabel('SPRAY DEZGHEȚANT',W/2,1580,m1,46,P.acc,P.ink,t);
 popLabel('+ RACLETĂ DE PLASTIC',W/2,1690,m2,46,P.acc,P.ink,t);
};
nextCard('ȘTERGĂTOARE\nPE GHEAȚĂ?',(t)=>{X.save();X.scale(.55,.55);X.fillStyle=ICE;rr(-200,40,400,90,20);X.fill();X.strokeStyle='#111';X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(-160,90);X.lineTo(150,-60);X.stroke();X.restore();});
