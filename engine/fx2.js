// ===== fx2: high-detail illustration library =====
function glow(x,y,r,col,a=1){const g=X.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col.replace('A',String(a)));g.addColorStop(1,col.replace('A','0'));X.fillStyle=g;X.fillRect(x-r,y-r,r*2,r*2);}
function nightSky(yh){const g=X.createLinearGradient(0,ST,0,yh);g.addColorStop(0,'#0c1530');g.addColorStop(.6,'#1c2c52');g.addColorStop(1,'#33496f');X.fillStyle=g;X.fillRect(SL,ST,SWD,yh-ST);
 const R=rnd(91);for(let i=0;i<90;i++){const x=SL+R()*SWD,y=ST+R()*(yh-ST)*.7;X.fillStyle=`rgba(255,255,255,${.3+R()*.5})`;circ(x,y,1+R()*1.6);X.fill();}}
function apartmentBlock(x,yb,w,h,seed,t,far){const R=rnd(seed);
 const g=X.createLinearGradient(x,0,x+w,0);g.addColorStop(0,far?'#2a3858':'#34466a');g.addColorStop(1,far?'#222e4a':'#2a3a5a');X.fillStyle=g;X.fillRect(x,yb-h,w,h);
 X.fillStyle='#eef3f8';rr(x-8,yb-h-16,w+16,22,8);X.fill(); // snow on roof
 const cols=Math.floor(w/70),rows=Math.floor((h-40)/80);
 for(let r=0;r<rows;r++){for(let c=0;c<cols;c++){const wx=x+20+c*70,wy=yb-h+34+r*80;const lit=R()<.45;
  if(lit){X.save();X.shadowColor='rgba(255,200,110,.8)';X.shadowBlur=18;X.fillStyle=R()<.5?'#ffd27a':'#ffbf5e';X.fillRect(wx,wy,38,46);X.restore();X.fillStyle='rgba(120,70,20,.35)';X.fillRect(wx+18,wy,3,46);}
  else{X.fillStyle='#1a2440';X.fillRect(wx,wy,38,46);}}
  // balcony rail + snow
  if(!far){X.fillStyle='rgba(200,215,235,.35)';X.fillRect(x+6,yb-h+84+r*80,w-12,6);X.fillStyle='#eef3f8';X.fillRect(x+6,yb-h+80+r*80,w-12,4);}}}
function pineTree(x,yb,h,t){X.fillStyle='#3b2a20';X.fillRect(x-6,yb-h*.18,12,h*.18);
 for(let k=0;k<4;k++){const ty=yb-h*.15-k*h*.2,tw=h*(.42-k*.08);X.fillStyle=k%2?'#1f4a45':'#245650';X.beginPath();X.moveTo(x,ty-h*.28);X.lineTo(x-tw,ty);X.lineTo(x+tw,ty);X.fill();
  X.fillStyle='#f1f6fb';X.beginPath();X.moveTo(x-tw*.95,ty-2);X.quadraticCurveTo(x-tw*.4,ty-18,x,ty-10);X.quadraticCurveTo(x+tw*.4,ty-18,x+tw*.95,ty-2);X.quadraticCurveTo(x,ty+6,x-tw*.95,ty-2);X.fill();
  X.beginPath();X.moveTo(x,ty-h*.28);X.lineTo(x-tw*.25,ty-h*.2);X.lineTo(x+tw*.25,ty-h*.2);X.fill();}}
function streetLamp(x,yb,h,t){X.fillStyle='#2b3342';X.fillRect(x-7,yb-h,14,h);X.fillRect(x-7,yb-h,60,10);X.fillStyle='#3b4558';rr(x+30,yb-h+6,50,20,6);X.fill();
 glow(x+55,yb-h+20,140,'rgba(255,210,130,A)',.55);
 const g=X.createLinearGradient(0,yb-h+26,0,yb);g.addColorStop(0,'rgba(255,215,140,.28)');g.addColorStop(1,'rgba(255,215,140,0)');X.fillStyle=g;X.beginPath();X.moveTo(x+40,yb-h+26);X.lineTo(x+70,yb-h+26);X.lineTo(x+200,yb);X.lineTo(x-90,yb);X.fill();
 X.fillStyle='#fff1c9';rr(x+34,yb-h+22,42,6,3);X.fill();}
function snowGround(y){const g=X.createLinearGradient(0,y,0,SB);g.addColorStop(0,'#dbe6f2');g.addColorStop(1,'#f4f8fc');X.fillStyle=g;X.fillRect(SL,y,SWD,SB-y);
 const R=rnd(17);for(let i=0;i<26;i++){X.fillStyle='rgba(150,175,210,.18)';X.beginPath();X.ellipse(SL+R()*SWD,y+20+R()*(SB-y-40),60+R()*120,8+R()*8,0,0,7);X.fill();}
 X.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<120;i++){circ(SL+R()*SWD,y+R()*(SB-y),1+R()*1.5);X.fill();}}
function footprints(x0,y0,x1,y1,n){for(let i=0;i<n;i++){const f=i/(n-1);const x=lerp(x0,x1,f),y=lerp(y0,y1,f)+(i%2?14:-14);X.fillStyle='rgba(120,145,180,.45)';X.beginPath();X.ellipse(x,y,22,9,0,0,7);X.fill();X.beginPath();X.ellipse(x-30,y,12,8,0,0,7);X.fill();}}
function bgParkedCar(x,yb,s,col){X.save();X.globalAlpha=.9;carD(x,yb,s,{col:col||'#7c8796',snow:1,flat:true});X.restore();}
function bigFlakes(t,n=40,seed=5){const R=rnd(seed);X.fillStyle='#fff';for(let i=0;i<n;i++){const x0=SL+R()*SWD,sp=60+R()*90,r=3+R()*5;const y=ST+((R()*SHT+t*sp)%SHT);const x=x0+Math.sin(t*1.3+i)*24;X.globalAlpha=.55+R()*.4;circ(x,y,r);X.fill();}X.globalAlpha=1;}
// ---------- detailed sedan (side view, faces right). y = ground. s = px per metre ----------
function carBodyPath(){X.beginPath();X.moveTo(0.06,-0.36);X.lineTo(0.02,-0.66);X.quadraticCurveTo(0.03,-0.9,0.2,-0.95);X.lineTo(0.62,-1.02);
 X.quadraticCurveTo(1.0,-1.38,1.45,-1.45);X.lineTo(2.5,-1.44);X.quadraticCurveTo(2.85,-1.4,3.35,-0.98);X.lineTo(4.35,-0.88);X.quadraticCurveTo(4.68,-0.82,4.72,-0.6);X.lineTo(4.7,-0.38);X.quadraticCurveTo(4.68,-0.3,4.55,-0.3);
 X.lineTo(4.17,-0.3);X.arc(3.78,-0.34,0.43,-0.06,Math.PI+0.06,true);X.lineTo(1.37,-0.3);X.arc(0.98,-0.34,0.43,-0.06,Math.PI+0.06,true);X.lineTo(0.2,-0.3);X.quadraticCurveTo(0.08,-0.3,0.06,-0.36);X.closePath();}
function wheelD(wx,t,spin){const r=.345;X.save();X.translate(wx,-r);
 X.fillStyle='#121418';circ(0,0,r);X.fill();X.strokeStyle='#22262c';X.lineWidth=.03;circ(0,0,r*.86);X.stroke();
 const g=X.createRadialGradient(-.05,-.06,.02,0,0,r*.66);g.addColorStop(0,'#eef2f6');g.addColorStop(1,'#9aa4af');X.fillStyle=g;circ(0,0,r*.64);X.fill();
 X.fillStyle='#4a525c';circ(0,0,r*.5);X.fill();X.fillStyle='#7d8691';circ(0,0,r*.38);X.fill();
 X.rotate(spin||0);for(let k=0;k<5;k++){X.save();X.rotate(k*Math.PI*2/5);const sg=X.createLinearGradient(0,0,0,r*.6);sg.addColorStop(0,'#f2f5f8');sg.addColorStop(1,'#b4bdc7');X.fillStyle=sg;X.beginPath();X.moveTo(-.035,.06);X.lineTo(-.06,r*.6);X.lineTo(-.01,r*.6);X.lineTo(-.005,.06);X.fill();X.beginPath();X.moveTo(.005,.06);X.lineTo(.01,r*.6);X.lineTo(.06,r*.6);X.lineTo(.035,.06);X.fill();X.restore();}
 X.fillStyle='#3a414a';circ(0,0,.06);X.fill();X.fillStyle='#c9d0d8';circ(0,0,.03);X.fill();X.restore();}
function carD(x,y,s,o={}){const col=o.col||'#c9d1da';X.save();X.translate(x,y);X.scale(s,s);
 // ground shadow
 const sg=X.createRadialGradient(2.36,0,.2,2.36,0,2.6);sg.addColorStop(0,'rgba(20,30,50,.45)');sg.addColorStop(1,'rgba(20,30,50,0)');X.fillStyle=sg;X.save();X.scale(1,.06);circ(2.36,0,2.7);X.restore();X.fill();
 // wheels behind arches
 wheelD(0.98,o.t,o.spin);wheelD(3.78,o.t,o.spin);
 // body
 carBodyPath();const g=X.createLinearGradient(0,-1.46,0,-0.3);g.addColorStop(0,lighten(col,.25));g.addColorStop(.35,col);g.addColorStop(.62,lighten(col,-.08));g.addColorStop(1,lighten(col,-.32));X.fillStyle=g;X.fill();
 X.save();X.clip();
 // shoulder highlight + reflection band
 X.fillStyle='rgba(255,255,255,.55)';X.beginPath();X.moveTo(0.3,-0.84);X.lineTo(4.4,-0.76);X.lineTo(4.4,-0.73);X.lineTo(0.3,-0.81);X.fill();
 const rg=X.createLinearGradient(0,-0.72,0,-0.5);rg.addColorStop(0,'rgba(255,255,255,.18)');rg.addColorStop(1,'rgba(255,255,255,0)');X.fillStyle=rg;X.fillRect(0,-0.72,4.8,.22);
 X.fillStyle='rgba(10,20,35,.22)';X.fillRect(0,-0.46,4.8,.2); // rocker shade
 if(o.dirt>0){const gd=X.createLinearGradient(0,-0.7,0,-0.3);gd.addColorStop(0,'rgba(180,170,150,0)');gd.addColorStop(1,`rgba(170,160,140,${.85*o.dirt})`);X.fillStyle=gd;X.fillRect(0,-0.75,4.8,.5);}
 X.restore();
 // arches shadow
 [0.98,3.78].forEach(wx=>{X.strokeStyle='rgba(10,15,25,.55)';X.lineWidth=.05;X.beginPath();X.arc(wx,-0.34,0.45,Math.PI+.1,-.1);X.stroke();});
 // greenhouse
 const gl=()=>{X.beginPath();X.moveTo(0.78,-1.03);X.quadraticCurveTo(1.12,-1.34,1.5,-1.37);X.lineTo(2.45,-1.36);X.quadraticCurveTo(2.75,-1.32,3.2,-1.0);X.closePath();};
 gl();const wg=X.createLinearGradient(0,-1.37,0,-1.0);wg.addColorStop(0,'#1e2c40');wg.addColorStop(1,'#3d5672');X.fillStyle=wg;X.fill();
 X.save();gl();X.clip();
 if(o.interior){o.interior();}
 X.fillStyle='rgba(255,255,255,.16)';X.beginPath();X.moveTo(1.7,-1.4);X.lineTo(1.95,-1.4);X.lineTo(1.6,-0.98);X.lineTo(1.35,-0.98);X.fill();X.beginPath();X.moveTo(2.6,-1.4);X.lineTo(2.72,-1.4);X.lineTo(2.4,-0.98);X.lineTo(2.28,-0.98);X.fill();
 if(o.fog>0){X.fillStyle=`rgba(232,240,247,${.9*o.fog})`;X.fillRect(0,-1.5,4,.6);const R=rnd(4);for(let i=0;i<60;i++){X.fillStyle=`rgba(255,255,255,${.7*o.fog})`;circ(0.8+R()*2.4,-1.36+R()*.36,.006+R()*.01);X.fill();}}
 X.restore();
 // pillars
 X.fillStyle='#1b222c';X.beginPath();X.moveTo(2.0,-1.37);X.lineTo(2.07,-1.37);X.lineTo(2.07,-1.0);X.lineTo(2.0,-1.0);X.fill();
 X.strokeStyle='rgba(0,0,0,.35)';X.lineWidth=.012;gl();X.stroke();
 // door seams
 X.strokeStyle='rgba(20,28,40,.45)';X.lineWidth=.012;X.beginPath();X.moveTo(2.04,-1.0);X.lineTo(2.04,-0.33);X.moveTo(3.2,-1.0);X.quadraticCurveTo(3.24,-0.62,3.12,-0.34);X.moveTo(0.98,-1.02);X.quadraticCurveTo(0.9,-0.62,1.4,-0.4);X.stroke();
 // handles
 [[1.62,-0.86],[2.66,-0.86]].forEach(([hx,hy])=>{const hg=X.createLinearGradient(0,hy-.03,0,hy+.03);hg.addColorStop(0,'#eef2f6');hg.addColorStop(1,'#8f9aa6');X.fillStyle=hg;rr(hx,hy,0.2,0.045,0.02);X.fill();});
 // mirror
 X.fillStyle=lighten(col,-.05);X.beginPath();X.moveTo(3.15,-1.0);X.quadraticCurveTo(3.32,-1.1,3.42,-1.02);X.quadraticCurveTo(3.36,-0.94,3.18,-0.95);X.fill();
 // lights
 X.fillStyle='#fff4d6';X.beginPath();X.moveTo(4.68,-0.76);X.lineTo(4.36,-0.84);X.lineTo(4.38,-0.71);X.lineTo(4.69,-0.66);X.fill();
 if(o.lights)glow(4.75,-0.72,.9,'rgba(255,240,200,A)',.6);
 X.fillStyle='#c8222f';rr(0.02,-0.92,0.18,0.14,0.03);X.fill();if(o.brake)glow(0.05,-0.85,.6,'rgba(255,40,50,A)',.6);
 // grille hint
 X.fillStyle='rgba(20,26,34,.6)';rr(4.5,-0.6,0.2,0.12,0.03);X.fill();
 // snow cap
 if(o.snow>0){const a=o.snow;X.fillStyle='#f6f9fc';X.beginPath();X.moveTo(1.4,-1.45);X.quadraticCurveTo(1.95,-1.45-.16*a,2.55,-1.44);X.quadraticCurveTo(2.0,-1.41,1.4,-1.45);X.fill();
  X.beginPath();X.moveTo(3.4,-0.97);X.quadraticCurveTo(3.9,-0.97-.1*a,4.4,-0.88);X.lineTo(4.38,-0.86);X.quadraticCurveTo(3.9,-0.92,3.4,-0.95);X.fill();
  X.beginPath();X.moveTo(0.2,-0.96);X.quadraticCurveTo(0.4,-1.04-.06*a,0.62,-1.02);X.lineTo(0.62,-1.0);X.quadraticCurveTo(0.4,-0.98,0.2,-0.95);X.fill();}
 X.restore();}
function lighten(hex,f){const c=[1,3,5].map(i=>parseInt(hex.substr(i,2),16));return '#'+c.map(v=>{const n=Math.max(0,Math.min(255,Math.round(f>0?v+(255-v)*f:v*(1+f))));return n.toString(16).padStart(2,'0');}).join('');}
// interior seen through an open front door (draw in car-local metres, call inside carD scale via helper)
function openFrontDoor(x,y,s,o={}){X.save();X.translate(x,y);X.scale(s,s);
 // opening (cabin)
 X.beginPath();X.moveTo(2.04,-1.0);X.lineTo(3.2,-1.0);X.quadraticCurveTo(3.24,-0.62,3.12,-0.34);X.lineTo(2.04,-0.34);X.closePath();X.fillStyle='#151a21';X.fill();
 X.save();X.clip();
 // seat
 X.fillStyle='#2b313a';rr(2.1,-0.98,0.26,0.62,0.08);X.fill();rr(2.12,-0.62,0.6,0.16,0.06);X.fill();X.fillStyle='#3a414b';rr(2.13,-0.95,0.2,0.5,0.06);X.fill();
 // dashboard + wheel
 X.fillStyle='#232931';X.beginPath();X.moveTo(2.9,-1.0);X.lineTo(3.25,-1.0);X.lineTo(3.25,-0.66);X.quadraticCurveTo(3.0,-0.7,2.92,-0.78);X.fill();
 X.strokeStyle='#0d1014';X.lineWidth=.04;X.beginPath();X.ellipse(2.86,-0.8,.05,.17,-.3,0,7);X.stroke();X.fillStyle='#0d1014';X.fillRect(2.88,-0.82,.12,.03);
 // floor + mat
 X.fillStyle='#0c0f13';X.fillRect(2.04,-0.44,1.2,.1);X.fillStyle='#1c2027';rr(2.45,-0.45,0.62,0.07,0.02);X.fill();
 if(o.puddle>0){X.fillStyle=`rgba(130,190,230,${.8*o.puddle})`;X.beginPath();X.ellipse(2.76,-0.42,.22*o.puddle,.02,0,0,7);X.fill();}
 if(o.vapor){for(let i=0;i<4;i++){const ph=((o.t||0)*.6+i/4)%1;X.save();X.globalAlpha=(1-ph)*.7;X.strokeStyle='#d9ecf7';X.lineWidth=.012;X.beginPath();for(let k=0;k<6;k++)X.lineTo(2.62+i*.08+Math.sin(k*1.4+(o.t||0)*3+i)*.015,-0.44-ph*.35-k*.03);X.stroke();X.restore();}}
 if(o.fogIn>0){X.fillStyle=`rgba(230,238,245,${.25*o.fogIn})`;X.fillRect(2,-1.1,1.3,.8);}
 // dome light
 X.fillStyle='#ffd27a';rr(2.5,-1.0,0.12,0.02,0.01);X.fill();glow(2.56,-0.98,.4,'rgba(255,210,120,A)',.25);
 X.restore();
 // open door panel (toward viewer, hinge at front)
 const ip=X.createLinearGradient(3.2,0,3.95,0);ip.addColorStop(0,'#3a414b');ip.addColorStop(1,'#5a636e');
 X.fillStyle=ip;X.beginPath();X.moveTo(3.2,-0.98);X.lineTo(3.9,-1.1);X.lineTo(3.98,-0.22);X.lineTo(3.14,-0.32);X.closePath();X.fill();
 // door window frame + glass
 X.fillStyle='#c9d1da';X.beginPath();X.moveTo(3.2,-0.98);X.lineTo(3.22,-1.4);X.lineTo(3.86,-1.6);X.lineTo(3.9,-1.1);X.closePath();X.fill();
 X.fillStyle=o.fog>0?`rgba(225,235,244,${.6+.35*o.fog})`:'#3d5672';X.beginPath();X.moveTo(3.26,-1.0);X.lineTo(3.27,-1.36);X.lineTo(3.82,-1.54);X.lineTo(3.85,-1.1);X.closePath();X.fill();
 // armrest, pocket, puddle light
 X.fillStyle='#2a3038';X.beginPath();X.moveTo(3.3,-0.78);X.lineTo(3.85,-0.84);X.lineTo(3.86,-0.74);X.lineTo(3.3,-0.69);X.fill();
 X.fillStyle='#262c33';X.beginPath();X.moveTo(3.25,-0.5);X.lineTo(3.9,-0.48);X.lineTo(3.92,-0.32);X.lineTo(3.22,-0.38);X.fill();
 X.fillStyle='#ffb14a';rr(3.75,-0.3,0.12,0.04,0.01);X.fill();glow(3.8,-0.25,.35,'rgba(255,170,70,A)',.5);
 X.restore();}
// ---------- detailed person (side view). facing: 1 = right, -1 = left ----------
function personD(x,y,sc,o={}){const t=o.t||0;X.save();X.translate(x,y);X.scale(sc*(o.face||1),sc);
 const coat=o.coat||'#24395f',coatD='#182844',pants='#20283a',skin='#f2c6a2';
 const step=o.step||0; // 0..1 raise front leg
 const walk=o.walk?Math.sin(t*8):0;
 // back leg
 X.strokeStyle=pants;X.lineCap='round';X.lineWidth=40;X.beginPath();X.moveTo(-6,-250);X.lineTo(-10-walk*30,-120);X.lineTo(-14-walk*40,-30);X.stroke();
 boot(-14-walk*40,-16,o.snowBoots);
 // front leg (raised when stepping)
 const kx=lerp(10+walk*30,90,step),ky=lerp(-130,-200,step),fx=lerp(14+walk*40,170,step),fy=lerp(-30,-140,step);
 X.strokeStyle=lighten(pants,.08);X.lineWidth=40;X.beginPath();X.moveTo(6,-250);X.lineTo(kx,ky);X.lineTo(fx,fy);X.stroke();boot(fx,fy+14,o.snowBoots);
 // coat body
 const cg=X.createLinearGradient(-70,0,70,0);cg.addColorStop(0,coatD);cg.addColorStop(.55,coat);cg.addColorStop(1,lighten(coat,.12));X.fillStyle=cg;
 X.beginPath();X.moveTo(-58,-470);X.quadraticCurveTo(-76,-330,-68,-210);X.lineTo(70,-210);X.quadraticCurveTo(78,-330,58,-470);X.quadraticCurveTo(0,-500,-58,-470);X.fill();
 X.strokeStyle='rgba(0,0,0,.25)';X.lineWidth=3;X.beginPath();X.moveTo(26,-460);X.lineTo(30,-214);X.moveTo(-30,-300);X.quadraticCurveTo(-20,-290,-34,-260);X.moveTo(40,-330);X.quadraticCurveTo(52,-320,44,-292);X.stroke();
 X.fillStyle='rgba(255,255,255,.08)';X.fillRect(-60,-260,130,8);
 // hood fur
 X.fillStyle='#c7b9a5';X.beginPath();X.ellipse(-26,-468,40,18,-.3,0,7);X.fill();
 // scarf
 X.fillStyle=o.scarf||'#c8323c';rr(-46,-490,96,34,14);X.fill();X.fillStyle=lighten(o.scarf||'#c8323c',-.2);rr(22,-470,26,96,10);X.fill();
 // head
 X.fillStyle=skin;circ(10,-540,52);X.fill();X.fillStyle=lighten(skin,-.1);X.beginPath();X.arc(10,-540,52,Math.PI*.6,Math.PI*1.1);X.lineTo(10,-540);X.fill();
 X.fillStyle='#2a2f38';circ(44,-546,5);X.fill();X.fillStyle='#d88f6c';circ(58,-528,7);X.fill(); // eye, nose
 X.fillStyle='#3a2a22';X.beginPath();X.ellipse(-34,-528,12,18,0,0,7);X.fill();
 // beanie
 const bc=o.hat||'#1f8a8f';X.fillStyle=bc;X.beginPath();X.arc(8,-556,56,Math.PI,0);X.fill();X.fillStyle=lighten(bc,-.15);rr(-50,-566,116,24,10);X.fill();
 X.strokeStyle='rgba(255,255,255,.18)';X.lineWidth=3;for(let i=-3;i<=3;i++){X.beginPath();X.moveTo(8+i*14,-566);X.lineTo(8+i*12,-606);X.stroke();}
 X.fillStyle=lighten(bc,.25);circ(8,-618,16);X.fill();
 // arm
 X.save();X.translate(6,-452);X.rotate(o.arm??0.25);X.strokeStyle=coatD;X.lineWidth=34;X.beginPath();X.moveTo(0,0);X.lineTo(0,160);X.stroke();X.fillStyle='#1b1f26';circ(0,176,22);X.fill();if(o.hold)o.hold(0,176);X.restore();
 // breath
 if(o.breath){for(let i=0;i<2;i++){const ph=(t*.7+i/2)%1;X.save();X.globalAlpha=(1-ph)*.65;X.fillStyle='#fff';X.beginPath();X.ellipse(80+ph*80,-526-ph*30,18+ph*34,12+ph*18,0,0,7);X.fill();X.restore();}}
 X.restore();}
function boot(x,y,snow){X.fillStyle='#5a3a24';X.beginPath();X.moveTo(x-26,y-40);X.lineTo(x+14,y-40);X.quadraticCurveTo(x+18,y-14,x+52,y-10);X.quadraticCurveTo(x+60,y,x+52,y+8);X.lineTo(x-28,y+8);X.closePath();X.fill();
 X.fillStyle='#2b1d14';rr(x-30,y+2,88,10,4);X.fill();X.fillStyle='#d8c3a6';rr(x-28,y-46,44,12,5);X.fill();
 if(snow){X.fillStyle='#f6f9fc';X.beginPath();X.ellipse(x+10,y+6,46,10,0,0,7);X.fill();X.beginPath();X.ellipse(x+30,y-12,22,9,.3,0,7);X.fill();circ(x-16,y-30,9);X.fill();}}
function snowClumps(x,y,t,seed=3){const R=rnd(seed);for(let i=0;i<6;i++){const ph=(t*1.2+R())%1;X.fillStyle='#f6f9fc';circ(x+(R()-.5)*60,y+ph*90,5+R()*6);X.fill();}}
// ===== global upgrade: route old simple helpers to detailed versions =====
car=function(x,y,s,o={}){const c=(o.col&&/^#[0-9a-f]{6}$/i.test(o.col))?o.col:undefined;carD(x,y,s,{col:c,spin:o.spin,dirt:o.dirt,snow:o.snow,fog:o.fog,lights:o.lights});};
person=function(x,y,sc,o={}){personD(x,y,sc,{t:o.t,face:o.flip?-1:1,walk:o.walk,breath:o.breath,arm:o.arm,hold:o.hold,hat:o.hat,coat:o.coat,snowBoots:true});};
blocks=function(t,yb){apartmentBlock(-220,yb,420,640,3,t,true);apartmentBlock(760,yb,460,700,7,t,true);apartmentBlock(150,yb,380,520,11,t,false);[-120,60,980,1140].forEach((x,i)=>pineTree(x,yb+30,280+i*20,t));streetLamp(900,yb+40,560,t);};
parkingGround=function(y){snowGround(y);};
winterSky=function(t,dawn){nightSky(1400);if(dawn>.5){X.save();X.globalAlpha=(dawn-.5)*.8;const g=X.createLinearGradient(0,800,0,1400);g.addColorStop(0,'rgba(240,160,110,0)');g.addColorStop(1,'rgba(240,160,110,.9)');X.fillStyle=g;X.fillRect(SL,800,SWD,600);X.restore();}};
function daySky(yh){const g=X.createLinearGradient(0,ST,0,yh);g.addColorStop(0,'#4f8fd6');g.addColorStop(1,'#cfe6f7');X.fillStyle=g;X.fillRect(SL,ST,SWD,yh-ST);X.fillStyle='rgba(255,255,255,.85)';[[120,620,1],[700,520,.8],[980,760,.6]].forEach(([x,y,s])=>{X.beginPath();X.ellipse(x,y,140*s,40*s,0,0,7);X.ellipse(x+60*s,y-30*s,80*s,44*s,0,0,7);X.ellipse(x-60*s,y-16*s,70*s,36*s,0,0,7);X.fill();});}
{const _ws=winterSky;winterSky=function(t,dawn){if(dawn>=.85){daySky(1400);}else _ws(t,dawn);};}
function tunnelWash(t,o={}){bgGrad('#2a3646','#18202a');X.fillStyle='#3a4757';X.fillRect(SL,ST,SWD,600-ST);X.fillStyle='#2fe3cf';X.fillRect(SL,590,SWD,14);
 X.fillStyle='#525d6a';X.fillRect(SL,1700,SWD,SB-1700);X.fillStyle='#8f9aa6';X.fillRect(SL,1690,SWD,14);
 // gantry
 X.fillStyle='#d64545';rr(40,600,60,1100,12);X.fill();rr(980,600,60,1100,12);X.fill();rr(40,600,1000,60,12);X.fill();}
function brush(x,y,h,t,col){X.save();X.translate(x,y);X.fillStyle='#3a4552';X.fillRect(-10,-h/2-30,20,h+60);for(let i=0;i<24;i++){const yy=-h/2+i*h/24;const w=110+Math.sin(t*14+i)*18;X.fillStyle=i%2?col:lighten(col,.2);rr(-w/2,yy,w,h/24+2,6);X.fill();}X.restore();}
function bigCarDetail(cx,cy,zoom,mx,my,o={}){ // draws carD so that car-local point (mx,my) lands on (cx,cy) at scale zoom
 carD(cx-mx*zoom,cy-my*zoom,zoom,o);}
function carTop(x,y,s,o={}){X.save();X.translate(x,y);X.scale(s,s);X.rotate(o.rot||0); // centered, length 4.7 along x
 X.fillStyle='rgba(20,30,50,.35)';rr(-2.45,-1.0,4.9,2.0,.5);X.fill();
 X.fillStyle='#14171b';[[-1.4,-.95],[1.4,-.95],[-1.4,.78],[1.4,.78]].forEach(([wx,wy])=>{rr(wx-.35,wy,.7,.17,.06);X.fill();});
 const g=X.createLinearGradient(0,-.9,0,.9);g.addColorStop(0,'#aab3bd');g.addColorStop(.5,'#eef2f6');g.addColorStop(1,'#aab3bd');X.fillStyle=g;rr(-2.35,-.9,4.7,1.8,.55);X.fill();
 X.fillStyle='#2a3a4c';X.beginPath();X.moveTo(.6,-.75);X.quadraticCurveTo(1.0,0,.6,.75);X.lineTo(.15,.68);X.quadraticCurveTo(.4,0,.15,-.68);X.fill();
 X.beginPath();X.moveTo(-1.45,-.7);X.quadraticCurveTo(-1.75,0,-1.45,.7);X.lineTo(-1.15,.64);X.quadraticCurveTo(-1.35,0,-1.15,-.64);X.fill();
 X.fillStyle=o.snow?'#f6f9fc':'#d5dce3';rr(-1.1,-.68,1.2,1.36,.2);X.fill();
 X.fillStyle='#c9d1da';rr(.55,-1.02,.18,.14,.04);X.fill();rr(.55,.88,.18,.14,.04);X.fill();
 X.fillStyle='#fff4d6';rr(2.2,-.75,.12,.3,.05);X.fill();rr(2.2,.45,.12,.3,.05);X.fill();X.fillStyle='#c8222f';rr(-2.36,-.75,.1,.3,.04);X.fill();rr(-2.36,.45,.1,.3,.04);X.fill();
 X.restore();}
function personTop(x,y,sc,ang,t){X.save();X.translate(x,y);X.rotate(ang);X.scale(sc,sc);X.fillStyle='#24395f';X.beginPath();X.ellipse(0,0,46,30,0,0,7);X.fill();X.fillStyle='#1f8a8f';circ(6,0,22);X.fill();X.fillStyle='#c8323c';rr(-6,-26,16,52,6);X.fill();const sw=Math.sin(t*8)*14;X.fillStyle='#5a3a24';X.beginPath();X.ellipse(30+sw,-14,16,9,0,0,7);X.fill();X.beginPath();X.ellipse(30-sw,14,16,9,0,0,7);X.fill();X.restore();}
function clockRing2(x,y,r,f,col){X.save();X.lineWidth=r*.18;X.strokeStyle='rgba(255,255,255,.12)';circ(x,y,r);X.stroke();X.strokeStyle=col;X.beginPath();X.arc(x,y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*cl(f));X.stroke();X.restore();}
if(typeof clockRing==='undefined'){var clockRing=clockRing2;}
