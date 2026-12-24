// The rules of "Let My People Go": maps, movement, guards and the six powers. No drawing here, so tests can play it too.
// First pass: Moshe runs, left to right. Second pass: the same map, right to left, with powers.
const TS=16,POW=['blood','frog','lice','hail','locust','dark'];
function mk(w,f){const g=Array.from({length:14},()=>Array(w).fill(' '));const R=(a,b,c,d,q='#')=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)g[y][x]=q},P=(x,y,q)=>g[y][x]=q;R(0,11,w-1,13);f(R,P);R(0,0,0,10);R(w-1,0,w-1,10);return g}
/* # wall  = thin floor  l thin floor, first pass only  ~ river  % dust  D dust, second pass  v vines  V vines, second pass
   K idol  d floor you see only in the dark  r hiding place  G guard  C lamp  1 2 people  S start  E end  w lamb stops */
const MAPS={
palace:mk(86,(R,P)=>{P(3,10,'S');R(8,9,10,10);R(15,10,16,10,'r');P(20,10,'G');
  R(18,7,24,7);R(18,3,24,3);R(24,4,24,6);R(18,4,18,6,'v');P(22,6,'1');P(26,10,'C');R(28,11,30,13,' ');
  R(33,9,35,10);R(36,7,46,10);R(39,6,40,6,'r');P(43,6,'G');P(49,10,'C');
  R(51,11,58,13,' ');R(51,11,58,11,'l');P(53,10,'d');P(54,10,'d');P(56,9,'d');P(57,9,'d');P(60,10,'C');
  R(63,6,69,6);R(63,2,69,2);R(69,3,69,5);P(67,5,'2');P(61,8,'d');P(62,8,'d');R(66,10,67,10,'r');P(70,10,'G');R(74,0,74,10,'V');P(77,10,'C');P(82,10,'E')}),
brick:mk(90,(R,P)=>{P(3,10,'S');P(9,10,'#');R(15,10,16,10,'r');P(13,10,'G');P(20,10,'#');
  R(22,8,28,8);R(28,9,28,10);R(22,9,22,10,'%');P(26,10,'1');P(30,10,'C');R(32,11,34,13,' ');
  R(37,11,49,13,' ');R(39,10,40,10,'=');R(43,8,44,8,'=');R(47,9,48,9,'=');P(50,10,'C');
  R(52,9,53,10);R(54,6,61,10);R(54,8,54,10);R(53,8,53,10);R(57,5,58,5,'r');P(59,5,'G');P(64,10,'C');R(66,0,67,10,'D');
  P(69,10,'#');R(71,8,77,8);R(71,9,71,10);R(77,9,77,10,'K');P(74,10,'2');R(81,10,82,10,'r');P(83,10,'G');P(79,10,'C');P(87,10,'E')}),
nile:mk(88,(R,P)=>{const W=(a,b)=>{R(a,11,b,12,'~')};P(3,10,'S');R(10,10,12,10,'r');P(15,10,'G');P(18,10,'C');
  W(20,26);P(22,10,'l');P(23,10,'l');P(28,10,'C');W(31,45);for(const x of[33,34,40,41,43])P(x,10,'l');R(36,9,38,13);P(37,8,'1');P(47,10,'C');
  R(50,6,56,6);R(50,2,56,2);R(56,3,56,5);P(54,5,'2');R(50,10,51,10,'r');P(55,10,'G');
  R(58,8,59,10);R(60,6,67,10);P(63,5,'C');P(69,10,'C');W(71,79);for(const x of[73,74,77])P(x,10,'l');P(81,10,'C');P(85,10,'E')}),
midian:mk(62,(R,P)=>{P(3,10,'S');P(12,10,'w');R(18,9,60,10);P(21,8,'w');R(25,7,60,8);P(28,6,'w');P(27,6,'C');R(32,5,60,6);P(34,4,'w');R(37,5,39,13,' ');P(41,4,'C');P(44,4,'w');P(50,4,'w');P(55,4,'E')}),
sea:mk(110,(R,P)=>{P(6,10,'S');P(16,10,'#');R(23,9,24,10);P(31,10,'#');R(32,9,34,10);R(38,10,38,10,'C');R(42,11,44,13,' ');P(50,10,'#');R(54,9,55,10);R(59,11,61,13,' ');P(64,10,'C');P(69,10,'#');R(70,8,73,10);R(77,11,79,13,' ');R(84,9,85,10);R(89,9,90,10);P(105,10,'E')})};
const STAGES=[['palace',1],['brick',1],['nile',1],['midian',1],['nile',2],['brick',2],['palace',2],['sea',1]],PWR={4:2,5:4,6:6};
function begin(n,freed=[]){const[th,ps]=STAGES[n],src=MAPS[th],w=src[0].length,S={n,th,ps,w,h:14,g:[],guards:[],people:[],lamps:[],lamb:[],li:0,ice:[],frog:null,dark:0,itch:0,cool:0,t:0,ev:[],vx:0,vy:0,face:ps===2?-1:1,on:false,coy:0,buf:0,held:false,won:false,dead:0,pow:POW.slice(0,PWR[n]||0),chase:null};
  src.forEach((r,y)=>r.forEach((q,x)=>{const c=[x*TS+8,(y+1)*TS];let k=q;if('SE12GCw'.includes(q)){k=' ';if(q==='S')S.s=c;if(q==='E')S.e=c;if(q==='G')S.guards.push({x:c[0],y:c[1],h:c[0],d:-1,a:0});if(q==='C')S.lamps.push(c);if(q==='w')S.lamb.push(c);if(q==='1'||q==='2')S.people.push({x:c[0],y:c[1],k:th+q,free:freed.includes(th+q)})}
    if(ps===1){if(q==='l')k='=';if(q==='D'||q==='V')k=' '}else{if(q==='l')k=' ';if(q==='D')k='%';if(q==='V')k='v'}S.g.push(k)}));S.lamb.sort((a,b)=>a[0]-b[0]);
  if(ps===2)[S.s,S.e]=[S.e,S.s];S.cp=S.s;if(th==='sea')S.chase=S.s[0]-150;[S.x,S.y]=S.s;return S}
const tl=(S,a,b)=>b<0?(a<=0||a>=S.w-1?'#':' '):b>=S.h||a<0||a>=S.w?(b>=S.h?' ':'#'):S.g[b*S.w+a],HARD=new Set(['#','%','v','K']);
function solid(S,px,py){const q=tl(S,Math.floor(px/TS),Math.floor(py/TS));if(HARD.has(q)||(q==='d'&&S.dark>0))return true;for(const i of S.ice)if(i.set&&px>=i.x&&px<i.x+TS&&py>=i.y&&py<i.y+TS)return true;return false}
const body=(S,x,y)=>solid(S,x-4,y-1)||solid(S,x+4,y-1)||solid(S,x-4,y-7)||solid(S,x+4,y-7)||solid(S,x-4,y-13)||solid(S,x+4,y-13);
const thin=(S,x,y,ny)=>{const r=Math.floor(ny/TS);return y<=r*TS&&ny>=r*TS&&(tl(S,Math.floor((x-3)/TS),r)==='='||tl(S,Math.floor((x+3)/TS),r)==='=')};
const under=(S,x,y)=>solid(S,x-3,y)||solid(S,x+3,y);
function hidden(S){return S.on&&Math.abs(S.vx)<.25&&tl(S,Math.floor(S.x/TS),Math.floor((S.y-4)/TS))==='r'}
function caught(S,why){if(S.dead)return;S.dead=1;S.ev.push(['caught',why])}
function revive(S){[S.x,S.y]=S.cp;S.vx=S.vy=0;S.dead=0;S.held=false;S.buf=0;S.dark=Math.min(S.dark,60);for(const g of S.guards){g.x=g.h;g.a=0;if(Math.abs(g.x-S.x)<90)g.d=g.x>S.x?1:-1}if(S.chase!==null)S.chase=S.x-170}
// one sixtieth of a second
function tick(S,i){if(S.won||S.dead)return;S.t++;if(S.cool)S.cool--;if(S.dark&&!--S.dark){S.ev.push(['light']);if(body(S,S.x,S.y))S.y=Math.ceil(S.y/TS)*TS}if(S.itch)S.itch--;
  const wet=tl(S,Math.floor(S.x/TS),Math.floor((S.y-3)/TS))==='B',max=wet?1.15:1.7,want=(i.r?1:0)-(i.l?1:0);if(want)S.face=want;S.vx+=Math.max(-.22,Math.min(.22,want*max-S.vx));
  if(i.j&&!S.held)S.buf=7;S.held=!!i.j;if(S.buf)S.buf--;S.coy=S.on?6:Math.max(0,S.coy-1);if(S.buf&&S.coy){S.vy=-5;S.on=false;S.coy=S.buf=0;S.ev.push(['jump']);S.bounce=0}
  S.vy=Math.min(wet?2.2:5.2,S.vy+(wet?.2:.25));if(!i.j&&S.vy<-2.2&&!S.bounce)S.vy=-2.2;
  for(let m=Math.abs(S.vx),d=Math.sign(S.vx);m>0;m--){const nx=S.x+d*Math.min(1,m);if(body(S,nx,S.y)){S.vx=0;break}S.x=nx}
  const was=S.on;S.on=false;for(let m=Math.abs(S.vy),d=Math.sign(S.vy);m>0;m--){const q=Math.min(1,m),ny=S.y+d*q;if(d>0){if(under(S,S.x,ny)||thin(S,S.x,S.y,ny)){S.y=Math.floor(ny/TS)*TS;for(const c of S.ice)if(Math.abs(c.y-ny)<2)S.y=c.y;S.vy=0;S.on=true;S.bounce=0;if(!was)S.ev.push(['land']);break}}else if(body(S,S.x,ny)){S.vy=0;break}S.y=ny}
  if(S.frog&&S.vy>=0&&Math.abs(S.x-S.frog.x)<12&&S.y>=S.frog.y-13&&S.y<=S.frog.y-3&&!S.on){S.vy=-7.2;S.bounce=1;S.frog.q=14;S.ev.push(['bounce'])}if(S.frog?.q)S.frog.q--;
  for(const c of S.ice){c.t--;if(!c.set){c.v=Math.min(6,c.v+.3);for(let m=c.v;m>0;m--){const below=[2,8,14].some(o=>{const X=c.x+o,Y=c.y+TS,q=tl(S,Math.floor(X/TS),Math.floor(Y/TS));return HARD.has(q)||(q==='d'&&S.dark)||q==='='||S.ice.some(z=>z!==c&&X>=z.x&&X<z.x+TS&&Y>=z.y&&Y<z.y+TS)});if(below){c.set=1;c.y=Math.floor((c.y+8)/TS)*TS;S.ev.push(['thud']);if(body(S,S.x,S.y))c.t=0;break}c.y++}if(c.y>S.h*TS)c.t=0}}S.ice=S.ice.filter(c=>c.t>0);
  const mt=tl(S,Math.floor(S.x/TS),Math.floor((S.y-2)/TS));if(mt==='~')caught(S,'croc');if(S.y>S.h*TS+20)caught(S,'pit');
  const hid=hidden(S);for(const g of S.guards){const near=Math.abs(g.x-S.x),still=S.dark||(S.itch&&g.itch);if(!S.itch)g.itch=0;if(still){g.a=0;continue}const dx=S.x-g.x;let sees=!hid&&Math.abs(S.y-g.y)<22&&dx*g.d>0&&near<92;if(sees)for(let q=g.x;Math.abs(q-g.x)<near;q+=g.d*8)if(solid(S,q,g.y-8)){sees=false;break}if(sees){if(!g.a)S.ev.push(['seen']);g.a=70}else if(g.a)g.a--;
    const sp=g.a?1.35:.55,nx=g.x+g.d*sp,lim=g.a?120:68;if(solid(S,nx+g.d*6,g.y-8)||!solid(S,nx+g.d*5,g.y+2)||Math.abs(nx-g.h)>lim&&Math.sign(nx-g.h)===g.d)g.d*=-1;else g.x=nx;if(near<9&&Math.abs(S.y-g.y)<14&&!hid)caught(S,'guard')}
  for(const l of S.lamps)if(S.cp!==l&&Math.abs(l[0]-S.x)<10&&Math.abs(l[1]-S.y)<18&&(S.ps===1?l[0]>S.cp[0]:l[0]<S.cp[0])){S.cp=l;S.ev.push(['lamp'])}
  for(const p of S.people){const d=Math.abs(p.x-S.x);if(!p.free&&S.ps===2&&d<13&&Math.abs(p.y-S.y)<18){p.free=true;S.ev.push(['free',p.k])}}
  if(S.lamb.length&&S.li<S.lamb.length-1&&S.x>S.lamb[S.li][0]-44){S.li++;S.ev.push(['lamb'])}
  if(S.chase!==null){S.chase+=S.x-S.chase>260?1.7:1.28;if(S.chase>S.x-14)caught(S,'chariot')}
  if(Math.abs(S.x-S.e[0])<9&&Math.abs(S.y-S.e[1])<20&&!S.dead){S.won=true;S.ev.push(['won'])}}
// change every joined tile of one kind that starts near Moshe
function flood(S,from,to,reach){const a=S.x/TS,b=(S.y-8)/TS,todo=[],hit=[];S.g.forEach((q,i)=>{if(q===from&&Math.hypot(i%S.w+.5-a,Math.floor(i/S.w)+.5-b)<reach)todo.push(i)});while(todo.length){const i=todo.pop();if(S.g[i]!==from)continue;S.g[i]=to;hit.push(i);for(const d of[1,-1,S.w,-S.w])if(S.g[i+d]===from)todo.push(i+d)}return hit}
function cast(S,k){if(S.dead||S.won||S.cool||!S.pow.includes(k))return false;let ok=true,hit=[];
  if(k==='blood'){hit=flood(S,'~','B',6);ok=hit.length>0}
  if(k==='lice'){hit=flood(S,'%',' ',6);for(const g of S.guards)if(Math.abs(g.x-S.x)<140){g.itch=1;S.itch=330}ok=hit.length>0||S.itch===330}
  if(k==='locust'){hit=flood(S,'v',' ',7);ok=hit.length>0}
  if(k==='dark'){if(S.dark>60)return false;S.dark=480}
  if(k==='frog'){const x=S.x+S.face*22;let y=Math.floor((S.y-1)/TS)*TS;ok=false;if(!solid(S,x,y+8))for(let n=1;n<6;n++){const q=tl(S,Math.floor(x/TS),y/TS+n);if(q==='~')break;if(HARD.has(q)||q==='='||(q==='d'&&S.dark)||solid(S,x,y+n*TS+2)){S.frog={x,y:y+n*TS,q:0};ok=true;break}}}
  if(k==='hail'){if(!S.on)return false;hit=flood(S,'K',' ',6);const cx=Math.floor((S.x+S.face*20)/TS)*TS;let y=Math.floor((S.y-1)/TS)*TS-48;while(y<S.y&&solid(S,cx+8,y+8))y+=TS;if(y<S.y&&!(cx<S.x+5&&cx+TS>S.x-5)){if(S.ice.length>1)S.ice.shift();S.ice.push({x:cx,y,v:1,t:720})}else ok=hit.length>0}
  S.cool=ok?22:12;S.ev.push([ok?'cast':'nope',k,hit]);return ok}
if(typeof module!=='undefined')module.exports={begin,tick,cast,revive,STAGES,MAPS,TS,POW};
