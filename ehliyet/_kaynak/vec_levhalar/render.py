import json,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
S=json.load(open('signs.json'))
with sync_playwright() as p:
  b=p.chromium.launch(); pg=b.new_page(viewport={'width':512,'height':512})
  for k,v in S.items():
    pg.set_content(f'<html><body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">{v}</svg></body></html>')
    png=pg.screenshot(omit_background=True)
    im=Image.open(io.BytesIO(png)).convert('RGBA').resize((256,256),Image.LANCZOS)
    im.save(f'out/{k}.png'); im.save(f'out/{k}.webp',quality=92)
  b.close()
