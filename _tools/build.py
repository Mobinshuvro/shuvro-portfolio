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
{'<link rel="preload" as="image" href="/img/lanyard/card-front.webp">' if path == "/" else ""}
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
<span class="hero-badge"><img class="dot" src="/img/sdg/sdg-wheel.webp" alt="" width="22" height="22">Rotaract District 3281 · Dhaka, Bangladesh</span>
<h1 class="hero-name split in" aria-label="Abu Tauhid Md. Mobin Shuvro"><span class="pre"><span class="w"><span style="--i:0">Abu</span></span> <span class="w"><span style="--i:1">Tauhid</span></span> <span class="w"><span style="--i:2">Md.</span></span></span> <span class="w"><span style="--i:3">Mobin</span></span> <span class="it shimmer"><span class="w"><span style="--i:4">Shuvro</span></span></span></h1>
<p class="hero-title">Rotaractor · Marketer · Entrepreneur</p>
<p class="hero-mission">Turning young energy into community impact, one project at a time.</p>
<div class="hero-ctas"><a class="btn btn-primary" href="/contact">Contact me {ARROW}</a><a class="btn btn-ghost" href="#work">See my work</a></div>
<div class="hero-socials" data-render="socials"></div>
</div>
<div class="portrait lanyard-on" id="heroCard"><noscript><img src="/img/lanyard/card-front.webp" alt="Rotaract ID card of Abu Tauhid Md. Mobin Shuvro, Rotaract Club of Dhaka Dynamic" width="1024" height="1536" style="width:70%;margin:0 auto;border-radius:16px"></noscript></div>
</div></section>

<section class="section" style="padding-top:0;padding-bottom:0"><div class="wrap"><div class="stats reveal" data-render="stats"></div></div></section>
<section class="section focus-sec" id="focus"><div class="wrap"><div class="center"><span class="eyebrow">What I focus on</span><h2 class="h-sec">Four things I <span class="it">put my name on</span></h2></div>
<div class="pillars mt-l"><a class="pillar" href="/rotaract" style="--pc:#D91B5C"><span class="pl-ic" aria-hidden="true">⚙</span><span class="pl-k">Rotaract</span><b class="pl-big">7+ years</b><span class="pl-sub">Rotaract Club of Dhaka Dynamic · District 3281</span><ul><li>President 2023-24, charter member</li><li>RYLA 2024 Best Camper, Mr. Conference 2023</li><li>Public Image Chair 2026-27</li></ul><span class="pl-cta">My Rotaract story →</span></a><a class="pillar" href="/#ventures" style="--pc:#17458F"><span class="pl-ic" aria-hidden="true">⚡</span><span class="pl-k">Electro Tech Inc</span><b class="pl-big">Founder & CEO</b><span class="pl-sub">Electrical &amp; electronics supply, Mirpur, Dhaka</span><ul><li>Stabilizers, UPS, IPS, switchgear, LPS, generators</li><li>Team of 10 technical personnel</li><li>LPS CAD design to NFPA 780</li></ul><span class="pl-cta">See the business →</span></a><a class="pillar" href="/certificates" style="--pc:#F7A81B"><span class="pl-ic" aria-hidden="true">⛓</span><span class="pl-k">Supply chain</span><b class="pl-big">CSCA</b><span class="pl-sub">Certified Supply Chain Analyst, ISCEA · 2025</span><ul><li>ISCEA Prize Scholarship 2025</li><li>Sourcing, procurement, vendor negotiation</li><li>e-GP tendering, CPTU training</li></ul><span class="pl-cta">View credentials →</span></a><a class="pillar" href="/blog/ielts-listening-mistakes-instructor" style="--pc:#26BDE2"><span class="pl-ic" aria-hidden="true">✎</span><span class="pl-k">IELTS</span><b class="pl-big">Band 7.5</b><span class="pl-sub">IELTS Instructor, A2 English Academy</span><ul><li>Teaches IELTS Listening &amp; Reading</li><li>Structured lessons and practice tests</li><li>Feedback that raises band scores</li></ul><span class="pl-cta">Read IELTS tips →</span></a></div></div></section>
<section class="brand-band" aria-label="Rotary, Create Hope in the World, Rotaract Club of Dhaka Dynamic"><a href="https://www.facebook.com/racdkdm" target="_blank" rel="noopener"><span class="bb-bg"></span><img src="/img/club-banner-logos.webp" alt="Rotary · Create Hope in the World · Rotaract RID 3281 · Club of Dhaka Dynamic" width="2353" height="215" loading="lazy"></a></section>

<section class="section alt" id="journey"><div class="wrap journey">
<div class="reveal"><span class="eyebrow">My Rotaract journey</span>
<blockquote>"I came for the projects. I stayed for the <em>people</em>, and for who they helped me become."</blockquote></div>
<div class="prose reveal">
<p>It started in 2021 at Dhaka Commerce College, when a friend pulled me into a Rotaract meeting. I took the role of Club Service Director almost by accident, and found out that keeping a team of volunteers together is a skill of its own. That same year I became a charter member of Rotaract Club of Dhaka Dynamic, the club I still call home.</p>
<p>A year later I was on the Cultural Committee of Rotaract District 3281, meeting Rotaractors from clubs across the district. In 2023 I was named Best Promising Rotaractor and Mr. Conference at the district conference, helped coordinate Rotasia Bangladesh, welcoming Rotaractors from Nepal, Sri Lanka and India, and became President of the Rotaract Club of Dhaka Dynamic, leading the board through a full year of service.</p>
<p>Since then: RYLA, where I was named Best Camper, a year as Immediate Past President and Membership Chair, a year in Learning & Reference, and now Public Image Chair on the 2026-27 board. More than 50 projects later, Rotaract is still the place where I learn the most.</p>
<a class="btn btn-ghost" href="/rotaract" style="margin-top:8px">Full timeline {ARROW}</a></div>
</div></section>

<section class="section" style="padding-bottom:0"><div class="wrap" data-render="club"></div></section>
<section class="section ventures-sec" id="ventures"><div class="wrap"><span class="eyebrow">Beyond Rotaract</span><h2 class="h-sec">The business <span class="it">I build</span></h2><p class="lead" style="max-width:620px">Alongside service, I run an electrical and electronics supply company in Dhaka and design lightning protection systems in CAD.</p><div class="mt-l" data-render="ventures"></div></div></section>

<section class="section" id="sdg"><div class="wrap">
<div class="sec-head"><div><span class="eyebrow">SDG impact</span><h2 class="h-sec">Where my work meets <span class="it">the Global Goals</span></h2></div>
<p class="lead" style="max-width:420px">The goals I've worked on are in colour. The rest are faded, for now.</p></div>
<div class="sdg-grid reveal" id="sdgGrid" data-render="sdgs"></div>
<div class="sdg-panel" id="sdgPanel" aria-live="polite"></div>
</div></section>

<section class="mq-band" aria-hidden="true"><div class="mq-row"><div class="mq-track"><span>Service Above Self</span><i>✦</i><span class="o">50+ projects</span><i>✦</i><span>District 3281</span><i>✦</i><span class="o">Rotaract since 2021</span><i>✦</i><span>Dhaka Dynamic</span><i>✦</i><span class="o">Create Hope in the World</span><i>✦</i><span>Service Above Self</span><i>✦</i><span class="o">50+ projects</span><i>✦</i><span>District 3281</span><i>✦</i><span class="o">Rotaract since 2021</span><i>✦</i><span>Dhaka Dynamic</span><i>✦</i><span class="o">Create Hope in the World</span><i>✦</i></div></div><div class="mq-row rev"><div class="mq-track"><span>Service Above Self</span><i>✦</i><span class="o">50+ projects</span><i>✦</i><span>District 3281</span><i>✦</i><span class="o">Rotaract since 2021</span><i>✦</i><span>Dhaka Dynamic</span><i>✦</i><span class="o">Create Hope in the World</span><i>✦</i><span>Service Above Self</span><i>✦</i><span class="o">50+ projects</span><i>✦</i><span>District 3281</span><i>✦</i><span class="o">Rotaract since 2021</span><i>✦</i><span>Dhaka Dynamic</span><i>✦</i><span class="o">Create Hope in the World</span><i>✦</i></div></div></section>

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
<section class="brand-band" aria-label="Rotary, Create Hope in the World, Rotaract Club of Dhaka Dynamic"><a href="https://www.facebook.com/racdkdm" target="_blank" rel="noopener"><span class="bb-bg"></span><img src="/img/club-banner-logos.webp" alt="Rotary · Create Hope in the World · Rotaract RID 3281 · Club of Dhaka Dynamic" width="2353" height="215" loading="lazy"></a></section>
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
  + f"""<section class="section" style="padding-top:10px"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Past events</span><h2 class="h-sec" style="font-size:clamp(28px,3.6vw,42px)">Hosted &amp; <span class="it">led</span></h2></div>
<a class="btn btn-primary" href="mailto:{EMAIL}?subject=Speaking%20invitation">Invite me {ARROW}</a></div>
<div class="grid g-4" data-render="speakingPast"></div></div></section>
<section class="section alt"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Upcoming</span><h2 class="h-sec" style="font-size:clamp(28px,3.6vw,42px)">What's <span class="it">next</span></h2></div></div>
<div class="grid g-2" data-render="speakingUp"></div></div></section>
<section class="section"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Featured posts</span><h2 class="h-sec" style="font-size:clamp(28px,3.6vw,42px)">From the <span class="it">feed</span></h2></div></div>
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
<div class="ct-map-cap"><b>Based in Dhaka, Bangladesh</b><span>Rotaract District 3281 · Rotaract Club of Dhaka Dynamic</span></div></div>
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

# ---------------- sitemap / robots ----------------
import json as _j
SITE = _j.load(open("/tmp/site.json"))
from xml.sax.saxutils import escape as _x
pages = ["", "/rotaract", "/volunteer", "/certificates", "/gallery", "/speaking", "/blog", "/about", "/contact"] + [f"/blog/{p['slug']}" for p in POSTS]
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
