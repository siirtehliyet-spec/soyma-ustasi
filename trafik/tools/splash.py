import base64
from playwright.sync_api import sync_playwright
fonts=''.join(f"@font-face{{font-family:F;font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode(open(f'/home/claude/trafik/fonts/fredoka-latin-{w}-normal.woff2','rb').read()).decode()})}}" for w in (600,))
html=f"""<html><head><style>{fonts}body{{margin:0;width:2732px;height:2732px;background:radial-gradient(circle at 50% 45%,#e7f4fc,#bfe0f5);display:flex;align-items:center;justify-content:center;font-family:F}}
.l{{text-align:center;font-weight:600;line-height:.95;letter-spacing:6px}}
.l span{{display:block;font-size:250px;color:#f59e0b;-webkit-text-stroke:12px #7c2d12;paint-order:stroke fill;text-shadow:0 22px 0 #7c2d12}}
.l b{{display:block;font-size:290px;color:#22c55e;-webkit-text-stroke:12px #14532d;paint-order:stroke fill;text-shadow:0 22px 0 #14532d}}
.l i{{font-style:normal;display:inline-block;margin-top:40px;background:#ef4444;color:#fff;border-radius:60px;padding:10px 70px;font-size:130px}}</style></head>
<body><div class=l><span>GRIDLOCK</span><b>GETAWAY</b><i>3D</i></div></body></html>"""
with sync_playwright() as p:
  b=p.chromium.launch(); pg=b.new_page(viewport={'width':2732,'height':2732})
  pg.set_content(html); pg.wait_for_timeout(400); pg.screenshot(path='/home/claude/trafik/splash.png'); b.close()
