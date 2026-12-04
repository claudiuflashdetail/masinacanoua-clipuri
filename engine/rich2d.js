// ===== Stil „2D bogat” (aprobat de Claudiu pe testul clipului 29, 4.12.2026) =====
// Strat global peste motorul existent: camera care se misca, luciu pe caroserie, lumini si raze,
// particule in aer, gradare de culoare. Se incarca DUPA toate scenele. Plus jurnal pentru efectele sonore.
(function(){
const TAGS=window.SFX_TAGS={};let CUR=null;
function tag(k){if(CUR!==null){(TAGS[CUR]=TAGS[CUR]||{})[k]=1;}}
window.SFX_POPS=[];
function logPop(kind,at){if(CUR!==null&&typeof at==='number'&&isFinite(at))SFX_POPS.push([CUR,kind,Math.round(at*100)/100]);}
const wrap=(name,fn)=>{const o=window[name]||eval(name);if(typeof o!=='function')return;const w=fn(o);try{eval(name+'=w');}catch(e){}window[name]=w;};
// ---------- utilitare de lumina ----------
function addG(x,y,r,col,a){X.save();X.globalCompositeOperation='lighter';glow(x,y,r,col,a);X.restore();}
function cone(x,y,wT,wB,len,col,a){X.save();X.globalCompositeOperation='lighter';const g=X.createLinearGradient(0,y,0,y+len);g.addColorStop(0,col+(.26*a)+')');g.addColorStop(1,col+'0)');X.fillStyle=g;X.beginPath();X.moveTo(x-wT/2,y);X.lineTo(x+wT/2,y);X.lineTo(x+wB/2,y+len);X.lineTo(x-wB/2,y+len);X.closePath();X.fill();X.restore();}
function motes(t,col,n,seed){const R=rnd(seed);X.save();X.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const w=SWD,h=SHT;const px=SL+((R()*w+t*(10+R()*20))%w),py=ST+(((R()*h-t*(6+R()*12))%h)+h)%h,a=.12+.18*(.5+.5*Math.sin(t*1.7+i));X.fillStyle=col+a.toFixed(3)+')';circ(px,py,2+R()*3.5);X.fill();}X.restore();}
window.R2={addG,cone,motes};
// ---------- masini lucioase ----------
wrap('carD',orig=>function(x,y,s,o={}){orig(x,y,s,o);tag('car');const t=AUD_T;
 X.save();X.translate(x,y);X.scale(s,s);carBodyPath();X.restore();X.save();X.clip();
 let g=X.createLinearGradient(0,y-1.15*s,0,y-.3*s);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.36,'rgba(255,236,214,.30)');g.addColorStop(.45,'rgba(170,200,240,.12)');g.addColorStop(.75,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.28)');X.fillStyle=g;X.fillRect(x-20,y-1.5*s,4.9*s,1.3*s);
 const sw=((t*.32+(x*.0007))%1.6)-.3;X.globalCompositeOperation='lighter';g=X.createLinearGradient(x+sw*4.7*s-80,0,x+sw*4.7*s+80,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,248,236,.30)');g.addColorStop(1,'rgba(255,255,255,0)');
 X.save();X.transform(1,0,-.5,1,0,0);X.translate(y*.5,0);X.fillStyle=g;X.fillRect(x-200,y-1.6*s,5.4*s+400,1.6*s);X.restore();X.restore();
 X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=2.5/s;X.beginPath();X.moveTo(.62,-1.02);X.quadraticCurveTo(1.0,-1.38,1.45,-1.45);X.lineTo(2.5,-1.44);X.quadraticCurveTo(2.85,-1.4,3.35,-.98);X.lineTo(4.35,-.88);X.stroke();X.restore();});
wrap('carFront',orig=>function(cx,cy,sc,o={}){orig(cx,cy,sc,o);tag('car');});
// ---------- decoruri cu lumina ----------
wrap('washBay2',orig=>function(t,o={}){orig(t,o);tag('bay');for(let i=0;i<3;i++){const lx=200+i*340;addG(lx,ST+140,170,'rgba(190,230,255,A)',.45);cone(lx,ST+150,150,520,1500,'rgba(190,230,255,',.8);}motes(t,'rgba(205,235,255,',36,6);});
wrap('tunnelWash',orig=>function(t,o={}){orig(t,o);tag('bay');for(let i=0;i<3;i++)cone(200+i*340,ST+150,150,480,1400,'rgba(190,230,255,',.7);motes(t,'rgba(205,235,255,',30,7);});
wrap('garage',orig=>function(t){orig(t);tag('garage');for(let i=0;i<2;i++){const lx=320+i*440;addG(lx,ST+120,190,'rgba(255,236,200,A)',.45);cone(lx,ST+130,160,560,1500,'rgba(255,236,200,',.75);}motes(t,'rgba(255,230,190,',34,8);});
wrap('daySky',orig=>function(yh){orig(yh);tag('day');addG(SR-170,ST+300,360,'rgba(255,236,190,A)',.55);addG(SR-170,ST+300,110,'rgba(255,250,235,A)',.85);});
wrap('nightSky',orig=>function(yh){orig(yh);tag('night');addG(540,yh,700,'rgba(90,120,200,A)',.18);});
wrap('winterSky',orig=>function(t,dawn=0){orig(t,dawn);tag('winter');addG(SR-200,ST+340,420,'rgba(255,200,160,A)',.25+.2*dawn);});
wrap('streetLamp',orig=>function(x,yb,h,t){orig(x,yb,h,t);cone(x+50,yb-h+10,40,300,h-10,'rgba(255,214,150,',.55);});
wrap('roadScene',orig=>function(t,o={}){orig(t,o);tag('road');});
wrap('nightRoad',orig=>function(t,G){orig(t,G);tag('road');});
wrap('drivingCar',orig=>function(x,y,s,t,o={}){orig(x,y,s,t,o);tag('road');});
wrap('cabinSide',orig=>function(t,o={}){orig(t,o);tag('cabin');});
wrap('cabinCut',orig=>function(t,o={}){orig(t,o);tag('cabin');});
wrap('dashCutaway',orig=>function(t,o={}){orig(t,o);tag('cabin');});
wrap('snowfall',orig=>function(t,n,seed,alpha){orig(t,n,seed,alpha);tag('wind');});
wrap('bigFlakes',orig=>function(t,n,seed){orig(t,n,seed);tag('wind');});
wrap('waterStream',orig=>function(x0,y0,x1,y1,t,w,col){orig(x0,y0,x1,y1,t,w,col);tag('spray');
 X.save();X.globalCompositeOperation='lighter';const R=rnd(3);for(let i=0;i<40;i++){const ph=(t*2.2+R())%1,sp=(R()-.5)*ph*90;X.fillStyle=`rgba(200,235,255,${.45*(1-ph*.6)})`;circ(lerp(x0,x1,ph)+sp*.4,lerp(y0,y1,ph)+sp,1.5+ph*4);X.fill();}for(let i=0;i<10;i++){const ph=(t*.6+R())%1;X.fillStyle=`rgba(200,230,255,${.10*(1-ph)})`;circ(x1+(R()-.5)*180,y1-ph*130,26+ph*50);X.fill();}X.restore();});
wrap('lance',orig=>function(x,y,ang,t,on){orig(x,y,ang,t,on);if(on)tag('spray');});
wrap('foam',orig=>function(x,y,w,h,amt,seed){orig(x,y,w,h,amt,seed);if(amt>0){tag('foam');X.save();X.globalCompositeOperation='lighter';const R=rnd((seed||2)+5);for(let i=0;i<Math.min(40,w/14);i++){const px=x+R()*w,py=y+R()*h,r=4+R()*7,hue=(i*37+AUD_T*60)%360;X.strokeStyle=`hsla(${hue},90%,70%,.35)`;X.lineWidth=2;circ(px,py,r*amt);X.stroke();}X.restore();}});
wrap('drops',orig=>function(x,y,n,t,spread,len,seed){orig(x,y,n,t,spread,len,seed);tag('drip');});
wrap('steam',orig=>function(x,y,t,n,s,a){orig(x,y,t,n,s,a);tag('steam');});
wrap('polisherTool',orig=>function(x,y,sc,t,col){orig(x,y,sc,t,col);tag('polisher');});
wrap('sprayMist',orig=>function(x,y,dir,t,len,col){orig(x,y,dir,t,len,col);tag('mist');});
wrap('sprayBottle',orig=>function(...a){orig(...a);});
wrap('magnifier',orig=>function(cx,cy,r,draw){orig(cx,cy,r,draw);addG(cx-r*.35,cy-r*.4,r*.5,'rgba(255,255,255,A)',.18);});
// ---------- jurnal pentru „pop”-uri ----------
wrap('popLabel',orig=>function(s,x,y,at,size,bg,fg,t){logPop('label',at);return orig(s,x,y,at,size,bg,fg,t);});
wrap('popCheck',orig=>function(x,y,r,at,t){logPop('check',at);return orig(x,y,r,at,t);});
wrap('popCross',orig=>function(x,y,r,at,t){logPop('cross',at);return orig(x,y,r,at,t);});
wrap('bigText',orig=>function(s,x,y,size,col,at,t){logPop('label',at);return orig(s,x,y,size,col,at,t);});
// ---------- randare: camera care respira + atmosfera + gradare ----------
const baseS={};
window.render=function(t){AUD_T=t;
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#0f141a';X.fillRect(0,0,W,H);
 let sc=SCENES.find(s=>t>=s.t0&&t<s.t1)||SCENES[SCENES.length-1];const si=SCENES.indexOf(sc);CUR=si;
 const lt=t-sc.t0,d=sc.t1-sc.t0;
 X.save();X.setTransform(SAFE_S,0,0,SAFE_S,SAFE_X,SAFE_Y);SAFE_ON=true;
 const z=lerp(1.06,1,eo(prog(lt,0,.35)));
 const isCard=sc.id==='share'||sc.id==='follow';
 // miscare lenta de camera: impingere usoara + deriva laterala alternanta
 const k=eio(prog(lt,0,Math.max(d,1)));const NOCAM=window.NOCAM||(window.NOCAM_S||[]).includes(si);const dz=(isCard||NOCAM)?1:lerp(1,1.02,k);const dir=(si%2?1:-1);const px=(isCard||NOCAM)?0:dir*lerp(-6,6,k),py=0;
 X.translate(W/2,H/2);X.scale(z*dz,z*dz);X.translate(-W/2+px,-H/2+py);window.BASE=X.getTransform();
 S[sc.id](lt,d);
 if(!isCard){motes(t,'rgba(255,255,255,',14,si+11);}
 X.restore();SAFE_ON=false;
 // gradare: contrast moale + vigneta mai calda
 X.save();X.globalCompositeOperation='soft-light';X.fillStyle='rgba(255,180,120,.10)';X.fillRect(0,0,W,H*.5);X.fillStyle='rgba(60,110,200,.10)';X.fillRect(0,H*.5,W,H*.5);X.restore();
 vignette();
 const fl=1-prog(lt,0,.12);if(fl>0&&sc.t0>0){X.fillStyle=`rgba(255,255,255,${fl*.18})`;X.fillRect(0,0,W,H);}
 drawCaption(t);
 CUR=null;
};
})();
