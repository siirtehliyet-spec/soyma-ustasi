'use strict';
// ================= Sultan Match — match-3 prototype =================
const $=id=>document.getElementById(id);
const rnd=Math.random,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const COLS=8,ROWS=9,NC=5;
const KEY='sm_save_v1';
let SV;try{SV=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!SV)SV={lvl:1,stars:0,coins:200,tasks:{},hammer:3,shuffle:2};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}};

// ---------- sound
let AC=null;function snd(f,d,t,v){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=t||'sine';o.frequency.value=f;o.connect(g);g.connect(AC.destination);const n=AC.currentTime;g.gain.setValueAtTime(v||.07,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.start(n);o.stop(n+d)}catch(e){}}
let combo=0;const SND={swap:()=>snd(520,.08,'triangle',.05),pop:()=>{const f=600+combo*90;snd(f,.12,'sine',.08);setTimeout(()=>snd(f*1.5,.1,'sine',.05),50)},bad:()=>snd(180,.18,'triangle',.08),boom:()=>{snd(90,.35,'sawtooth',.06);snd(140,.25,'square',.03)},win:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>snd(f,.25,'triangle',.08),i*120))};

// ---------- art (procedural placeholders; Gemini art plugs in here later)
const COLORS=['#e53935','#1e63d6','#f5b800','#2fa84f','#8e3ec9'];
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const SPRITE={};
function makeSprite(key,draw){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.translate(64,64);draw(g);SPRITE[key]=c}
function shine(g,x,y,r){const gr=g.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function buildSprites(){
 // 0 red lokum
 makeSprite('p0',g=>{g.shadowColor='rgba(0,0,0,.35)';g.shadowOffsetY=5;g.shadowBlur=6;const gr=g.createLinearGradient(0,-46,0,46);gr.addColorStop(0,'#ff6b6b');gr.addColorStop(1,'#b3121f');g.fillStyle=gr;rr(g,-44,-40,88,84,20);g.fill();g.shadowColor='transparent';
  g.fillStyle='#ff8a8a';rr(g,-38,-38,76,30,14);g.fill();g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<26;i++){g.beginPath();g.arc(-36+((i*37)%72),-34+((i*53)%70),2.2,0,7);g.fill()}shine(g,-18,-22,16)});
 // 1 blue nazar
 makeSprite('p1',g=>{g.shadowColor='rgba(0,0,0,.35)';g.shadowOffsetY=5;g.shadowBlur=6;const gr=g.createRadialGradient(-12,-14,6,0,0,48);gr.addColorStop(0,'#4f8cff');gr.addColorStop(1,'#0b2f8a');g.fillStyle=gr;g.beginPath();g.arc(0,0,46,0,7);g.fill();g.shadowColor='transparent';
  g.fillStyle='#fff';g.beginPath();g.arc(0,0,28,0,7);g.fill();g.fillStyle='#7cc4ff';g.beginPath();g.arc(0,0,20,0,7);g.fill();g.fillStyle='#0a1430';g.beginPath();g.arc(0,0,11,0,7);g.fill();shine(g,-16,-20,14)});
 // 2 gold crescent coin
 makeSprite('p2',g=>{g.shadowColor='rgba(0,0,0,.35)';g.shadowOffsetY=5;g.shadowBlur=6;const gr=g.createLinearGradient(-40,-40,40,40);gr.addColorStop(0,'#fff27a');gr.addColorStop(.5,'#f5b800');gr.addColorStop(1,'#b07000');g.fillStyle=gr;g.beginPath();g.arc(0,0,44,0,7);g.fill();g.shadowColor='transparent';
  g.lineWidth=5;g.strokeStyle='#ffe066';g.beginPath();g.arc(0,0,36,0,7);g.stroke();g.fillStyle='#c98a00';g.beginPath();g.arc(-4,0,22,0,7);g.fill();g.fillStyle=gr;g.beginPath();g.arc(4,-3,19,0,7);g.fill();
  g.fillStyle='#c98a00';star(g,16,2,7,3);shine(g,-16,-20,14)});
 // 3 green tulip gem
 makeSprite('p3',g=>{g.shadowColor='rgba(0,0,0,.35)';g.shadowOffsetY=5;g.shadowBlur=6;const gr=g.createLinearGradient(0,-46,0,46);gr.addColorStop(0,'#7ff08a');gr.addColorStop(1,'#137a33');g.fillStyle=gr;
  g.beginPath();g.moveTo(0,44);g.bezierCurveTo(-44,24,-46,-18,-30,-40);g.lineTo(-14,-18);g.lineTo(0,-46);g.lineTo(14,-18);g.lineTo(30,-40);g.bezierCurveTo(46,-18,44,24,0,44);g.fill();g.shadowColor='transparent';
  g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;g.beginPath();g.moveTo(0,40);g.lineTo(0,-20);g.stroke();shine(g,-14,-6,16)});
 // 4 purple iznik tile
 makeSprite('p4',g=>{g.shadowColor='rgba(0,0,0,.35)';g.shadowOffsetY=5;g.shadowBlur=6;g.rotate(Math.PI/4);const gr=g.createLinearGradient(-30,-30,30,30);gr.addColorStop(0,'#c58bff');gr.addColorStop(1,'#5a1a9a');g.fillStyle=gr;rr(g,-32,-32,64,64,12);g.fill();g.shadowColor='transparent';g.rotate(-Math.PI/4);
  g.fillStyle='#fff';for(let i=0;i<6;i++){g.save();g.rotate(i*Math.PI/3);g.beginPath();g.ellipse(0,-13,6,11,0,0,7);g.fill();g.restore()}g.fillStyle='#ffd24a';g.beginPath();g.arc(0,0,6,0,7);g.fill();shine(g,-12,-22,14)});
 // specials
 makeSprite('rh',g=>{rocket(g)});makeSprite('rv',g=>{g.rotate(Math.PI/2);rocket(g)});
 makeSprite('bomb',g=>{g.shadowColor='rgba(0,0,0,.4)';g.shadowOffsetY=5;g.shadowBlur=6;const gr=g.createRadialGradient(-12,-6,4,0,6,44);gr.addColorStop(0,'#6a6a7a');gr.addColorStop(1,'#141420');g.fillStyle=gr;g.beginPath();g.arc(0,8,38,0,7);g.fill();g.shadowColor='transparent';
  g.fillStyle='#c9a24a';rr(g,-10,-36,20,12,3);g.fill();g.strokeStyle='#8a5a20';g.lineWidth=5;g.beginPath();g.moveTo(0,-36);g.quadraticCurveTo(10,-50,22,-46);g.stroke();g.fillStyle='#ffcc00';star(g,26,-48,10,4);shine(g,-14,-6,14)});
 makeSprite('light',g=>{const gr=g.createRadialGradient(0,0,4,0,0,48);gr.addColorStop(0,'#fff');gr.addColorStop(.45,'#7cd0ff');gr.addColorStop(1,'#1e3ad6');g.fillStyle=gr;g.beginPath();g.arc(0,0,44,0,7);g.fill();
  for(let i=0;i<5;i++){g.fillStyle=COLORS[i];g.beginPath();g.arc(Math.cos(i*1.256)*26,Math.sin(i*1.256)*26,7,0,7);g.fill()}g.fillStyle='#0a1430';g.beginPath();g.arc(0,0,9,0,7);g.fill();shine(g,-14,-18,14)});
 // boxes
 makeSprite('box1',g=>crate(g,'#d9a35a','#8a5a20'));makeSprite('box2',g=>crate(g,'#b07a3a','#5a3510',1));
}
function star(g,x,y,R,r){g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,d=i%2?r:R;g.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)}g.closePath();g.fill()}
function rocket(g){g.shadowColor='rgba(0,0,0,.35)';g.shadowOffsetY=4;g.shadowBlur=5;const gr=g.createLinearGradient(0,-16,0,16);gr.addColorStop(0,'#ff6a5a');gr.addColorStop(1,'#a01010');g.fillStyle=gr;rr(g,-34,-15,60,30,12);g.fill();g.shadowColor='transparent';
 g.fillStyle='#ffd24a';g.beginPath();g.moveTo(26,-15);g.lineTo(46,0);g.lineTo(26,15);g.fill();g.fillStyle='#ffd24a';g.fillRect(-34,-15,8,30);g.fillStyle='#fff';g.fillRect(-12,-15,6,30);
 g.fillStyle='#ff9a00';g.beginPath();g.moveTo(-34,-10);g.lineTo(-48,0);g.lineTo(-34,10);g.fill();g.fillStyle='#ffe066';g.beginPath();g.moveTo(-34,-5);g.lineTo(-42,0);g.lineTo(-34,5);g.fill()}
function crate(g,c1,c2,iron){g.shadowColor='rgba(0,0,0,.35)';g.shadowOffsetY=5;g.shadowBlur=6;g.fillStyle=c1;rr(g,-50,-50,100,100,10);g.fill();g.shadowColor='transparent';g.strokeStyle=c2;g.lineWidth=7;rr(g,-46,-46,92,92,8);g.stroke();
 g.beginPath();g.moveTo(-42,-42);g.lineTo(42,42);g.moveTo(42,-42);g.lineTo(-42,42);g.stroke();if(iron){g.fillStyle='#9aa0aa';for(const [x,y] of [[-38,-38],[38,-38],[-38,38],[38,38]]){g.beginPath();g.arc(x,y,6,0,7);g.fill()}}}

// sultan portrait (procedural, original character)
function drawSultan(g,S){g.save();g.scale(S/520,S/520);
 g.fillStyle='#2a5fb5';g.beginPath();g.ellipse(260,560,230,170,0,0,7);g.fill();g.fillStyle='#f5c04a';g.fillRect(240,400,40,160);
 g.fillStyle='#f2b98a';g.beginPath();g.ellipse(260,290,120,130,0,0,7);g.fill();
 g.fillStyle='#e8a070';g.beginPath();g.ellipse(145,300,22,32,0,0,7);g.fill();g.beginPath();g.ellipse(375,300,22,32,0,0,7);g.fill();
 // beard
 g.fillStyle='#5a3a22';g.beginPath();g.moveTo(150,320);g.quadraticCurveTo(160,450,260,470);g.quadraticCurveTo(360,450,370,320);g.quadraticCurveTo(330,380,260,382);g.quadraticCurveTo(190,380,150,320);g.fill();
 // mustache
 g.fillStyle='#4a2a14';g.beginPath();g.moveTo(260,330);g.bezierCurveTo(220,300,170,320,160,350);g.bezierCurveTo(200,340,230,350,260,345);g.bezierCurveTo(290,350,320,340,360,350);g.bezierCurveTo(350,320,300,300,260,330);g.fill();
 g.fillStyle='#8a2a2a';g.beginPath();g.ellipse(260,365,22,10,0,0,Math.PI);g.fill();
 // nose, eyes
 g.fillStyle='#e29a6a';g.beginPath();g.ellipse(260,300,20,26,0,0,7);g.fill();
 for(const x of [215,305]){g.fillStyle='#fff';g.beginPath();g.ellipse(x,262,20,22,0,0,7);g.fill();g.fillStyle='#3a2210';g.beginPath();g.arc(x+3,265,11,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+7,260,4,0,7);g.fill()}
 g.strokeStyle='#4a2a14';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(190,228);g.quadraticCurveTo(215,214,238,228);g.moveTo(282,228);g.quadraticCurveTo(305,214,330,228);g.stroke();
 // turban
 const tg=g.createLinearGradient(0,60,0,220);tg.addColorStop(0,'#ffffff');tg.addColorStop(1,'#e8dcc8');g.fillStyle=tg;g.beginPath();g.ellipse(260,175,150,92,0,0,7);g.fill();
 g.strokeStyle='#d8c8a8';g.lineWidth=6;for(let i=0;i<4;i++){g.beginPath();g.ellipse(260,180+i*6,140-i*8,70-i*10,0,Math.PI*1.05,Math.PI*1.95);g.stroke()}
 g.fillStyle='#c2185b';g.beginPath();g.ellipse(260,110,52,34,0,Math.PI,0);g.fill();
 g.fillStyle='#f5c04a';g.beginPath();g.arc(260,170,26,0,7);g.fill();g.fillStyle='#e53935';g.beginPath();g.arc(260,170,15,0,7);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(254,164,5,0,7);g.fill();
 g.strokeStyle='#ffffff';g.lineWidth=10;g.beginPath();g.moveTo(260,148);g.quadraticCurveTo(280,90,262,40);g.stroke();g.fillStyle='#4fc3f7';g.beginPath();g.ellipse(262,48,12,26,.3,0,7);g.fill();
 g.restore()}

// ---------- levels
function levelDef(n){const r=k=>{let x=Math.sin(n*99.13+k*7.7)*10000;return x-Math.floor(x)};
 const boxes=[];const g=[];
 if(n>=3){const rowsB=n<8?1:n<15?2:3;for(let i=0;i<rowsB;i++){const row=ROWS-1-i;for(let c=0;c<COLS;c++)if(n%2||c%2===i%2)boxes.push([row,c,n>=10&&i===0?2:1])}}
 if(n>=6&&n%3===0){for(let c=2;c<6;c++)boxes.push([4,c,1])}
 const ncol=n<5?1:2;const used=new Set();for(let i=0;i<ncol;i++){let k=Math.floor(r(i)*NC);while(used.has(k))k=(k+1)%NC;used.add(k);g.push({k,n:12+Math.floor(n*1.6)+Math.floor(r(i+3)*6)})}
 if(boxes.length)g.push({box:true,n:boxes.reduce((a,b)=>a+b[2],0)});
 return{moves:clamp(28-Math.floor(n/3),18,28)+(boxes.length?4:0),goals:g,boxes}}

// ---------- board state
const cv=$('board'),cx=cv.getContext('2d');let CS=48,BW=0,BH=0,DPR=1;
let grid=[],box=[],goals=[],moves=0,busy=false,lvl=null,over=false,uid=0;
const parts=[],beams=[];
function P(k,sp){return{k,sp:sp||null,id:++uid,x:0,y:0,s:1,die:0}}
function inB(r,c){return r>=0&&r<ROWS&&c>=0&&c<COLS}
function layout(){DPR=Math.min(2,devicePixelRatio||1);const wrap=$('boardWrap');const W=Math.min(480,innerWidth*.96),H=wrap.clientHeight-4;CS=Math.floor(Math.min(W/COLS,H/ROWS));BW=CS*COLS;BH=CS*ROWS;
 cv.width=BW*DPR;cv.height=BH*DPR;cv.style.width=BW+'px';cv.style.height=BH+'px';cx.setTransform(DPR,0,0,DPR,0,0)}
addEventListener('resize',()=>{if($('game').classList.contains('on'))layout()});
function randK(){return(rnd()*NC)|0}
function startLevel(n){lvl=levelDef(n);moves=lvl.moves;over=false;busy=false;goals=lvl.goals.map(g=>({...g,left:g.n}));
 grid=[];box=[];for(let r=0;r<ROWS;r++){grid.push(Array(COLS).fill(null));box.push(Array(COLS).fill(0))}
 for(const [r,c,hp] of lvl.boxes)box[r][c]=hp;
 do{for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(box[r][c]){grid[r][c]=null;continue}let k;do{k=randK()}while((c>=2&&grid[r][c-1]&&grid[r][c-2]&&grid[r][c-1].k===k&&grid[r][c-2].k===k)||(r>=2&&grid[r-1][c]&&grid[r-2][c]&&grid[r-1][c].k===k&&grid[r-2][c].k===k));const p=P(k);p.x=c;p.y=r-ROWS-1-rnd();grid[r][c]=p}}while(!hasMove());
 $('lvlTag').textContent='Bölüm '+n;show('game');layout();hudGoals();$('moves').textContent=moves;$('bHammer').textContent=SV.hammer;$('bShuffle').textContent=SV.shuffle}
function hudGoals(){const el=$('goals');el.innerHTML='<span class="lb">Hedef</span>'+goals.map((g,i)=>`<div class="goal ${g.left<=0?'ok':''}"><canvas id="gI${i}" width="72" height="72"></canvas><span>${g.left<=0?'✔':g.left}</span></div>`).join('');
 goals.forEach((g,i)=>{const c=$('gI'+i).getContext('2d');c.drawImage(SPRITE[g.box?'box1':'p'+g.k],4,4,64,64)})}

// ---------- matching
function findGroups(){const mark=[];for(let r=0;r<ROWS;r++)mark.push(Array(COLS).fill(null));const runs=[];
 for(let r=0;r<ROWS;r++){let c=0;while(c<COLS){const p=grid[r][c];if(!p||p.k<0||p.die){c++;continue}let e=c+1;while(e<COLS&&grid[r][e]&&!grid[r][e].die&&grid[r][e].k===p.k)e++;if(e-c>=3)runs.push({h:1,r,c,len:e-c,k:p.k});c=e}}
 for(let c=0;c<COLS;c++){let r=0;while(r<ROWS){const p=grid[r][c];if(!p||p.k<0||p.die){r++;continue}let e=r+1;while(e<ROWS&&grid[e][c]&&!grid[e][c].die&&grid[e][c].k===p.k)e++;if(e-r>=3)runs.push({h:0,r,c,len:e-r,k:p.k});r=e}}
 // merge runs sharing cells
 const groups=[];for(const run of runs){const cells=[];for(let i=0;i<run.len;i++)cells.push(run.h?[run.r,run.c+i]:[run.r+i,run.c]);
  let g=groups.find(G=>G.k===run.k&&G.cells.some(([a,b])=>cells.some(([x,y])=>a===x&&b===y)));if(!g){g={k:run.k,cells:[],runs:[]};groups.push(g)}g.runs.push(run);for(const cc of cells)if(!g.cells.some(([a,b])=>a===cc[0]&&b===cc[1]))g.cells.push(cc)}
 return groups}
function specialFor(g){const maxLen=Math.max(...g.runs.map(r=>r.len));if(maxLen>=5)return'light';if(g.runs.some(r=>r.h)&&g.runs.some(r=>!r.h))return'bomb';if(maxLen===4){const r=g.runs.find(r=>r.len===4);return r.h?'rv':'rh'}return null}
function hasMove(){for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const p=grid[r][c];if(!p)continue;if(p.sp)return true;for(const [dr,dc] of [[0,1],[1,0]]){const r2=r+dr,c2=c+dc;if(!inB(r2,c2)||!grid[r2][c2])continue;swapRaw(r,c,r2,c2);const ok=findGroups().length>0;swapRaw(r,c,r2,c2);if(ok)return true}}return false}
function swapRaw(r,c,r2,c2){const t=grid[r][c];grid[r][c]=grid[r2][c2];grid[r2][c2]=t}

// ---------- clearing
function hitBox(r,c){if(!inB(r,c)||!box[r][c])return false;box[r][c]--;burstAt(c,r,'#d9a35a',8);if(!box[r][c]){goalTick('box')}return true}
function goalTick(kind){for(const g of goals){if(g.left>0&&((kind==='box'&&g.box)||(!g.box&&g.k===kind))){g.left--;break}}}
async function clearCells(list,fromMatch){// list of [r,c]
 const q=[...list],seen=new Set(),hitB=new Set();
 while(q.length){const [r,c]=q.shift();const key=r*COLS+c;if(seen.has(key))continue;seen.add(key);
  if(box[r][c]){if(!hitB.has(key)){hitB.add(key);hitBox(r,c)}continue}
  const p=grid[r][c];if(!p||p.die)continue;
  if(fromMatch&&!p.sp)for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const k2=(r+dr)*COLS+c+dc;if(inB(r+dr,c+dc)&&box[r+dr][c+dc]&&!hitB.has(k2)){hitB.add(k2);hitBox(r+dr,c+dc)}}
  p.die=1;if(p.k>=0)goalTick(p.k);burstAt(c,r,p.k>=0?COLORS[p.k]:'#ffd24a',6);
  if(p.sp)for(const cc of blastCells(r,c,p.sp,p.tk))q.push(cc)}
 SND.pop();await sleep(170);
 for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(grid[r][c]&&grid[r][c].die)grid[r][c]=null}
function blastCells(r,c,sp,tk){const out=[];
 if(sp==='rh'){for(let i=0;i<COLS;i++)out.push([r,i]);beams.push({r,c,h:1,t:0})}
 else if(sp==='rv'){for(let i=0;i<ROWS;i++)out.push([i,c]);beams.push({r,c,h:0,t:0})}
 else if(sp==='bomb'){for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(inB(r+i,c+j))out.push([r+i,c+j]);SND.boom();shake=10}
 else if(sp==='bomb3'){for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if(inB(r+i,c+j))out.push([r+i,c+j]);SND.boom();shake=16}
 else if(sp==='cross'){for(let i=0;i<COLS;i++)out.push([r,i]);for(let i=0;i<ROWS;i++)out.push([i,c]);beams.push({r,c,h:1,t:0},{r,c,h:0,t:0})}
 else if(sp==='cross3'){for(let d=-1;d<=1;d++){for(let i=0;i<COLS;i++)if(inB(r+d,i))out.push([r+d,i]);for(let i=0;i<ROWS;i++)if(inB(i,c+d))out.push([i,c+d]);beams.push({r:r+d,c,h:1,t:0},{r,c:c+d,h:0,t:0})}}
 else if(sp==='light'){const k=tk!=null?tk:mostColor();for(let i=0;i<ROWS;i++)for(let j=0;j<COLS;j++){const q=grid[i][j];if(q&&q.k===k&&!q.die){out.push([i,j]);zaps.push({c0:c,r0:r,c1:j,r1:i,t:0})}}}
 else if(sp==='all'){for(let i=0;i<ROWS;i++)for(let j=0;j<COLS;j++)out.push([i,j]);shake=20;SND.boom()}
 return out}
function mostColor(){const n=Array(NC).fill(0);for(const row of grid)for(const p of row)if(p&&p.k>=0&&!p.die)n[p.k]++;return n.indexOf(Math.max(...n))}
const zaps=[];let shake=0;

// ---------- gravity
async function gravity(){let moved=true,steps=0;
 while(moved&&steps<40){moved=false;steps++;
  for(let r=ROWS-1;r>=0;r--)for(let c=0;c<COLS;c++){if(grid[r][c]||box[r][c])continue;
   if(r===0){const p=P(randK());p.x=c;p.y=-1;grid[0][c]=p;moved=true;continue}
   if(!box[r-1][c]&&grid[r-1][c]){grid[r][c]=grid[r-1][c];grid[r-1][c]=null;moved=true;continue}
   if(box[r-1][c]||blockedAbove(r,c)){for(const dc of rnd()<.5?[-1,1]:[1,-1]){const c2=c+dc;if(inB(r-1,c2)&&grid[r-1][c2]&&!box[r-1][c2]){grid[r][c]=grid[r-1][c2];grid[r-1][c2]=null;moved=true;break}}}}
  if(moved)await sleep(55)}
 await sleep(120)}
function blockedAbove(r,c){for(let i=r-1;i>=0;i--){if(box[i][c])return true;if(grid[i][c])return false}return false}

// ---------- turn
async function resolve(swapA,swapB){combo=0;
 while(true){const groups=findGroups();if(!groups.length)break;combo++;
  const spawns=[];let cells=[];
  for(const g of groups){cells.push(...g.cells);const sp=specialFor(g);if(sp){let pos=g.cells[Math.floor(g.cells.length/2)];for(const s of [swapA,swapB])if(s&&g.cells.some(([a,b])=>a===s[0]&&b===s[1])){pos=s;break}spawns.push({pos,sp,k:g.k})}}
  // keep spawn cells alive as new specials
  await clearCells(cells,true);
  for(const s of spawns){const [r,c]=s.pos;const p=P(-1,s.sp);p.x=c;p.y=r;p.s=.2;grid[r][c]=p;burstAt(c,r,'#fff',10)}
  if(combo>=3)toast(['Harika!','Muhteşem!','Maşallah!','Efsane!'][Math.min(3,combo-3)]);
  await gravity();swapA=swapB=null}
 hudGoals();
 if(goals.every(g=>g.left<=0)){await sleep(300);return win()}
 if(moves<=0){await sleep(300);return lose()}
 if(!hasMove()){toast('Karıştırılıyor…');await sleep(500);shuffleBoard()}}
function shuffleBoard(){const ps=[];for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(grid[r][c])ps.push(grid[r][c]);let tries=0;
 do{ps.sort(()=>rnd()-.5);let i=0;for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(grid[r][c]||(!box[r][c]&&false)){}for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(grid[r][c])grid[r][c]=ps[i++]}while((findGroups().length||!hasMove())&&++tries<60)}
async function trySwap(r,c,r2,c2){if(busy||over||!inB(r2,c2)||!grid[r][c]||!grid[r2][c2])return;busy=true;const a=grid[r][c],b=grid[r2][c2];
 swapRaw(r,c,r2,c2);SND.swap();await sleep(150);
 if(a.sp&&b.sp){moves--;$('moves').textContent=moves;await comboSpecial(r2,c2,a,b);busy=false;return}
 if(a.sp==='light'||b.sp==='light'){moves--;$('moves').textContent=moves;const L=a.sp==='light'?a:b,O=a.sp==='light'?b:a;L.tk=O.k;const pos=a.sp==='light'?[r2,c2]:[r,c];await clearCells([pos]);await gravity();await resolve();busy=false;return}
 const g=findGroups();
 if(!g.length&&!a.sp&&!b.sp){swapRaw(r,c,r2,c2);SND.bad();await sleep(160);busy=false;return}
 moves--;$('moves').textContent=moves;
 if(!g.length){const s=a.sp?[r2,c2]:[r,c];await clearCells([s]);await gravity()}
 await resolve([r2,c2],[r,c]);busy=false}
async function comboSpecial(r,c,a,b){const t=[a.sp,b.sp].sort().join('+');let sp;
 if(t==='light+light')sp='all';else if(t.includes('light')){const O=a.sp==='light'?b:a;const k=mostColor();const conv=[];for(let i=0;i<ROWS;i++)for(let j=0;j<COLS;j++){const q=grid[i][j];if(q&&q.k===k){q.sp=O.sp==='bomb'?'bomb':(rnd()<.5?'rh':'rv');q.k=-1;conv.push([i,j])}}a.die=b.die=1;await sleep(400);await clearCells(conv);await gravity();await resolve();return}
 else if(t==='bomb+bomb')sp='bomb3';else if(t.includes('bomb'))sp='cross3';else sp='cross';
 a.sp=sp;b.sp=null;b.k=-1;await clearCells([[r,c]]);await gravity();await resolve()}
async function tapSpecial(r,c){if(busy||over)return;const p=grid[r][c];if(!p||!p.sp)return;busy=true;moves--;$('moves').textContent=moves;await clearCells([[r,c]]);await gravity();await resolve();busy=false}

// ---------- input
let down=null,tool=null;
cv.addEventListener('pointerdown',e=>{const b=cv.getBoundingClientRect();const c=Math.floor((e.clientX-b.left)/CS),r=Math.floor((e.clientY-b.top)/CS);if(!inB(r,c))return;
 if(tool==='hammer'){if(busy||over)return;if(!grid[r][c]&&!box[r][c])return;tool=null;setTool();SV.hammer--;save();$('bHammer').textContent=SV.hammer;busy=true;(async()=>{await clearCells([[r,c]]);await gravity();await resolve();busy=false})();return}
 down={r,c,x:e.clientX,y:e.clientY,moved:0}});
cv.addEventListener('pointermove',e=>{if(!down||down.moved)return;const dx=e.clientX-down.x,dy=e.clientY-down.y;if(Math.max(Math.abs(dx),Math.abs(dy))<CS*.35)return;down.moved=1;
 const [dr,dc]=Math.abs(dx)>Math.abs(dy)?[0,Math.sign(dx)]:[Math.sign(dy),0];trySwap(down.r,down.c,down.r+dr,down.c+dc)});
addEventListener('pointerup',()=>{if(down&&!down.moved){const p=grid[down.r]&&grid[down.r][down.c];if(p&&p.sp)tapSpecial(down.r,down.c)}down=null});
function setTool(){document.querySelectorAll('#boosters button').forEach(b=>b.classList.toggle('on',b.dataset.b===tool))}
document.querySelectorAll('#boosters button').forEach(b=>b.onclick=()=>{const t=b.dataset.b;
 if(t==='home'){if(!over)modal(`<h2>Çıkılsın mı?</h2><p>Bu bölümdeki ilerlemen kaybolur.</p><button class="gray" onclick="closeModal()">Devam</button><button class="alt" onclick="closeModal();goHome()">Çık</button>`);return}
 if(t==='hammer'){if(SV.hammer<=0){toast('Çekiç kalmadı');return}tool=tool==='hammer'?null:'hammer';setTool();return}
 if(t==='shuffle'){if(busy||over)return;if(SV.shuffle<=0){toast('Karıştırma kalmadı');return}SV.shuffle--;save();$('bShuffle').textContent=SV.shuffle;shuffleBoard()}});

// ---------- fx + render
function burstAt(c,r,col,n){for(let i=0;i<n;i++)parts.push({x:(c+.5)*CS,y:(r+.5)*CS,vx:(rnd()-.5)*CS*8,vy:(rnd()-.8)*CS*8,l:1,col,s:2+rnd()*CS*.08})}
let last=performance.now();
function frame(){const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
 if($('game').classList.contains('on')){cx.save();cx.clearRect(0,0,BW,BH);if(shake>0){cx.translate((rnd()-.5)*shake,(rnd()-.5)*shake);shake*=.85;if(shake<.5)shake=0}
  // board bg
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){cx.fillStyle=(r+c)%2?'rgba(120,150,255,.55)':'rgba(150,175,255,.55)';cx.fillRect(c*CS,r*CS,CS,CS)}
  cx.strokeStyle='rgba(245,192,74,.9)';cx.lineWidth=3;rr(cx,1.5,1.5,BW-3,BH-3,10);cx.stroke();
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(box[r][c])cx.drawImage(SPRITE[box[r][c]>1?'box2':'box1'],c*CS+2,r*CS+2,CS-4,CS-4);
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const p=grid[r][c];if(!p)continue;
   const tx=c,ty=r;p.x+=(tx-p.x)*Math.min(1,dt*18);if(p.y<ty){p.vy=(p.vy||0)+dt*40;p.y=Math.min(ty,p.y+p.vy*dt)}else{p.y+=(ty-p.y)*Math.min(1,dt*18);p.vy=0}
   if(p.die)p.s=Math.max(0,p.s-dt*7);else p.s+=(1-p.s)*Math.min(1,dt*12);
   const sz=CS*.88*p.s,img=SPRITE[p.sp||('p'+p.k)];if(!img)continue;
   if(p.sp){cx.globalAlpha=.35+.25*Math.sin(now/180);cx.fillStyle='#fff';cx.beginPath();cx.arc((p.x+.5)*CS,(p.y+.5)*CS,CS*.45,0,7);cx.fill();cx.globalAlpha=1}
   cx.drawImage(img,(p.x+.5)*CS-sz/2,(p.y+.5)*CS-sz/2,sz,sz)}
  for(let i=beams.length-1;i>=0;i--){const b=beams[i];b.t+=dt*3;if(b.t>1){beams.splice(i,1);continue}cx.globalAlpha=1-b.t;cx.fillStyle='#fff6b0';if(b.h)cx.fillRect(0,(b.r+.5)*CS-CS*.18,BW,CS*.36);else cx.fillRect((b.c+.5)*CS-CS*.18,0,CS*.36,BH);cx.globalAlpha=1}
  for(let i=zaps.length-1;i>=0;i--){const z=zaps[i];z.t+=dt*3;if(z.t>1){zaps.splice(i,1);continue}cx.globalAlpha=1-z.t;cx.strokeStyle='#9be7ff';cx.lineWidth=4;cx.beginPath();cx.moveTo((z.c0+.5)*CS,(z.r0+.5)*CS);cx.lineTo((z.c1+.5)*CS,(z.r1+.5)*CS);cx.stroke();cx.globalAlpha=1}
  for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.l-=dt*2;if(q.l<=0){parts.splice(i,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=CS*20*dt;cx.globalAlpha=q.l;cx.fillStyle=q.col;cx.beginPath();cx.arc(q.x,q.y,q.s,0,7);cx.fill();cx.globalAlpha=1}
  cx.restore()}
 requestAnimationFrame(frame)}

// ---------- screens / meta
function show(id){document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id))}
let toastT;function toast(s){const t=$('toast');t.textContent=s;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),1100)}
function modal(h){$('mbox').innerHTML=h;$('modal').classList.add('on')}
window.closeModal=()=>$('modal').classList.remove('on');
function win(){over=true;SND.win();const st=moves>=6?3:moves>=2?2:1;const coins=20+moves*5;SV.lvl++;SV.stars++;SV.coins+=coins;save();
 modal(`<h2>Bölüm Geçildi!</h2><div class="stars">${'★'.repeat(st)}<span style="opacity:.25">${'★'.repeat(3-st)}</span></div><p>+1 ★ yıldız · +${coins} 🪙</p><button onclick="closeModal();goHome()">Saraya Dön</button><button class="alt" onclick="closeModal();startLevel(SV.lvl)">Sonraki Bölüm</button>`)}
function lose(){over=true;SND.bad();modal(`<h2 style="color:#5a2a6a">Hamle Bitti</h2><p>Hedefe çok az kaldı!</p><button class="alt" onclick="closeModal();extraMoves()">▶ Reklam izle +5 hamle</button><br><button class="gray" onclick="closeModal();startLevel(SV.lvl)">Tekrar Dene</button><button class="gray" onclick="closeModal();goHome()">Saray</button>`)}
window.extraMoves=()=>{toast('▶ Reklam…');setTimeout(()=>{moves+=5;over=false;$('moves').textContent=moves},1200)};
window.startLevel=startLevel;window.goHome=goHome;
const TASKS=[{id:'fountain',i:'⛲',n:'Avludaki çeşmeyi onar',c:1},{id:'carpet',i:'🧶',n:'Taht odasına halı ser',c:2},{id:'lamps',i:'🪔',n:'Kandilleri yak',c:2},{id:'tiles',i:'🟦',n:'İznik çinilerini yenile',c:3},{id:'garden',i:'🌷',n:'Lale bahçesini ek',c:3},{id:'throne',i:'👑',n:'Altın tahtı cilala',c:4},{id:'dome',i:'🕌',n:'Kubbeyi altınla kapla',c:5}];
function goHome(){show('home');$('hStars').textContent=SV.stars;$('hCoins').textContent=SV.coins;$('play').textContent='Bölüm '+SV.lvl;
 $('tasks').innerHTML=TASKS.map(t=>{const d=SV.tasks[t.id];return `<div class="task ${d?'done':''}"><span class="ti">${t.i}</span><span class="tn">${t.n}</span>${d?'✔':`<button data-t="${t.id}" ${SV.stars<t.c?'disabled':''}>${t.c} ★</button>`}</div>`}).join('');
 const g=$('sultan').getContext('2d');g.clearRect(0,0,520,520);drawSultan(g,520)}
$('tasks').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b||b.disabled)return;const t=TASKS.find(x=>x.id===b.dataset.t);if(SV.stars<t.c)return;SV.stars-=t.c;SV.tasks[t.id]=1;save();SND.win();toast('Tamamlandı! '+t.i);goHome()});
$('play').onclick=()=>startLevel(SV.lvl);

buildSprites();{const a=$('avatar').getContext('2d');a.fillStyle='#2a6fb4';a.fillRect(0,0,148,148);a.save();a.translate(-10,0);drawSultan(a,170);a.restore()}
goHome();frame();
if(/[?&]lvl=(\d+)/.test(location.search))startLevel(+RegExp.$1);
window.SM={get grid(){return grid},startLevel,trySwap,findGroups,hasMove};
