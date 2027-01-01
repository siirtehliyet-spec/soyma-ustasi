# src index.html -> dist: Tailwind CSS gömülü; mode=web (CDN three) | app (yerel three, yerel font)
import re,subprocess,sys
mode=sys.argv[1] if len(sys.argv)>1 else 'web'
out=sys.argv[2] if len(sys.argv)>2 else 'dist.html'
s=open('/home/claude/trafik/index.html').read()
subprocess.run(['node','/home/claude/trafik/twbuild.js','/home/claude/trafik/index.html','/home/claude/trafik/tw.css'],check=True)
css=open('/home/claude/trafik/tw.css').read()
s=s.replace('<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>','<style>'+css+'</style>')
if mode in('app','local'):
  s=s.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','three.min.js')
# Fredoka fontları her modda HTML'e gömülü (CDN'e bağımlılık yok)
import base64
s=re.sub(r'\s*<link href="https://cdn.jsdelivr.net/npm/@fontsource/fredoka@5/\d+.css" rel="stylesheet">','',s)
ff=[]
LATIN='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
EXT='U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
for w,rng in (('400','400'),('500','500'),('600','600 800')):
  for sub,ur in (('latin',LATIN),('latin-ext',EXT)):
    b=base64.b64encode(open(f'/home/claude/trafik/fonts/fredoka-{sub}-{w}-normal.woff2','rb').read()).decode()
    ff.append(f"@font-face{{font-family:'Fredoka';font-style:normal;font-display:block;font-weight:{rng};src:url(data:font/woff2;base64,{b}) format('woff2');unicode-range:{ur}}}")
s=s.replace('</head>','<style>'+''.join(ff)+'</style>\n</head>',1)
open(out,'w').write(s)
print(out,len(s))
