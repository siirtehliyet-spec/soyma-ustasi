import sys, random, json
from playwright.sync_api import sync_playwright
import http.server,threading,socketserver
PORT=int(sys.argv[1]) if len(sys.argv)>1 else 8911
class Q(http.server.SimpleHTTPRequestHandler):
  def __init__(s,*a,**k):super().__init__(*a,directory='/home/claude/trafik/t',**k)
  def log_message(self,*a):pass
socketserver.TCPServer.allow_reuse_address=True
srv=socketserver.TCPServer(('127.0.0.1',PORT),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
PROJ="""(id)=>{const m=engine3D.vehicleMeshes.get(id);if(!m)return null;const v=m.position.clone();v.y+=0.6;v.project(engine3D.camera);
const r=engine3D.renderer.domElement.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width, r.top+(1-v.y)/2*r.height]}"""
PICK="""(mode)=>{const vs=state.vehicles.filter(v=>!v.cleared);const amb=vs.find(v=>v.amb&&checkVehiclePath(v).clear);
const free=vs.filter(v=>checkVehiclePath(v).clear);const blk=vs.filter(v=>!checkVehiclePath(v).clear);
if(mode==='bad'&&blk.length)return blk[0].id; if(amb)return amb.id; return free.length?free[Math.floor(Math.random()*free.length)].id:null}"""
log=[]
def visible(pg,sel): return pg.evaluate(f"(()=>{{const e=document.querySelector('{sel}');return !!e&&!e.closest('.hidden')&&e.offsetParent!==null}})()")
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
  ctx=b.new_context(locale=sys.argv[2] if len(sys.argv)>2 else 'en-US',viewport={'width':390,'height':844},device_scale_factor=1,has_touch=True,is_mobile=True)
  pg=ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and 'jsdelivr' not in m.text and 'ERR_' not in m.text and errs.append(m.text))
  pg.goto(f'http://127.0.0.1:{PORT}/index.html'); pg.wait_for_timeout(2500)
  def tapsel(sel):
    bb=pg.locator(sel).bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2,bb['y']+bb['height']/2); pg.wait_for_timeout(350)
  def tapcar(id):
    xy=pg.evaluate(PROJ,id)
    if not xy: return False
    pg.touchscreen.tap(xy[0],xy[1]); pg.wait_for_timeout(120); return True
  assert visible(pg,'#h-play'), 'home not shown'
  tapsel('#h-play')
  target=int(sys.argv[3]) if len(sys.argv)>3 else 18
  safety=0
  while pg.evaluate('save.maxLevel')<=target and safety<900:
    safety+=1
    if visible(pg,'#modal-primary-btn'):
      t=pg.inner_text('#modal-title'); lv=pg.evaluate('state.levelNum'); log.append((lv,t))
      if random.random()<0.3 and visible(pg,'#modal-ad-btn'): tapsel('#modal-ad-btn')
      if visible(pg,'#modal-primary-btn'): tapsel('#modal-primary-btn')
      continue
    if pg.evaluate('state.isRoundOver'): pg.wait_for_timeout(300); continue
    pg.wait_for_function('!engine3D.activeAnimations.some(a=>a.type==="drop")',timeout=20000)
    mv=pg.evaluate('state.movesLeft')
    mode='bad' if random.random()<0.12 else 'good'
    id=pg.evaluate(PICK,mode)
    if id is None: log.append(('STUCK',pg.evaluate('state.levelNum'))); pg.evaluate('handleRestart && handleRestart()'); continue
    before=pg.evaluate('state.vehicles.filter(v=>!v.cleared).length')
    ok=tapcar(id)
    pg.wait_for_timeout(250)
    after=pg.evaluate('state.vehicles.filter(v=>!v.cleared).length'); mv2=pg.evaluate('state.movesLeft')
    if mode=='good' and after==before and not pg.evaluate('state.isRoundOver') and not visible(pg,'#modal-primary-btn'):
      log.append(('TAPMISS',pg.evaluate('state.levelNum'),id))
    if mv-mv2>1: log.append(('DOUBLE-MOVE',pg.evaluate('state.levelNum'),mv,mv2))
  res=pg.evaluate('({lv:state.levelNum,max:save.maxLevel,coins:state.coins,sir:state.sirenCharges,tasks:save.tasks})')
  pg.screenshot(path='/home/claude/trafik/u_end.png')
  # yeniden yükle -> kayıt duruyor mu
  pg.reload(); pg.wait_for_timeout(2500)
  res2=pg.evaluate('({max:save.maxLevel,coins:state.coins,home:!document.getElementById("screen").classList.contains("hidden"),modal:!els.modalBackdrop.classList.contains("hidden")})')
  print('RESULT',json.dumps(res)); print('RELOAD',res2)
  from collections import Counter
  print('LOG', Counter(x[1] if isinstance(x[0],int) else x[0] for x in log))
  print('ISSUES',[x for x in log if not isinstance(x[0],int)][:15])
  print('ERR',errs[:8]); b.close()
srv.shutdown()
