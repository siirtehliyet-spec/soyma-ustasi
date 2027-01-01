import sys,base64,json
from playwright.sync_api import sync_playwright
CAP={
'en':[('Clear the','traffic jam!'),('Travel through','8 famous cities'),('Rescue the','ambulance in time'),('Paint your cars','in the garage'),('Spin the wheel','every day!')],
'tr':[('Trafik düğümünü','çöz!'),('8 ünlü şehri','gez'),('Ambulansı','zamanında kurtar'),('Garajda araçlarını','boya'),('Her gün şans','çarkını çevir!')],
'de':[('Löse den','Verkehrsstau!'),('Reise durch','8 berühmte Städte'),('Rette den','Krankenwagen'),('Lackiere deine','Autos in der Garage'),('Dreh jeden Tag','am Glücksrad!')],
'nl':[('Los de','file op!'),('Reis door','8 beroemde steden'),('Red de','ambulance op tijd'),("Spuit je auto's",'in de garage'),('Draai elke dag','aan het wiel!')],
'fr':[('Libère les','embouteillages !'),('Voyage à travers','8 villes célèbres'),("Sauve l'ambulance",'à temps'),('Peins tes voitures','au garage'),('Tourne la roue','chaque jour !')],
'es':[('¡Despeja el','atasco!'),('Viaja por','8 ciudades famosas'),('Rescata la','ambulancia a tiempo'),('Pinta tus coches','en el garaje'),('¡Gira la ruleta','cada día!')],
'it':[("Sblocca",'il traffico!'),('Viaggia in','8 città famose'),("Salva l'ambulanza",'in tempo'),('Dipingi le tue auto','in garage'),('Gira la ruota','ogni giorno!')],
}
BG=['#38bdf8,#2563eb','#fbbf24,#f97316','#f87171,#dc2626','#a78bfa,#7c3aed','#34d399,#059669']
fonts=''.join(f"@font-face{{font-family:F;font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode(open(f'/home/claude/trafik/fonts/fredoka-{s}-{w}-normal.woff2','rb').read()).decode()})}}" for w in (500,600) for s in ('latin','latin-ext'))
locs=sys.argv[1].split(',')
out=sys.argv[2]
with sync_playwright() as p:
  b=p.chromium.launch()
  pg=b.new_page(viewport={'width':1320,'height':2868})
  for l in locs:
    for i in range(5):
      img=base64.b64encode(open(f'/home/claude/trafik/shots/{l}_{i+1}.png','rb').read()).decode()
      a,c=CAP[l][i]
      html=f"""<html><head><style>{fonts}
      body{{margin:0;width:1320px;height:2868px;overflow:hidden;background:linear-gradient(170deg,{BG[i]});font-family:F,sans-serif;position:relative}}
      .dots{{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.14) 3px,transparent 4px);background-size:60px 60px}}
      h1{{position:absolute;top:150px;left:0;right:0;text-align:center;margin:0;color:#fff;font-weight:600;line-height:1.02;
         text-shadow:0 10px 0 rgba(0,0,0,.18),0 20px 40px rgba(0,0,0,.25)}}
      h1 small{{display:block;font-size:92px;font-weight:500;opacity:.95}} h1 b{{display:block;font-size:138px;font-weight:600}}
      .ph{{position:absolute;left:50%;top:620px;width:1030px;height:2238px;transform:translateX(-50%) rotate(-2deg);border-radius:110px;background:#0f172a;padding:26px;box-sizing:border-box;
          box-shadow:0 60px 120px rgba(0,0,0,.35),0 0 0 6px rgba(255,255,255,.35)}}
      .ph img{{width:100%;height:100%;border-radius:86px;object-fit:cover;object-position:top}}
      </style></head><body><div class=dots></div><h1><small>{a}</small><b>{c}</b></h1><div class=ph><img src="data:image/png;base64,{img}"></div></body></html>"""
      pg.set_content(html); pg.wait_for_timeout(300)
      import os; os.makedirs(f'{out}/{l}',exist_ok=True)
      pg.screenshot(path=f'{out}/{l}/{i+1}.png')
  b.close()
print('ok')
