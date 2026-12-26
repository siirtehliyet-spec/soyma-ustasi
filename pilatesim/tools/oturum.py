# Simülatör denemesi: kurulu sayfaya örnek oturum koyar. Kullanım: oturum.py index.html [anahtar.txt] [cust|studio]
import re,sys,json
p=sys.argv[1];s=open(p,encoding='utf-8').read();s=re.sub(r'/\*JT\*/.*?/\*JTS\*/','',s,flags=re.S);e='localStorage.clear();'
if len(sys.argv)>2:
    ui=dict(role=sys.argv[3],roleOv=sys.argv[3],sTab='today',cTab='home',aTab='apps')
    e+="localStorage.setItem('pilatesim_token',%s);localStorage.setItem('pilatesim_v6_ui',%s);"%(json.dumps(open(sys.argv[2]).read().strip()),json.dumps(json.dumps(ui)))
a='window.PILATESIM_BASE="";';assert a in s
open(p,'w',encoding='utf-8').write(s.replace(a,a+'/*JT*/'+e+'/*JTS*/',1))
