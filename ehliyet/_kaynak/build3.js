// questions3.js üretir: gen3.py çıktısı (q3.json + ev3.json)
const fs=require('fs');global.window=global;const W='/tmp/k10/ehliyet/www/';
for(const f of ['content.js','visuals.js','visreal.js','questions2.js'])eval(fs.readFileSync(W+f,'utf8'));
const ev=JSON.parse(fs.readFileSync('/home/claude/eq2/ev3.json','utf8'));
const Q=JSON.parse(fs.readFileSync('/home/claude/eq2/q3.json','utf8')).concat(JSON.parse(fs.readFileSync('/home/claude/eq2/q3_text.json','utf8')));
let miss=new Set();
for(const k in ev){ev[k]=ev[k].replace(/<g transform="translate\(([\d.-]+),([\d.-]+)\)">%SIGN:(\w+):(\d+)%<\/g>/g,(m,x,y,key,sz)=>{const g=EV[key];if(!g){miss.add(key);return '';}const vb=(g.match(/viewBox="([^"]+)"/)||[])[1];
  // clipPath kimliklerini tekilleştir
  const body=g.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'').replace(/cl(d_\w+)/g,'cl$1_'+k);
  return '<svg x="'+x+'" y="'+y+'" width="'+sz+'" height="'+sz+'" viewBox="'+vb+'">'+body+'</svg>';});}
const old=new Set((window.EQ||[]).concat(window.EQ2||[]).map(r=>r[1]+'|'+r[2]+'|'+(r[7]||'')));
const dup=Q.filter(r=>old.has(r[1]+'|'+r[2]+'|'+r[7]));
fs.writeFileSync(W+'questions3.js','/* Ehliyet – 3. soru paketi (görselli). build3.js */\nwindow.EV=window.EV||{};Object.assign(window.EV,'+JSON.stringify(ev)+');\nwindow.EQ3='+JSON.stringify(Q)+';\n');
console.log('sorular',Q.length,'görsel',Object.keys(ev).length,'eksik',[...miss],'tekrar',dup.length,'boyut',fs.statSync(W+'questions3.js').size);
