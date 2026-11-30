
const C=document.getElementById('c'),X=C.getContext('2d');
const W=1080,H=1920;
// ---------- data injected ----------
let SCENES=window.SCENES||[];   // [{id,t0,t1}]
let CAPS=window.CAPS||[];       // [{t0,t1,words:[{w,hl}]}]
let MARK=window.MARK||{};       // named word times
// ---------- palette ----------
const P={bg:'#11161d',bg2:'#1a212b',ink:'#0b0f14',acc:'#2fe3cf',accD:'#13a596',red:'#ff4d5a',grn:'#3ddc84',
 rust:'#b5541c',rust2:'#d9782d',rust3:'#7a3410',snow:'#eef3f8',ice:'#bfe6f5',road:'#3b424c',car:'#d8dde4',car2:'#9aa5b1',
 white:'#ffffff',salt:'#f4f6f8',paint:'#2f6fb5',paintL:'#5d97d6',yel:'#ffcc33'};
const FONT='"Montserrat","Poppins",sans-serif';
// ---------- helpers ----------
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const eo=t=>1-Math.pow(1-cl(t),3);
const eio=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const back=t=>{t=cl(t);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
const prog=(t,a,b)=>cl((t-a)/(b-a));
function rnd(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return()=>(s=s*16807%2147483647)/2147483647;}
function rr(x,y,w,h,r){X.beginPath();X.moveTo(x+r,y);X.arcTo(x+w,y,x+w,y+h,r);X.arcTo(x+w,y+h,x,y+h,r);X.arcTo(x,y+h,x,y,r);X.arcTo(x,y,x+w,y,r);X.closePath();}
function circ(x,y,r){X.beginPath();X.arc(x,y,r,0,Math.PI*2);}
function txt(s,x,y,size,col,align='center',weight=800,base='middle'){X.font=`${weight} ${size}px ${FONT}`;X.fillStyle=col;X.textAlign=align;X.textBaseline=base;X.fillText(s,x,y);}
function pill(s,x,y,size,bg,fg,padx=26,pady=14,r=18){X.font=`800 ${size}px ${FONT}`;const w=X.measureText(s).width+padx*2,h=size+pady*2;rr(x-w/2,y-h/2,w,h,r);X.fillStyle=bg;X.fill();txt(s,x,y+2,size,fg);return w;}
function label(s,x,y,size=40,a=1,bg=P.ink,fg=P.white,border=null){X.save();X.globalAlpha*=a;X.font=`800 ${size}px ${FONT}`;const w=X.measureText(s).width+44,h=size+26;rr(x-w/2,y-h/2,w,h,h/2);X.fillStyle=bg;X.fill();if(border){X.lineWidth=4;X.strokeStyle=border;X.stroke();}txt(s,x,y+2,size,fg);X.restore();}
function popA(t,at,d=.35){return back(prog(t,at,at+d));}
function check(x,y,r,a=1,col=P.grn){X.save();X.globalAlpha*=a;circ(x,y,r);X.fillStyle=col;X.fill();X.strokeStyle='#fff';X.lineWidth=r*.2;X.lineCap='round';X.lineJoin='round';X.beginPath();X.moveTo(x-r*.42,y+r*.02);X.lineTo(x-r*.1,y+r*.33);X.lineTo(x+r*.45,y-r*.3);X.stroke();X.restore();}
function cross(x,y,r,a=1){X.save();X.globalAlpha*=a;circ(x,y,r);X.fillStyle=P.red;X.fill();X.strokeStyle='#fff';X.lineWidth=r*.2;X.lineCap='round';X.beginPath();X.moveTo(x-r*.35,y-r*.35);X.lineTo(x+r*.35,y+r*.35);X.moveTo(x+r*.35,y-r*.35);X.lineTo(x-r*.35,y+r*.35);X.stroke();X.restore();}
function bgGrad(a,b){const y0=(typeof ST!=='undefined')?ST:0,y1=(typeof SB!=='undefined')?SB:H,x0=(typeof SL!=='undefined')?SL:0,x1=(typeof SR!=='undefined')?SR:W;const g=X.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);X.fillStyle=g;X.fillRect(x0,y0,x1-x0,y1-y0);}
function vignette(){const g=X.createRadialGradient(W/2,H*.5,H*.3,W/2,H*.5,H*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.45)');X.fillStyle=g;X.fillRect(0,0,W,H);}
function snowfall(t,n=70,seed=7,alpha=.8){const R=rnd(seed);n=Math.round(n*1.6);X.save();X.fillStyle='#fff';for(let i=0;i<n;i++){const x0=SL+R()*SWD,sp=60+R()*120,r=2+R()*5,ph=R()*SHT;const y=ST+(ph+t*sp)%(SHT+40)-20;const x=x0+Math.sin(t*1.3+i)*18;X.globalAlpha=alpha*(.4+.6*R());circ(x,y,r);X.fill();}X.restore();}

// ---------- car (side view, realistic proportions) ----------
// s = px per metre; (x,y) = rear-bottom ground contact origin; faces right
function car(x,y,s,o={}){
 const col=o.col||P.car,dark=o.dark||'#7f8a96',spin=o.spin||0,dirt=o.dirt||0;
 X.save();X.translate(x,y);X.scale(s,s);
 const wr=.33,w1=.85,w2=3.55;
 // shadow
 X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(2.3,0.02,2.5,.07,0,0,7);X.fill();
 // body
 X.beginPath();X.moveTo(0.02,-0.36);X.lineTo(0.0,-0.62);X.quadraticCurveTo(0.02,-0.92,0.12,-0.96);X.lineTo(0.62,-1.0);
 X.quadraticCurveTo(1.05,-1.40,1.45,-1.44);X.lineTo(2.45,-1.42);X.quadraticCurveTo(2.75,-1.38,3.25,-0.98);
 X.lineTo(4.30,-0.86);X.quadraticCurveTo(4.62,-0.80,4.64,-0.60);X.lineTo(4.62,-0.40);X.quadraticCurveTo(4.6,-0.32,4.5,-0.30);
 X.lineTo(w2+.46,-0.30);X.arc(w2,-wr,.43,-0.08,Math.PI+0.08,true);X.lineTo(w1+.46,-0.30);X.arc(w1,-wr,.43,-0.08,Math.PI+0.08,true);X.lineTo(0.12,-0.30);X.closePath();
 const g=X.createLinearGradient(0,-1.45,0,-0.3);g.addColorStop(0,col);g.addColorStop(.55,col);g.addColorStop(1,dark);X.fillStyle=g;X.fill();
 // dirt/salt crust on lower body
 if(dirt>0){X.save();X.clip();const gd=X.createLinearGradient(0,-0.75,0,-0.3);gd.addColorStop(0,'rgba(200,190,170,0)');gd.addColorStop(1,`rgba(205,198,182,${.9*dirt})`);X.fillStyle=gd;X.fillRect(-1,-0.8,7,0.6);
  const R=rnd(11);X.fillStyle=`rgba(235,232,222,${.85*dirt})`;for(let i=0;i<140;i++){const px=R()*4.6,py=-0.3-Math.pow(R(),2)*0.42;circ(px,py,0.006+R()*0.012);X.fill();}X.restore();}
 // windows
 X.beginPath();X.moveTo(0.78,-0.99);X.quadraticCurveTo(1.12,-1.33,1.48,-1.36);X.lineTo(2.40,-1.35);X.quadraticCurveTo(2.62,-1.32,3.05,-0.99);X.closePath();
 const gw=X.createLinearGradient(0,-1.36,0,-0.99);gw.addColorStop(0,'#2a3a4c');gw.addColorStop(1,'#465d75');X.fillStyle=gw;X.fill();
 X.fillStyle=col;X.fillRect(1.98,-1.37,0.07,0.4); // B pillar
 X.fillStyle='rgba(255,255,255,.18)';X.beginPath();X.moveTo(1.6,-1.35);X.lineTo(1.75,-1.35);X.lineTo(1.45,-1.0);X.lineTo(1.3,-1.0);X.fill();
 // door lines
 X.strokeStyle='rgba(0,0,0,.28)';X.lineWidth=.012;X.beginPath();X.moveTo(2.0,-0.98);X.lineTo(2.0,-0.36);X.moveTo(3.08,-0.96);X.quadraticCurveTo(3.12,-0.6,3.02,-0.36);X.moveTo(1.02,-0.98);X.quadraticCurveTo(0.95,-0.6,1.25,-0.4);X.stroke();
 // character line
 X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=.015;X.beginPath();X.moveTo(0.1,-0.78);X.lineTo(4.4,-0.72);X.stroke();
 // handles, mirror
 X.fillStyle='rgba(0,0,0,.3)';rr(1.6,-0.86,0.18,0.035,0.015);X.fill();rr(2.6,-0.85,0.18,0.035,0.015);X.fill();
 X.fillStyle=col;X.beginPath();X.ellipse(3.12,-1.02,0.12,0.06,-0.2,0,7);X.fill();
 // lights
 X.fillStyle='#ffe9b0';X.beginPath();X.moveTo(4.62,-0.76);X.lineTo(4.32,-0.82);X.lineTo(4.34,-0.72);X.lineTo(4.63,-0.66);X.fill();
 X.fillStyle='#d8343f';rr(0.0,-0.9,0.16,0.14,0.03);X.fill();
 // sill
 X.fillStyle='rgba(0,0,0,.35)';X.fillRect(1.3,-0.38,1.8,0.06);
 // wheels
 [w1,w2].forEach(wx=>{
  X.fillStyle='#14171b';circ(wx,-wr,wr);X.fill();
  X.fillStyle='#2b3036';circ(wx,-wr,wr*.92);X.fill();
  X.fillStyle='#aeb7c1';circ(wx,-wr,wr*.6);X.fill();
  X.save();X.translate(wx,-wr);X.rotate(spin);X.fillStyle='#6b7580';for(let k=0;k<5;k++){X.rotate(Math.PI*2/5);X.beginPath();X.moveTo(-0.035,0.05);X.lineTo(0.035,0.05);X.lineTo(0.05,wr*.56);X.lineTo(-0.05,wr*.56);X.fill();}
  X.fillStyle='#3c444d';circ(0,0,0.06);X.fill();X.restore();
  if(dirt>0){X.strokeStyle=`rgba(225,220,205,${.6*dirt})`;X.lineWidth=.03;circ(wx,-wr,wr*.8);X.stroke();}
 });
 X.restore();
}
// spray particles behind wheels
function spray(cx,cy,s,t,dirx=-1,amt=1,seed=3,col='rgba(225,232,238,'){
 const R=rnd(seed);X.save();
 for(let i=0;i<70*amt;i++){const life=.7,ph=R();const age=((t*1.4+ph)%1)*life;const vx=dirx*(1.5+R()*3.5),vy=-(1.0+R()*2.4);
  const px=cx+(vx*age)*s,py=cy+(vy*age+4.9*age*age)*s;const a=(1-age/life)*.8;X.fillStyle=col+a+')';circ(px,py,(0.02+R()*0.04)*s*(1+age));X.fill();}
 X.restore();}

// ---------- caption ----------
const CAPY=350;
function drawCaption(t){
 const c=CAPS.find(c=>t>=c.t0&&t<c.t1);if(!c)return;
 const a=prog(t,c.t0,c.t0+.12),sc=lerp(.85,1,back(prog(t,c.t0,c.t0+.22)));
 const size=66;X.font=`900 ${size}px ${FONT}`;
 const sp=X.measureText(' ').width;
 // line breaking (max width 860)
 const lines=[[]];let lw=0;c.words.forEach(o=>{const w=X.measureText(o.w).width;if(lw+w>820&&lines[lines.length-1].length){lines.push([]);lw=0;}lines[lines.length-1].push({...o,ww:w});lw+=w+sp+(o.hl?20:0);});
 const lh=size*1.22,hTot=lines.length*lh+36;let maxW=0;lines.forEach(L=>{const w=L.reduce((s,o)=>s+o.ww+(o.hl?20:0),0)+sp*(L.length-1);maxW=Math.max(maxW,w);});
 X.save();X.globalAlpha=a;X.translate(W/2,CAPY);X.scale(sc,sc);
 X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=24;X.shadowOffsetY=8;rr(-maxW/2-34,-hTot/2,maxW+68,hTot,26);X.fillStyle='rgba(10,14,19,.93)';X.fill();X.shadowColor='transparent';
 lines.forEach((L,li)=>{const w=L.reduce((s,o)=>s+o.ww+(o.hl?20:0),0)+sp*(L.length-1);let x=-w/2;const y=-hTot/2+18+lh*li+lh/2;
  L.forEach(o=>{if(o.hl){rr(x,y-size*.62,o.ww+20,size*1.18,12);X.fillStyle=P.acc;X.fill();txt(o.w,x+10,y+3,size,P.ink,'left',900);x+=o.ww+20+sp;}else{txt(o.w,x,y+3,size,P.white,'left',900);x+=o.ww+sp;}});});
 X.restore();
}
function handle(){X.save();X.globalAlpha=.75;txt('@masinacanoua',60,150,30,'#fff','left',700);X.restore();}


const S={};
// 13 share sheet
S.share=(t,d)=>{
 bgGrad('#121a24','#0c1118');
 const a=eo(prog(t,0,.4));X.save();X.translate(W/2,1000+(1-a)*200);X.globalAlpha=a;
 rr(-330,-560,660,1120,70);X.fillStyle='#0b0f14';X.fill();X.lineWidth=12;X.strokeStyle='#d6dde5';X.stroke();
 // mini scene: salty car
 X.save();rr(-310,-540,620,560,50);X.clip();X.fillStyle='#5f7490';X.fillRect(-310,-540,620,560);X.fillStyle=P.road;X.fillRect(-310,-120,620,140);car(-280,-110,120,{dirt:1});X.restore();
 rr(-310,-20,620,560,40);X.fillStyle='#1c2531';X.fill();
 txt('Trimite către',0,50,40,'#fff','center',800);
 const ppl=[['A','Ana','#3d5a80'],['V','Vlad','#8a5a44'],['T','Tata','#3d6b80'],['I','Ioana','#5a4a7a']];
 const sel=t>d*.45;
 ppl.forEach((p,i)=>{const x=-225+i*150;circ(x,170,52);X.fillStyle=p[2];X.fill();txt(p[0],x,172,40,'#fff');txt(p[1],x,250,28,'#cfd8e2','center',700);if(i==1&&sel){X.lineWidth=7;X.strokeStyle=P.acc;circ(x,170,60);X.stroke();check(x+40,210,20);}});
 const bp=sel?back(prog(t,d*.6,d*.75)):1;X.save();X.translate(0,390);X.scale(bp,bp);rr(-210,-50,420,100,50);X.fillStyle=sel?P.acc:'#3a4654';X.fill();txt('Trimite',0,3,40,sel?P.ink:'#9aa5b1','center',900);X.restore();
 X.restore();
 // finger tap
 if(t>d*.35){const f=prog(t,d*.35,d*.45);const fx=lerp(W/2+250,W/2-75,eo(f)),fy=lerp(1500,1170,eo(f));X.fillStyle='rgba(255,255,255,.85)';circ(fx,fy,34);X.fill();X.strokeStyle='rgba(255,255,255,.4)';X.lineWidth=4;circ(fx,fy,50+((t*3)%1)*20);X.stroke();}
};
// 14 follow end card
S.follow=(t,d)=>{
 bgGrad('#121a24','#0b1016');
 const a=popA(t,.05);X.save();X.translate(W/2,760);X.scale(a,a);
 // logo mark: car outline + sparkle
 X.strokeStyle=P.acc;X.lineWidth=10;X.lineJoin='round';X.beginPath();X.moveTo(-160,40);X.lineTo(-150,-10);X.quadraticCurveTo(-100,-20,-70,-60);X.lineTo(70,-60);X.quadraticCurveTo(100,-20,160,-10);X.lineTo(165,40);X.closePath();X.stroke();
 circ(-95,45,26);X.stroke();circ(95,45,26);X.stroke();
 X.fillStyle=P.acc;X.save();X.translate(150,-110);X.rotate(t);X.beginPath();for(let k=0;k<8;k++){const r=k%2?10:34,an=k/8*Math.PI*2;X.lineTo(Math.cos(an)*r,Math.sin(an)*r);}X.fill();X.restore();
 X.restore();
 txt('@masinacanoua',W/2,960,54,'#fff','center',900);
 const fb=t>d*.3;X.save();X.translate(W/2,1060);const sc=fb?back(prog(t,d*.3,d*.42)):1;X.scale(sc,sc);rr(-170,-42,340,84,42);X.fillStyle=fb?'transparent':P.acc;X.fill();X.lineWidth=5;X.strokeStyle=P.acc;X.stroke();txt(fb?'Urmărești ✓':'Urmărește',0,3,36,fb?P.acc:P.ink,'center',900);X.restore();
 // part 2 card
 const pa=popA(t,d*.45);if(pa>0){X.save();X.translate(W/2,1340);X.scale(pa,pa);rr(-380,-170,760,340,36);X.fillStyle='#1b2633';X.fill();X.lineWidth=5;X.strokeStyle='rgba(255,255,255,.25)';X.stroke();
  label(window.NEXT_LABEL||'PARTEA 2',-250,-120,32,1,P.acc,P.ink);if(window.NEXT_ICON){window.NEXT_ICON(t);X.restore();return;}
  X.save();X.translate(-310,60);car(0,0,115,{});X.restore();
  // shield
  X.save();X.translate(270,10);X.fillStyle=P.grn;X.beginPath();X.moveTo(0,-110);X.lineTo(90,-75);X.quadraticCurveTo(90,40,0,110);X.quadraticCurveTo(-90,40,-90,-75);X.closePath();X.fill();check(0,0,0.01);X.strokeStyle='#fff';X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(-35,0);X.lineTo(-8,28);X.lineTo(40,-28);X.stroke();X.restore();
  X.restore();}
};

// ---------- safe zone ----------
// scene is drawn at 75% into the box that stays visible on TikTok, Reels and Shorts
// key content: x 60..930, y 220..1440 (bottom 480 / right 150 / top 220 are covered by app UI)
const SAFE_S=0.75,SAFE_X=135,SAFE_Y=90;let SAFE_ON=false;
// stage = whole visible frame expressed in scene coordinates (backgrounds are drawn across all of it)
const SL=-SAFE_X/SAFE_S-40,SR=(1080-SAFE_X)/SAFE_S+40,ST=-SAFE_Y/SAFE_S-40,SB=(1920-SAFE_Y)/SAFE_S+40,SWD=SR-SL,SHT=SB-ST;
const SAFE_BOX={x0:60,x1:930,y0:220,y1:1440};

window.AUDIT=[];let AUD_T=0;
function audit(name,x0,y0,x1,y1){if(!window.AUDIT_ON)return;const m=X.getTransform();const ax=m.a*x0+m.e,ay=m.d*y0+m.f,bx=m.a*x1+m.e,by=m.d*y1+m.f;
 if(Math.min(ax,bx)<SAFE_BOX.x0-2||Math.max(ax,bx)>SAFE_BOX.x1+2||Math.min(ay,by)<SAFE_BOX.y0-2||Math.max(ay,by)>SAFE_BOX.y1+2)window.AUDIT.push({t:AUD_T,name,box:[ax,ay,bx,by].map(Math.round)});}
const _label=label;label=function(s,x,y,size=40,a=1,bg,fg,border){if(a>0.3){X.font=`800 ${size}px ${FONT}`;const w=X.measureText(s).width+44,h=size+26;audit('label:'+s,x-w/2,y-h/2,x+w/2,y+h/2);}return _label(s,x,y,size,a,bg,fg,border);};
const _check=check;check=function(x,y,r,a=1,col){if(r>5)audit('check',x-r,y-r,x+r,y+r);return _check(x,y,r,a,col);};
const _cross=cross;cross=function(x,y,r,a=1){if(r>5)audit('cross',x-r,y-r,x+r,y+r);return _cross(x,y,r,a);};
// ---------- master render ----------
function render(t){AUD_T=t;
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#0f141a';X.fillRect(0,0,W,H);
 let sc=SCENES.find(s=>t>=s.t0&&t<s.t1)||SCENES[SCENES.length-1];
 const lt=t-sc.t0,d=sc.t1-sc.t0;
 X.save();X.setTransform(SAFE_S,0,0,SAFE_S,SAFE_X,SAFE_Y);SAFE_ON=true;
 // entry punch-in
 const z=lerp(1.06,1,eo(prog(lt,0,.35)));X.translate(W/2,H/2);X.scale(z,z);X.translate(-W/2,-H/2);window.BASE=X.getTransform();
 S[sc.id](lt,d);
 X.restore();SAFE_ON=false;
 vignette();
 // flash on cut
 const fl=1-prog(lt,0,.12);if(fl>0&&sc.t0>0){X.fillStyle=`rgba(255,255,255,${fl*.18})`;X.fillRect(0,0,W,H);}
 drawCaption(t);
}
window.render=render;
window.setData=(s,c,m)=>{SCENES=s;CAPS=c;MARK=m;};
