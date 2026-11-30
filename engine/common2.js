// extra shared helpers for videos 3+
function snowOnCar(x,y,s,amt=1,seed=3){ // snow cap following roof/hood/trunk (car-local metres)
 if(amt<=0)return;X.save();X.translate(x,y);X.scale(s,s);
 const th=0.16*amt;
 const top=[[0.1,-0.95],[0.62,-1.0],[0.9,-1.25],[1.45,-1.44],[2.45,-1.42],[2.9,-1.2],[3.25,-0.98],[4.3,-0.86],[4.58,-0.78]];
 X.beginPath();X.moveTo(top[0][0],top[0][1]);top.forEach(([px,py])=>X.lineTo(px,py));
 const R=rnd(seed);for(let i=top.length-1;i>=0;i--){const [px,py]=top[i];X.lineTo(px,py-th*(.7+R()*.5)-(i>2&&i<6?th*.6:0));}
 X.closePath();X.fillStyle='#f4f8fc';X.fill();X.strokeStyle='#d4e1ec';X.lineWidth=.012;X.stroke();
 // drips on sides
 X.fillStyle='#f4f8fc';for(let i=0;i<9;i++){const px=0.3+i*0.5;X.beginPath();X.ellipse(px,-0.9+(i>2&&i<6?-0.35:0)*0,0.05,0.03*amt,0,0,7);}
 X.restore();
}
function hand(x,y,sc=1,rot=0,col='#f2c7a5'){X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);X.fillStyle='#2f3d52';rr(-40,10,80,140,20);X.fill();X.fillStyle=col;rr(-38,-40,76,64,28);X.fill();X.restore();}
// interior POV: windshield with outside scene, fog overlay, dashboard
function pov(t,fog,o={}){
 const wsTop=520,wsBot=1300;
 // outside
 X.save();X.beginPath();X.moveTo(140,wsTop);X.lineTo(940,wsTop);X.lineTo(1080,wsBot);X.lineTo(0,wsBot);X.closePath();X.clip();
 const g=X.createLinearGradient(0,wsTop,0,wsBot);g.addColorStop(0,o.sky||'#2d3d55');g.addColorStop(1,'#6b7f98');X.fillStyle=g;X.fillRect(0,wsTop,W,wsBot-wsTop);
 X.fillStyle='#dfe7ef';X.fillRect(0,1040,W,wsBot-1040);
 X.fillStyle='#4a525c';X.beginPath();X.moveTo(470,1040);X.lineTo(610,1040);X.lineTo(980,wsBot);X.lineTo(100,wsBot);X.fill();
 X.fillStyle='#fff';for(let i=0;i<5;i++){const f=((t*.8+i/5)%1);const y=lerp(1045,wsBot,f*f),w=lerp(4,26,f*f),h=lerp(6,60,f*f);X.fillRect(540-w/2,y,w,h);}
 // trees
 for(let i=0;i<4;i++){[180+i*40,900-i*40].forEach((x,k)=>{const sc=1-i*.2;X.fillStyle='#e9eef3';X.beginPath();X.moveTo(x,1040-120*sc);X.lineTo(x-40*sc,1040);X.lineTo(x+40*sc,1040);X.fill();});}
 if(o.snow!==false)snowfall(t,40,5,.6);
 // fog layer
 if(fog>0){X.fillStyle=`rgba(225,232,238,${.92*fog})`;X.fillRect(0,wsTop,W,wsBot-wsTop);
  const R=rnd(o.seed||12);for(let i=0;i<600;i++){const px=R()*W,py=wsTop+R()*(wsBot-wsTop);X.fillStyle=`rgba(255,255,255,${.6*fog})`;circ(px,py,1+R()*3.2*fog);X.fill();}}
 if(o.after)o.after();
 X.restore();
 // frame: roof, A pillars
 X.fillStyle='#14181d';X.fillRect(SL,ST,SWD,wsTop-ST);X.beginPath();X.moveTo(-500,wsTop);X.lineTo(140,wsTop);X.lineTo(0,wsBot);X.lineTo(-500,wsBot);X.fill();X.beginPath();X.moveTo(W+500,wsTop);X.lineTo(940,wsTop);X.lineTo(W,wsBot);X.lineTo(W+500,wsBot);X.fill();
 // mirror
 X.fillStyle='#22282f';X.fillRect(532,wsTop,16,60);rr(420,575,240,70,30);X.fill();
 // dashboard
 const gd=X.createLinearGradient(0,wsBot-40,0,H);gd.addColorStop(0,'#252b33');gd.addColorStop(1,'#101418');X.fillStyle=gd;X.beginPath();X.moveTo(-500,wsBot-30);X.lineTo(0,wsBot-30);X.quadraticCurveTo(W/2,wsBot-90,W,wsBot-30);X.lineTo(W+500,wsBot-30);X.lineTo(W+500,H+700);X.lineTo(-500,H+700);X.fill();
 // vents
 X.fillStyle='#0e1216';rr(150,wsBot-20,240,22,10);X.fill();rr(690,wsBot-20,240,22,10);X.fill();
 // steering wheel
 if(o.wheel!==false){X.strokeStyle='#0b0e11';X.lineWidth=46;circ(300,1720,300);X.stroke();X.fillStyle='#0b0e11';X.fillRect(270,1600,60,160);rr(200,1640,200,120,40);X.fill();}
}
function climatePanel(x,y,sc,st){ // st: {ac,defrost,recirc,temp(0..1),glow}
 X.save();X.translate(x,y);X.scale(sc,sc);
 rr(-360,-130,720,260,40);X.fillStyle='#161b21';X.fill();X.lineWidth=4;X.strokeStyle='#2c343e';X.stroke();
 const btn=(bx,on,draw,lab)=>{rr(bx-70,-60,140,120,24);X.fillStyle=on?'#0f2f2c':'#20262e';X.fill();X.lineWidth=5;X.strokeStyle=on?P.acc:'#39424d';X.stroke();X.save();X.strokeStyle=on?P.acc:'#8792a0';X.fillStyle=on?P.acc:'#8792a0';X.lineWidth=7;X.lineCap='round';X.lineJoin='round';draw(bx);X.restore();txt(lab,bx,95,26,on?P.acc:'#8792a0','center',800);};
 btn(-250,st.ac,bx=>{txt('A/C',bx,2,46,X.fillStyle,'center',900);},'AC');
 btn(-80,st.defrost,bx=>{X.beginPath();X.moveTo(bx-45,20);X.quadraticCurveTo(bx,-40,bx+45,20);X.closePath();X.stroke();for(let i=-1;i<=1;i++){X.beginPath();X.moveTo(bx+i*16,8);X.quadraticCurveTo(bx+i*16+8,-8,bx+i*16,-22);X.stroke();}},'PARBRIZ');
 btn(90,st.recirc,bx=>{X.beginPath();X.arc(bx,0,28,Math.PI*.2,Math.PI*1.75);X.stroke();X.beginPath();X.moveTo(bx+28*Math.cos(Math.PI*1.75)+10,28*Math.sin(Math.PI*1.75)-14);X.lineTo(bx+28*Math.cos(Math.PI*1.75),28*Math.sin(Math.PI*1.75));X.lineTo(bx+28*Math.cos(Math.PI*1.75)+16,28*Math.sin(Math.PI*1.75)+8);X.stroke();
   X.beginPath();X.moveTo(bx-50,30);X.lineTo(bx+50,30);X.stroke();},'RECIRC.');
 // temp knob
 const kx=260;circ(kx,0,70);X.fillStyle='#20262e';X.fill();const ang=lerp(-2.4,2.4,st.temp||0);const kc=st.temp>.5?P.red:'#6bb8ff';X.lineWidth=10;X.strokeStyle=kc;X.beginPath();X.arc(kx,0,70,-Math.PI/2-2.4,-Math.PI/2+ang);X.stroke();X.strokeStyle='#fff';X.lineWidth=8;X.beginPath();X.moveTo(kx,0);X.lineTo(kx+Math.sin(ang)*50,-Math.cos(ang)*50);X.stroke();txt('TEMP',kx,95,26,'#8792a0','center',800);
 X.restore();
}
function slash(x,y,r,a=1){X.save();X.globalAlpha*=a;X.strokeStyle=P.red;X.lineWidth=12;X.lineCap='round';circ(x,y,r);X.stroke();X.beginPath();X.moveTo(x-r*.7,y+r*.7);X.lineTo(x+r*.7,y-r*.7);X.stroke();X.restore();}
