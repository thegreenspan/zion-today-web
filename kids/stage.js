// Shared by the canvas games: sizing, touch position, sky, text and bits of light.
const c=$('#c'),x=c.getContext('2d'),SKY=new Image();SKY.src='art/world.webp';let W=360,H=600,clock=0,onfit;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function fit(){const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!r.height)return;c.width=r.width*d;c.height=r.height*d;const s=r.height/600;W=r.width/s;x.setTransform(d*s,0,0,d*s,0,0);onfit?.()}
const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
function sky(a=.72,sh=0){const s=Math.max(W/600,H/620);if(SKY.complete&&SKY.width)x.drawImage(SKY,W/2-310*s+sh,H/2-330*s,620*s,640*s);x.fillStyle=`rgba(20,11,54,${a})`;x.fillRect(-20,-20,W+40,H+40)}
function txt(s,px,py,z,col='#fff',line='#1b1040'){x.font=`700 ${z}px Frank,serif`;x.textAlign='center';x.direction=LANG==='he'?'rtl':'ltr';if(line){x.lineWidth=z/7;x.strokeStyle=line;x.lineJoin='round';x.strokeText(s,px,py)}x.fillStyle=col;x.fillText(s,px,py)}
let bits=[];function burst(px,py,n=14,col){for(let i=0;i<(calm?4:n);i++){const a=Math.random()*7,v=40+Math.random()*150;bits.push({x:px,y:py,u:Math.cos(a)*v,v:Math.sin(a)*v-50,a:1,col})}}
let says=[];const say=(s,px,py,col='#ffe9a0')=>says.push({s,x:px,y:py,col,a:1});
function extras(d){bits=bits.filter(b=>(b.x+=b.u*d,b.y+=b.v*d,b.v+=160*d,b.a-=d*1.3)>0);for(const b of bits){x.globalAlpha=b.a;spark(x,b.x,b.y,5,b.col)}says=says.filter(p=>(p.y-=40*d,p.a-=d*.9)>0);for(const p of says){x.globalAlpha=Math.min(1,p.a*1.7);txt(p.s,Math.max(80,Math.min(W-80,p.x)),p.y,24,p.col)}x.globalAlpha=1}
function hearts(n,of=3,y=H-16){x.font='20px sans-serif';x.textAlign='center';for(let i=0;i<of;i++){x.globalAlpha=i<n?1:.25;x.fillText('❤️',24+i*25,y)}x.globalAlpha=1}
// step(d) moves things, draw(d) paints them. __auto lets the tests run the clock by hand.
function loop(step,draw){let last=0;const f=t=>{const d=Math.min(.04,(t-last)/1000||0);last=t;if(!window.__auto&&!document.hidden){clock+=d;step(d)}draw(d);requestAnimationFrame(f)};addEventListener('resize',fit);fit();document.fonts.load('700 40px Frank','אבגA').then(fit,()=>{});requestAnimationFrame(f)}
const more=[T('More games','עוד משחקים'),()=>nav('./index.html'),1];const starRow=n=>el('h2',{},'⭐'.repeat(Math.max(1,n)));
const src=(e,h)=>el('p',{className:'src'},T(e,h));
