from logo import logo
L=logo(light=True).replace('id="','id="L').replace('url(#','url(#L')
mcb=""
for i in range(5):
    x=820+i*62; y=118
    mcb+=f'<g transform="translate({x} {y})"><rect width="52" height="150" rx="7" fill="#0f2350" stroke="#3d6fc4" stroke-opacity=".55" stroke-width="2"/><rect x="8" y="10" width="36" height="16" rx="3" fill="none" stroke="#3d6fc4" stroke-opacity=".5"/><rect x="16" y="56" width="20" height="38" rx="4" fill="#15306a" stroke="#F7B733" stroke-opacity=".75" stroke-width="2"/><rect x="19" y="{60 if i%2 else 74}" width="14" height="16" rx="2" fill="#F7B733" fill-opacity=".9"/><circle cx="26" cy="124" r="6" fill="none" stroke="#3d6fc4" stroke-opacity=".5" stroke-width="2"/></g>'
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d1d44"/><stop offset=".55" stop-color="#0a1633"/><stop offset="1" stop-color="#070f24"/></linearGradient>
<radialGradient id="glow" cx=".26" cy=".5" r=".45"><stop offset="0" stop-color="#2a5fc0" stop-opacity=".45"/><stop offset="1" stop-color="#2a5fc0" stop-opacity="0"/></radialGradient>
<radialGradient id="gold" cx=".82" cy=".15" r=".4"><stop offset="0" stop-color="#F7B733" stop-opacity=".22"/><stop offset="1" stop-color="#F7B733" stop-opacity="0"/></radialGradient>
<pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#6f93d6" stroke-opacity=".07"/></pattern>
<linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#F7B733" stop-opacity="0"/><stop offset=".5" stop-color="#F7B733"/><stop offset="1" stop-color="#F7B733" stop-opacity="0"/></linearGradient>
<linearGradient id="fade" x1="0" x2="1"><stop offset=".55" stop-color="#0a1633" stop-opacity="0"/><stop offset="1" stop-color="#0a1633" stop-opacity=".0"/></linearGradient>
</defs>
<rect width="1200" height="420" fill="url(#bg)"/><rect width="1200" height="420" fill="url(#grid)"/>
<rect width="1200" height="420" fill="url(#glow)"/><rect width="1200" height="420" fill="url(#gold)"/>
<g fill="none" stroke-linecap="round">
<path d="M770 380 C800 330 860 320 900 300 S980 280 1010 300 1060 340 1200 330" stroke="#F7B733" stroke-opacity=".55" stroke-width="5"/>
<path d="M760 400 C800 350 870 345 915 322 S990 305 1020 325 1070 360 1200 352" stroke="#4DA3FF" stroke-opacity=".45" stroke-width="5"/>
<path d="M850 118 V70 H1180" stroke="#6f93d6" stroke-opacity=".3" stroke-width="2"/>
<path d="M1100 118 L1100 90 L1140 90" stroke="#6f93d6" stroke-opacity=".3" stroke-width="2"/>
<circle cx="1180" cy="70" r="5" fill="#F7B733" fill-opacity=".8" stroke="none"/>
</g>
<rect x="808" y="104" width="334" height="178" rx="16" fill="none" stroke="#6f93d6" stroke-opacity=".35" stroke-width="2"/>
{mcb}
<path d="M1150 180 l-18 34 h14 l-8 30 24 -40 h-14 l10 -24 z" fill="#F7B733"/>
<g transform="translate(60 92) scale(.86)">{L}</g>
<rect x="72" y="344" width="200" height="3" fill="url(#gl)"/>
<text x="72" y="380" font-family="Poppins" font-weight="500" font-size="19" letter-spacing="3.2" fill="#F7B733">ELECTRICAL &amp; ELECTRONICS SUPPLY</text>
</svg>'''
open('banner.svg','w').write(svg)
