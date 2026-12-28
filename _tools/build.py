#!/usr/bin/env python3
"""Generates the static HTML pages. Run: python3 _tools/build.py
Not a deploy step: the generated .html files are committed as plain files."""
import json, os, re, datetime, pathlib
from posts import POSTS

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "https://mobinshuvro.com"
NOINDEX = False
VER = datetime.datetime.now().strftime("%Y%m%d%H%M")
NAME = "Abu Tauhid Md. Mobin Shuvro"
EMAIL = "atm.mobinshuvro@gmail.com"
SAME_AS = ["https://www.linkedin.com/in/abu-tauhid-md-mobin-shuvro/", "https://www.facebook.com/mobin.shuvro", "https://www.instagram.com/mobin__shuvro/"]
FONTS = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700&family=Instrument+Serif:ital@0;1&display=swap"

def head(title, desc, path, ld=None, og="/img/og.jpg", ogtype="website"):
    url = BASE + (path if path != "/" else "")
    ld_html = "".join(f'<script type="application/ld+json">{json.dumps(x)}</script>' for x in (ld or []))
    robots = '<meta name="robots" content="noindex">' if NOINDEX else ""
    return f"""<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
{robots}
<meta name="theme-color" content="#060A18">
<meta name="author" content="Abu Tauhid Md. Mobin Shuvro">
<meta name="keywords" content="Mobin Shuvro, Abu Tauhid Md. Mobin Shuvro, Rotaract, Rotaract Club of Dhaka Dynamic, District 3281, Rotaractor Dhaka, RYLA, Rotasia, SDG, volunteer Bangladesh, marketing">
<meta property="og:site_name" content="Mobin Shuvro">
<meta property="og:locale" content="en_US">
<meta property="og:image:alt" content="{title}">
<meta name="twitter:image:alt" content="{title}">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="{ogtype}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{BASE}{og}?v=3">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="{BASE}{og}?v=3">
<link rel="icon" href="/img/favicon-32.png?v=2" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png?v=2">
<link rel="preload" href="/fonts/bricolage-400.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/instrument-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css?v={VER}">
{'<link rel="preload" as="image" href="/img/lanyard/card-front.webp?v=2">' if path == "/" else ""}
<link rel="preload" href="/img/sdg/sdg-sprite.webp" as="image" type="image/webp">
<script>try{{var _rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(sessionStorage.getItem('pt')==='1'&&!_rm)document.documentElement.classList.add('pt-in');else if(!_rm&&(location.pathname==='/'||/index(\\.html)?$/.test(location.pathname))&&!sessionStorage.getItem('intro'))document.documentElement.classList.add('intro-in')}}catch(e){{}}try{{if(localStorage.getItem('theme')==='light'){{delete document.documentElement.dataset.theme;document.querySelector('meta[name=theme-color]')&&(document.querySelector('meta[name=theme-color]').content='#D91B5C')}}}}catch(e){{}}</script>
{ld_html}
</head>
<body><div class="page-veil" id="pageVeil" aria-hidden="true"><div class="pv-box"><b class="pv-name"><span class="pv-first">Mobin</span> <em class="pv-last"><i style="--l:0">S</i><i style="--l:1">h</i><i style="--l:2">u</i><i style="--l:3">v</i><i style="--l:4">r</i><i style="--l:5">o</i></em></b><div class="pv-row"><i style="--i:0;background-position:0.000% 0"></i><i style="--i:1;background-position:6.250% 0"></i><i style="--i:2;background-position:12.500% 0"></i><i style="--i:3;background-position:18.750% 0"></i><i style="--i:4;background-position:25.000% 0"></i><i style="--i:5;background-position:31.250% 0"></i><i style="--i:6;background-position:37.500% 0"></i><i style="--i:7;background-position:43.750% 0"></i><i style="--i:8;background-position:50.000% 0"></i><i style="--i:9;background-position:56.250% 0"></i><i style="--i:10;background-position:62.500% 0"></i><i style="--i:11;background-position:68.750% 0"></i><i style="--i:12;background-position:75.000% 0"></i><i style="--i:13;background-position:81.250% 0"></i><i style="--i:14;background-position:87.500% 0"></i><i style="--i:15;background-position:93.750% 0"></i><i style="--i:16;background-position:100.000% 0"></i></div><span class="pv-pct">100%</span></div></div>
<a class="skip" href="#main">Skip to content</a>
<div id="site-nav"></div>
<main id="main">
"""

def foot():
    return f"""</main>
<div id="site-footer"></div>
<script src="/data.js?v={VER}" defer></script>
<script src="/cms-pre.js?v={VER}" defer></script>
<script src="/main.js?v={VER}" defer></script>
<script src="/fx.js?v={VER}" defer></script>
<script src="/cms.js?v={VER}" defer></script>
</body>
</html>
"""

def page_head(eyebrow, h1_html, lead):
    return f"""<section class="page-head"><div class="hero-bg"></div><div class="wrap">
<span class="eyebrow">{eyebrow}</span><h1>{h1_html}</h1><p class="lead">{lead}</p></div></section>"""

ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>'
MAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg>'

def booking():
    days = "".join(f'<span class="{"av" if i in (9,11,16,18,23,25) else ""}">{i}</span>' for i in range(1, 29))
    return f"""<section class="section" id="book"><div class="wrap">
<div class="booking reveal"><div class="sdg-stripe"></div><div class="booking-in">
<div class="booking-side"><span class="eyebrow">Book a meeting</span><h2 class="h-sec" style="font-size:clamp(30px,3.6vw,44px)">Let's find <span class="it">a time</span>.</h2>
<p class="lead" style="font-size:16px">Partnerships, projects, speaking or just a conversation about Rotaract. Online booking is coming soon. Until then, email works best.</p>
<a class="btn btn-primary" href="mailto:{EMAIL}?subject=Meeting%20request">{MAIL} Request a meeting</a></div>
<div class="booking-cal"><div><div class="cal-mock">{"".join(f"<span style='background:none;border:0;font-weight:700'>{d}</span>" for d in "MTWTFSS")}{days}</div>
<span class="soon" style="position:static">Calendar booking coming soon</span></div></div>
</div></div></div></section>"""

def cta_join():
    return f"""<section class="section"><div class="wrap"><div class="cta-band reveal">
<span class="eyebrow" style="color:#fff">Volunteer with me</span>
<h2>Service is better <span class="it">together</span>.</h2>
<p>Join a project, partner with the club, or start your own Rotaract journey. Every big project started with one person saying yes.</p>
<div class="hero-ctas" style="margin-top:26px;position:relative;z-index:1">
<a class="btn btn-gold" href="mailto:{EMAIL}?subject=I%20want%20to%20volunteer">Volunteer with me {ARROW}</a>
<a class="btn btn-ghost" href="https://www.rotary.org/en/get-involved/rotaract-clubs" target="_blank" rel="noopener">Join Rotaract</a></div>
</div></div></section>"""

def crumbs(name, path):
    return {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
        {"@type":"ListItem","position":1,"name":"Home","item":BASE},
        {"@type":"ListItem","position":2,"name":name,"item":BASE+path}]}
def webpage(name, path, desc, typ="WebPage"):
    if typ == "ProfilePage":
        pe = {k: v for k, v in PERSON.items() if k != "@context"}
        return {"@context":"https://schema.org","@type":typ,"name":name,"url":BASE+path,"description":desc,"mainEntity":pe,
            "isPartOf":{"@type":"WebSite","name":"Mobin Shuvro","url":BASE},"inLanguage":"en"}
    return {"@context":"https://schema.org","@type":typ,"name":name,"url":BASE+path,"description":desc,
            "isPartOf":{"@type":"WebSite","name":"Mobin Shuvro","url":BASE},"about":{"@id":BASE+"/#person"},"inLanguage":"en"}
WEBSITE = {"@context":"https://schema.org","@type":"WebSite","name":"Mobin Shuvro","alternateName":"Abu Tauhid Md. Mobin Shuvro","url":BASE,"inLanguage":"en","publisher":{"@id":BASE+"/#person"}}
CLUB = {"@context":"https://schema.org","@type":"NGO","name":"Rotaract Club of Dhaka Dynamic","url":"https://www.facebook.com/racdkdm","foundingDate":"2021-08-31","logo":BASE+"/img/logos/rac-dhaka-dynamic.webp","areaServed":"Dhaka, Bangladesh","parentOrganization":{"@type":"Organization","name":"Rotary International"}}
PERSON = {"@context": "https://schema.org", "@type": "Person", "@id": BASE + "/#person", "name": NAME, "givenName": "Mobin", "familyName": "Shuvro", "description": "Rotaract leader from Dhaka, Bangladesh: charter member and past President of Rotaract Club of Dhaka Dynamic, RYLA Best Camper, Co-ordinator of Rotasia Bangladesh 2023, marketer and founder of Electro Tech Inc.", "homeLocation": {"@type": "Place", "name": "Dhaka, Bangladesh"}, "nationality": "Bangladeshi", "knowsLanguage": ["Bengali", "English"], "award": ["RYLA Best Camper 2024", "Best Promising Rotaractor 2022-23", "Mr. Conference 2023", "Scholarship Winner, ISCEA Global Case Competition 2025"], "hasCredential": "Certified Supply Chain Analyst (CSCA), ISCEA", "knowsAbout": ["Lightning Protection Systems", "AutoCAD", "Rhino 3D", "e-GP tendering", "Rotaract", "Community service", "Sustainable Development Goals", "Marketing", "B2B lead generation", "Supply chain"], "alternateName": "Mobin Shuvro",
          "url": BASE, "image": BASE + "/img/shuvro-1200.webp", "jobTitle": "Founder & CEO, Electro Tech Inc", "worksFor": {"@type": "Organization", "name": "Electro Tech Inc", "email": "electrotechinc.bd@gmail.com", "foundingDate": "2024-09", "founder": {"@id": BASE + "/#person"}, "address": {"@type": "PostalAddress", "addressLocality": "Mirpur, Dhaka", "addressCountry": "BD"}},
          "email": "mailto:" + EMAIL, "sameAs": SAME_AS,
          "alumniOf": {"@type": "CollegeOrUniversity", "name": "Bangladesh University of Business and Technology"},
          "memberOf": {"@type": "Organization", "name": "Rotaract Club of Dhaka Dynamic"}}

def w(path, html):
    p = ROOT / path
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(html, encoding="utf-8")

# ---------------- HOME ----------------
home = head("Mobin Shuvro | Rotaractor, Marketer, Entrepreneur",
            "Abu Tauhid Md. Mobin Shuvro: Rotaract leader from Dhaka, past club President, RYLA Best Camper, marketer and founder of Electro Tech Inc.",
            "/", [PERSON, WEBSITE, CLUB]) + f"""
<div class="intro-loader" id="introLoader" aria-hidden="true"><div class="il-in"><img class="il-wheel" src="/img/sdg/sdg-wheel.webp" alt="" width="120" height="120"><svg class="il-mb" viewBox="0 0 120 70"><text x="8" y="56">M</text><text class="b" x="66" y="56">s</text></svg><div class="il-bar"><i></i></div></div></div>
<section class="hero"><div class="hero-bg"></div><div class="wrap hero-grid">
<div class="reveal">
<span class="hero-badge"><img class="dot" src="/img/sdg/sdg-wheel.webp" alt="" width="22" height="22">Rotaract · Dhaka, Bangladesh</span>
<h1 class="hero-name split in" aria-label="Abu Tauhid Md. Mobin Shuvro"><span class="pre"><span class="w"><span style="--i:0">Abu</span></span> <span class="w"><span style="--i:1">Tauhid</span></span> <span class="w"><span style="--i:2">Md.</span></span></span> <span class="w"><span style="--i:3">Mobin</span></span> <span class="it shimmer"><span class="w"><span style="--i:4">Shuvro</span></span></span></h1>
<p class="hero-title"><span class="typed">Rotaractor</span><span class="caret" aria-hidden="true"></span></p>
<p class="hero-mission">Turning young energy into community impact, one project at a time.</p>
<div class="hero-ctas"><a class="btn btn-primary" href="/contact">Contact me {ARROW}</a><a class="btn btn-ghost" href="#work">See my work</a></div>
<div class="hero-socials" data-render="socials"></div>
</div>
<div class="portrait lanyard-on" id="heroCard"><noscript><img src="/img/lanyard/card-front.webp?v=2" alt="Rotaract ID card of Abu Tauhid Md. Mobin Shuvro, Rotaract Club of Dhaka Dynamic" width="1024" height="1536" style="width:70%;margin:0 auto;border-radius:16px"></noscript></div>
</div></section>

<section class="section" style="padding-top:0;padding-bottom:0"><div class="wrap"><div class="stats reveal" data-render="stats"></div></div></section>
<section class="section focus-sec" id="focus"><div class="wrap"><div class="center"><span class="eyebrow">What I focus on</span><h2 class="h-sec">Four things I <span class="it">put my name on</span></h2></div>
<div class="pillars mt-l"><a class="pillar" href="/rotaract" style="--pc:#D91B5C"><span class="pl-ic" aria-hidden="true">⚙</span><span class="pl-k">Rotaract</span><b class="pl-big">7+ years</b><span class="pl-sub">Rotaract Club of Dhaka Dynamic · Dhaka</span><ul><li>President 2023-24, charter member</li><li>RYLA 2024 Best Camper, Mr. Conference 2023</li><li>Public Image Chair 2026-27</li></ul><span class="pl-cta">My Rotaract story →</span></a><a class="pillar" href="/#ventures" style="--pc:#17458F"><span class="pl-ic" aria-hidden="true">⚡</span><span class="pl-k">Electro Tech Inc</span><b class="pl-big">Founder & CEO</b><span class="pl-sub">Electrical &amp; electronics supply, Mirpur, Dhaka</span><ul><li>Stabilizers, UPS, IPS, switchgear, LPS, generators</li><li>Completed many projects</li><li>LPS CAD design to NFPA 780</li></ul><span class="pl-cta">See the business →</span></a><a class="pillar" href="/certificates" style="--pc:#F7A81B"><span class="pl-ic" aria-hidden="true">⛓</span><span class="pl-k">Supply chain</span><b class="pl-big">CSCA</b><span class="pl-sub">Certified Supply Chain Analyst, ISCEA · 2025</span><ul><li>ISCEA Prize Scholarship 2025</li><li>Sourcing, procurement, vendor negotiation</li><li>Inventory, lead times and supplier planning</li></ul><span class="pl-cta">View credentials →</span></a><a class="pillar" href="/blog/ielts-listening-mistakes-instructor" style="--pc:#26BDE2"><span class="pl-ic" aria-hidden="true">✎</span><span class="pl-k">IELTS</span><b class="pl-big">Band 7.5</b><span class="pl-sub">IELTS Instructor, A2 English Academy</span><ul><li>Teaches IELTS Listening &amp; Reading</li><li>Structured lessons and practice tests</li><li>Feedback that raises band scores</li></ul><span class="pl-cta">Read IELTS tips →</span></a></div></div></section>
<section class="brand-band bb2" aria-label="Rotary, Create Hope in the World, Rotaract Club of Dhaka Dynamic"><a href="https://www.facebook.com/racdkdm" target="_blank" rel="noopener"><span class="bb-bg"></span><span class="bb-spot"></span><span class="bb-dust" aria-hidden="true"></span>
<span class="bb-row"><span class="bb-item bb-rotary"><span class="bb-word">Rotary</span><svg class="bb-wheel" viewBox="-50 -50 100 100" aria-hidden="true"><g class="bb-wheel-rot"><path fill-rule="evenodd" d="M0.00,-41.50 L3.14,-47.90 L6.27,-47.59 L8.10,-40.70 L10.74,-40.09 L15.43,-45.45 L18.37,-44.35 L18.35,-37.22 L20.75,-35.94 L26.67,-39.91 L29.22,-38.08 L27.36,-31.20 L29.34,-29.34 L36.09,-31.65 L38.08,-29.22 L34.51,-23.06 L35.94,-20.75 L43.05,-21.23 L44.35,-18.37 L39.30,-13.34 L40.09,-10.74 L47.08,-9.36 L47.59,-6.27 L41.41,-2.71 L41.50,0.00 L47.90,3.14 L47.59,6.27 L40.70,8.10 L40.09,10.74 L45.45,15.43 L44.35,18.37 L37.22,18.35 L35.94,20.75 L39.91,26.67 L38.08,29.22 L31.20,27.36 L29.34,29.34 L31.65,36.09 L29.22,38.08 L23.06,34.51 L20.75,35.94 L21.23,43.05 L18.37,44.35 L13.34,39.30 L10.74,40.09 L9.36,47.08 L6.27,47.59 L2.71,41.41 L0.00,41.50 L-3.14,47.90 L-6.27,47.59 L-8.10,40.70 L-10.74,40.09 L-15.43,45.45 L-18.37,44.35 L-18.35,37.22 L-20.75,35.94 L-26.67,39.91 L-29.22,38.08 L-27.36,31.20 L-29.34,29.34 L-36.09,31.65 L-38.08,29.22 L-34.51,23.06 L-35.94,20.75 L-43.05,21.23 L-44.35,18.37 L-39.30,13.34 L-40.09,10.74 L-47.08,9.36 L-47.59,6.27 L-41.41,2.71 L-41.50,0.00 L-47.90,-3.14 L-47.59,-6.27 L-40.70,-8.10 L-40.09,-10.74 L-45.45,-15.43 L-44.35,-18.37 L-37.22,-18.35 L-35.94,-20.75 L-39.91,-26.67 L-38.08,-29.22 L-31.20,-27.36 L-29.34,-29.34 L-31.65,-36.09 L-29.22,-38.08 L-23.06,-34.51 L-20.75,-35.94 L-21.23,-43.05 L-18.37,-44.35 L-13.34,-39.30 L-10.74,-40.09 L-9.36,-47.08 L-6.27,-47.59 L-2.71,-41.41 Z M0,-35 A35,35 0 1,0 0,35 A35,35 0 1,0 0,-35 Z"/><circle r="30" fill="none" stroke-width="5"/><g stroke-width="5.5" stroke-linecap="round"><line x1="0.00" y1="-9.00" x2="0.00" y2="-29.00"/><line x1="7.79" y1="-4.50" x2="25.11" y2="-14.50"/><line x1="7.79" y1="4.50" x2="25.11" y2="14.50"/><line x1="0.00" y1="9.00" x2="0.00" y2="29.00"/><line x1="-7.79" y1="4.50" x2="-25.11" y2="14.50"/><line x1="-7.79" y1="-4.50" x2="-25.11" y2="-14.50"/></g><circle r="9" fill="none" stroke-width="4.5"/><rect x="-1.8" y="-11" width="3.6" height="5" rx=".6"/></g></svg></span><span class="bb-sep" aria-hidden="true"></span><span class="bb-item bb-hope"><svg class="bb-swoosh" viewBox="0 0 648 716" aria-hidden="true"><path d="M 259.008 1.085 C 257.638 1.651, 251.173 2.776, 244.642 3.584 C 238.111 4.393, 230.457 5.902, 227.634 6.937 C 206.220 14.789, 205.634 14.943, 197 15.003 C 178.195 15.133, 169.712 17.480, 163.076 24.390 C 159.284 28.338, 153.639 30.496, 144.664 31.430 C 137.644 32.161, 134.065 33.888, 127.640 39.647 C 123.891 43.007, 120.895 44.578, 114.529 46.520 C 106.287 49.033, 104.719 50.110, 98.814 57.309 C 97.095 59.404, 93.855 62.053, 91.614 63.197 C 89.372 64.341, 84.297 68.477, 80.335 72.388 C 76.374 76.300, 69.231 83.100, 64.461 87.500 C 59.692 91.900, 54.064 98.023, 51.955 101.106 C 49.846 104.190, 45.858 108.607, 43.092 110.923 C 40.327 113.238, 36.475 117.749, 34.532 120.948 C 32.589 124.146, 29.487 127.916, 27.640 129.325 C 23.381 132.574, 21.069 137.449, 19.912 145.619 C 18.716 154.059, 17.248 157.324, 11.554 164.203 C 4.343 172.913, 4 174.908, 4 208.110 C 4 243.274, 4.297 245.016, 11.707 253.321 C 14.738 256.717, 18.309 261.650, 19.643 264.283 C 21.390 267.729, 23.580 270.035, 27.468 272.523 C 30.438 274.422, 34.360 277.804, 36.184 280.038 C 40.796 285.686, 45.106 287.667, 54.500 288.456 C 58.900 288.826, 65.962 289.799, 70.193 290.619 C 76.036 291.750, 79.283 291.871, 83.693 291.119 C 86.887 290.575, 92.875 289.840, 97 289.486 C 110.177 288.354, 110.773 288.038, 122.657 275.873 C 128.621 269.767, 136.317 261.954, 139.760 258.509 C 143.331 254.936, 147.491 249.424, 149.444 245.677 C 151.327 242.064, 154.696 236.795, 156.931 233.968 C 159.166 231.141, 161.690 226.504, 162.540 223.664 C 164.915 215.731, 167.170 212.224, 172.488 208.197 C 175.172 206.164, 178.748 202.171, 180.434 199.325 C 182.120 196.479, 185.671 191.754, 188.324 188.825 C 190.977 185.896, 195.770 180.076, 198.974 175.891 C 205.868 166.887, 221.951 152.515, 233 145.486 C 237.335 142.728, 241.931 138.914, 243.214 137.010 C 246.756 131.754, 251.148 129.284, 258.253 128.552 C 268.880 127.458, 273.606 125.991, 280.802 121.555 C 292.595 114.284, 295.045 113.719, 316.883 113.238 C 339.474 112.741, 351.655 114.351, 360.316 118.978 C 377.241 128.020, 376.629 127.790, 385.706 128.519 C 395.924 129.338, 400.194 131.282, 404.244 136.957 C 405.753 139.072, 409.505 142.223, 412.581 143.959 C 415.658 145.695, 421.173 149.812, 424.837 153.107 C 428.502 156.401, 434.650 161.943, 438.500 165.421 C 443.179 169.649, 447.088 174.424, 450.289 179.824 C 454.117 186.282, 456.223 188.664, 460.789 191.701 C 466.338 195.393, 466.585 195.752, 469.500 204.410 C 472.661 213.798, 474.716 216.287, 477.750 214.403 C 485.461 209.612, 483.613 189.264, 473.264 165 C 470.081 157.538, 469.538 155.037, 468.820 144.517 C 467.827 129.977, 467.175 127.865, 461.173 119.735 C 456.523 113.435, 454.834 110.111, 451.490 100.680 C 450.550 98.029, 447.549 93.079, 444.821 89.680 C 442.093 86.281, 438.467 81.025, 436.763 78 C 431.913 69.391, 413.117 51.523, 404.500 47.330 C 400.650 45.456, 395.475 41.962, 393 39.565 C 388.338 35.049, 381.403 31.007, 378.290 30.990 C 375.276 30.974, 366.005 26.189, 361.124 22.130 C 355.082 17.107, 351.243 15.962, 337.176 14.987 C 325.263 14.162, 319.103 12.723, 308.547 8.299 C 295.834 2.970, 265.233 -1.485, 259.008 1.085 M 517.441 140.425 C 515.744 141.672, 515.515 143.022, 515.617 151.175 C 515.750 161.862, 517.167 165.950, 524.389 176.498 C 529.956 184.628, 530.678 188.215, 531.434 211.500 C 531.755 221.400, 532.684 235.575, 533.497 243 C 535.391 260.287, 535.383 274.900, 533.471 287.500 C 532.636 293, 531.718 305.375, 531.431 315 C 530.673 340.446, 529.873 343.977, 522.824 353 C 519.115 357.748, 517.284 362.460, 515.983 370.607 C 514.633 379.058, 512.141 384.849, 507.542 390.221 C 505.604 392.486, 502.777 397.516, 501.259 401.400 C 499.056 407.039, 497.089 409.896, 491.500 415.571 C 487.650 419.480, 482.879 424.438, 480.898 426.589 C 478.916 428.740, 475.816 431.599, 474.009 432.941 C 472.201 434.284, 469.225 437.467, 467.394 440.014 C 465.336 442.879, 462.052 445.731, 458.783 447.491 C 455.878 449.055, 450.895 452.728, 447.711 455.651 C 443.410 459.600, 440.454 461.389, 436.211 462.610 C 428.124 464.937, 423.401 467.537, 420.774 471.106 C 417.459 475.611, 411.389 478.740, 404.500 479.498 C 395.584 480.478, 392.128 481.802, 385.500 486.774 C 376.973 493.170, 374.636 493.914, 358.187 495.459 C 342.107 496.970, 339.837 497.576, 329.500 503.109 C 317.969 509.281, 312.980 510.094, 281 511.018 C 246.429 512.015, 242.710 512.734, 232.275 520.431 C 226.971 524.343, 223.334 526.175, 218.420 527.410 C 208.057 530.013, 204.966 532.122, 194.540 543.705 C 183.238 556.261, 180.691 560.745, 179.040 571 C 178.376 575.125, 176.738 583.900, 175.400 590.500 C 172.754 603.555, 172.845 605.326, 177.016 622 C 178.048 626.125, 179.203 633.100, 179.582 637.500 C 180.419 647.224, 181.631 649.764, 188.869 656.958 C 191.966 660.037, 195.721 664.438, 197.212 666.738 C 198.726 669.073, 201.671 671.812, 203.878 672.938 C 206.053 674.047, 208.841 676.427, 210.074 678.227 C 214.788 685.105, 218.138 687.834, 223.380 689.067 C 229.734 690.562, 235.499 693.396, 239.778 697.128 C 246.606 703.085, 249.851 704.021, 267.079 705.004 C 275.866 705.506, 283.400 706.129, 283.820 706.389 C 284.240 706.648, 291.765 707.836, 300.542 709.027 C 320.161 711.691, 338.915 711.351, 355 708.040 C 362.367 706.523, 371.914 705.609, 387 704.977 C 410.802 703.978, 416.344 702.879, 424.500 697.537 C 433.421 691.695, 437.709 690.046, 448 688.500 C 459.112 686.831, 463.952 684.825, 468.500 680.002 C 472.477 675.786, 475.251 674.438, 483.013 672.952 C 491.658 671.296, 494.466 669.746, 500.223 663.447 C 503.843 659.485, 506.402 657.701, 510.289 656.427 C 515.781 654.627, 519.070 652.652, 525.296 647.420 C 527.383 645.666, 531.765 642.805, 535.032 641.064 C 538.680 639.120, 543.004 635.589, 546.236 631.917 C 549.131 628.627, 553.169 624.831, 555.209 623.481 C 557.249 622.131, 560.820 618.433, 563.146 615.263 C 565.471 612.093, 569.236 607.844, 571.512 605.819 C 573.788 603.795, 577.695 598.620, 580.194 594.319 C 582.693 590.019, 586.439 584.475, 588.517 582 C 590.595 579.525, 593.997 573.812, 596.077 569.305 C 598.157 564.797, 601.685 559.128, 603.917 556.706 C 608.577 551.650, 610.230 548.130, 612.460 538.516 C 614.097 531.460, 616.601 526.379, 620.603 522 C 625.623 516.506, 627.925 509.180, 628.634 496.444 C 629.370 483.223, 631.525 474.627, 637.443 461.314 C 642.501 449.936, 643.958 437.932, 643.972 407.500 C 643.989 373.127, 642.458 361.603, 635.470 343.500 C 630.985 331.881, 629.490 324.492, 628.489 309 C 627.694 296.700, 626.723 293.213, 622.461 287.337 C 617.346 280.287, 615.162 275.148, 612.925 264.900 C 610.403 253.342, 609.021 250.086, 604.155 244.230 C 599.695 238.864, 597.991 235.704, 595.586 228.344 C 594.660 225.509, 592.011 220.600, 589.701 217.435 C 587.390 214.271, 583.700 208.041, 581.500 203.591 C 578.364 197.248, 576.437 194.706, 572.579 191.823 C 569.695 189.667, 566.385 185.913, 564.579 182.748 C 559.080 173.108, 533.091 143.133, 527.909 140.453 C 524.338 138.606, 519.934 138.595, 517.441 140.425 M 315.500 202.711 C 314.400 202.941, 310.829 203.787, 307.564 204.591 C 304.300 205.396, 295.975 206.503, 289.064 207.053 C 273.469 208.293, 268.521 209.847, 263.434 215.104 C 258.749 219.945, 254.430 222.283, 247 223.998 C 239.863 225.646, 236.433 227.415, 231.340 232.071 C 229.052 234.163, 225.002 236.986, 222.340 238.344 C 217.373 240.878, 213.629 244.342, 210.456 249.339 C 209.464 250.901, 206.294 253.510, 203.411 255.137 C 200.290 256.898, 196.468 260.301, 193.963 263.548 C 191.650 266.546, 189.374 269, 188.905 269 C 187.499 269, 165.314 291.569, 162.417 295.946 C 160.939 298.179, 157.574 301.555, 154.940 303.448 C 152.305 305.341, 149.006 308.840, 147.608 311.225 C 146.211 313.609, 142.550 317.734, 139.473 320.391 C 135.839 323.528, 132.918 327.198, 131.140 330.861 C 129.634 333.962, 126.342 339.200, 123.823 342.500 C 121.305 345.800, 117.952 351.875, 116.373 356 C 114.167 361.759, 112.307 364.661, 108.361 368.500 C 102.172 374.522, 101.549 375.669, 99.952 384 C 98.399 392.107, 96.206 396.518, 91.502 401 C 86.268 405.988, 85.198 408.572, 83.559 420.186 C 81.796 432.684, 80.119 437.643, 75 445.500 C 67.979 456.276, 67.613 459.176, 67.553 504.500 C 67.493 549.483, 67.541 549.845, 74.964 560.211 C 78.785 565.547, 81.228 572.250, 82.539 581 C 84.755 595.784, 93.081 601.402, 98.283 591.622 C 100.317 587.796, 100.512 585.739, 100.997 563 C 101.574 535.890, 101.658 535.513, 108.514 529 C 110.541 527.075, 113.772 523.025, 115.695 520 C 120.406 512.591, 132.250 500.652, 139 496.510 C 142.025 494.653, 146.210 491.079, 148.300 488.567 C 153.536 482.274, 155.849 481.373, 168.690 480.624 C 180.590 479.930, 188.369 477.994, 199.724 472.899 C 211.255 467.726, 221.349 465.904, 243.873 464.933 C 267.708 463.904, 275.953 462.133, 284.834 456.132 C 293.830 450.054, 294.801 449.739, 306.978 448.962 C 320.184 448.119, 323.636 446.949, 331.282 440.720 C 336.726 436.287, 340.989 434.323, 350.407 431.909 C 353.592 431.093, 357.338 428.968, 361.081 425.853 C 364.252 423.214, 370.688 419.230, 375.381 417 C 382.178 413.770, 384.570 412.033, 387.133 408.464 C 388.903 406, 392.562 402.564, 395.265 400.830 C 397.968 399.096, 401.223 396.024, 402.498 394.003 C 403.773 391.983, 407.711 387.789, 411.248 384.684 C 417.570 379.133, 418.404 377.797, 422.965 365.898 C 424.205 362.662, 426.751 358.696, 428.994 356.506 C 434.128 351.493, 436.611 345.256, 437.382 335.435 C 437.772 330.477, 439.247 323.735, 441.211 317.935 C 445.914 304.045, 445.809 293.707, 440.805 278 C 438.791 271.675, 436.679 263.931, 436.113 260.792 C 434.822 253.634, 432.165 248.381, 426.742 242.264 C 424.409 239.633, 421.027 235.179, 419.227 232.367 C 416.705 228.426, 414.528 226.508, 409.727 223.998 C 406.302 222.206, 400.332 218.349, 396.460 215.426 C 387.374 208.565, 385.918 208.072, 371.547 206.982 C 364.921 206.479, 357.025 205.423, 354 204.636 C 348.757 203.270, 319.758 201.820, 315.500 202.711"/></svg><span class="bb-hope-t"><b>CREATE HOPE</b><span>in the <b>WORLD</b></span></span></span><span class="bb-sep" aria-hidden="true"></span><span class="bb-item bb-rac"><span class="bb-word2"><b>Rotaract</b><small>Dhaka Dynamic</small></span><svg class="bb-wheel" viewBox="-50 -50 100 100" aria-hidden="true"><g class="bb-wheel-rot"><path fill-rule="evenodd" d="M0.00,-41.50 L3.14,-47.90 L6.27,-47.59 L8.10,-40.70 L10.74,-40.09 L15.43,-45.45 L18.37,-44.35 L18.35,-37.22 L20.75,-35.94 L26.67,-39.91 L29.22,-38.08 L27.36,-31.20 L29.34,-29.34 L36.09,-31.65 L38.08,-29.22 L34.51,-23.06 L35.94,-20.75 L43.05,-21.23 L44.35,-18.37 L39.30,-13.34 L40.09,-10.74 L47.08,-9.36 L47.59,-6.27 L41.41,-2.71 L41.50,0.00 L47.90,3.14 L47.59,6.27 L40.70,8.10 L40.09,10.74 L45.45,15.43 L44.35,18.37 L37.22,18.35 L35.94,20.75 L39.91,26.67 L38.08,29.22 L31.20,27.36 L29.34,29.34 L31.65,36.09 L29.22,38.08 L23.06,34.51 L20.75,35.94 L21.23,43.05 L18.37,44.35 L13.34,39.30 L10.74,40.09 L9.36,47.08 L6.27,47.59 L2.71,41.41 L0.00,41.50 L-3.14,47.90 L-6.27,47.59 L-8.10,40.70 L-10.74,40.09 L-15.43,45.45 L-18.37,44.35 L-18.35,37.22 L-20.75,35.94 L-26.67,39.91 L-29.22,38.08 L-27.36,31.20 L-29.34,29.34 L-36.09,31.65 L-38.08,29.22 L-34.51,23.06 L-35.94,20.75 L-43.05,21.23 L-44.35,18.37 L-39.30,13.34 L-40.09,10.74 L-47.08,9.36 L-47.59,6.27 L-41.41,2.71 L-41.50,0.00 L-47.90,-3.14 L-47.59,-6.27 L-40.70,-8.10 L-40.09,-10.74 L-45.45,-15.43 L-44.35,-18.37 L-37.22,-18.35 L-35.94,-20.75 L-39.91,-26.67 L-38.08,-29.22 L-31.20,-27.36 L-29.34,-29.34 L-31.65,-36.09 L-29.22,-38.08 L-23.06,-34.51 L-20.75,-35.94 L-21.23,-43.05 L-18.37,-44.35 L-13.34,-39.30 L-10.74,-40.09 L-9.36,-47.08 L-6.27,-47.59 L-2.71,-41.41 Z M0,-35 A35,35 0 1,0 0,35 A35,35 0 1,0 0,-35 Z"/><circle r="30" fill="none" stroke-width="5"/><g stroke-width="5.5" stroke-linecap="round"><line x1="0.00" y1="-9.00" x2="0.00" y2="-29.00"/><line x1="7.79" y1="-4.50" x2="25.11" y2="-14.50"/><line x1="7.79" y1="4.50" x2="25.11" y2="14.50"/><line x1="0.00" y1="9.00" x2="0.00" y2="29.00"/><line x1="-7.79" y1="4.50" x2="-25.11" y2="14.50"/><line x1="-7.79" y1="-4.50" x2="-25.11" y2="-14.50"/></g><circle r="9" fill="none" stroke-width="4.5"/><rect x="-1.8" y="-11" width="3.6" height="5" rx=".6"/></g></svg><span class="bb-club">Club of<br>Dhaka Dynamic</span></span></span></a></section>

<section class="section alt" id="journey"><div class="wrap journey">
<div class="reveal"><span class="eyebrow">My Rotaract journey</span>
<blockquote>"I came for the projects. I stayed for the <em>people</em>, and for who they helped me become."</blockquote></div>
<div class="prose reveal">
<p>My professional journey started with Rotaract in 2019, as Club Service Director of Rotaract Club of Dhaka Commerce College. Since then I have joined and hosted many programs and training sessions, and I served as President of Rotaract Club of Dhaka Dynamic in 2023-24.</p>
<p>At the district level, I was part of the District Cultural Committee. In 2023 I was named Mr. Conference at Conference Delight, hosted by the district, and Best Promising Rotaractor at the District Award Ceremony. At RYLA 2024, also hosted by the district, I won the RYLA Best Camper Award.</p>
<p>I also helped coordinate Rotasia Bangladesh 2023, served a year as Immediate Past President and Membership Chair, a year in Learning & Reference, and now serve as Public Image Chair on the 2026-27 board.</p>
<p>Beyond Rotaract, I have worked with several other organizations, like Creative Stars and BSRS. More than 50 projects later, Rotaract is still the place where I learn the most.</p>
<a class="btn btn-ghost" href="/rotaract" style="margin-top:8px">Full timeline {ARROW}</a></div>
</div></section>

<section class="section" style="padding-bottom:0"><div class="wrap" data-render="club"></div></section>
<section class="section ventures-sec" id="ventures"><div class="wrap"><span class="eyebrow">Beyond Rotaract</span><h2 class="h-sec">The business <span class="it">I build</span></h2><p class="lead" style="max-width:620px">Alongside service, I run an electrical and electronics supply company in Dhaka and design lightning protection systems in CAD.</p><div class="mt-l" data-render="ventures"></div></div></section>
<section class="section rt-home"><div class="wrap"><div class="rt-box reveal"><div class="rt-copy"><span class="eyebrow">Free research tool</span><h2 class="h-sec">Stuck on a research <span class="it">topic?</span></h2>
<p>Tell my AI tool your field and level. It maps the area, narrows the topic, looks for what the literature is missing, and hands you 3 to 5 exact titles, with the best one marked.</p>
<div class="pj-cta"><a class="btn btn-primary" href="/projects#research-finder">Find my research topic {ARROW}</a><a class="btn btn-ghost" href="/projects#publication">Read my research</a></div></div>
<ol class="rt-mini" aria-hidden="true"><li style="--i:0"><b>1</b>Pick an area</li><li style="--i:1"><b>2</b>Narrow it down</li><li style="--i:2"><b>3</b>Read the literature</li><li style="--i:3"><b>4</b>Find the gap</li><li class="rt-hit" style="--i:4"><b>💡</b>3 to 5 titles, best one marked</li></ol></div></div></section>

<section class="section" id="sdg"><div class="wrap">
<div class="sec-head"><div><span class="eyebrow">SDG impact</span><h2 class="h-sec">Where my work meets <span class="it">the Global Goals</span></h2></div>
<p class="lead" style="max-width:420px">The goals I've worked on are in colour. The rest are faded, for now.</p></div>
<div class="sdg-grid reveal" id="sdgGrid" data-render="sdgs"></div>
<div class="sdg-panel" id="sdgPanel" aria-live="polite"></div>
</div></section>

<section class="mq-band" aria-hidden="true"><div class="mq-row"><div class="mq-track"><span>Service Above Self</span><i>✦</i><span class="o">50+ projects</span><i>✦</i><span>Dhaka, Bangladesh</span><i>✦</i><span class="o">Rotaract since 2021</span><i>✦</i><span>Dhaka Dynamic</span><i>✦</i><span class="o">Create Hope in the World</span><i>✦</i><span>Service Above Self</span><i>✦</i><span class="o">50+ projects</span><i>✦</i><span>Dhaka, Bangladesh</span><i>✦</i><span class="o">Rotaract since 2021</span><i>✦</i><span>Dhaka Dynamic</span><i>✦</i><span class="o">Create Hope in the World</span><i>✦</i></div></div><div class="mq-row rev"><div class="mq-track"><span>Service Above Self</span><i>✦</i><span class="o">50+ projects</span><i>✦</i><span>Dhaka, Bangladesh</span><i>✦</i><span class="o">Rotaract since 2021</span><i>✦</i><span>Dhaka Dynamic</span><i>✦</i><span class="o">Create Hope in the World</span><i>✦</i><span>Service Above Self</span><i>✦</i><span class="o">50+ projects</span><i>✦</i><span>Dhaka, Bangladesh</span><i>✦</i><span class="o">Rotaract since 2021</span><i>✦</i><span>Dhaka Dynamic</span><i>✦</i><span class="o">Create Hope in the World</span><i>✦</i></div></div></section>

<section class="section" style="padding-top:0"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Conferences &amp; programs</span><h2 class="h-sec">Where I've <span class="it">shown up</span></h2></div><a class="btn btn-ghost" href="/speaking">Speaking &amp; events {ARROW}</a></div>
<div class="grid g-4" data-render="events"></div></div></section>

<section class="section" style="padding-bottom:40px"><div class="wrap center"><span class="eyebrow">Partners &amp; clubs</span><h2 class="h-sec" style="font-size:clamp(28px,3.4vw,40px)">Working <span class="it">alongside</span></h2></div>
<div class="marquee mt-l" data-render="partners"></div></section>

<section class="section alt" id="work"><div class="wrap">
<div class="sec-head"><div><span class="eyebrow">Featured projects</span><h2 class="h-sec">Case studies <span class="it">in service</span></h2></div>
<a class="btn btn-ghost" href="/volunteer">All volunteer work {ARROW}</a></div>
<div class="grid g-3 stack-cards" data-render="projects"></div>
</div></section>

<section class="section" id="gallery-preview" style="overflow:hidden"><div class="wrap">
<div class="sec-head"><div><span class="eyebrow">Gallery</span><h2 class="h-sec">Moments in <span class="it">motion</span></h2></div>
<a class="btn btn-primary" href="/gallery">Open the gallery {ARROW}</a></div>
<div class="polaroids" id="polaroids"></div></div>
<div class="photo-rail" data-render="rail" data-row="0"></div>
<div class="photo-rail reverse" data-render="rail" data-row="1"></div>
</section>



<section class="section"><div class="wrap">
<div class="sec-head"><div><span class="eyebrow">Leadership</span><h2 class="h-sec">Roles I've <span class="it">held</span></h2></div>
<p class="lead" style="max-width:380px">Hover a card to see what each role involved.</p></div>
<div class="grid g-3" data-render="roles"></div>
</div></section>

<section class="section alt"><div class="wrap">
<div class="sec-head"><div><span class="eyebrow">Causes I care about</span><h2 class="h-sec">Rotary's areas of focus, <span class="it">mapped to the SDGs</span></h2></div></div>
<div class="grid g-4" data-render="causes"></div>
</div></section>

<section class="section"><div class="wrap">
<div class="sec-head"><div><span class="eyebrow">Awards &amp; recognition</span><h2 class="h-sec">Moments of <span class="it">recognition</span></h2></div>
<a class="btn btn-ghost" href="/certificates">Certificates {ARROW}</a></div>
<div class="grid g-3" data-render="awards"></div>
</div></section>

<section class="section alt"><div class="wrap">
<div class="sec-head"><div><span class="eyebrow">Testimonials</span><h2 class="h-sec">In <span class="it">their</span> words</h2></div></div>
<div class="grid g-3 t-spot" data-render="testimonials"></div>
</div></section>



<section class="section alt"><div class="wrap">
<div class="sec-head"><div><span class="eyebrow">Blog &amp; reflections</span><h2 class="h-sec">Latest <span class="it">writing</span></h2></div>
<a class="btn btn-ghost" href="/blog">All posts {ARROW}</a></div>
<div class="grid g-3" data-render="posts" data-limit="3"></div>
</div></section>
{booking()}
{cta_join()}
""" + foot()
w("index.html", home)

# ---------------- ROTARACT ----------------
w("rotaract.html", head("Rotaract Journey & Leadership Roles | Mobin Shuvro",
    "From charter member in 2021 to club President and Public Image Chair: Mobin Shuvro's Rotaract timeline and leadership roles.", "/rotaract", [crumbs("Rotaract Journey", "/rotaract"), webpage("Rotaract Journey", "/rotaract", "From charter member in 2021 to club President and Public Image Chair: Mobin Shuvro's Rotaract timeline and leadership roles.", "WebPage")])
  + page_head("Rotaract", 'Five years of <span class="it">service</span>', "Every role, milestone and lesson from the Rotaract movement, year by year.")
  + """<section class="section" style="padding-top:20px"><div class="wrap"><div class="stats reveal" data-render="stats"></div></div></section>
<section class="brand-band bb2" aria-label="Rotary, Create Hope in the World, Rotaract Club of Dhaka Dynamic"><a href="https://www.facebook.com/racdkdm" target="_blank" rel="noopener"><span class="bb-bg"></span><span class="bb-spot"></span><span class="bb-dust" aria-hidden="true"></span>
<span class="bb-row"><span class="bb-item bb-rotary"><span class="bb-word">Rotary</span><svg class="bb-wheel" viewBox="-50 -50 100 100" aria-hidden="true"><g class="bb-wheel-rot"><path fill-rule="evenodd" d="M0.00,-41.50 L3.14,-47.90 L6.27,-47.59 L8.10,-40.70 L10.74,-40.09 L15.43,-45.45 L18.37,-44.35 L18.35,-37.22 L20.75,-35.94 L26.67,-39.91 L29.22,-38.08 L27.36,-31.20 L29.34,-29.34 L36.09,-31.65 L38.08,-29.22 L34.51,-23.06 L35.94,-20.75 L43.05,-21.23 L44.35,-18.37 L39.30,-13.34 L40.09,-10.74 L47.08,-9.36 L47.59,-6.27 L41.41,-2.71 L41.50,0.00 L47.90,3.14 L47.59,6.27 L40.70,8.10 L40.09,10.74 L45.45,15.43 L44.35,18.37 L37.22,18.35 L35.94,20.75 L39.91,26.67 L38.08,29.22 L31.20,27.36 L29.34,29.34 L31.65,36.09 L29.22,38.08 L23.06,34.51 L20.75,35.94 L21.23,43.05 L18.37,44.35 L13.34,39.30 L10.74,40.09 L9.36,47.08 L6.27,47.59 L2.71,41.41 L0.00,41.50 L-3.14,47.90 L-6.27,47.59 L-8.10,40.70 L-10.74,40.09 L-15.43,45.45 L-18.37,44.35 L-18.35,37.22 L-20.75,35.94 L-26.67,39.91 L-29.22,38.08 L-27.36,31.20 L-29.34,29.34 L-36.09,31.65 L-38.08,29.22 L-34.51,23.06 L-35.94,20.75 L-43.05,21.23 L-44.35,18.37 L-39.30,13.34 L-40.09,10.74 L-47.08,9.36 L-47.59,6.27 L-41.41,2.71 L-41.50,0.00 L-47.90,-3.14 L-47.59,-6.27 L-40.70,-8.10 L-40.09,-10.74 L-45.45,-15.43 L-44.35,-18.37 L-37.22,-18.35 L-35.94,-20.75 L-39.91,-26.67 L-38.08,-29.22 L-31.20,-27.36 L-29.34,-29.34 L-31.65,-36.09 L-29.22,-38.08 L-23.06,-34.51 L-20.75,-35.94 L-21.23,-43.05 L-18.37,-44.35 L-13.34,-39.30 L-10.74,-40.09 L-9.36,-47.08 L-6.27,-47.59 L-2.71,-41.41 Z M0,-35 A35,35 0 1,0 0,35 A35,35 0 1,0 0,-35 Z"/><circle r="30" fill="none" stroke-width="5"/><g stroke-width="5.5" stroke-linecap="round"><line x1="0.00" y1="-9.00" x2="0.00" y2="-29.00"/><line x1="7.79" y1="-4.50" x2="25.11" y2="-14.50"/><line x1="7.79" y1="4.50" x2="25.11" y2="14.50"/><line x1="0.00" y1="9.00" x2="0.00" y2="29.00"/><line x1="-7.79" y1="4.50" x2="-25.11" y2="14.50"/><line x1="-7.79" y1="-4.50" x2="-25.11" y2="-14.50"/></g><circle r="9" fill="none" stroke-width="4.5"/><rect x="-1.8" y="-11" width="3.6" height="5" rx=".6"/></g></svg></span><span class="bb-sep" aria-hidden="true"></span><span class="bb-item bb-hope"><svg class="bb-swoosh" viewBox="0 0 648 716" aria-hidden="true"><path d="M 259.008 1.085 C 257.638 1.651, 251.173 2.776, 244.642 3.584 C 238.111 4.393, 230.457 5.902, 227.634 6.937 C 206.220 14.789, 205.634 14.943, 197 15.003 C 178.195 15.133, 169.712 17.480, 163.076 24.390 C 159.284 28.338, 153.639 30.496, 144.664 31.430 C 137.644 32.161, 134.065 33.888, 127.640 39.647 C 123.891 43.007, 120.895 44.578, 114.529 46.520 C 106.287 49.033, 104.719 50.110, 98.814 57.309 C 97.095 59.404, 93.855 62.053, 91.614 63.197 C 89.372 64.341, 84.297 68.477, 80.335 72.388 C 76.374 76.300, 69.231 83.100, 64.461 87.500 C 59.692 91.900, 54.064 98.023, 51.955 101.106 C 49.846 104.190, 45.858 108.607, 43.092 110.923 C 40.327 113.238, 36.475 117.749, 34.532 120.948 C 32.589 124.146, 29.487 127.916, 27.640 129.325 C 23.381 132.574, 21.069 137.449, 19.912 145.619 C 18.716 154.059, 17.248 157.324, 11.554 164.203 C 4.343 172.913, 4 174.908, 4 208.110 C 4 243.274, 4.297 245.016, 11.707 253.321 C 14.738 256.717, 18.309 261.650, 19.643 264.283 C 21.390 267.729, 23.580 270.035, 27.468 272.523 C 30.438 274.422, 34.360 277.804, 36.184 280.038 C 40.796 285.686, 45.106 287.667, 54.500 288.456 C 58.900 288.826, 65.962 289.799, 70.193 290.619 C 76.036 291.750, 79.283 291.871, 83.693 291.119 C 86.887 290.575, 92.875 289.840, 97 289.486 C 110.177 288.354, 110.773 288.038, 122.657 275.873 C 128.621 269.767, 136.317 261.954, 139.760 258.509 C 143.331 254.936, 147.491 249.424, 149.444 245.677 C 151.327 242.064, 154.696 236.795, 156.931 233.968 C 159.166 231.141, 161.690 226.504, 162.540 223.664 C 164.915 215.731, 167.170 212.224, 172.488 208.197 C 175.172 206.164, 178.748 202.171, 180.434 199.325 C 182.120 196.479, 185.671 191.754, 188.324 188.825 C 190.977 185.896, 195.770 180.076, 198.974 175.891 C 205.868 166.887, 221.951 152.515, 233 145.486 C 237.335 142.728, 241.931 138.914, 243.214 137.010 C 246.756 131.754, 251.148 129.284, 258.253 128.552 C 268.880 127.458, 273.606 125.991, 280.802 121.555 C 292.595 114.284, 295.045 113.719, 316.883 113.238 C 339.474 112.741, 351.655 114.351, 360.316 118.978 C 377.241 128.020, 376.629 127.790, 385.706 128.519 C 395.924 129.338, 400.194 131.282, 404.244 136.957 C 405.753 139.072, 409.505 142.223, 412.581 143.959 C 415.658 145.695, 421.173 149.812, 424.837 153.107 C 428.502 156.401, 434.650 161.943, 438.500 165.421 C 443.179 169.649, 447.088 174.424, 450.289 179.824 C 454.117 186.282, 456.223 188.664, 460.789 191.701 C 466.338 195.393, 466.585 195.752, 469.500 204.410 C 472.661 213.798, 474.716 216.287, 477.750 214.403 C 485.461 209.612, 483.613 189.264, 473.264 165 C 470.081 157.538, 469.538 155.037, 468.820 144.517 C 467.827 129.977, 467.175 127.865, 461.173 119.735 C 456.523 113.435, 454.834 110.111, 451.490 100.680 C 450.550 98.029, 447.549 93.079, 444.821 89.680 C 442.093 86.281, 438.467 81.025, 436.763 78 C 431.913 69.391, 413.117 51.523, 404.500 47.330 C 400.650 45.456, 395.475 41.962, 393 39.565 C 388.338 35.049, 381.403 31.007, 378.290 30.990 C 375.276 30.974, 366.005 26.189, 361.124 22.130 C 355.082 17.107, 351.243 15.962, 337.176 14.987 C 325.263 14.162, 319.103 12.723, 308.547 8.299 C 295.834 2.970, 265.233 -1.485, 259.008 1.085 M 517.441 140.425 C 515.744 141.672, 515.515 143.022, 515.617 151.175 C 515.750 161.862, 517.167 165.950, 524.389 176.498 C 529.956 184.628, 530.678 188.215, 531.434 211.500 C 531.755 221.400, 532.684 235.575, 533.497 243 C 535.391 260.287, 535.383 274.900, 533.471 287.500 C 532.636 293, 531.718 305.375, 531.431 315 C 530.673 340.446, 529.873 343.977, 522.824 353 C 519.115 357.748, 517.284 362.460, 515.983 370.607 C 514.633 379.058, 512.141 384.849, 507.542 390.221 C 505.604 392.486, 502.777 397.516, 501.259 401.400 C 499.056 407.039, 497.089 409.896, 491.500 415.571 C 487.650 419.480, 482.879 424.438, 480.898 426.589 C 478.916 428.740, 475.816 431.599, 474.009 432.941 C 472.201 434.284, 469.225 437.467, 467.394 440.014 C 465.336 442.879, 462.052 445.731, 458.783 447.491 C 455.878 449.055, 450.895 452.728, 447.711 455.651 C 443.410 459.600, 440.454 461.389, 436.211 462.610 C 428.124 464.937, 423.401 467.537, 420.774 471.106 C 417.459 475.611, 411.389 478.740, 404.500 479.498 C 395.584 480.478, 392.128 481.802, 385.500 486.774 C 376.973 493.170, 374.636 493.914, 358.187 495.459 C 342.107 496.970, 339.837 497.576, 329.500 503.109 C 317.969 509.281, 312.980 510.094, 281 511.018 C 246.429 512.015, 242.710 512.734, 232.275 520.431 C 226.971 524.343, 223.334 526.175, 218.420 527.410 C 208.057 530.013, 204.966 532.122, 194.540 543.705 C 183.238 556.261, 180.691 560.745, 179.040 571 C 178.376 575.125, 176.738 583.900, 175.400 590.500 C 172.754 603.555, 172.845 605.326, 177.016 622 C 178.048 626.125, 179.203 633.100, 179.582 637.500 C 180.419 647.224, 181.631 649.764, 188.869 656.958 C 191.966 660.037, 195.721 664.438, 197.212 666.738 C 198.726 669.073, 201.671 671.812, 203.878 672.938 C 206.053 674.047, 208.841 676.427, 210.074 678.227 C 214.788 685.105, 218.138 687.834, 223.380 689.067 C 229.734 690.562, 235.499 693.396, 239.778 697.128 C 246.606 703.085, 249.851 704.021, 267.079 705.004 C 275.866 705.506, 283.400 706.129, 283.820 706.389 C 284.240 706.648, 291.765 707.836, 300.542 709.027 C 320.161 711.691, 338.915 711.351, 355 708.040 C 362.367 706.523, 371.914 705.609, 387 704.977 C 410.802 703.978, 416.344 702.879, 424.500 697.537 C 433.421 691.695, 437.709 690.046, 448 688.500 C 459.112 686.831, 463.952 684.825, 468.500 680.002 C 472.477 675.786, 475.251 674.438, 483.013 672.952 C 491.658 671.296, 494.466 669.746, 500.223 663.447 C 503.843 659.485, 506.402 657.701, 510.289 656.427 C 515.781 654.627, 519.070 652.652, 525.296 647.420 C 527.383 645.666, 531.765 642.805, 535.032 641.064 C 538.680 639.120, 543.004 635.589, 546.236 631.917 C 549.131 628.627, 553.169 624.831, 555.209 623.481 C 557.249 622.131, 560.820 618.433, 563.146 615.263 C 565.471 612.093, 569.236 607.844, 571.512 605.819 C 573.788 603.795, 577.695 598.620, 580.194 594.319 C 582.693 590.019, 586.439 584.475, 588.517 582 C 590.595 579.525, 593.997 573.812, 596.077 569.305 C 598.157 564.797, 601.685 559.128, 603.917 556.706 C 608.577 551.650, 610.230 548.130, 612.460 538.516 C 614.097 531.460, 616.601 526.379, 620.603 522 C 625.623 516.506, 627.925 509.180, 628.634 496.444 C 629.370 483.223, 631.525 474.627, 637.443 461.314 C 642.501 449.936, 643.958 437.932, 643.972 407.500 C 643.989 373.127, 642.458 361.603, 635.470 343.500 C 630.985 331.881, 629.490 324.492, 628.489 309 C 627.694 296.700, 626.723 293.213, 622.461 287.337 C 617.346 280.287, 615.162 275.148, 612.925 264.900 C 610.403 253.342, 609.021 250.086, 604.155 244.230 C 599.695 238.864, 597.991 235.704, 595.586 228.344 C 594.660 225.509, 592.011 220.600, 589.701 217.435 C 587.390 214.271, 583.700 208.041, 581.500 203.591 C 578.364 197.248, 576.437 194.706, 572.579 191.823 C 569.695 189.667, 566.385 185.913, 564.579 182.748 C 559.080 173.108, 533.091 143.133, 527.909 140.453 C 524.338 138.606, 519.934 138.595, 517.441 140.425 M 315.500 202.711 C 314.400 202.941, 310.829 203.787, 307.564 204.591 C 304.300 205.396, 295.975 206.503, 289.064 207.053 C 273.469 208.293, 268.521 209.847, 263.434 215.104 C 258.749 219.945, 254.430 222.283, 247 223.998 C 239.863 225.646, 236.433 227.415, 231.340 232.071 C 229.052 234.163, 225.002 236.986, 222.340 238.344 C 217.373 240.878, 213.629 244.342, 210.456 249.339 C 209.464 250.901, 206.294 253.510, 203.411 255.137 C 200.290 256.898, 196.468 260.301, 193.963 263.548 C 191.650 266.546, 189.374 269, 188.905 269 C 187.499 269, 165.314 291.569, 162.417 295.946 C 160.939 298.179, 157.574 301.555, 154.940 303.448 C 152.305 305.341, 149.006 308.840, 147.608 311.225 C 146.211 313.609, 142.550 317.734, 139.473 320.391 C 135.839 323.528, 132.918 327.198, 131.140 330.861 C 129.634 333.962, 126.342 339.200, 123.823 342.500 C 121.305 345.800, 117.952 351.875, 116.373 356 C 114.167 361.759, 112.307 364.661, 108.361 368.500 C 102.172 374.522, 101.549 375.669, 99.952 384 C 98.399 392.107, 96.206 396.518, 91.502 401 C 86.268 405.988, 85.198 408.572, 83.559 420.186 C 81.796 432.684, 80.119 437.643, 75 445.500 C 67.979 456.276, 67.613 459.176, 67.553 504.500 C 67.493 549.483, 67.541 549.845, 74.964 560.211 C 78.785 565.547, 81.228 572.250, 82.539 581 C 84.755 595.784, 93.081 601.402, 98.283 591.622 C 100.317 587.796, 100.512 585.739, 100.997 563 C 101.574 535.890, 101.658 535.513, 108.514 529 C 110.541 527.075, 113.772 523.025, 115.695 520 C 120.406 512.591, 132.250 500.652, 139 496.510 C 142.025 494.653, 146.210 491.079, 148.300 488.567 C 153.536 482.274, 155.849 481.373, 168.690 480.624 C 180.590 479.930, 188.369 477.994, 199.724 472.899 C 211.255 467.726, 221.349 465.904, 243.873 464.933 C 267.708 463.904, 275.953 462.133, 284.834 456.132 C 293.830 450.054, 294.801 449.739, 306.978 448.962 C 320.184 448.119, 323.636 446.949, 331.282 440.720 C 336.726 436.287, 340.989 434.323, 350.407 431.909 C 353.592 431.093, 357.338 428.968, 361.081 425.853 C 364.252 423.214, 370.688 419.230, 375.381 417 C 382.178 413.770, 384.570 412.033, 387.133 408.464 C 388.903 406, 392.562 402.564, 395.265 400.830 C 397.968 399.096, 401.223 396.024, 402.498 394.003 C 403.773 391.983, 407.711 387.789, 411.248 384.684 C 417.570 379.133, 418.404 377.797, 422.965 365.898 C 424.205 362.662, 426.751 358.696, 428.994 356.506 C 434.128 351.493, 436.611 345.256, 437.382 335.435 C 437.772 330.477, 439.247 323.735, 441.211 317.935 C 445.914 304.045, 445.809 293.707, 440.805 278 C 438.791 271.675, 436.679 263.931, 436.113 260.792 C 434.822 253.634, 432.165 248.381, 426.742 242.264 C 424.409 239.633, 421.027 235.179, 419.227 232.367 C 416.705 228.426, 414.528 226.508, 409.727 223.998 C 406.302 222.206, 400.332 218.349, 396.460 215.426 C 387.374 208.565, 385.918 208.072, 371.547 206.982 C 364.921 206.479, 357.025 205.423, 354 204.636 C 348.757 203.270, 319.758 201.820, 315.500 202.711"/></svg><span class="bb-hope-t"><b>CREATE HOPE</b><span>in the <b>WORLD</b></span></span></span><span class="bb-sep" aria-hidden="true"></span><span class="bb-item bb-rac"><span class="bb-word2"><b>Rotaract</b><small>Dhaka Dynamic</small></span><svg class="bb-wheel" viewBox="-50 -50 100 100" aria-hidden="true"><g class="bb-wheel-rot"><path fill-rule="evenodd" d="M0.00,-41.50 L3.14,-47.90 L6.27,-47.59 L8.10,-40.70 L10.74,-40.09 L15.43,-45.45 L18.37,-44.35 L18.35,-37.22 L20.75,-35.94 L26.67,-39.91 L29.22,-38.08 L27.36,-31.20 L29.34,-29.34 L36.09,-31.65 L38.08,-29.22 L34.51,-23.06 L35.94,-20.75 L43.05,-21.23 L44.35,-18.37 L39.30,-13.34 L40.09,-10.74 L47.08,-9.36 L47.59,-6.27 L41.41,-2.71 L41.50,0.00 L47.90,3.14 L47.59,6.27 L40.70,8.10 L40.09,10.74 L45.45,15.43 L44.35,18.37 L37.22,18.35 L35.94,20.75 L39.91,26.67 L38.08,29.22 L31.20,27.36 L29.34,29.34 L31.65,36.09 L29.22,38.08 L23.06,34.51 L20.75,35.94 L21.23,43.05 L18.37,44.35 L13.34,39.30 L10.74,40.09 L9.36,47.08 L6.27,47.59 L2.71,41.41 L0.00,41.50 L-3.14,47.90 L-6.27,47.59 L-8.10,40.70 L-10.74,40.09 L-15.43,45.45 L-18.37,44.35 L-18.35,37.22 L-20.75,35.94 L-26.67,39.91 L-29.22,38.08 L-27.36,31.20 L-29.34,29.34 L-36.09,31.65 L-38.08,29.22 L-34.51,23.06 L-35.94,20.75 L-43.05,21.23 L-44.35,18.37 L-39.30,13.34 L-40.09,10.74 L-47.08,9.36 L-47.59,6.27 L-41.41,2.71 L-41.50,0.00 L-47.90,-3.14 L-47.59,-6.27 L-40.70,-8.10 L-40.09,-10.74 L-45.45,-15.43 L-44.35,-18.37 L-37.22,-18.35 L-35.94,-20.75 L-39.91,-26.67 L-38.08,-29.22 L-31.20,-27.36 L-29.34,-29.34 L-31.65,-36.09 L-29.22,-38.08 L-23.06,-34.51 L-20.75,-35.94 L-21.23,-43.05 L-18.37,-44.35 L-13.34,-39.30 L-10.74,-40.09 L-9.36,-47.08 L-6.27,-47.59 L-2.71,-41.41 Z M0,-35 A35,35 0 1,0 0,35 A35,35 0 1,0 0,-35 Z"/><circle r="30" fill="none" stroke-width="5"/><g stroke-width="5.5" stroke-linecap="round"><line x1="0.00" y1="-9.00" x2="0.00" y2="-29.00"/><line x1="7.79" y1="-4.50" x2="25.11" y2="-14.50"/><line x1="7.79" y1="4.50" x2="25.11" y2="14.50"/><line x1="0.00" y1="9.00" x2="0.00" y2="29.00"/><line x1="-7.79" y1="4.50" x2="-25.11" y2="14.50"/><line x1="-7.79" y1="-4.50" x2="-25.11" y2="-14.50"/></g><circle r="9" fill="none" stroke-width="4.5"/><rect x="-1.8" y="-11" width="3.6" height="5" rx=".6"/></g></svg><span class="bb-club">Club of<br>Dhaka Dynamic</span></span></span></a></section>
<section class="section" id="club"><div class="wrap" data-render="club" data-full></div></section>
<section class="section" style="padding-top:0"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Rotaract in pictures</span><h2 class="h-sec">Moments that <span class="it">shaped me</span></h2></div><a class="btn btn-ghost" href="/gallery">Full gallery <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>
<div class="rota-photos" data-render="rotaPhotos"></div></div></section>
<section class="section alt"><div class="wrap"><div class="center"><span class="eyebrow">Timeline</span><h2 class="h-sec">Year by <span class="it">year</span></h2></div>
<div class="timeline" data-render="timeline"></div></div></section>
<section class="section"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Leadership roles</span><h2 class="h-sec">Club, district &amp; <span class="it">committee</span></h2></div></div>
<div class="grid g-3" data-render="roles"></div></div></section>
<section class="section alt"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Causes I care about</span><h2 class="h-sec">Areas of <span class="it">focus</span></h2></div></div>
<div class="grid g-4" data-render="causes"></div></div></section>""" + cta_join() + foot())

# ---------------- VOLUNTEER ----------------
w("volunteer.html", head("Volunteer Work & Rotaract Projects | Mobin Shuvro",
    "Mobin Shuvro's volunteer work with Rotaract: health awareness, winter relief, international exchange and education, filterable by cause.", "/volunteer", [crumbs("Volunteer Work", "/volunteer"), webpage("Volunteer Work", "/volunteer", "Mobin Shuvro's volunteer work with Rotaract: health awareness, winter relief, international exchange and education, filterable by cause.", "WebPage")])
  + page_head("Volunteering", 'Work that <span class="it">matters</span>', "50+ community and international projects. Filter by the cause you care about.")
  + """<section class="section" style="padding-top:10px"><div class="wrap">
<div class="filters sticky" id="volFilters"></div>
<div class="grid g-3" id="volunteerList"></div>
<p class="empty-note">More projects, photos and dates are being added.</p></div></section>
<section class="section alt"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">SDG impact</span><h2 class="h-sec">The goals behind <span class="it">the work</span></h2></div></div>
<div class="sdg-grid reveal" id="sdgGrid" data-render="sdgs"></div><div class="sdg-panel" id="sdgPanel" aria-live="polite"></div></div></section>""" + cta_join() + foot())

# ---------------- CERTIFICATES ----------------
w("certificates.html", head("Awards & Certificates: RYLA, CSCA | Mobin Shuvro",
    "Awards, certificates and trainings: RYLA Best Camper, CSCA from ISCEA, Harvard Aspire Leaders Program, Rotasia 2023 and more.", "/certificates", [crumbs("Certificates & Awards", "/certificates"), webpage("Certificates & Awards", "/certificates", "Awards, certificates and trainings: RYLA Best Camper, CSCA from ISCEA, Harvard Aspire Leaders Program, Rotasia 2023 and more.", "WebPage")])
  + page_head("Certificates &amp; awards", 'Proof of <span class="it">the journey</span>', "Recognition, credentials and trainings, from RYLA to supply chain analytics.")
  + """<section class="section" style="padding-top:10px"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Awards</span><h2 class="h-sec" style="font-size:clamp(28px,3.6vw,42px)">Awards &amp; <span class="it">recognition</span></h2></div></div>
<div class="grid g-3" data-render="awards"></div></div></section>
<section class="section alt"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Certificates &amp; trainings</span><h2 class="h-sec" style="font-size:clamp(28px,3.6vw,42px)">Credentials</h2></div></div>
<div class="filters" id="certFilters"></div><div class="grid g-3" id="certList"></div>
<p class="empty-note">Certificate images are being added. Tap any card to preview.</p></div></section>""" + foot())

# ---------------- GALLERY ----------------
w("gallery.html", head("Rotaract Photo Gallery, Dhaka | Mobin Shuvro",
    "Photos and video from Mobin Shuvro's Rotaract life in Dhaka: service projects, RYLA, Rotasia 2023, district conferences, awards and club fellowship.", "/gallery", [crumbs("Gallery", "/gallery"), webpage("Gallery", "/gallery", "Photos and video from Mobin Shuvro's Rotaract life in Dhaka: service projects, RYLA, Rotasia 2023, district conferences, awards and club fellowship.", "ImageGallery")])
  + page_head("Gallery", 'Moments from <span class="it">the field</span>', "Projects, events and award moments from five years of Rotaract. Tap any photo to view it full size.")
  + """<section class="section alb-sec" style="padding-top:10px"><div class="alb-bar" id="albBar"><div class="wrap"><div class="filters alb-types" id="albTypes"></div><div class="year-rail" id="albYears"></div></div></div><div class="wrap" id="albums"></div></section>""" + foot())

# ---------------- SPEAKING ----------------
w("speaking.html", head("Speaking, Events & Media | Mobin Shuvro",
    "Events Mobin Shuvro has hosted and attended: Rotasia 2023 (Co-ordinator), Delight, RYLA 2024, Spark 2025 and more. Invite him to speak at your event.", "/speaking", [crumbs("Speaking & Events", "/speaking"), webpage("Speaking & Events", "/speaking", "Events Mobin Shuvro has hosted and attended: Rotasia 2023 (Co-ordinator), Delight, RYLA 2024, Spark 2025 and more. Invite him to speak at your event.", "WebPage")])
  + page_head("Speaking &amp; media", 'On stage, <span class="it">on record</span>', "Events I've hosted, sessions I've led, and where Rotary press has featured my work.")
  + f"""<section class="section spk-sec" style="padding-top:10px"><div class="wrap" data-render="speakingPhotos"></div></section>
<section class="section" id="past-talks" style="padding-top:10px"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Past events</span><h2 class="h-sec" style="font-size:clamp(28px,3.6vw,42px)">Hosted &amp; <span class="it">led</span></h2></div>
<a class="btn btn-primary" href="mailto:{EMAIL}?subject=Speaking%20invitation">Invite me {ARROW}</a></div>
<div class="grid g-4" data-render="speakingPast"></div></div></section>
<section class="section alt" id="upcoming"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Upcoming</span><h2 class="h-sec" style="font-size:clamp(28px,3.6vw,42px)">What's <span class="it">next</span></h2></div></div>
<div class="grid g-2" data-render="speakingUp"></div></div></section>
<section class="section" id="featured-posts"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Featured posts</span><h2 class="h-sec" style="font-size:clamp(28px,3.6vw,42px)">From the <span class="it">feed</span></h2></div></div>
<div class="grid g-3" data-render="media"></div></div></section>
<section class="section"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Conferences &amp; programs</span><h2 class="h-sec" style="font-size:clamp(28px,3.6vw,42px)">Where I've <span class="it">shown up</span></h2></div></div>
<div class="grid g-4" data-render="events"></div></div></section>
<section class="section alt" style="padding-bottom:40px"><div class="wrap center"><span class="eyebrow">Partners</span></div><div class="marquee mt-l" data-render="partners"></div></section>""" + booking() + foot())

# ---------------- ABOUT (resume + personal) ----------------
w("about.html", head("About Mobin Shuvro: Resume & Story",
    "Resume of Abu Tauhid Md. Mobin Shuvro: BBA in Marketing (BUBT), CSCA, founder of Electro Tech Inc, IELTS instructor and Rotaract leader.", "/about", [crumbs("About", "/about"), webpage("About", "/about", "Resume of Abu Tauhid Md. Mobin Shuvro: BBA in Marketing (BUBT), CSCA, founder of Electro Tech Inc, IELTS instructor and Rotaract leader.", "ProfilePage")])
  + page_head("About", 'The person <span class="it">behind the projects</span>', "I'm a marketing graduate, entrepreneur and supply chain analyst who has spent five years leading volunteers.")
  + f"""<section class="section" style="padding-top:10px"><div class="wrap journey">
<div class="reveal"><span class="eyebrow">Summary</span><blockquote>Marketer by training, <em>builder</em> by habit.</blockquote>
<a class="btn btn-primary" href="/resume.pdf" download style="margin-top:26px">{DL} Download CV</a></div>
<div class="prose reveal"><p>I'm a marketing graduate from BUBT with hands-on experience in business development, B2B lead generation, brand strategy and digital marketing. I run Electro Tech Inc, where I handle go-to-market, sourcing and procurement, and I'm a Certified Supply Chain Analyst (ISCEA).</p>
<p>I also teach IELTS, hold a Band 7.5 myself, published research on AI-based content marketing, and was selected for Harvard Business School's Aspire Leaders Program. Through it all, Rotaract has been the constant.</p></div></div></section>
<section class="section ventures-sec" id="ventures"><div class="wrap"><span class="eyebrow">Ventures</span><h2 class="h-sec">Electro Tech <span class="it">Inc</span></h2><p class="lead" style="max-width:620px">My company, my co-founded startup, and the CAD work that started it all.</p><div class="mt-l" data-render="ventures" data-full></div></div></section>
<section class="section alt"><div class="wrap"><span class="eyebrow">Experience</span><h2 class="h-sec">Work <span class="it">experience</span></h2><div data-render="experience" class="mt-l"></div></div></section>
<section class="section"><div class="wrap"><span class="eyebrow">Education</span><h2 class="h-sec">Education &amp; <span class="it">credentials</span></h2><div data-render="education" class="mt-l"></div></div></section>
<section class="section alt"><div class="wrap"><span class="eyebrow">Skills</span><h2 class="h-sec">What I <span class="it">bring</span></h2><div class="grid g-3 mt-l" data-render="skills"></div></div></section>
<section class="section"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Personal side</span><h2 class="h-sec">When I'm <span class="it">not volunteering</span></h2></div></div>
<div class="grid g-3" data-render="hobbies"></div>
<div class="fun-sec" id="fun"><span class="eyebrow">Just for fun</span><h3 class="h-sec" style="font-size:clamp(26px,3.2vw,38px);margin:6px 0 18px">A game I <span class="it">built</span></h3><p style="margin:-8px 0 18px"><a href="/projects">See all my projects →</a></p>
<article class="play-card reveal"><a class="pc-media" href="/games/white-bridge" aria-label="Play White Bridge"><img src="/games/white-bridge/og.jpg" alt="White Bridge game: Shuvro running across a snowy suspension bridge at night under the aurora" width="1200" height="630" loading="lazy"><span class="pc-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span><span class="pc-tag">Free · Browser game</span></a>
<div class="pc-body"><span class="eyebrow">Game</span><h2 class="h-sec" style="font-size:clamp(30px,4vw,48px)">White <span class="it">Bridge</span></h2>
<p>A 3D runner across a frozen bridge over an icy river. Dodge rickshaws, smash ice walls, collect Rotary wheels and all 17 SDGs, and take on six bosses that stand for causes Rotary fights, from the Dengue Mosquito and the Polio Titan to the Plastic Kraken and the Flood Titan, then the final boss, Apathy.</p>
<ul class="pc-feats"><li>7 bosses</li><li>Missions &amp; badges</li><li>17 SDGs to collect</li><li>Shoot, jump, slide</li><li>Global leaderboard</li><li>Secrets to find</li><li>Phone ready</li></ul>
<div class="pc-actions"><a class="btn btn-primary" href="/games/white-bridge">Play now {ARROW}</a></div>
<div class="pc-lb"><b>Top runners</b><ol id="pcTop"><li class="muted">Loading…</li></ol></div></div></article></div>
<script>fetch('/api/scores').then(function(r){{{{return r.json()}}}}).then(function(j){{{{var t=(j.top||[]).slice(0,5),el=document.getElementById('pcTop');el.innerHTML=t.length?t.map(function(x,i){{{{return '<li><span>'+String(x.n).replace(/[<>&]/g,'')+'</span><b>'+x.s.toLocaleString('en-US')+'</b></li>'}}}}).join(''):'<li class="muted">No scores yet. Be the first!</li>'}}}}).catch(function(){{{{document.getElementById('pcTop').innerHTML='<li class="muted">Play to set the first score.</li>'}}}})</script>
<div class="card no-stripe mt-l reveal" style="padding:clamp(28px,5vw,54px);text-align:center"><span class="eyebrow">Favourite quote</span>
<p class="serif" style="font-size:clamp(34px,5vw,64px);line-height:1.05;margin:6px 0"><span class="it">"Service Above Self."</span></p><p style="color:var(--muted)">Rotary International motto</p></div>
</div></section>""" + foot())


def qr_svg(data):
    import qrcode
    q = qrcode.QRCode(border=0, error_correction=qrcode.constants.ERROR_CORRECT_M); q.add_data(data); q.make(fit=True)
    m = q.get_matrix(); n = len(m)
    d = "".join(f"M{x},{y}h1v1h-1z" for y, row in enumerate(m) for x, v in enumerate(row) if v)
    return f'<svg viewBox="-2 -2 {n+4} {n+4}" role="img" aria-label="QR code linking to this website"><rect x="-2" y="-2" width="{n+4}" height="{n+4}" rx="2" fill="#fff"/><path d="{d}" fill="#0b1636"/></svg>'

def contact_plus():
    from urllib.parse import quote
    intents = [
        ("Partner on a project", "Joint service projects with my club or yours.", "Project partnership", "Hi Shuvro,\n\nI'd like to partner on a project. Here's the idea:\n\n"),
        ("Invite me to speak", "Youth leadership, volunteering, marketing.", "Speaking invitation", "Hi Shuvro,\n\nWe'd love you to speak at our event.\nDate:\nAudience:\nTopic:\n\n"),
        ("Collaborate", "Marketing, brands and business ideas.", "Collaboration", "Hi Shuvro,\n\nI have a collaboration idea:\n\n"),
        ("Join Rotaract", "Want to get started in Dhaka?", "Joining Rotaract", "Hi Shuvro,\n\nI'm interested in joining Rotaract. A bit about me:\n\n"),
        ("Just say hi", "No agenda needed.", "Hello", "Hi Shuvro,\n\n"),
    ]
    icons = ["🤝", "🎤", "💡", "⚙️", "👋"]
    cards = "".join(f'<a class="intent" style="--i:{i}" href="mailto:{EMAIL}?subject={quote(sub)}&amp;body={quote(body.replace(chr(92)+"n", chr(10)))}"><span class="in-ico" aria-hidden="true">{icons[i]}</span><b>{t}</b><span>{d}</span><em>Write email →</em></a>' for i, (t, d, sub, body) in enumerate(intents))
    faqs = [
        ("Do you speak at universities and events?", "Yes. I talk about youth leadership, volunteering and marketing. Email me the date, the audience and what you have in mind."),
        ("Can my club partner with Dhaka Dynamic?", "Absolutely. Joint projects are how Rotaract grows. Send your idea and we'll find a way to make it happen."),
        ("How do I join Rotaract?", "Rotaract is open to young people aged 18 and up. If you're in Dhaka, email me and I'll connect you with a club that fits you."),
        ("How fast do you reply?", "Usually within a day. If it's urgent, put URGENT in the subject line."),
    ]
    faq = "".join(f'<details class="faq" style="--i:{i}"><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>' for i, (q, a) in enumerate(faqs))
    return f"""<section class="section ct-hero-sec" style="padding-top:10px"><div class="wrap ct-hero">
<div class="ct-left">
  <span class="avail"><i></i>Open to speaking &amp; collaborations</span>
  <button class="mail-big" id="mailCopy" data-mail="{EMAIL}" aria-label="Copy email address"><span class="mb-u">{EMAIL.split('@')[0]}</span><span class="mb-d">@{EMAIL.split('@')[1]}</span><em class="copied" aria-live="polite"></em></button>
  <div class="mail-actions"><button class="btn btn-gold" id="mailCopy2">Copy email</button><a class="btn btn-ghost" href="mailto:{EMAIL}">Open mail app →</a></div>
  <div class="dhaka-clock"><span class="dc-time" id="dcTime">--:--</span><span class="dc-text" id="dcText">in Dhaka</span></div>
</div>
<div class="orbit" id="orbit" aria-label="Social links"><div class="orbit-core"><span>M<em>s</em></span></div><div class="orbit-ring r1"></div><div class="orbit-ring r2"></div></div>
</div></section>
<section class="section" style="padding-top:20px"><div class="wrap"><div class="center"><span class="eyebrow">Pick a reason</span><h2 class="h-sec">What can we do <span class="it">together?</span></h2><p class="lead" style="margin:10px auto 0;max-width:520px">Each card opens your email app with the subject and a starter message ready.</p></div>
<div class="intents mt-l">{cards}</div></div></section>
<section class="section" style="padding-top:20px"><div class="wrap ct-duo">
<div class="ct-map card"><svg viewBox="0 30 400 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="dg" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3"/></pattern></defs><rect width="400" height="300" fill="url(#dg)" class="dm-dots"/><path class="river" d="M-10 250 C 60 220, 110 270, 170 240 S 280 190, 410 230"/><path class="river r2" d="M60 -10 C 80 60, 40 120, 90 170 S 120 250, 100 310"/><path class="road" d="M0 130 L400 150"/><path class="road" d="M210 0 L230 300"/><path class="road" d="M0 40 L400 260"/><g class="pin-g" transform="translate(150 95)"><circle class="pp" r="14"/><circle class="pp p2" r="14"/><circle class="pc" r="7"/></g><text x="168" y="88" class="pl">Mirpur</text><text x="250" y="210" class="pl dim">Dhaka</text></svg>
<div class="ct-map-cap"><b>Based in Dhaka, Bangladesh</b><span>Rotaract Club of Dhaka Dynamic</span></div></div>
<div class="ct-qr card"><div class="qr-box">{qr_svg(BASE)}</div><div><b>Scan to save my site</b><p>Handy at events. Point your camera here to open this site on any phone.</p></div></div>
</div></section>
<section class="section" style="padding-top:20px"><div class="wrap" style="max-width:820px"><div class="center"><span class="eyebrow">Quick answers</span><h2 class="h-sec">Before you <span class="it">write</span></h2></div><div class="faqs mt-l">{faq}</div></div></section>
"""

def signoff():
    return """<section class="section signoff" style="padding-top:10px"><div class="wrap center"><p class="so-pre">Looking forward to hearing from you,</p><svg class="sig" viewBox="0 0 520 200" aria-label="Signature: Shuvro"><defs><linearGradient id="sigG" x1="0" x2="1"><stop offset="0" stop-color="#F7B733"/><stop offset=".55" stop-color="#FFD27A"/><stop offset="1" stop-color="#FF0A78"/></linearGradient></defs><text x="40" y="128">Shuvro</text><path class="sig-fl" d="M70 146 C 150 166, 260 160, 350 138 C 380 131, 392 146, 366 154"/></svg></div></section>"""

# ---------------- CONTACT ----------------
w("contact.html", head("Contact Mobin Shuvro, Rotaractor in Dhaka",
    "Contact Mobin Shuvro, Rotaractor and marketer in Dhaka, Bangladesh, by email or LinkedIn for partnerships, Rotaract projects, speaking or collaboration.", "/contact", [crumbs("Contact", "/contact"), webpage("Contact", "/contact", "Contact Mobin Shuvro, Rotaractor and marketer in Dhaka, Bangladesh, by email or LinkedIn for partnerships, Rotaract projects, speaking or collaboration.", "ContactPage")])
  + page_head("Contact", "Let's <span class=\"it\">talk</span>", "Partnerships, projects, speaking or Rotaract questions. Email is the fastest way to reach me.")
  + contact_plus()
  + f"""<section class="section" style="padding-top:10px"><div class="wrap grid g-3">
<article class="card contact-card reveal"><div class="ico">{MAIL}</div><h3>Email</h3><p>Best for everything.</p><a class="big" href="mailto:{EMAIL}">{EMAIL}</a></article>
<article class="card contact-card reveal"><div class="ico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm7 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z"/></svg></div><h3>LinkedIn</h3><p>Professional updates and messages.</p><a class="big" href="{SAME_AS[0]}" target="_blank" rel="noopener">Connect on LinkedIn</a></article>
<article class="card contact-card reveal"><div class="ico">{DL}</div><h3>Resume</h3><p>A one-page summary of my work.</p><a class="big" href="/resume.pdf" download>Download CV</a></article>
</div><div class="wrap center mt-l"><span class="eyebrow">Elsewhere</span><div class="hero-socials" data-render="socials" style="justify-content:center"></div></div></section>""" + signoff() + booking() + cta_join() + foot())

# ---------------- BLOG LIST ----------------
w("blog.html", head("Blog: Rotaract, SDGs & Marketing | Mobin Shuvro",
    "Writing on Rotaract leadership, RYLA, community health, the SDGs and marketing research by Mobin Shuvro.", "/blog", [crumbs("Blog", "/blog"), webpage("Blog", "/blog", "Writing on Rotaract leadership, RYLA, community health, the SDGs and marketing research by Mobin Shuvro.", "CollectionPage")])
  + page_head("Blog", 'Reflections &amp; <span class="it">ideas</span>', "On leadership, service, the Global Goals and marketing.")
  + """<section class="section" style="padding-top:0"><div class="wrap"><input class="search" id="blogSearch" type="search" placeholder="Search posts..." aria-label="Search posts">
<div class="grid g-3 mt-l" id="postGrid" data-render="posts"></div></div></section>""" + foot())

# ---------------- POSTS ----------------
def post_html(p):
    url = f"/blog/{p['slug']}"
    ld = [{"@context": "https://schema.org", "@type": "BlogPosting", "headline": p["title"], "description": p["desc"],
           "datePublished": p["date"], "dateModified": p["date"], "image": f"{BASE}/blogs/opt/blog-{p['n']}-1200.webp",
           "author": {"@type": "Person", "name": NAME, "url": BASE}, "mainEntityOfPage": BASE + url},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "Home", "item": BASE},
              {"@type": "ListItem", "position": 2, "name": "Blog", "item": BASE + "/blog"},
              {"@type": "ListItem", "position": 3, "name": p["title"], "item": BASE + url}]}]
    d = datetime.date.fromisoformat(p["date"]).strftime("%-d %B %Y")
    html = head(p["seo"], p["desc"], url, ld, og=f"/blogs/og/blog-{p['n']}.jpg", ogtype="article") + f"""
<article class="section" style="padding-top:clamp(40px,6vw,70px)"><div class="wrap"><div class="article">
<nav class="crumbs"><a href="/">Home</a> / <a href="/blog">Blog</a> / {p['cat']}</nav>
<h1>{p['title']}</h1>
<div class="meta"><span class="tag">{p['cat']}</span><span>{d}</span><span>{p['read']} min read</span><span>By Mobin Shuvro</span></div>
<div class="cover"><img src="/blogs/opt/blog-{p['n']}-1200.webp" srcset="/blogs/opt/blog-{p['n']}-600.webp 600w, /blogs/opt/blog-{p['n']}-1200.webp 1200w" sizes="(max-width:800px) 92vw, 760px" alt="{p['title']}" width="1200" height="630"></div>
<div class="prose">{p['body']}</div>
<div class="author-box"><div class="av"><img src="/img/shuvro-600.webp" alt="" width="64" height="64" loading="lazy" onerror="this.remove()">S</div><div><b>Abu Tauhid Md. Mobin Shuvro</b><p style="margin:2px 0 0;color:var(--ink-2);font-size:15px">Rotaractor, marketer and founder of Electro Tech Inc. Past President, Rotaract Club of Dhaka Dynamic. <a href="/about">More about me</a></p></div></div>
</div></div></article>
<section class="section alt"><div class="wrap"><span class="eyebrow">Keep reading</span><h2 class="h-sec" style="font-size:clamp(28px,3.6vw,42px)">More <span class="it">posts</span></h2>
<div class="grid g-3 mt-l" id="keepReading" data-slug="{p['slug']}"></div></div></section>""" + foot()
    return html

for p in POSTS:
    w(f"blog/{p['slug']}.html", post_html(p))

# ---------------- CMS post template (served by /api/post) ----------------
import json as _jt
_tp = post_html(dict(n="__N__", slug="__SLUG__", cat="__CAT__", date="2001-01-01", read="__READ__", title="__TITLE__", seo="__SEO__", desc="__DESC__", body="__BODY__"))
_tp = _tp.replace("1 January 2001", "__DATEH__").replace("2001-01-01", "__DATE__").replace("/blogs/og/blog-__N__.jpg", "__OG__").replace("/blogs/opt/blog-__N__-1200.webp", "__COVER__").replace("/blogs/opt/blog-__N__-600.webp", "__COVER__").replace("__N__", "0")
open("api/_tpl.js", "w").write("module.exports = " + _jt.dumps(_tp) + ";\n")

# ---------------- 404 ----------------
w("404.html", head("Page not found | Mobin Shuvro", "This page doesn't exist.", "/404")
  .replace('<link rel="canonical"', '<meta name="robots" content="noindex"><link rel="canonical"')
  + page_head("404", 'Lost? <span class="it">Happens.</span>', "This page doesn't exist, but plenty of good ones do.")
  + f"""<section class="section" style="padding-top:0"><div class="wrap hero-ctas"><a class="btn btn-primary" href="/">Back home {ARROW}</a><a class="btn btn-ghost" href="/blog">Read the blog</a></div></section>""" + foot())


# ---------------- PROJECTS (games + work) ----------------
w("projects.html", head("Projects & Play: White Bridge Game | Mobin Shuvro",
    "Projects by Mobin Shuvro: play White Bridge, a free snowy 3D runner with four bosses and a global leaderboard, plus engineering and business work.", "/projects", [crumbs("Projects", "/projects"), webpage("Projects", "/projects", "Projects by Mobin Shuvro: White Bridge 3D runner game, engineering and business work.", "CollectionPage")])
  + f"""<section class="page-head pj-head"><div class="hero-bg"></div><div class="wrap pj-head-grid"><div>
<span class="eyebrow">Projects &amp; play</span><h1>Things I <span class="it">build</span></h1>
<p class="lead">My published research on AI content marketing, a free AI tool that finds your next research topic, a 3D game I coded for fun, and the real work behind my business and community projects.</p>
<div class="pj-cta"><a class="btn btn-primary" href="#research-finder">Find my research topic {ARROW}</a><a class="btn btn-ghost" href="/games/white-bridge">Play White Bridge</a></div></div>
<nav class="pj-inside" aria-label="On this page"><span class="pj-in-t">What's inside</span>
<a href="#publication" class="pj-tile t0"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h6"/></svg></i><span><b>My research article</b><small>AI content marketing · 384 consumers</small></span><em>Read</em></a>
<a href="#research-finder" class="pj-tile t1"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/></svg></i><span><b>Research topic finder</b><small>Free AI tool · 3 to 5 exact titles</small></span><em>New</em></a>
<a href="/games/white-bridge" class="pj-tile t2"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 10v4M5 12h4M15.5 11.5h.01M18 13h.01"/></svg></i><span><b>White Bridge</b><small>3D runner · 7 bosses · leaderboard</small></span><em>Play</em></a>
<a href="#work" class="pj-tile t3"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg></i><span><b>Engineering &amp; business</b><small>LPS CAD · Electro Tech · community</small></span><em>See</em></a>
</nav></div></section>"""
  + f"""<section class="section pub-sec" id="publication" style="padding-top:10px"><div class="wrap"><span class="eyebrow">Publication</span>
<article class="pub-card reveal"><div class="pub-side" aria-hidden="true"><span class="pub-doc"><i></i><i></i><i></i><i></i><b>PDF</b></span><span class="pub-stat"><strong>384</strong><small>consumers surveyed</small></span></div>
<div class="pub-body"><div class="pub-tags"><span class="pub-pill">Research article</span><span class="pub-pill">May 2026</span><span class="pub-pill">AI · Marketing</span></div>
<h2 class="pub-title">The Efficacy of AI-Based Content Marketing: Exploring the Correlations Between AI Personalization, Consumer Engagement and Cultural Relevance</h2>
<p class="pub-by">Abu Tauhid Md. Mobin Shuvro · Bangladesh University of Business and Technology</p>
<p>I surveyed 384 adult consumers who had seen AI-powered marketing content. Personalization on its own did not move engagement, conversion or trust. What it did lift was how culturally relevant the content felt, which suggests AI marketing works best when it fits people's values, not just their data.</p>
<div class="pub-actions"><a class="btn btn-primary" href="https://www.researchgate.net/publication/404859999_The_Efficacy_of_AI-Based_Content_Marketing_Exploring_the_Correlations_Between_AI_Personalization_Consumer_Engagement_and_Cultural_Relevance" target="_blank" rel="noopener">Read on ResearchGate {ARROW}</a><a class="btn btn-ghost" href="#research-finder">Find your own research topic</a></div></div></article></div></section>
"""
  + f"""<section class="section rf" style="padding-top:10px" id="research-finder" aria-labelledby="rfTitle"><div class="wrap">
<div class="sec-head"><div><span class="eyebrow">Free tool</span><h2 class="h-sec" id="rfTitle" style="font-size:clamp(28px,3.6vw,42px)">Research topic <span class="it">finder</span></h2><p class="rf-lead">Stuck on a thesis or paper topic? Describe what you need and get exact, gap-based research titles in seconds.</p></div></div>
<ol class="rf-steps rf-tl" aria-label="How a good research topic is found"><span class="tl-rail" aria-hidden="true"><i class="tl-fill"></i><i class="tl-dot"></i></span><li style="--i:0"><span class="st-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg></span><b class="st-n">1</b><strong>Pick an area</strong><small>One broad field you care about</small></li><li style="--i:1"><span class="st-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg></span><b class="st-n">2</b><strong>Narrow it down</strong><small>Zoom into one specific topic</small></li><li style="--i:2"><span class="st-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/></svg></span><b class="st-n">3</b><strong>Read about it</strong><small>Get the basics and key terms</small></li><li style="--i:3"><span class="st-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg></span><b class="st-n">4</b><strong>Read the literature</strong><small>Every recent paper on it</small></li><li style="--i:4"><span class="st-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span><b class="st-n">5</b><strong>Find the gap</strong><small>What is missing or shallow</small></li><li class="rf-bulb" style="--i:5"><span class="bulb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/></svg><em class="rays"></em><em class="spark s1"></em><em class="spark s2"></em><em class="spark s3"></em></span><strong>Found it!</strong><small>That gap is your topic. Pick from 3 to 5 titles.</small></li></ol>
<div class="rf-grid">
<form class="rf-form card" id="rfForm" novalidate>
<label class="rf-f full"><span>Field or broad area <em>*</em></span><input name="field" required maxlength="120" autocomplete="off" placeholder="e.g. Electrical engineering, Marketing, Public health"></label>
<label class="rf-f full"><span>Interest or specific angle</span><input name="interest" maxlength="200" autocomplete="off" placeholder="e.g. rooftop solar in garment factories"></label>
<label class="rf-f"><span>Level</span><select name="level"><option>Undergraduate thesis</option><option selected>Master&#39;s thesis</option><option>PhD</option><option>Journal paper</option><option>Class project</option></select></label>
<label class="rf-f"><span>Method preference</span><select name="method"><option value="any">Any</option><option value="qualitative">Qualitative</option><option value="quantitative">Quantitative</option><option value="mixed">Mixed</option><option value="review">Review</option></select></label>
<label class="rf-f full"><span>Country or context</span><input name="country" maxlength="80" autocomplete="off" placeholder="e.g. Bangladesh, Dhaka SMEs"></label>
<label class="rf-f full"><span>Notes</span><textarea name="notes" maxlength="600" rows="3" placeholder="Data you can access, time you have, supervisor wishes…"></textarea></label>
<button class="btn btn-primary rf-go" id="rfGo" type="submit"><span>Find my topic</span> {ARROW}</button>
<p class="rf-note"><span aria-hidden="true">*</span> This tool uses multimodal LLM APIs to research and pick the strongest ideas. Every suggestion is a starting point, so check it against the latest papers before you commit to it.</p>
</form>
<div class="rf-out" id="rfOut" aria-live="polite"><div class="rf-empty card"><div class="rf-empty-ic" aria-hidden="true">🔭</div><h3>Your ideas land here</h3><p>You get an <b>area → topic → gap</b> breakdown and 3 to 5 exact titles, with the gap each fills, a method, keywords and a best pick.</p></div></div>
</div></div></section>

<section class="section"><div class="wrap">
<article class="play-card reveal"><a class="pc-media" href="/games/white-bridge" aria-label="Play White Bridge"><img src="/games/white-bridge/og.jpg" alt="White Bridge game: Shuvro running across a snowy suspension bridge at night under the aurora" width="1200" height="630" loading="lazy"><span class="pc-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span><span class="pc-tag">Free · Browser game</span></a>
<div class="pc-body"><span class="eyebrow">Game</span><h2 class="h-sec" style="font-size:clamp(30px,4vw,48px)">White <span class="it">Bridge</span></h2>
<p>A 3D runner across a frozen bridge over an icy river. Dodge rickshaws, smash ice walls, collect Rotary wheels and all 17 SDGs, and take on six bosses that stand for causes Rotary fights, from the Dengue Mosquito and the Polio Titan to the Plastic Kraken and the Flood Titan, then the final boss, Apathy.</p>
<ul class="pc-feats"><li>7 bosses</li><li>Missions &amp; badges</li><li>17 SDGs to collect</li><li>Shoot, jump, slide</li><li>Global leaderboard</li><li>Secrets to find</li><li>Phone ready</li></ul>
<div class="pc-actions"><a class="btn btn-primary" href="/games/white-bridge">Play now {ARROW}</a></div>
<div class="pc-lb"><b>Top runners</b><ol id="pcTop"><li class="muted">Loading…</li></ol></div></div></article>
</div></section>
<section class="section alt" id="work"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Work</span><h2 class="h-sec" style="font-size:clamp(28px,3.6vw,42px)">Engineering &amp; <span class="it">business</span></h2></div></div>
<div class="grid g-3">
<a class="card proj-card reveal" href="/about#ventures"><div class="pj-img"><img src="/img/work/lps-iso-front-600.webp" alt="Isometric CAD drawing of a lightning protection system" loading="lazy" width="600" height="400"></div><span class="pill">CAD</span><h3>Lightning protection system design</h3><p>Isometric and top-view CAD drawings of air terminals and down conductors for a factory building, drafted for Debonair Group.</p></a>
<a class="card proj-card reveal" href="/about#ventures"><div class="pj-img"><img src="/img/work/electro-tech-brands-600.webp" alt="Brands supplied by Electro Tech Inc" loading="lazy" width="600" height="400"></div><span class="pill">Business</span><h3>Electro Tech Inc</h3><p>Founder and CEO of an electrical supply and solutions company in Mirpur-10, Dhaka, sourcing from trusted brands for industrial clients.</p></a>
<a class="card proj-card reveal" href="/volunteer"><div class="pj-img"><img src="/img/gallery/polio-rally-2026-600.webp" alt="World Polio Day rally 2026" loading="lazy" width="600" height="400"></div><span class="pill">Community</span><h3>Community case studies</h3><p>50+ Rotaract projects: health camps, rallies, education support and winter relief, each with the problem, the action and the result.</p></a>
</div></div></section>
<script src="/research.js?v={VER}" defer></script>
<script>fetch('/api/scores').then(function(r){{return r.json()}}).then(function(j){{var t=(j.top||[]).slice(0,5),el=document.getElementById('pcTop');el.innerHTML=t.length?t.map(function(x,i){{return '<li><span>'+String(x.n).replace(/[<>&]/g,'')+'</span><b>'+x.s.toLocaleString('en-US')+'</b></li>'}}).join(''):'<li class="muted">No scores yet. Be the first!</li>'}}).catch(function(){{document.getElementById('pcTop').innerHTML='<li class="muted">Play to set the first score.</li>'}})</script>""" + foot())

# ---------------- sitemap / robots ----------------
import json as _j
SITE = _j.load(open("/tmp/site.json"))
from xml.sax.saxutils import escape as _x
pages = ["", "/rotaract", "/volunteer", "/certificates", "/gallery", "/speaking", "/projects", "/games/white-bridge", "/blog", "/about", "/contact"] + [f"/blog/{p['slug']}" for p in POSTS]
today = datetime.date.today().isoformat()
def imgs_for(u):
    out=[]
    if u=="": out.append(("/img/shuvro-1200.webp","Portrait of Abu Tauhid Md. Mobin Shuvro"))
    if u in ("/gallery",""):
        out += [(f"/img/gallery/{g['img']}-1200.webp", g["cap"]) for g in sorted(SITE["gallery"], key=lambda g:-(g.get("w",0)*g.get("h",0))) if g.get("img")]
    if u=="/volunteer": out += [(f"/img/gallery/{v['img']}-1200.webp", v["title"]) for v in SITE["volunteer"] if v.get("img")]
    if u.startswith("/blog/"): 
        n=[p for p in POSTS if "/blog/"+p["slug"]==u][0]["n"]; out.append((f"/blogs/opt/blog-{n}-1200.webp", [p for p in POSTS if p["n"]==n][0]["title"]))
    seen=set(); res=[]
    for a,b in out:
        if a in seen: continue
        seen.add(a); res.append(f"<image:image><image:loc>{BASE}{a}</image:loc><image:caption>{_x(b)}</image:caption></image:image>")
    return "".join(res[:1000])
w("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
  "".join(f"  <url><loc>{BASE}{u}</loc><lastmod>{today}</lastmod><priority>{'1.0' if u=='' else '0.8'}</priority>{imgs_for(u)}</url>\n" for u in pages) + "</urlset>\n")
w("robots.txt", f"User-agent: *\nAllow: /\nDisallow: /_tools/\nDisallow: /admin\nDisallow: /api/\n\nSitemap: {BASE}/sitemap.xml\n")
w("site.webmanifest", _j.dumps({"name":"Mobin Shuvro","short_name":"Shuvro","start_url":"/","display":"standalone","background_color":"#ffffff","theme_color":"#D91B5C","icons":[{"src":"/img/apple-touch-icon.png?v=2","sizes":"180x180","type":"image/png"},{"src":"/img/icon-512.png","sizes":"512x512","type":"image/png"}]}, indent=1))
print("built", len(pages) + 1, "pages, v", VER)
