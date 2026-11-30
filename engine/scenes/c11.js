// CLIP 11 — lichid de parbriz -20
function molecules(x,y,w,h,alc,t,seed=4){const R=rnd(seed);for(let i=0;i<40;i++){const isA=R()<alc;const px=x+R()*w+Math.sin(t*2+i)*8,py=y+R()*h+Math.cos(t*2+i)*8;circ(px,py,isA?16:12);X.fillStyle=isA?'#ff6fae':'#5aa9ff';X.fill();}}
S.lq0=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,40,3,.5);
 bottle(360,1150,1.3,{col:'#ff6fae',level:.8,flake:true,tag:'?',tagSize:90});
 thermo(800,1100,.1,'#6bb8ff');bigText('−20°C',800,780,70,'#fff',.4,t);
};
S.lq1=(t,d)=>{bgGrad('#1b2a3d','#101823');
 bottle(W/2,1150,1.4,{col:'#5aa9ff',level:.8,flake:true});
 // big snowflake highlighted then crossed
 popCross(W/2,980,70,MARK.fulgii??d*.5,t);
 popLabel('NU DOAR DESENUL',W/2,1650,MARK.fulgii??d*.5,46,P.red,P.white,t);
};
S.lq2=(t,d)=>{bgGrad('#1b2a3d','#101823');
 bottle(320,1150,1.1,{col:'#5aa9ff',level:.8,tag:'−20°C',tagSize:52});bottle(760,1150,1.1,{col:'#ff6fae',level:.8,tag:'−30°C',tagSize:52});
 const a=popA(t,MARK.cifra??d*.3);if(a>0){X.save();X.lineWidth=10;X.strokeStyle=P.acc;X.globalAlpha=cl(a);rr(205,1060,230,190,24);X.stroke();rr(645,1060,230,190,24);X.stroke();X.restore();}
 popLabel('UITĂ-TE LA CIFRĂ',W/2,700,MARK.cifra??d*.3,50,P.acc,P.ink,t);
};
S.lq3=(t,d)=>{bgGrad('#1b2a3d','#101823');
 // temperature scale with liquid/frozen split
 const T=lerp(0,-25,eo(prog(t,0,d*.6)));const y0=650,y1=1650;const yy=v=>lerp(y0,y1,(-v)/30);
 X.fillStyle='#24384c';rr(160,y0,120,y1-y0,30);X.fill();X.fillStyle='#5aa9ff';rr(160,yy(T),120,y1-yy(T),30);X.fill();
 for(let v=0;v>=-30;v-=10){txt(v+'°',360,yy(v),40,'#fff','left',800);X.fillStyle='#fff';X.fillRect(285,yy(v)-2,40,4);}
 X.strokeStyle=P.acc;X.lineWidth=6;X.setLineDash([16,12]);X.beginPath();X.moveTo(140,yy(-20));X.lineTo(980,yy(-20));X.stroke();X.setLineDash([]);
 bottle(760,1050,.9,{col:'#5aa9ff',level:.8,frozen:T<-20?cl((-T-20)/5):0,tag:'−20°C',tagSize:50});
 popLabel(T<-20?'ÎNGHEAȚĂ':'RĂMÂNE LICHID',760,1500,.3,44,T<-20?'#2f5d8a':P.acc,T<-20?P.white:P.ink,t);
 popLabel('NEDILUAT',760,1640,MARK.asa??d*.75,44,P.yel,P.ink,t);
};
S.lq4=(t,d)=>{bgGrad('#141c26','#0d1218');
 rr(160,700,760,760,60);X.fillStyle='rgba(235,242,248,.12)';X.fill();X.save();rr(160,700,760,760,60);X.clip();molecules(180,720,720,720,.45,t);X.restore();
 popLabel('ALCOOL',300,1580,MARK.alcool??d*.3,46,'#ff6fae',P.ink,t);popLabel('APĂ',780,1580,MARK.apa??d*.6,46,'#5aa9ff',P.ink,t);
};
S.lq5=(t,d)=>{bgGrad('#141c26','#0d1218');
 [[100,.15,'PUȚIN ALCOOL','−5°C'],[570,.65,'MULT ALCOOL','−30°C']].forEach(([x,al,l,tv],k)=>{rr(x,760,410,600,40);X.fillStyle='rgba(235,242,248,.12)';X.fill();X.save();rr(x,760,410,600,40);X.clip();molecules(x+10,770,390,580,al,t,7+k);X.restore();
  label(l,x+205,700,34,1,'#24384c',P.white);popLabel('ÎNGHEAȚĂ LA '+tv,x+205,1450,MARK.greu??d*.5,34,k?P.acc:P.red,k?P.ink:P.white,t);});
};
S.lq6=(t,d)=>{bgGrad('#1b2a3d','#101823');
 // reservoir with leftover summer fluid, pouring winter
 const p=eo(prog(t,MARK.torni??d*.2,d*.9));
 X.save();X.translate(W/2,1250);rr(-260,-260,520,520,50);X.fillStyle='rgba(235,242,248,.2)';X.fill();X.save();rr(-260,-260,520,520,50);X.clip();
 X.fillStyle='#7ad3ff';X.fillRect(-260,60,520,300);X.fillStyle='#ff6fae';X.fillRect(-260,60-p*200,520,p*200);X.restore();X.lineWidth=8;X.strokeStyle='rgba(255,255,255,.6)';rr(-260,-260,520,520,50);X.stroke();X.restore();
 X.save();X.translate(760,800);X.rotate(-.9*cl(p*4));bottle(0,0,.6,{col:'#ff6fae',level:.7,tag:'IARNĂ',tagSize:46});X.restore();
 if(p>0&&p<1){X.fillStyle='#ff6fae';for(let i=0;i<8;i++){const ph=(t*1.6+i/8)%1;circ(lerp(640,560,ph),lerp(860,1100,ph),9);X.fill();}}
 popLabel('RĂMAS DE VARĂ',W/2,1580,MARK.vara??d*.5,44,'#5aa9ff',P.ink,t);
};
S.lq7=(t,d)=>{bgGrad('#1b2a3d','#101823');snowfall(t,30,6,.5);
 const fr=eo(prog(t,MARK.ingheata??d*.4,(MARK.ingheata??d*.4)+1.2));
 bottle(330,1150,1,{col:'#ff6fae',level:.8,tag:'−20°C',tagSize:50});txt('PE BIDON',330,1450,36,'#fff','center',900);
 bottle(760,1150,1,{col:'#b9a3d9',level:.8,frozen:fr,tag:'−7°C',tagSize:50,tagCol:P.red});txt('ÎN REZERVOR',760,1450,36,'#fff','center',900);
 popLabel('ÎNGHEAȚĂ MAI DEVREME',W/2,1620,MARK.ingheata??d*.4,44,P.red,P.white,t);
 popLabel('APROAPE NUMAI APĂ',W/2,700,MARK.apa7??d*.15,44,'#5aa9ff',P.ink,t);
};
S.lq8=(t,d)=>{bgGrad('#1b2a3d','#101823');
 const p=eo(prog(t,.2,d*.9));
 X.save();X.translate(W/2,1150);rr(-260,-260,520,520,50);X.fillStyle='rgba(235,242,248,.2)';X.fill();X.save();rr(-260,-260,520,520,50);X.clip();X.fillStyle='#7ad3ff';X.fillRect(-260,60+p*200,520,300);X.restore();X.lineWidth=8;X.strokeStyle='rgba(255,255,255,.6)';rr(-260,-260,520,520,50);X.stroke();X.restore();
 // spray out to windshield
 if(p<1)sprayMist(540,840,-Math.PI/2,t,220,'rgba(150,220,255,');
 popLabel('GOLEȘTE ÎNTÂI VARA',W/2,1580,MARK.consuma??.2,46,P.acc,P.ink,t);popCheck(860,800,55,d*.85,t);
};
S.lq9=(t,d)=>{bgGrad('#141c26','#0d1218');
 bottle(260,1150,1,{col:'#ff6fae',level:.8,tag:'1:1',tagSize:60});
 // dilution table
 X.save();X.translate(700,1150);rr(-230,-330,460,660,30);X.fillStyle='#e9eef3';X.fill();txt('EXEMPLU DILUARE',0,-270,32,P.ink,'center',900);
 const rows=[['1 : 1','−20°C'],['1 : 2','−12°C'],['1 : 3','−7°C']];const hi=Math.min(2,Math.floor(prog(t,MARK.tabelul??d*.4,d)*3));
 rows.forEach((r,i)=>{const y=-150+i*140;if(i===0&&t>(MARK.tabelul??d*.4)){rr(-210,y-55,420,110,20);X.fillStyle=P.acc;X.fill();}txt(r[0],-100,y,46,P.ink,'center',900);txt(r[1],100,y,46,P.ink,'center',900);});X.restore();
 popLabel('CONCENTRAT',260,700,MARK.concentrat??.3,44,'#ff6fae',P.ink,t);
 popLabel('DUPĂ ETICHETĂ',W/2,1620,MARK.tabelul??d*.4,46,P.acc,P.ink,t);
};
nextCard('PROTEJEAZĂ-ȚI\nMAȘINA DE SARE',(t)=>{X.save();X.scale(.5,.5);X.fillStyle=P.grn;X.beginPath();X.moveTo(0,-110);X.lineTo(90,-75);X.quadraticCurveTo(90,40,0,110);X.quadraticCurveTo(-90,40,-90,-75);X.closePath();X.fill();X.restore();});
