# Generates the app icon set. Run: python3 icons/make_icons.py  (needs playwright + chrome)
import math,base64,os,sys
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE)
def star(cx,cy,R,r):
    p=[]
    for i in range(10):
        a=-math.pi/2+i*math.pi/5; rr=R if i%2==0 else r
        p.append(f"{cx+rr*math.cos(a):.1f} {cy+rr*math.sin(a):.1f}")
    return "M"+"L".join(p)+"Z"
def art(font_css=''):
    return f'''
<g stroke="#4b2e83" stroke-width="10" stroke-linejoin="round" stroke-linecap="round">
  <g transform="rotate(-9 176 330)">
    <rect x="96" y="268" width="160" height="160" rx="32" fill="#d9b8ff"/>
    <rect x="96" y="250" width="160" height="160" rx="32" fill="#ffffff"/>
    <text x="176" y="368" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="128" fill="#ff5fae" stroke="none">1</text>
  </g>
  <g transform="rotate(9 336 330)">
    <rect x="256" y="268" width="160" height="160" rx="32" fill="#ffb020"/>
    <rect x="256" y="250" width="160" height="160" rx="32" fill="#ffe27a"/>
    <text x="336" y="368" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="128" fill="#7a4fc0" stroke="none">2</text>
  </g>
  <path d="{star(256,150,74,33)}" fill="#ffd84d"/>
  <circle cx="234" cy="148" r="8" fill="#2d1b4e" stroke="none"/><circle cx="278" cy="148" r="8" fill="#2d1b4e" stroke="none"/>
  <circle cx="237" cy="145" r="2.8" fill="#fff" stroke="none"/><circle cx="281" cy="145" r="2.8" fill="#fff" stroke="none"/>
  <ellipse cx="220" cy="166" rx="9" ry="6" fill="#ff8fc7" stroke="none" opacity=".7"/><ellipse cx="292" cy="166" rx="9" ry="6" fill="#ff8fc7" stroke="none" opacity=".7"/>
  <path d="M243 163 Q256 177 269 163" fill="none" stroke-width="7"/>
</g>
<g fill="#fff" opacity=".9"><path d="M92 120l8 20 20 8-20 8-8 20-8-20-20-8 20-8z"/><path d="M430 190l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"/><circle cx="410" cy="110" r="8"/><circle cx="110" cy="450" r="7"/></g>'''
def svg(mode):
    bg='<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3a0f5"/><stop offset="1" stop-color="#ff7fbf"/></linearGradient><clipPath id="c"><rect width="512" height="512" rx="112"/></clipPath></defs>'
    deco='<circle cx="70" cy="70" r="90" fill="#fff" opacity=".14"/><circle cx="450" cy="450" r="120" fill="#fff" opacity=".14"/>'
    if mode=='any':   body=f'<g clip-path="url(#c)"><rect width="512" height="512" fill="url(#g)"/>{deco}{art()}</g>'
    elif mode=='maskable': body=f'<rect width="512" height="512" fill="url(#g)"/>{deco}<g transform="translate(256 256) scale(.78) translate(-256 -256)">{art()}</g>'
    else: body=f'<rect width="512" height="512" fill="url(#g)"/>{deco}<g transform="translate(256 256) scale(.9) translate(-256 -256)">{art()}</g>'  # apple (square, iOS rounds it)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">{bg}{body}</svg>'
def fonts():
    def b(p): return base64.b64encode(open(os.path.join(ROOT,'fonts',p),'rb').read()).decode()
    return f"@font-face{{font-family:Fredoka;font-weight:700;src:url(data:font/woff2;base64,{b('fredoka-latin-700-normal.woff2')})}}"
jobs=[('icon-512.png','any',512),('icon-192.png','any',192),('maskable-512.png','maskable',512),('apple-touch-icon.png','apple',180),('favicon-32.png','any',32)]
with sync_playwright() as p:
    br=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    for name,mode,size in jobs:
        pg=br.new_page(viewport={'width':size,'height':size})
        pg.set_content(f'<style>{fonts()}html,body{{margin:0;background:transparent}}svg{{display:block;width:{size}px;height:{size}px}}</style>'+svg(mode))
        pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
        pg.screenshot(path=os.path.join(HERE,name),omit_background=True); pg.close()
    br.close()
# standalone SVG favicon (no webfonts: letters converted to simple shapes would be ideal; keep text-free version)
s=svg('any')
import re
s=re.sub(r'<text.*?</text>','',s,flags=re.S)
open(os.path.join(HERE,'icon.svg'),'w').write(s)
print('ok')
