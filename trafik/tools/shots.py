import sys
from playwright.sync_api import sync_playwright
import http.server,threading,socketserver
class Q(http.server.SimpleHTTPRequestHandler):
  def __init__(s,*a,**k):super().__init__(*a,directory='/home/claude/trafik/t',**k)
  def log_message(self,*a):pass
socketserver.TCPServer.allow_reuse_address=True
srv=socketserver.TCPServer(('127.0.0.1',8950),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
locs=sys.argv[1].split(',')
INS="document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#hud-root{padding-top:62px!important;padding-bottom:30px!important}#screen{padding-top:62px!important;padding-bottom:30px!important}';document.head.appendChild(s)})"
def lvl(pg,L,extra=''):
  pg.evaluate(f'pendingModals=[];scr.classList.add("hidden");save.maxLevel=Math.max(save.maxLevel,{L});state.coins=2450;state.sirenCharges=3;introSeen.add({L});loadLevel({L});{extra}')
  pg.wait_for_timeout(600); pg.evaluate("for(let i=0;i<80;i++)engine3D.update(0.05);els.modalBackdrop.classList.add(\"hidden\")"); pg.wait_for_timeout(900)
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
  for loc in locs:
    ctx=b.new_context(viewport={'width':440,'height':956},device_scale_factor=3,locale=loc); pg=ctx.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script(INS)
    pg.goto('http://127.0.0.1:8950/index.html',wait_until='domcontentloaded',timeout=90000); pg.wait_for_timeout(3000)
    l=loc.split('-')[0]
    lvl(pg,12); pg.screenshot(path=f'shots/{l}_1.png')
    lvl(pg,17); pg.screenshot(path=f'shots/{l}_2.png')
    lvl(pg,48); pg.screenshot(path=f'shots/{l}_3.png')
    pg.evaluate('save.maxLevel=64;save.skinsOwned=[0,1,2];save.skin=2;persist();showGarage()'); pg.wait_for_timeout(900); pg.screenshot(path=f'shots/{l}_4.png')
    pg.evaluate('save.spinDay="";showSpin()'); pg.wait_for_timeout(900); pg.screenshot(path=f'shots/{l}_5.png')
    print(loc,errs); ctx.close()
  b.close()
srv.shutdown()
