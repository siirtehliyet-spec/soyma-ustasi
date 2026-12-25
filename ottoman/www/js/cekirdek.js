// Ottoman Block - oyun kuralları (ekrandan bağımsız, denenebilir)
if(typeof require!=='undefined'&&typeof module!=='undefined'){const v=require('./veri.js');Object.assign(globalThis,{N:v.N,SHAPES:v.SHAPES,rot:v.rot,W_:v.W_,rngF:v.rngF})}
const LM=[0,1,3,6,10,15,21];
class Oyun{
 constructor(o){o=o||{};this.g=(o.grid||Array.from({length:N},()=>Array(N).fill(null))).map(r=>r.map(c=>c?{...c}:null));this.goals=(o.goals||[]).map(a=>({...a,left:a.left==null?a.n:a.left}));this.rnd=o.rnd||Math.random;this.classic=!!o.classic;this.score=o.score|0;this.combo=o.combo|0;this.since=o.since|0;this.ivy=o.ivy|0;this.used=o.used|0;this.p=o.pieces||null;if(!this.p)this.deal()}
 cells(p,at){return p.cells.map(([a,b])=>[at[0]+a,at[1]+b])}
 fits(p,at,g){g=g||this.g;for(const [a,b] of p.cells){const x=at[0]+a,y=at[1]+b;if(x<0||y<0||x>=N||y>=N||g[y][x])return false}return true}
 spots(p,g){const o=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(this.fits(p,[x,y],g))o.push([x,y]);return o}
 canAny(p){for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(this.fits(p,[x,y]))return true;return false}
 stuck(){return !this.p.some(p=>p&&this.canAny(p))}
 lines(g){g=g||this.g;const r=[],c=[];for(let i=0;i<N;i++){if(g[i].every(Boolean))r.push(i);let ok=true;for(let y=0;y<N;y++)if(!g[y][i]){ok=false;break}if(ok)c.push(i)}return{r,c}}
 mk(cells){const c=this.rnd()*6|0,p={cells,c,sp:{}};const q=this.rnd();if(cells.length>2){if(q<.018)p.sp[this.rnd()*cells.length|0]='tugra';else if(q<.075)p.sp[this.rnd()*cells.length|0]='gold'}return p}
 draw(max){const S=SHAPES.map((s,i)=>i).filter(i=>SHAPES[i].length<=(max||9));let w=S.reduce((s,i)=>s+W_[i],0)*this.rnd(),i=0;while((w-=W_[S[i]])>0)i++;let c=SHAPES[S[i]];for(let k=this.rnd()*4|0;k>0;k--)c=rot(c);if(this.rnd()<.5){const m=Math.max(...c.map(q=>q[0]));c=c.map(([x,y])=>[m-x,y])}return this.mk(c)}
 after(g,p,at){const h=g.map(r=>r.slice());for(const [x,y] of this.cells(p,at))h[y][x]={c:0};const L=this.lines(h);if(L.r.length+L.c.length){const mr=q=>q&&q.t==='mer'?q:null;for(const y of L.r)for(let x=0;x<N;x++)h[y][x]=mr(h[y][x]);for(const x of L.c)for(let y=0;y<N;y++)h[y][x]=mr(h[y][x])}return[h,L.r.length+L.c.length]}
 // üç parça uygun sırayla sığıyor mu (dar arama)
 solv(P,g,gen){if(!P.length)return true;for(let i=0;i<P.length;i++){const s=this.spots(P[i],g);if(!s.length)continue;const c=s.map(a=>{const [h,n]=this.after(g,P[i],a);let k=n*20;for(const [x,y] of this.cells(P[i],a))for(const [u,v] of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+u,Y=y+v;if(X<0||Y<0||X>=N||Y>=N||g[Y][X])k++}return[k,h]}).sort((a,b)=>b[0]-a[0]).slice(0,gen);for(const [,h] of c)if(this.solv(P.filter((_,j)=>j!==i),h,gen))return true}return false}
 helper(){for(let k=0;k<26;k++){const p=this.draw();for(const a of this.spots(p))if(this.after(this.g,p,a)[1])return p}return null}
 deal(){const free=this.g.flat().filter(c=>!c).length,fill=1-free/64,zor=this.classic?Math.min(.5,this.used/400):0;let P,ok=false;
  for(let k=0;k<30;k++){const mx=free<14?4:free<24?5:9;P=[this.draw(mx),this.draw(mx),this.draw(mx)];if(fill>.12&&this.rnd()<.35+fill*.5-zor*.4){const h=this.helper();if(h)P[this.rnd()*3|0]=h}if(this.solv(P,this.g,4)){ok=true;break}if(k>14&&this.rnd()<zor)break}
  if(!ok&&!P.some(p=>this.canAny(p)))for(const s of[1,2])P[s]=this.mk([[0,0]]);
  this.p=P;return P}
 goal(t,n){for(const a of this.goals)if(a.t===t&&a.left>0)a.left=Math.max(0,a.left-n)}
 won(){return this.goals.length>0&&this.goals.every(a=>a.left<=0)}
 // verilen hücreleri patlat; ev'e yazar
 hit(set,ev,arac){const q=[...set];for(let i=0;i<q.length;i++){const [x,y]=q[i].split(',').map(Number),c=this.g[y][x];if(c&&c.t==='tugra'&&!arac)for(let k=0;k<N;k++)for(const z of[k+','+y,x+','+k])if(!set.has(z)){set.add(z);q.push(z)}}
  for(const z of q){const [x,y]=z.split(',').map(Number),c=this.g[y][x];if(!c)continue;
   if(c.t==='mer')continue;
   if(c.t==='demir'){c.t='lock';ev.crack.push([x,y]);continue}
   if(c.t==='lock'){c.t='crack';ev.crack.push([x,y]);continue}
   if(c.t==='ice'){delete c.t;ev.melt.push([x,y]);continue}
   if(c.t==='crack')this.goal(c.s?'saat':'lock',1);else if(c.t){this.goal(c.t,1);if(c.t==='gem')ev.gem++;if(c.t==='chest')ev.chest++;if(c.t==='ivy')ev.ivyC++;if(c.t==='saat')ev.saat=(ev.saat|0)+1;if(c.t==='gold')ev.gold++}
   ev.out.push({x,y,c:c.c,t:c.t});this.g[y][x]=null}
  for(const {x,y} of ev.out)for(const [u,v] of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+u,Y=y+v;if(X<0||Y<0||X>=N||Y>=N)continue;const c=this.g[Y][X];if(c&&c.t==='ice'){delete c.t;ev.melt.push([X,Y])}}}
 place(i,at){const p=this.p[i],ev={out:[],crack:[],melt:[],gem:0,chest:0,ivyC:0,gold:0,spread:null,n:0,gain:0,clean:false,fever:false,cells:this.cells(p,at),p};
  ev.cells.forEach(([x,y],k)=>{this.g[y][x]={c:p.c};if(p.sp[k])this.g[y][x].t=p.sp[k]});this.p[i]=null;this.used++;
  let pts=p.cells.length;const {r,c}=this.lines(),n=r.length+c.length;ev.r=r;ev.cs=c;ev.n=n;
  if(n){this.combo++;this.since=0;const s=new Set();r.forEach(y=>{for(let x=0;x<N;x++)s.add(x+','+y)});c.forEach(x=>{for(let y=0;y<N;y++)s.add(x+','+y)});const k=s.size;this.hit(s,ev);
   ev.gain=Math.round(Math.max(k,ev.out.length)*10*(LM[Math.min(n,6)]/n)*(this.classic?Math.min(10,this.combo):1+.5*(this.combo-1))*Math.min(4,1+ev.gold)/5)*5;this.goal('line',n);
   ev.clean=this.g.every(q=>q.every(z=>!z||z.t==='mer'));if(ev.clean)ev.gain+=1000;
   if(this.classic){ev.kat=Math.min(10,this.combo);if(this.combo%5===0){ev.mega=true;ev.gain*=2}}
   else if(this.combo%5===0){ev.fever=true;const s2=new Set();this.g.forEach((q,y)=>q.forEach((z,x)=>{if(z)s2.add(x+','+y)}));const b=ev.out.length;this.hit(s2,ev);ev.gain+=1000*Math.min(5,this.combo/5);ev.feverFrom=b}
   pts+=ev.gain}
  else if(++this.since>=3)this.combo=0;
  if(ev.ivyC)this.ivy=0;else if(++this.ivy>=4){const o=[];this.g.forEach((q,y)=>q.forEach((z,x)=>{if(z&&z.t==='ivy')for(const [u,v] of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+u,Y=y+v;if(X>=0&&Y>=0&&X<N&&Y<N&&!this.g[Y][X])o.push([X,Y])}}));if(o.length){const [x,y]=o[this.rnd()*o.length|0];this.g[y][x]={c:3,t:'ivy'};const L=this.lines();if(L.r.length+L.c.length)this.g[y][x]=null;else ev.spread=[x,y]}this.ivy=0}
  this.g.forEach((q,y)=>q.forEach((z,x)=>{if(z&&z.t==='saat'&&--z.n<=0){z.t='lock';delete z.n;z.s=1;ev.dol=ev.dol||[];ev.dol.push([x,y])}}));
  this.score+=pts;ev.pts=pts;this.goal('score',pts);if(!this.p.some(Boolean)){this.deal();ev.dealt=true}
  ev.won=this.won();ev.lost=!ev.won&&this.stuck();return ev}
 tool(k,x,y){const ev={out:[],crack:[],melt:[],gem:0,chest:0,ivyC:0,gold:0,cells:[],n:0};const s=new Set();if(k==='hammer'){if(!this.g[y][x])return null;if(this.g[y][x].t==='mer'){this.g[y][x]=null;ev.out.push({x,y,c:0,t:'mer'});ev.gain=0;ev.won=this.won();return ev}if(this.g[y][x].t==='demir')this.g[y][x].t='lock';if(this.g[y][x].t==='lock')this.g[y][x].t='crack';if(this.g[y][x].t==='ice')delete this.g[y][x].t;s.add(x+','+y)}else for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<N&&Y<N&&this.g[Y][X])s.add(X+','+Y)}if(!s.size)return null;this.hit(s,ev,true);const g=ev.out.length*5;this.score+=g;this.goal('score',g);ev.gain=g;ev.won=this.won();ev.lost=!ev.won&&this.stuck();return ev}
 rotate(i){const p=this.p[i];if(!p)return;p.cells=rot(p.cells)}
 // reklamla devam: en dolu 2 satır açılır, üç küçük parça gelir
 rescue(){const ev={out:[],crack:[],melt:[],gem:0,chest:0,ivyC:0,gold:0,cells:[],n:0};const rows=[...Array(N).keys()].sort((a,b)=>this.g[b].filter(Boolean).length-this.g[a].filter(Boolean).length).slice(0,2),s=new Set();rows.forEach(y=>{for(let x=0;x<N;x++)if(this.g[y][x])s.add(x+','+y)});this.hit(s,ev,true);this.p=[0,1,2].map(()=>this.draw(3));for(let k=0;k<40&&this.stuck();k++)this.p[k%3]=this.mk([[0,0]]);ev.won=this.won();return ev}
 // klasikte reklamla devam: tahtaya uyan ve satır tamamlayan 3 blok önerisi (tahta silinmez)
 oneri(){let g=this.g.map(r=>r.slice());const P=[];for(let k=0;k<3;k++){let b=null,bs=-1e9;for(let q=0;q<70;q++){const p=q<69?this.draw(k?5:9):this.mk([[0,0]]);for(const a of this.spots(p,g)){const [h,n]=this.after(g,p,a);let s=n*40+p.cells.length*1.5;for(const [x,y] of this.cells(p,a))for(const [u,v] of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+u,Y=y+v;if(X<0||Y<0||X>=N||Y>=N||g[Y][X])s++}if(s>bs){bs=s;b=[p,h]}}}if(!b){P.push(this.mk([[0,0]]));continue}P.push(b[0]);g=b[1]}return P}
 json(){return{grid:this.g,goals:this.goals,classic:this.classic,score:this.score,combo:this.combo,since:this.since,ivy:this.ivy,used:this.used,pieces:this.p}}
}
if(typeof module!=='undefined')module.exports={Oyun};
