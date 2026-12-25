import sys
def logo(light=False):
    a1,a2=("#0a1447","#1e6cd0") if not light else ("#1b3f9e","#4a98f5")
    txt = "url(#tx)" if not light else "#F4F6FB"
    sub = "#5b5f66" if not light else "#C9D3E6"
    return f'''<defs>
<linearGradient id="arc" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="250"><stop offset="0" stop-color="{a1}"/><stop offset=".5" stop-color="{a2}"/><stop offset="1" stop-color="{a1}"/></linearGradient>
<radialGradient id="cap" cx=".35" cy=".7" r=".9"><stop offset="0" stop-color="#2f86e6"/><stop offset=".6" stop-color="#0d2f82"/><stop offset="1" stop-color="#0a1a52"/></radialGradient>
<linearGradient id="blade" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#c8213a"/><stop offset=".35" stop-color="#f08a2c"/><stop offset=".6" stop-color="#e2462e"/><stop offset="1" stop-color="#b3182f"/></linearGradient>
<linearGradient id="tx" gradientUnits="userSpaceOnUse" x1="0" y1="108" x2="0" y2="208"><stop offset="0" stop-color="#0a1447"/><stop offset=".5" stop-color="#1a56bd"/><stop offset="1" stop-color="#0a1447"/></linearGradient>
</defs>
<path d="M208 44 C120 18 30 62 24 145 C18 228 110 278 212 246 C125 262 58 214 62 148 C66 84 130 40 208 44 Z" fill="url(#arc)"/>
<path d="M90 137 C92 100 125 80 160 82 C178 83 192 88 200 96 C165 104 128 118 90 137 Z" fill="url(#cap)"/>
<path d="M112 178 C160 150 220 118 274 100 L276 106 C250 122 232 140 222 160 C206 188 160 196 112 178 Z" fill="url(#blade)"/>
<text x="238" y="206" font-family="Poppins" font-weight="600" font-size="136" letter-spacing="-3" fill="{txt}" textLength="530" lengthAdjust="spacingAndGlyphs">electro</text>
<text x="396" y="258" font-family="DejaVu Sans Mono" font-size="38" fill="{sub}" textLength="344" lengthAdjust="spacing">Tech Inc</text>'''
if __name__=="__main__":
    open("logo.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 287" width="800" height="287"><rect width="800" height="287" fill="#fff"/>{logo()}</svg>')
