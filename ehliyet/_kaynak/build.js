// questions2.js üretir: sahne SVG'leri + tüm yeni sorular
const fs=require('fs');global.window=global;
eval(fs.readFileSync('/home/claude/soyma-ustasi/ehliyet/www/content.js','utf8'));eval(fs.readFileSync('/home/claude/soyma-ustasi/ehliyet/www/visuals.js','utf8'));eval(fs.readFileSync('/home/claude/soyma-ustasi/ehliyet/www/visreal.js','utf8'));
const evx=JSON.parse(fs.readFileSync('ev_scenes_real.json','utf8'));
for(const k in evx){evx[k]=evx[k].replace(/<g transform="translate\(([\d.-]+),([\d.-]+)\)">%SIGN:(\w+):(\d+)%<\/g>/g,(m,x,y,key,sz)=>{const g=EV[key];const vb=(g.match(/viewBox="([^"]+)"/)||[])[1];return '<svg x="'+x+'" y="'+y+'" width="'+sz+'" height="'+sz+'" viewBox="'+vb+'">'+g.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')+'</svg>';});}
const files=process.argv.slice(2);let Q=[];for(const f of files)Q=Q.concat(JSON.parse(fs.readFileSync(f,'utf8')));
const out='/* Ehliyet – ek soru bankası (görselli). Oluşturuldu: build.js */\nwindow.EV=window.EV||{};Object.assign(window.EV,'+JSON.stringify(evx)+');\nwindow.EQ2='+JSON.stringify(Q)+';\n';
fs.writeFileSync('/home/claude/soyma-ustasi/ehliyet/www/questions2.js',out);
for(const k in evx)EV[k]=evx[k];
const missing=Q.filter(q=>q[7]&&!EV[q[7]]).map(q=>q[7]);console.log('sorular',Q.length,'eksik görsel',[...new Set(missing)]);
if(process.env.SHOT){fs.writeFileSync('/tmp/sc/scenes.html','<meta charset="utf-8"><body style="margin:0;background:#ddd;display:flex;flex-wrap:wrap;gap:4px">'+Object.keys(evx).filter(k=>/_0$|donel/.test(k)).map(k=>'<div style="width:300px;background:#fff">'+evx[k].replace('<svg','<svg style="width:100%"')+'<div style="font:11px Arial">'+k+' | '+(Q.find(q=>q[7]===k)||[])[2]+'</div></div>').join('')+'</body>');}
