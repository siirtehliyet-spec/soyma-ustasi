const {compile}=require('/opt/npm-tools/node_modules/tailwindcss/dist/lib.js');const fs=require('fs'),path=require('path');
const base='/opt/npm-tools/node_modules/tailwindcss';
(async()=>{
 const html=fs.readFileSync(process.argv[2],'utf8');
 const c=await compile('@import "tailwindcss";',{base,loadStylesheet:async(id,b)=>{const map={'tailwindcss':'index.css','tailwindcss/theme':'theme.css','tailwindcss/preflight':'preflight.css','tailwindcss/utilities':'utilities.css'};const f=path.join(base,map[id]||id);return {content:fs.readFileSync(f,'utf8'),base:path.dirname(f),path:f}}});
 const cands=new Set(html.match(/[A-Za-z0-9_\-:\[\]\.\/%#!]+/g));
 // JS içinde dinamik eklenen sınıflar
 ['bg-red-100','border-red-400','text-red-600','text-slate-900','hidden','siren-armed','toast-anim'].forEach(x=>cands.add(x));
 fs.writeFileSync(process.argv[3],c.build([...cands]));
})().catch(e=>{console.error(e);process.exit(1)});
