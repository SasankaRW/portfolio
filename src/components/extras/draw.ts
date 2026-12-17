/* eslint-disable */
// @ts-nocheck
/* Canvas drawing ported as-is from the approved preview (docs/design/library-preview/a3.js). */
import { fitCanvas } from '@/lib/canvas';
import { prefersReduced } from '@/lib/useReducedMotion';
const TAU = Math.PI * 2, R = Math.random;
const still = prefersReduced();
const FONT = (v: string) => getComputedStyle(document.documentElement).getPropertyValue(v) || 'sans-serif';
export const makeHoop=(cv,onScore)=>{let g=fitCanvas(cv),lw=cv.offsetWidth;const st={b:null,drag:null,score:0,best:0,flash:0,msg:'Pull back and let go'};
 const reset=()=>{st.b={x:g.w*.17,y:g.h*.72,vx:0,vy:0,fly:false,t:0,scored:false,prevY:0}};reset();
 const hoopX=()=>g.w*.8,rimY=()=>g.h*.38,rimW=()=>Math.min(60,g.w*.13),br=()=>Math.max(11,Math.min(16,g.w*.035));
 const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 cv.onpointerdown=e=>{const[x,y]=pos(e);if(st.b.fly)return;if(Math.hypot(x-st.b.x,y-st.b.y)<60){st.drag=[x,y];cv.setPointerCapture(e.pointerId)}};
 cv.onpointermove=e=>{if(st.drag)st.drag=pos(e)};
 cv.onpointerup=e=>{if(!st.drag)return;const dx=st.b.x-st.drag[0],dy=st.b.y-st.drag[1];st.drag=null;if(Math.hypot(dx,dy)<10)return;const k=Math.sqrt(g.h)/18*.95*6;st.b.vx=dx*k;st.b.vy=dy*k;st.b.fly=true;st.b.t=0};
 const collide=(px,py,b,r)=>{const dx=b.x-px,dy=b.y-py,d=Math.hypot(dx,dy);if(d<r&&d>0){const nx=dx/d,ny=dy/d,v=b.vx*nx+b.vy*ny;if(v<0){b.vx-=1.7*v*nx;b.vy-=1.7*v*ny}b.x=px+nx*r;b.y=py+ny*r}};
 return(t,dt)=>{if(cv.offsetWidth!=lw){lw=cv.offsetWidth;g=fitCanvas(cv);reset()}const b=st.b,r=br(),hx=hoopX(),ry=rimY(),rw=rimW(),G=g.h*2.6;dt=Math.min(dt||16,32)/1000;
  if(b.fly){b.t+=dt;b.prevY=b.y;b.vy+=G*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;collide(hx-rw/2,ry,b,r+2);collide(hx+rw/2,ry,b,r+2);
   const bx=hx+rw/2+8;if(b.x+r>bx&&b.y>ry-g.h*.22&&b.y<ry+10&&b.vx>0){b.vx=-b.vx*.6;b.x=bx-r}
   if(!b.scored&&b.prevY<ry&&b.y>=ry&&b.x>hx-rw/2+2&&b.x<hx+rw/2-2&&b.vy>0){b.scored=true;st.score++;st.best=Math.max(st.best,st.score);st.flash=t;st.msg=['Nice shot','Swish','Buckets','On fire'][Math.min(3,st.score-1)];onScore&&onScore(st.score)}
   if(b.y>g.h+40||b.x<-40||b.x>g.w+40||b.t>4){if(!b.scored){st.score=0;st.msg='Missed. Try again'}reset()}}
  g.clearRect(0,0,g.w,g.h);
  /* court */g.fillStyle='#2a1d17';g.fillRect(0,g.h*.88,g.w,g.h*.12);g.strokeStyle='rgba(255,171,115,.35)';g.lineWidth=2;g.beginPath();g.arc(hx,g.h*.88,g.w*.38,Math.PI,Math.PI*1.5);g.stroke();
  /* pole, board */g.fillStyle='#4a4a56';g.fillRect(hx+rw/2+18,ry-6,6,g.h*.88-ry+6);g.fillStyle='#e2e2e9';g.fillRect(hx+rw/2+8,ry-g.h*.22,8,g.h*.26);g.strokeStyle='#ff7a66';g.lineWidth=2;g.strokeRect(hx-rw/2+6,ry-g.h*.1,rw-6,g.h*.09);
  /* net */g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.2;const sway=Math.max(0,1-(t-st.flash)/600)*6;for(let i=0;i<=4;i++){const x0=hx-rw/2+i*rw/4,x1=hx-rw/3.2+i*rw/6.4;g.beginPath();g.moveTo(x0,ry);g.lineTo(x1+Math.sin(t/60+i)*sway,ry+rw*.7);g.stroke()}for(let j=1;j<=2;j++){g.beginPath();g.moveTo(hx-rw/2+j*3,ry+j*rw*.23);g.lineTo(hx+rw/2-j*3,ry+j*rw*.23);g.stroke()}
  /* aim */if(st.drag){const dx=b.x-st.drag[0],dy=b.y-st.drag[1],k=Math.sqrt(g.h)/18*.95*6;let x=b.x,y=b.y,vx=dx*k,vy=dy*k;g.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<14;i++){const s=.05;vy+=G*s;x+=vx*s;y+=vy*s;g.beginPath();g.arc(x,y,2.4,0,TAU);g.fill()}g.strokeStyle='rgba(255,171,115,.6)';g.lineWidth=2;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(st.drag[0],st.drag[1]);g.stroke()}
  /* ball */const bx=st.drag&&!b.fly?b.x-(b.x-st.drag[0])*.25:b.x,by=st.drag&&!b.fly?b.y-(b.y-st.drag[1])*.25:b.y;g.save();g.translate(bx,by);g.rotate(b.fly?b.t*8:0);g.fillStyle='#f0884a';g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.strokeStyle='#5a2a12';g.lineWidth=1.4;g.beginPath();g.moveTo(-r,0);g.lineTo(r,0);g.moveTo(0,-r);g.lineTo(0,r);g.stroke();g.beginPath();g.arc(-r*1.25,0,r*.85,-.9,.9);g.stroke();g.beginPath();g.arc(r*1.25,0,r*.85,Math.PI-.9,Math.PI+.9);g.stroke();g.restore();
  /* rim front */g.strokeStyle='#ff5a3c';g.lineWidth=4;g.beginPath();g.moveTo(hx-rw/2,ry);g.lineTo(hx+rw/2+8,ry);g.stroke();
  /* text */g.fillStyle='#fff';g.font=`900 ${Math.round(g.h*.16)}px ${FONT('--f-flex')}`;g.textAlign='left';g.textBaseline='top';g.fillText(st.score,18,14);g.font=`600 13px ${FONT('--f-flex')}`;g.fillStyle='rgba(255,255,255,.75)';g.fillText(`${st.msg} · best ${st.best}`,20,18+g.h*.16)}};
