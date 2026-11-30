// CLIP 4 — apă fierbinte pe parbriz
function slab(x,y,w,h,topHot,bend,t){ // glass cross-section; topHot 0..1 heats a thin top layer
 X.save();X.translate(x,y);
 const b=bend||0;const seg=40;
 const pathY=(i,off)=>off-Math.sin(i/seg*Math.PI)*b;
 // body (cold)
 X.beginPath();for(let i=0;i<=seg;i++)X.lineTo(-w/2+w*i/seg,pathY(i,-h/2));for(let i=seg;i>=0;i--)X.lineTo(-w/2+w*i/seg,pathY(i,h/2));X.closePath();
 X.fillStyle='#4f86b8';X.fill();X.lineWidth=5;X.strokeStyle='rgba(220,240,255,.8)';X.stroke();
 if(topHot>0){const th=h*.22;X.beginPath();for(let i=0;i<=seg;i++)X.lineTo(-w/2+w*i/seg,pathY(i,-h/2)-topHot*10);for(let i=seg;i>=0;i--)X.lineTo(-w/2+w*i/seg,pathY(i,-h/2+th));X.closePath();X.fillStyle=`rgba(255,${120-60*topHot},${80-60*topHot},${.95*topHot})`;X.fill();}
 X.restore();}
S.hot0=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,3,.5);ground(1500);
 carFront(W/2,1500,1.15,{ice:1});
 const p=eo(prog(t,d*.25,d*.6));kettle(lerp(1000,800,p),lerp(620,720,p),1,p,t);
 if(p>.5){X.fillStyle='rgba(255,170,120,.85)';for(let i=0;i<14;i++){const ph=(t*1.5+i/14)%1;circ(lerp(910,640,ph)+Math.sin(i)*14,lerp(690,1010,ph),8);X.fill();}}
 const a=popA(t,d*.7);if(a>0){X.save();X.translate(230,700);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
S.hot1=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,40,4,.6);ground(1560);
 carFront(W/2,1560,1.05,{ice:1});
 const v=eo(prog(t,.1,d*.8));thermo(890,800,.15,'#6bb8ff');
 const a=popA(t,MARK.zece??d*.4);if(a>0){X.save();X.translate(W/2,640);X.scale(a,a);label('−10°C',0,0,90,1,'#2f5d8a',P.white);X.restore();}
};
S.hot2=(t,d)=>{bgGrad('#101823','#0c1218');
 const heat=eo(prog(t,(MARK.fierbinte??.3),(MARK.fierbinte??.3)+1.2));
 slab(W/2,1100,860,340,heat,0,t);
 // water drops falling on top
 if(t<d*.7)for(let i=0;i<10;i++){const ph=(t*1.4+i/10)%1;X.fillStyle='rgba(255,150,100,.9)';circ(160+i*84,lerp(640,960,ph),9);X.fill();}
 popLabel('SE DILATĂ',W/2,800,MARK.dilata??d*.45,44,P.red,P.white,t);
 if(heat>.5){for(let s of[-1,1]){arrow(W/2+s*200,940,W/2+s*400,940,P.red,9);}}
 popLabel('RESTUL: RECE',W/2,1340,MARK.rece??d*.8,44,'#2f5d8a',P.white,t);
 label('STICLĂ',W/2,1160,40,1,'rgba(0,0,0,.35)',P.white);
};
S.hot3=(t,d)=>{bgGrad('#101823','#0c1218');
 const b=Math.sin(t*14)*6*eo(prog(t,0,.6))+eo(prog(t,0,d*.6))*60;
 slab(W/2,1100,860,340,1,b,t);
 // tension arrows (opposing)
 const pa=popA(t,.2);if(pa>0){X.save();X.globalAlpha=cl(pa);arrow(W/2-80,900,W/2-330,900,P.red,10);arrow(W/2+80,900,W/2+330,900,P.red,10);arrow(W/2-330,1290,W/2-80,1290,'#6bb8ff',10);arrow(W/2+330,1290,W/2+80,1290,'#6bb8ff',10);X.restore();}
 popLabel('TENSIUNE',W/2,1500,MARK.tensiune??d*.4,60,P.red,P.white,t);
};
S.hot4=(t,d)=>{bgGrad('#1b2a3d','#101823');ground(1560);
 const cx=W/2+120,cy=1560-1.05*420;
 const cr=eo(prog(t,MARK.fisura??d*.55,(MARK.fisura??d*.55)+1.2));
 carFront(W/2,1560,1.05,{ice:0});
 // chip marker
 const ca=popA(t,MARK.ciupitura??d*.2);if(ca>0){X.fillStyle='#fff';circ(cx,cy,9*ca);X.fill();X.strokeStyle=P.yel;X.lineWidth=6;circ(cx,cy,40*ca);X.stroke();}
 X.save();X.beginPath();X.moveTo(W/2-1.05*300,1560-1.05*270);X.lineTo(W/2-1.05*232,1560-1.05*535);X.lineTo(W/2+1.05*232,1560-1.05*535);X.lineTo(W/2+1.05*300,1560-1.05*270);X.closePath();X.clip();
 crackLines(cx,cy,260,cr,11,6);X.restore();
 popLabel('CIUPITURĂ',cx,cy-150,MARK.ciupitura??d*.2,40,P.yel,P.ink,t);
 popLabel('FISURĂ',W/2,1700,MARK.fisura??d*.55,56,P.red,P.white,t);
};
S.hot5=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,8,.5);ground(1560);
 const wet=eo(prog(t,0,d*.3)),re=eo(prog(t,MARK.ingheata??d*.55,(MARK.ingheata??d*.55)+1.4));
 carFront(W/2,1560,1.05,{ice:re*1,after:()=>{if(wet>0&&re<1){X.fillStyle=`rgba(140,200,235,${.5*wet*(1-re)})`;X.fillRect(-320,-580,640,320);}
   if(re>0){X.fillStyle=`rgba(255,255,255,${.35*re})`;X.fillRect(-320,-580,640,320);}}});
 // seconds counter
 const s=Math.min(10,Math.floor(prog(t,0,MARK.ingheata??d*.55)*10));bigText(s+' sec',W/2,640,80,'#fff',.1,t);
 popLabel('ÎNGHEAȚĂ LA LOC',W/2,1700,MARK.ingheata??d*.55,50,'#2f5d8a',P.white,t);
 popCross(880,820,60,(MARK.rau??d*.85),t);
};
S.hot6=(t,d)=>{bgGrad('#121a22','#0c1116');
 const on=t>(MARK.aerul??d*.3);
 climatePanel(W/2,700,1.05,{ac:false,defrost:on,recirc:false,temp:on?.85:.3});
 const melt=eo(prog(t,MARK.aerul??d*.3,d));
 carFront(W/2,1700,.95,{ice:1,inside:()=>{},after:()=>{X.fillStyle='#5d7a96';const h=320*melt;X.fillRect(-320,-260-h,640,h);
  // warm air waves from bottom
  if(on){X.strokeStyle='rgba(255,170,120,.7)';X.lineWidth=6;for(let i=0;i<5;i++){const ph=(t*.8+i/5)%1;X.beginPath();for(let k=0;k<=20;k++){const xx=-280+k*28;X.lineTo(xx,-280-ph*260+Math.sin(k*.8+t*4)*8);}X.stroke();}}}});
 popLabel('TREPTAT',W/2,1000,MARK.treptat??d*.7,52,P.acc,P.ink,t);
};
S.hot7=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,25,9,.5);ground(1560);
 const s1=prog(t,MARK.spray??.2,(MARK.spray??.2)+1),s2=eo(prog(t,MARK.racleta??d*.5,d));
 carFront(W/2,1560,1.05,{ice:1-s2*.95,after:()=>{if(s1>0&&s1<1)sprayMist(330,-430,Math.PI*.95,t,300);}});
 if(t<(MARK.racleta??d*.5)+.2){sprayCan(880,920,1,'#2f6fb5','DEZGHEȚ',-.5);}
 else{const sx=lerp(300,780,(Math.sin(t*3)+1)/2),sy=lerp(1060,1190,s2);scraper(sx,sy,1.2,0);}
 popLabel('SPRAY',300,700,MARK.spray??.2,42,P.acc,P.ink,t);
 popLabel('RACLETĂ DE PLASTIC',W/2,1700,MARK.racleta??d*.5,46,P.acc,P.ink,t);
 popCheck(900,640,55,d*.85,t);
};
nextCard('ȘTERGĂTOARE\nPE GHEAȚĂ?',(t)=>{X.save();X.scale(.55,.55);X.strokeStyle='#111';X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(-160,90);X.lineTo(150,-60);X.stroke();X.fillStyle=ICE;rr(-200,40,400,90,20);X.fill();X.restore();});
