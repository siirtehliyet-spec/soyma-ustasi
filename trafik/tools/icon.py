import sys
from playwright.sync_api import sync_playwright
import http.server,threading,socketserver
class Q(http.server.SimpleHTTPRequestHandler):
  def __init__(s,*a,**k):super().__init__(*a,directory='/home/claude/trafik/t',**k)
  def log_message(self,*a):pass
socketserver.TCPServer.allow_reuse_address=True
srv=socketserver.TCPServer(('127.0.0.1',8930),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
JS="""(p)=>{
 document.querySelectorAll('body > *').forEach(e=>{ if(e.id!=='webgl-container' && !e.contains(document.getElementById('webgl-container'))) e.style.display='none'; });
 document.querySelectorAll('#webgl-container ~ *, .hud-pill').forEach(e=>e.style.display='none');
 const data={level:1,type:'normal',gridSize:4,maxMoves:9,vehicles:[
  {id:'h',x:2,z:2,dir:'down',type:'sedan',color:0xe11d2a},
  {id:'a',x:0,z:1,dir:'up',type:'taxi',color:0xf59e0b},
  {id:'b',x:1,z:0,dir:'right',type:'sedan',color:0x2563eb},
  {id:'c',x:3,z:0,dir:'up',type:'bus',color:0x22c55e},
  {id:'d',x:1,z:2,dir:'up',type:'sedan',color:0x8b5cf6},
 ]};
 engine3D.theme=CITIES[0];
 state.currentLevelData=data; state.vehicles=data.vehicles.map(v=>({...v,cleared:false}));
 engine3D.buildEnvironment && engine3D.buildEnvironment(data.gridSize);
 engine3D.dropIn=false; engine3D.syncVehicles(state.vehicles,data.gridSize);
 const m=engine3D.vehicleMeshes.get('h'); m.position.z += p.push; m.position.x += (p.px||0); m.position.y += 0.25; m.rotation.z = 0.12;
 m.scale.set(1.12,0.95,1);
 engine3D.camAngle=p.ang; engine3D.camDistance=p.dist; engine3D.camHeight=p.h; engine3D.updateCameraPosition();
 engine3D.camera.fov=p.fov; engine3D.camera.updateProjectionMatrix();
 engine3D.camera.lookAt(p.lx,0,p.lz);
 engine3D.render();
}"""
with sync_playwright() as pw:
  b=pw.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
  pg=b.new_context(viewport={'width':1024,'height':1024},device_scale_factor=1).new_page()
  errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8930/index.html');pg.wait_for_timeout(3000)
  pg.evaluate('cancelAnimationFrame && (window.animate=()=>{})')
  import json
  p=json.loads(sys.argv[1]) if len(sys.argv)>1 else {"push":-2.2,"ang":0.6,"dist":9,"h":9,"fov":40,"lx":0,"lz":-0.5}
  pg.evaluate(JS,p); pg.wait_for_timeout(500); pg.evaluate(JS,p); pg.wait_for_timeout(300)
  pg.screenshot(path='/home/claude/trafik/icon_raw.png')
  print(errs); b.close()
srv.shutdown()
