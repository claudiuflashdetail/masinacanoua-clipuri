// CLIP 11 — lichid de parbriz -20
function molecules(x,y,w,h,alc,t,seed=4){const R=rnd(seed);for(let i=0;i<40;i++){const isA=R()<alc;const px=x+R()*w+Math.sin(t*2+i)*8,py=y+R()*h+Math.cos(t*2+i)*8;circ(px,py,isA?16:12);X.fillStyle=isA?'#ff6fae':'#5aa9ff';X.fill();}}

function shelf(t){bgGrad('#2b3442','#1a212b');X.fillStyle='#e9eef3';X.fillRect(SL,ST,SWD,520-ST);X.fillStyle='#ffd34d';X.fillRect(SL,500,SWD,26);
 [1180,1560].forEach(y=>{X.fillStyle='#8f9aa6';X.fillRect(SL,y,SWD,24);X.fillStyle='#5b6672';X.fillRect(SL,y+24,SWD,12);});}
function engineBay(t){bgGrad('#1b2a3d','#101823');
 X.fillStyle='#2c5280';X.beginPath();X.moveTo(SL,700);X.lineTo(SR,700);X.lineTo(SR,600);X.lineTo(SL,600);X.fill();
 X.fillStyle='#1d232b';rr(40,640,1000,1000,40);X.fill();X.fillStyle='#2a3038';rr(220,820,520,420,30);X.fill();X.fillStyle='#3a434e';for(let i=0;i<4;i++){rr(260+i*120,860,80,120,14);X.fill();}
 X.fillStyle='#14171b';rr(760,860,240,180,20);X.fill();txt('+  −',880,950,40,'#8f9aa6','center',900);
 X.fillStyle='#2c5280';X.fillRect(SL,1640,SWD,SB-1640);}
function reservoir(x,y,sc,lv,col,o={}){X.save();X.translate(x,y);X.scale(sc,sc);rr(-160,-200,320,400,40);X.fillStyle='rgba(235,242,248,.25)';X.fill();X.save();rr(-160,-200,320,400,40);X.clip();
 if(o.layers){let yy=200;o.layers.forEach(([h,cc])=>{X.fillStyle=cc;X.fillRect(-160,yy-h*400,320,h*400);yy-=h*400;});}else{X.fillStyle=col;X.fillRect(-160,200-lv*400,320,lv*400);}
 if(o.frozen){X.fillStyle=`rgba(230,245,252,${o.frozen})`;X.fillRect(-160,-200,320,400);}X.restore();X.lineWidth=8;X.strokeStyle='rgba(255,255,255,.6)';rr(-160,-200,320,400,40);X.stroke();
 X.fillStyle='#2f6fb5';rr(-60,-260,120,70,20);X.fill();X.strokeStyle='#fff';X.lineWidth=6;X.beginPath();X.moveTo(-30,-210);X.quadraticCurveTo(0,-245,30,-210);X.stroke();X.restore();}

function washerSpray(x0,y0,s,t,freeze){const nx=x0+3.62*s,ny=y0-0.93*s;for(let i=0;i<26;i++){const ph=(t*2.2+i/26)%1;const px=nx-ph*0.55*s,py=ny-Math.sin(ph*Math.PI)*0.28*s-ph*0.12*s;
 X.fillStyle=freeze&&ph>.6?'rgba(235,246,252,.95)':'rgba(150,215,250,.85)';circ(px,py,4+ph*3);X.fill();}}
function roadSign(x,y,txtv,t){X.fillStyle='#3d4650';X.fillRect(x-8,y,16,320);X.save();X.translate(x,y);rr(-110,-70,220,120,16);X.fillStyle='#10161d';X.fill();X.lineWidth=5;X.strokeStyle='#6bb8ff';X.stroke();txt(txtv,0,-10,58,'#9fd8ff','center',900);X.restore();}
S.lq0=(t,d)=>{roadScene(t,{speed:1200,dawn:.1,slush:true,road:'#3f4650'});
 roadSign(860-(t*300%1600),1180,'−20°',t);
 X.save();X.translate(540,1500);X.scale(1.45,1.45);X.translate(-540,-1500);
 const s=232,x0=-140,y0=1700;drivingCar(x0,y0,s,t,{dirt:.7,spray:1.2,sprayCol:'rgba(150,140,125,'});
 const fr=eo(prog(t,d*.35,d*.8));if(t>d*.2)washerSpray(x0,y0,s,t,fr>.3);
 // windshield icing
 X.save();X.translate(x0,y0);X.scale(s,s);X.fillStyle=`rgba(230,244,252,${.9*fr})`;X.beginPath();X.moveTo(3.2,-1.0);X.lineTo(3.35,-0.98);X.lineTo(2.62,-1.36);X.lineTo(2.45,-1.36);X.closePath();X.fill();X.restore();
 X.restore();
 const a=popA(t,d*.7);if(a>0){X.save();X.translate(200,640);X.scale(a,a);circ(0,0,80);X.fillStyle=P.acc;X.fill();txt('?',0,6,110,P.ink,'center',900);X.restore();}
};
S.lq1=(t,d)=>{shelf(t);[160,400,680,920].forEach((x,i)=>{bottle(x,1000,.62,{col:['#5aa9ff','#ff6fae','#7ad3ff','#b9a3d9'][i],level:.85,flake:true});});
 bottle(W/2,1460,.6,{col:'#5aa9ff',level:.85,flake:true});bottle(240,1460,.6,{col:'#ff6fae',level:.85,flake:true});bottle(840,1460,.6,{col:'#7ad3ff',level:.85,flake:true});
 popCross(W/2,1385,45,MARK.fulgii??d*.5,t);popLabel('NU DOAR DESENUL',W/2,640,MARK.fulgii??d*.5,46,P.red,P.white,t);};
S.lq2=(t,d)=>{shelf(t);[[200,'#5aa9ff','−5°C'],[540,'#7ad3ff','−20°C'],[880,'#ff6fae','−30°C']].forEach(([x,col,tag],i)=>{bottle(x,1000,.72,{col,level:.85,tag,tagSize:42});});
 const a=popA(t,MARK.cifra??d*.3);if(a>0){X.save();X.lineWidth=9;X.strokeStyle=P.acc;X.globalAlpha=cl(a);rr(460,930,160,130,20);X.stroke();rr(800,930,160,130,20);X.stroke();X.restore();}
 popLabel('UITĂ-TE LA CIFRĂ',W/2,640,MARK.cifra??d*.3,50,P.acc,P.ink,t);};
S.lq3=(t,d)=>{nightSky(1400);apartmentBlock(-200,1400,480,720,5,t,true);apartmentBlock(700,1400,480,760,9,t,true);snowGround(1400);bigFlakes(t,25,3);X.save();X.globalAlpha=.9;carD(-700,1760,232,{snow:1});X.restore();
 // temperature scale with liquid/frozen split
 const T=lerp(0,-25,eo(prog(t,0,d*.6)));const y0=650,y1=1650;const yy=v=>lerp(y0,y1,(-v)/30);
 X.fillStyle='#24384c';rr(160,y0,120,y1-y0,30);X.fill();X.fillStyle='#5aa9ff';rr(160,yy(T),120,y1-yy(T),30);X.fill();
 for(let v=0;v>=-30;v-=10){txt(v+'°',360,yy(v),40,'#fff','left',800);X.fillStyle='#fff';X.fillRect(285,yy(v)-2,40,4);}
 X.strokeStyle=P.acc;X.lineWidth=6;X.setLineDash([16,12]);X.beginPath();X.moveTo(140,yy(-20));X.lineTo(980,yy(-20));X.stroke();X.setLineDash([]);
 bottle(760,1050,.9,{col:'#5aa9ff',level:.8,frozen:T<-20?cl((-T-20)/5):0,tag:'−20°C',tagSize:50});
 popLabel(T<-20?'ÎNGHEAȚĂ':'RĂMÂNE LICHID',760,1500,.3,44,T<-20?'#2f5d8a':P.acc,T<-20?P.white:P.ink,t);
 popLabel('NEDILUAT',760,1640,MARK.asa??d*.75,44,P.yel,P.ink,t);
};
S.lq4=(t,d)=>{garage(t);bottle(W/2,1150,1.9,{col:'rgba(90,169,255,.25)',level:.85});X.save();X.beginPath();X.rect(300,800,480,700);X.clip();molecules(300,820,480,680,.45,t);X.restore();
 popLabel('ALCOOL',300,1580,MARK.alcool??d*.3,46,'#ff6fae',P.ink,t);popLabel('APĂ',780,1580,MARK.apa??d*.6,46,'#5aa9ff',P.ink,t);
};
S.lq5=(t,d)=>{bgGrad('#1b2a3d','#101823');X.fillStyle='#e9eef3';rr(60,620,960,1100,40);X.fill();X.fillStyle='#cfe6f5';rr(100,660,880,1020,30);X.fill();X.save();X.globalAlpha=.5;X.drawImage(FROST,100,660,880,1020);X.restore();txt('CONGELATOR −20°C',W/2,1640,36,'#2f5d8a','center',900);
 [[100,.15,'PUȚIN ALCOOL','−5°C'],[570,.65,'MULT ALCOOL','−30°C']].forEach(([x,al,l,tv],k)=>{rr(x,760,410,600,40);X.fillStyle='rgba(30,50,70,.55)';X.fill();X.lineWidth=8;X.strokeStyle='#ffffff';X.stroke();X.save();rr(x,760,410,600,40);X.clip();molecules(x+10,770,390,580,al,t,7+k);X.restore();
  label(l,x+205,700,34,1,'#24384c',P.white);popLabel('ÎNGHEAȚĂ LA '+tv,x+205,1450,MARK.greu??d*.5,34,k?P.acc:P.red,k?P.ink:P.white,t);});
};
S.lq6=(t,d)=>{engineBay(t);const p=eo(prog(t,MARK.torni??d*.2,d*.9));
 reservoir(820,1300,.8,0,'',{layers:[[.3,'#7ad3ff'],[p*.5,'#ff6fae']]});
 X.save();X.translate(820,820);X.rotate(-1.9*cl(p*4));bottle(0,0,.5,{col:'#ff6fae',level:.7,tag:'IARNĂ',tagSize:46});X.restore();
 if(p>0&&p<1){X.fillStyle='#ff6fae';for(let i=0;i<8;i++){const ph=(t*1.6+i/8)%1;circ(lerp(700,790,ph),lerp(860,1080,ph),9);X.fill();}}
 popLabel('RĂMAS DE VARĂ',820,1640,MARK.vara??d*.5,42,'#5aa9ff',P.ink,t);popLabel('PESTE',380,640,MARK.torni??d*.2,46,'#24384c',P.white,t);};
S.lq7=(t,d)=>{engineBay(t);const fr=eo(prog(t,MARK.ingheata??d*.4,(MARK.ingheata??d*.4)+1.2));
 reservoir(820,1300,.8,0,'',{layers:[[.8,'#b9a3d9']],frozen:fr});
 // hose up to the nozzles, freezing segment by segment
 X.lineCap='round';X.strokeStyle='#1b1f24';X.lineWidth=26;X.beginPath();X.moveTo(820,1090);X.quadraticCurveTo(820,700,520,660);X.lineTo(180,660);X.stroke();
 X.strokeStyle=`rgba(${lerp(185,235,fr)},${lerp(160,246,fr)},${lerp(220,252,fr)},.95)`;X.lineWidth=12;X.beginPath();X.moveTo(820,1090);X.quadraticCurveTo(820,700,520,660);X.lineTo(180,660);X.stroke();
 [[300,660],[520,660]].forEach(([x,y])=>{X.fillStyle='#2a3038';rr(x-26,y-40,52,40,8);X.fill();if(fr>.6){X.fillStyle='#e6f4fc';circ(x,y-44,14);X.fill();}});
 popLabel('APROAPE NUMAI APĂ',W/2,560,MARK.apa7??d*.15,42,'#5aa9ff',P.ink,t);
 popLabel('ÎNGHEAȚĂ MAI DEVREME',W/2,1700,MARK.ingheata??d*.4,46,P.red,P.white,t);
};
S.lq8=(t,d)=>{roadScene(t,{speed:900,dawn:.6,salt:false});const p=eo(prog(t,.2,d*.9));
 X.save();X.translate(540,1500);X.scale(1.4,1.4);X.translate(-540,-1500);const s=232,x0=-120,y0=1700;drivingCar(x0,y0,s,t,{spray:.4});washerSpray(x0,y0,s,t,false);X.restore();
 X.save();X.translate(820,760);X.scale(.55,.55);reservoir(0,0,1,0,'',{layers:[[.75*(1-p)+.03,'#7ad3ff']]});X.restore();
 popLabel('CONSUMĂ ÎNTÂI LICHIDUL DE VARĂ',W/2,1040,MARK.consuma??.2,42,P.acc,P.ink,t);popCheck(640,640,50,d*.85,t);
};
S.lq9=(t,d)=>{garage(t);
 bottle(260,1150,1,{col:'#ff6fae',level:.8,tag:'1:1',tagSize:60});
 // dilution table
 X.save();X.translate(700,1150);rr(-230,-330,460,660,30);X.fillStyle='#e9eef3';X.fill();txt('EXEMPLU DILUARE',0,-270,32,P.ink,'center',900);
 const rows=[['1 : 1','−20°C'],['1 : 2','−12°C'],['1 : 3','−7°C']];const hi=Math.min(2,Math.floor(prog(t,MARK.tabelul??d*.4,d)*3));
 rows.forEach((r,i)=>{const y=-150+i*140;if(i===0&&t>(MARK.tabelul??d*.4)){rr(-210,y-55,420,110,20);X.fillStyle=P.acc;X.fill();}txt(r[0],-100,y,46,P.ink,'center',900);txt(r[1],100,y,46,P.ink,'center',900);});X.restore();
 popLabel('CONCENTRAT',260,700,MARK.concentrat??.3,44,'#ff6fae',P.ink,t);
 popLabel('DUPĂ ETICHETĂ',W/2,1620,MARK.tabelul??d*.4,46,P.acc,P.ink,t);
};
nextCard('PROTEJEAZĂ-ȚI\nMAȘINA DE SARE',(t)=>{X.save();X.scale(.5,.5);X.fillStyle=P.grn;X.beginPath();X.moveTo(0,-110);X.lineTo(90,-75);X.quadraticCurveTo(90,40,0,110);X.quadraticCurveTo(-90,40,-90,-75);X.closePath();X.fill();X.restore();});
