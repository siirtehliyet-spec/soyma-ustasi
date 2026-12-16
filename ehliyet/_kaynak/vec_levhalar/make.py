# 32 eksik levha: standart ölçülerle SVG (512px) -> PNG -> 256px webp
RED='#d7262d'; BLUE='#1f5fbf'; WHITE='#ffffff'; BLACK='#111111'; GRAY='#8a8f96'; YEL='#f7c600'; GREEN='#0f7a3d'
def circle_red(inner): return f'<circle cx="256" cy="256" r="246" fill="{WHITE}"/><circle cx="256" cy="256" r="216" fill="none" stroke="{RED}" stroke-width="56"/>{inner}<circle cx="256" cy="256" r="249" fill="none" stroke="#9aa0a6" stroke-width="4"/>'
def circle_blue(inner): return f'<circle cx="256" cy="256" r="246" fill="{BLUE}"/><circle cx="256" cy="256" r="236" fill="none" stroke="{WHITE}" stroke-width="12"/>{inner}'
def circle_end(inner, lines=5): 
  ls=''.join(f'<line x1="{120+i*26}" y1="{440-i*0}" x2="{400+i*0}" y2="{80}" stroke="{BLACK}" stroke-width="7"/>' for i in range(0))
  ls=''.join(f'<line x1="{150+o}" y1="{420+o}" x2="{420+o}" y2="{150+o}" stroke="{BLACK}" stroke-width="8"/>' for o in [-60,-30,0,30,60][:lines]) if lines else ''
  return f'<circle cx="256" cy="256" r="246" fill="{WHITE}"/><circle cx="256" cy="256" r="236" fill="none" stroke="{GRAY}" stroke-width="10"/>{inner}<g clip-path="url(#cc)">{ls}</g><defs><clipPath id="cc"><circle cx="256" cy="256" r="228"/></clipPath></defs>'
def rect_blue(inner, white_inset=False):
  s=f'<rect x="16" y="16" width="480" height="480" rx="48" fill="{BLUE}"/><rect x="34" y="34" width="444" height="444" rx="34" fill="none" stroke="{WHITE}" stroke-width="10"/>'
  if white_inset: s+=f'<rect x="96" y="96" width="320" height="320" rx="14" fill="{WHITE}"/>'
  return s+inner
def num(t,col=BLACK,size=190,y=322): return f'<text x="256" y="{y}" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="{size}" fill="{col}">{t}</text>'
# piktogramlar
def car(x,y,s=1,col=BLACK,flip=False):
  t=f'translate({x},{y}) scale({-s if flip else s},{s})'
  return f'<g transform="{t}" fill="{col}"><path d="M-70,10 L-62,-14 Q-56,-22 -44,-24 L-30,-44 Q-24,-50 -14,-50 L28,-50 Q38,-50 44,-42 L58,-24 Q70,-22 74,-12 L76,10 Z"/><path d="M-22,-42 L-10,-28 L22,-28 L22,-42 Z" fill="{WHITE}"/><path d="M30,-42 L30,-28 L50,-28 L40,-42 Z" fill="{WHITE}"/><circle cx="-42" cy="12" r="15"/><circle cx="46" cy="12" r="15"/></g>'
def truck(x,y,s=1,col=BLACK):
  return f'<g transform="translate({x},{y}) scale({s})" fill="{col}"><rect x="-90" y="-62" width="118" height="66" rx="4"/><path d="M34,-44 L64,-44 L82,-18 L82,4 L34,4 Z"/><path d="M42,-38 L60,-38 L72,-20 L42,-20 Z" fill="{WHITE}"/><circle cx="-64" cy="12" r="14"/><circle cx="-34" cy="12" r="14"/><circle cx="58" cy="12" r="14"/></g>'
def bike(x,y,s=1,col=WHITE,sw=12):
  return f'<g transform="translate({x},{y}) scale({s})" fill="none" stroke="{col}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"><circle cx="-62" cy="30" r="42"/><circle cx="62" cy="30" r="42"/><path d="M-62,30 L-22,-34 L44,-34 L62,30 M-22,-34 L0,30 L44,-34 M0,30 L-62,30 M-30,-50 L-8,-50 M44,-34 L36,-58 L56,-58"/></g>'
def walker(x,y,s=1,col=WHITE):
  return f'<g transform="translate({x},{y}) scale({s})" fill="{col}" stroke="{col}" stroke-linecap="round" stroke-linejoin="round"><circle cx="4" cy="-96" r="20" stroke="none"/><path d="M0,-70 L-8,0" stroke-width="30" fill="none"/><path d="M-8,0 L-36,70 M-8,0 L24,68 M0,-62 L-34,-22 M0,-62 L34,-26" stroke-width="18" fill="none"/></g>'
def arrow(d,col=WHITE): return f'<path d="{d}" fill="{col}"/>'
def arrowhead(x,y,ang,col=WHITE,s=1): return f'<g transform="translate({x},{y}) rotate({ang}) scale({s})"><path d="M0,-58 L52,8 L16,8 L16,8 L-16,8 L-52,8 Z" fill="{col}"/></g>'
def shaft(x1,y1,x2,y2,w=38,col=WHITE): return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{col}" stroke-width="{w}"/>'
SIGNS={}
SIGNS['s_hiz30']=circle_red(num('30'))
SIGNS['s_hiz70']=circle_red(num('70'))
SIGNS['s_hiz120']=circle_red(num('120',size=160,y=314))
SIGNS['s_uzunluk']=circle_red(truck(256,250,1.25)+f'<text x="256" y="372" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="66">10 m</text><path d="M120,330 L392,330" stroke="{BLACK}" stroke-width="6"/><path d="M120,318 L120,342 M392,318 L392,342" stroke="{BLACK}" stroke-width="6"/>')
SIGNS['s_kamyon_gecmek']=circle_red(truck(180,280,0.95,RED)+car(340,280,0.95,BLACK))
SIGNS['s_takip70']=circle_red(car(256,230,1.3)+f'<path d="M120,300 L392,300" stroke="{BLACK}" stroke-width="7"/><path d="M120,284 L120,316 M392,284 L392,316" stroke="{BLACK}" stroke-width="7"/><text x="256" y="390" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="72">70 m</text>')
SIGNS['s_gecmek_sonu']=circle_end(car(180,270,0.95,GRAY)+car(340,270,0.95,GRAY))
SIGNS['s_hiz_sonu']=circle_end(num('50',col=GRAY))
SIGNS['s_tum_sonu']=circle_end('')
# zorunlu yön levhaları (mavi daire)
SIGNS['s_sola_mecburi']=circle_blue(f'<path d="M300,390 L300,250 Q300,210 260,210 L172,210" fill="none" stroke="{WHITE}" stroke-width="44"/>'+arrowhead(170,210,-90,s=1.15))
SIGNS['s_ileri_sag']=circle_blue(shaft(220,400,220,132,44)+arrowhead(220,130,0,s=1.1)+f'<path d="M220,300 Q220,260 260,260 L350,260" fill="none" stroke="{WHITE}" stroke-width="40"/>'+arrowhead(350,260,90,s=1.0))
SIGNS['s_ileri_sol']=circle_blue(shaft(292,400,292,132,44)+arrowhead(292,130,0,s=1.1)+f'<path d="M292,300 Q292,260 252,260 L162,260" fill="none" stroke="{WHITE}" stroke-width="40"/>'+arrowhead(162,260,-90,s=1.0))
SIGNS['s_sag_sol']=circle_blue(shaft(256,400,256,260,44)+shaft(122,260,390,260,44)+arrowhead(120,260,-90,s=1.05)+arrowhead(392,260,90,s=1.05))
SIGNS['s_soldan']=circle_blue(shaft(350,150,178,322,46)+arrowhead(178,322,-135,s=1.2))
SIGNS['s_sagdan_veya_soldan']=circle_blue(shaft(256,120,256,230,40)+shaft(256,230,152,340,40)+shaft(256,230,360,340,40)+arrowhead(150,342,-135,s=0.95)+arrowhead(362,342,135,s=0.95))
SIGNS['s_bisiklet_yolu']=circle_blue(bike(256,256,1.35,WHITE,14))
SIGNS['s_yaya_bisiklet']=circle_blue(f'<line x1="256" y1="40" x2="256" y2="472" stroke="{WHITE}" stroke-width="12"/>'+walker(160,270,1.0)+bike(362,290,0.72,WHITE,14))
SIGNS['s_asgari_sonu']=circle_blue(num('30',col=WHITE)+f'<line x1="120" y1="400" x2="392" y2="112" stroke="{RED}" stroke-width="40"/>')
# anayol sonu
SIGNS['s_anayol_sonu']=f'<g transform="rotate(45 256 256)"><rect x="96" y="96" width="320" height="320" fill="{WHITE}" stroke="#9aa0a6" stroke-width="4"/><rect x="132" y="132" width="248" height="248" fill="{YEL}"/></g>'+'<defs><clipPath id="dm"><rect x="132" y="132" width="248" height="248" transform="rotate(45 256 256)"/></clipPath></defs><g clip-path="url(#dm)">'+''.join(f'<line x1="{150+o}" y1="{362+o}" x2="{362+o}" y2="{150+o}" stroke="{BLACK}" stroke-width="10"/>' for o in [-40,-20,0,20,40])+'</g>'
# karşı yön önceliği
SIGNS['s_karsi_oncelik']=rect_blue(shaft(316,420,316,152,48)+arrowhead(316,150,0,s=1.25)+shaft(190,120,190,330,34,RED)+arrowhead(190,336,180,RED,0.9))
# yerleşim
def town(end=False):
  s=f'<rect x="8" y="136" width="496" height="240" rx="18" fill="{WHITE}" stroke="{BLACK}" stroke-width="14"/><text x="256" y="292" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="110" fill="{BLACK}">SİİRT</text>'
  if end: s+=f'<line x1="40" y1="356" x2="472" y2="156" stroke="{RED}" stroke-width="30"/>'
  return s
SIGNS['s_yerlesim']=town(); SIGNS['s_yerlesim_sonu']=town(True)
SIGNS['s_otoyol_sonu']=f'<rect x="16" y="16" width="480" height="480" rx="40" fill="{GREEN}"/><rect x="34" y="34" width="444" height="444" rx="28" fill="none" stroke="{WHITE}" stroke-width="10"/><g fill="{WHITE}"><path d="M150,420 L226,236 L246,236 L196,420 Z"/><path d="M362,420 L286,236 L266,236 L316,420 Z"/><rect x="248" y="380" width="16" height="40"/><rect x="250" y="320" width="12" height="34"/><rect x="252" y="270" width="8" height="26"/><path d="M110,150 L402,150 L402,190 L110,190 Z"/><path d="M150,190 L150,236 L178,236 L178,190 Z M334,190 L334,236 L362,236 L362,190 Z"/></g><line x1="80" y1="430" x2="432" y2="82" stroke="{RED}" stroke-width="34"/>'
# bilgi levhaları
SIGNS['s_otobus']=rect_blue(f'<g fill="{WHITE}"><rect x="96" y="150" width="320" height="190" rx="26"/><g fill="{BLUE}"><rect x="118" y="174" width="70" height="70" rx="8"/><rect x="200" y="174" width="70" height="70" rx="8"/><rect x="282" y="174" width="70" height="70" rx="8"/><rect x="364" y="174" width="34" height="120" rx="6"/></g><circle cx="160" cy="350" r="32"/><circle cx="350" cy="350" r="32"/></g><g fill="{BLUE}"><circle cx="160" cy="350" r="14"/><circle cx="350" cy="350" r="14"/></g>')
SIGNS['s_taksi']=rect_blue(f'<text x="256" y="300" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="112" fill="{WHITE}">TAKSİ</text>')
SIGNS['s_tramvay']=rect_blue(f'<g stroke="{WHITE}" stroke-width="10" fill="none"><path d="M256,96 L256,140 M200,96 L312,96"/></g><g fill="{WHITE}"><rect x="140" y="140" width="232" height="230" rx="34"/><circle cx="196" cy="396" r="22"/><circle cx="316" cy="396" r="22"/></g><g fill="{BLUE}"><rect x="168" y="172" width="176" height="90" rx="10"/><circle cx="186" cy="320" r="14"/><circle cx="326" cy="320" r="14"/></g><path d="M110,428 L402,428" stroke="{WHITE}" stroke-width="12"/>')
SIGNS['s_telefon']=rect_blue(f'<path d="M190,170 Q170,170 168,196 Q172,290 236,350 Q300,410 340,346 Q350,330 334,318 L300,296 Q286,288 274,300 L258,316 Q226,300 204,262 L218,244 Q230,232 222,216 L210,182 Q204,170 190,170 Z" fill="{BLACK}"/>',True)
SIGNS['s_lokanta']=rect_blue(f'<g fill="{BLACK}"><path d="M196,130 L196,200 M176,130 L176,210 Q176,236 196,240 L196,390 Q196,402 208,402 Q220,402 220,390 L220,240 Q240,236 240,210 L240,130" stroke="{BLACK}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M196,140 L196,226 M220,140 L220,226" stroke="{BLACK}" stroke-width="10"/><path d="M302,130 Q350,170 340,270 L326,272 L326,390 Q326,402 314,402 Q302,402 302,390 Z"/></g>',True)
SIGNS['s_tamir']=rect_blue(f'<g transform="rotate(-45 256 256)"><path d="M236,170 L236,380 Q236,400 256,400 Q276,400 276,380 L276,170 Z" fill="{BLACK}"/><path d="M196,100 Q196,190 256,190 Q316,190 316,100 L290,100 L290,140 L222,140 L222,100 Z" fill="{BLACK}"/></g>',True)
SIGNS['s_danisma']=rect_blue(f'<circle cx="256" cy="160" r="30" fill="{BLUE}"/><path d="M216,212 L280,212 L280,360 L306,360 L306,384 L206,384 L206,360 L232,360 L232,236 L216,236 Z" fill="{BLUE}"/>',True)
SIGNS['s_engelli_park']=rect_blue(f'<text x="200" y="370" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="300" fill="{WHITE}">P</text><g transform="translate(372,330) scale(0.55)" fill="{WHITE}"><rect x="-90" y="-90" width="180" height="180" rx="16"/></g><g transform="translate(372,330) scale(0.55)" fill="{BLUE}" stroke="{BLUE}"><circle cx="-6" cy="-58" r="14" stroke="none"/><path d="M-12,-40 L-12,6 L34,6 L50,52" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-30,-14 A40,40 0 1 0 30,36" stroke-width="12" fill="none"/></g>')
SIGNS['s_polis']=rect_blue(f'<text x="256" y="294" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="92" fill="{BLUE}">POLİS</text>',True)
import json
json.dump(SIGNS,open('/home/claude/eq2/vec/signs.json','w'))
print(len(SIGNS))
